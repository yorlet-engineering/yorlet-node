import { meta } from '../generated/meta';
import { VERSION } from '../version';
import { APIConnectionError, APIError, APITimeoutError, YorletError } from './errors';
import type { Operation } from './operation';
import { type ListResponse, type Page, PagePromise, makePage } from './pagination';

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export interface ClientOptions {
  /** Defaults to the `YORLET_API_KEY` environment variable. */
  apiKey?: string;
  /** Defaults to the `YORLET_API_URL` environment variable, then the production API. */
  baseUrl?: string;
  /**
   * The API version to request, such as `2026-11-13`. Defaults to the version this release was built for
   * (`API_VERSION`), so responses keep their shape until you upgrade the library.
   */
  apiVersion?: string;
  /** A connected account to act on, sent as `Yorlet-Account` with every request. A request's `account` overrides it. */
  account?: string;
  /** How many times to retry a failed request. Defaults to 2. */
  maxRetries?: number;
  /** Milliseconds before a request is abandoned. Defaults to 60 seconds. */
  timeout?: number;
  /** Sent with every request. */
  defaultHeaders?: Record<string, string>;
  /** Replace `fetch`, for tests or a custom agent. */
  fetch?: typeof fetch;
}

export interface RequestOptions {
  headers?: Record<string, string>;
  signal?: AbortSignal;
  /** A connected account to act on for this request, sent as `Yorlet-Account`. */
  account?: string;
  /** Sent as `Idempotency-Key`. */
  idempotencyKey?: string;
  maxRetries?: number;
  timeout?: number;
}

export interface RawRequest extends RequestOptions {
  method: HttpMethod;
  path: string;
  query?: Record<string, unknown>;
  body?: Record<string, unknown>;
  /** Send no API key. */
  anonymous?: boolean;
}

const DEFAULT_TIMEOUT = 60_000;
const DEFAULT_MAX_RETRIES = 2;
const MAX_RETRY_DELAY = 60_000;

const env = (name: string) => (typeof process === 'undefined' ? undefined : process.env[name]);

/**
 * Writes `value` into `params` as the API reads it: `key=value`, `key[nested]=value`, and `key[]=a&key[]=b` for a
 * top-level array of scalars, such as `expand`. Other arrays (nested, or of objects) take numeric indices, such as
 * `details[items][0][id]=si_1`, because the API ignores an empty `[]` inside a nested key.
 */
export const appendQuery = (params: URLSearchParams, key: string, value: unknown, nested = false) => {
  if (value === undefined) return;
  if (Array.isArray(value)) {
    const scalars = !nested && value.every((item) => item === null || typeof item !== 'object');
    value.forEach((item, index) => appendQuery(params, scalars ? `${key}[]` : `${key}[${index}]`, item, true));
    return;
  }
  if (value !== null && typeof value === 'object') {
    for (const [child, childValue] of Object.entries(value)) {
      appendQuery(params, `${key}[${child}]`, childValue, true);
    }
    return;
  }
  params.append(key, value === null ? '' : String(value));
};

/** Waits `ms`, or rejects with the signal's reason as soon as it aborts. */
const sleep = (ms: number, signal?: AbortSignal) =>
  new Promise<void>((resolve, reject) => {
    if (signal?.aborted) return reject(signal.reason);
    const onAbort = () => {
      clearTimeout(timer);
      reject(signal!.reason);
    };
    const timer = setTimeout(() => {
      signal?.removeEventListener('abort', onAbort);
      resolve();
    }, ms);
    signal?.addEventListener('abort', onAbort, { once: true });
  });

/** Merges header sets in order, matching names case-insensitively, so a later set replaces an earlier one. */
const mergeHeaders = (...sets: Array<Record<string, string | undefined> | undefined>) => {
  const merged = new Map<string, [name: string, value: string]>();
  for (const set of sets) {
    for (const [name, value] of Object.entries(set ?? {})) {
      if (value === undefined) merged.delete(name.toLowerCase());
      else merged.set(name.toLowerCase(), [name, value]);
    }
  }
  return Object.fromEntries(merged.values());
};

/**
 * Whether a failure is worth another try. The API doesn't replay POSTs by idempotency key yet, so a POST is only
 * retried when it certainly wasn't processed: a `rate_limit_exceeded` error, which the API sends before doing
 * anything. Other 429s, such as `lock_timeout`, can follow a write. Other requests are also retried on any 429 and
 * on 5xx errors.
 */
const shouldRetry = (method: HttpMethod, status: number, body: unknown) => {
  if (method !== 'POST') return status === 429 || status >= 500;
  return status === 429 && errorType(body) === 'rate_limit_exceeded';
};

const errorType = (body: unknown) =>
  typeof body === 'object' && body !== null && 'error' in body && typeof body.error === 'object' && body.error
    ? (body.error as { type?: unknown }).type
    : undefined;

/** `Retry-After` in seconds, or exponential backoff with jitter: about 0.5s, 1s, 2s, up to 8s. */
const retryDelay = (attempt: number, headers?: Headers) => {
  const retryAfter = Number(headers?.get('retry-after'));
  if (headers?.has('retry-after') && Number.isFinite(retryAfter) && retryAfter >= 0) {
    return Math.min(retryAfter * 1000, MAX_RETRY_DELAY);
  }
  return Math.min(500 * 2 ** attempt, 8_000) * (0.75 + Math.random() * 0.25);
};

/** Sends requests: auth, retries, timeouts, headers and errors. Resources call it through `call`. */
export class Core {
  readonly baseUrl: string;
  readonly apiKey?: string;
  readonly apiVersion: string;
  readonly account?: string;
  readonly maxRetries: number;
  readonly timeout: number;
  private readonly defaultHeaders: Record<string, string>;
  private readonly fetchImpl: typeof fetch;

  constructor(options: ClientOptions = {}) {
    this.apiKey = options.apiKey ?? env(meta.apiKeyEnv);
    this.baseUrl = (options.baseUrl ?? env(meta.baseUrlEnv) ?? meta.defaultBaseUrl).replace(/\/+$/, '');
    this.apiVersion = options.apiVersion ?? meta.apiVersion;
    this.account = options.account;
    this.maxRetries = options.maxRetries ?? DEFAULT_MAX_RETRIES;
    this.timeout = options.timeout ?? DEFAULT_TIMEOUT;
    this.defaultHeaders = options.defaultHeaders ?? {};
    this.fetchImpl = options.fetch ?? globalThis.fetch.bind(globalThis);
  }

  /**
   * Splits `params` into path, query and body by the operation, then sends the request. It's `async` so that a
   * missing parameter rejects the returned promise, like every other failure, instead of throwing during the call.
   */
  async call<T>(operation: Operation, params: object, options: RequestOptions = {}): Promise<T> {
    const values: Record<string, unknown> = { ...params };
    let path = operation.path;
    for (const name of operation.pathParams) {
      const value = values[name];
      if (value === undefined || value === null || value === '') {
        throw new YorletError(`Missing required parameter \`${name}\`.`);
      }
      path = path.replace(`{${name}}`, encodeURIComponent(String(value)));
      delete values[name];
    }
    const query: Record<string, unknown> = {};
    for (const name of operation.query) {
      if (name in values) {
        query[name] = values[name];
        delete values[name];
      }
    }
    // Without a body, anything left over is sent as query parameters, so filters the spec doesn't list still work.
    if (!operation.body) Object.assign(query, values);
    return this.request<T>({
      method: operation.method,
      path,
      query,
      ...(operation.body && { body: values }),
      anonymous: !operation.auth,
      ...options,
    });
  }

  /** Like `call`, for list operations: the result can be awaited for one page or iterated for every item. */
  paginate<R extends ListResponse>(operation: Operation, params: object, options: RequestOptions = {}) {
    const fetchPage = async (pageParams: Record<string, unknown>): Promise<Page<R>> => {
      const response = await this.call<R>(operation, pageParams, options);
      return makePage(response, () => fetchPage(nextPageParams(operation, pageParams, response)));
    };
    return new PagePromise<R>(fetchPage({ ...params }));
  }

  async request<T>(request: RawRequest): Promise<T> {
    const { method, path, query, body, headers, signal, anonymous } = request;
    if (!this.apiKey && !anonymous) {
      throw new YorletError(`No API key. Pass \`apiKey\` to the client or set ${meta.apiKeyEnv}.`);
    }

    const url = new URL(`${this.baseUrl}${path.startsWith('/') ? path : `/${path}`}`);
    for (const [key, value] of Object.entries(query ?? {})) appendQuery(url.searchParams, key, value);

    const hasBody = body !== undefined && method !== 'GET' && method !== 'DELETE';
    const account = request.account ?? this.account;
    const init = {
      method,
      headers: mergeHeaders(
        {
          Authorization: anonymous ? undefined : `Bearer ${this.apiKey}`,
          Accept: 'application/json',
          'User-Agent': `yorlet-node/${VERSION}`,
          [meta.versionHeader]: this.apiVersion,
          'Yorlet-Account': account,
          'Content-Type': hasBody ? 'application/json' : undefined,
          'Idempotency-Key': request.idempotencyKey,
        },
        this.defaultHeaders,
        headers
      ),
      ...(hasBody && { body: JSON.stringify(body) }),
    };

    const maxRetries = request.maxRetries ?? this.maxRetries;
    const timeout = request.timeout ?? this.timeout;
    for (let attempt = 0; ; attempt++) {
      const timeoutSignal = AbortSignal.timeout(timeout);
      let response: Response;
      let text: string;
      try {
        response = await this.fetchImpl(url, {
          ...init,
          signal: signal ? AbortSignal.any([signal, timeoutSignal]) : timeoutSignal,
        });
        // The body can still time out or drop after the headers arrive, so it's read inside the same guard.
        text = await response.text();
      } catch (error) {
        if (signal?.aborted) throw error;
        // A POST without a complete response may still have been processed, so it isn't retried.
        if (attempt < maxRetries && method !== 'POST') {
          await sleep(retryDelay(attempt), signal);
          continue;
        }
        if (timeoutSignal.aborted) {
          throw new APITimeoutError(`The request timed out after ${timeout}ms.`, { cause: error });
        }
        throw new APIConnectionError(`Could not reach ${this.baseUrl}.`, { cause: error });
      }

      let parsed: unknown;
      if (text) {
        try {
          parsed = JSON.parse(text);
        } catch {
          parsed = text;
        }
      }
      if (response.ok) return parsed as T;
      if (attempt < maxRetries && shouldRetry(method, response.status, parsed)) {
        await sleep(retryDelay(attempt, response.headers), signal);
        continue;
      }
      throw APIError.from(response.status, parsed, response.headers);
    }
  }
}

/** The params for the page after `response`: the next page index, or the last ID seen as the cursor. */
const nextPageParams = (
  operation: Operation,
  params: Record<string, unknown>,
  response: ListResponse
): Record<string, unknown> => {
  if (operation.pagination === 'cursor') {
    const last = response.data.at(-1) as { id?: string } | undefined;
    return { ...params, starting_after: last?.id };
  }
  const offset = Number(params.offset ?? 0);
  return { ...params, offset: (Number.isFinite(offset) ? offset : 0) + 1 };
};
