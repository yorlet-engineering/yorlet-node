import { describe, expect, it } from 'bun:test';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import Yorlet, * as SDK from '../src';
import errors from './fixtures/errors.json';

type Call = { url: URL; init: RequestInit & { headers: Record<string, string> } };
type Reply = { status?: number; body?: unknown; headers?: Record<string, string> } | Error;

/** A client whose `fetch` answers from `responses` in order and records each request. */
const stub = (responses: Reply[], options: SDK.ClientOptions = {}) => {
  const calls: Call[] = [];
  const queue = [...responses];
  const fetch = (async (url: URL, init: Call['init']) => {
    calls.push({ url, init });
    const next = queue.shift() ?? { status: 200, body: {} };
    if (next instanceof Error) throw next;
    return new Response(typeof next.body === 'string' ? next.body : JSON.stringify(next.body ?? {}), {
      status: next.status ?? 200,
      headers: { 'Request-Id': 'req_test', ...next.headers },
    });
  }) as unknown as typeof globalThis.fetch;
  const client = new Yorlet({ apiKey: 'sk_test_123', baseUrl: 'https://api.test/', fetch, ...options });
  return { client, calls };
};

const customer = (id: string) => ({ id, object: 'customer', created: 1, email: `${id}@example.com` });
const list = (data: unknown[], has_more: boolean) => ({ object: 'list', count: data.length, has_more, data });

describe('requests', () => {
  it('sends the key and version, puts path params in the path and the rest in the body', async () => {
    const { client, calls } = stub([{ body: customer('cus_1') }]);
    const updated = await client.customers.update({ id: 'cus/1', email: 'new@example.com' });
    expect(updated.id).toBe('cus_1');
    expect(calls[0]!.url.toString()).toBe('https://api.test/v1/customers/cus%2F1');
    expect(calls[0]!.init.method).toBe('POST');
    expect(calls[0]!.init.headers.Authorization).toBe('Bearer sk_test_123');
    expect(calls[0]!.init.headers['User-Agent']).toBe(`yorlet-node/${SDK.VERSION}`);
    expect(calls[0]!.init.headers['Yorlet-Version']).toBe(SDK.API_VERSION);
    expect(calls[0]!.init.headers['Idempotency-Key']).toBeUndefined();
    expect(JSON.parse(calls[0]!.init.body as string)).toEqual({ email: 'new@example.com' });
  });

  it('encodes query params the way the API reads them', async () => {
    const { client, calls } = stub([{ body: list([], false) }]);
    await client.customers.list({ limit: 5, expand: ['default_payment_method', 'tenancies'] });
    const url = calls[0]!.url;
    expect(url.pathname).toBe('/v1/customers');
    expect(url.searchParams.get('limit')).toBe('5');
    expect(url.searchParams.getAll('expand[]')).toEqual(['default_payment_method', 'tenancies']);
    expect(calls[0]!.init.body).toBeUndefined();
  });

  it('indexes nested arrays and arrays of objects, which the API ignores as `[]`', async () => {
    const { client, calls } = stub([{ body: {} }]);
    await client.invoices.retrieveUpcoming({
      subscription: 'sub_1',
      expand: ['customer'],
      subscription_details: {
        billing_cycle_reset: false,
        items: [{ id: 'si_1', quantity: 2 }, { price: 'price_1' }],
      },
    });
    const query = [...calls[0]!.url.searchParams];
    expect(query).toEqual([
      ['expand[]', 'customer'],
      ['subscription', 'sub_1'],
      ['subscription_details[billing_cycle_reset]', 'false'],
      ['subscription_details[items][0][id]', 'si_1'],
      ['subscription_details[items][0][quantity]', '2'],
      ['subscription_details[items][1][price]', 'price_1'],
    ]);
  });

  it('sends a timestamp filter as a value or as comparisons', async () => {
    const { client, calls } = stub([{ body: list([], false) }, { body: list([], false) }]);
    await client.invoices.list({ due_date: 1763500000 });
    await client.invoices.list({ finalized_at: { gte: 1, nbt: { gte: 5, lte: 9 } } });
    expect([...calls[0]!.url.searchParams]).toEqual([['due_date', '1763500000']]);
    expect([...calls[1]!.url.searchParams]).toEqual([
      ['finalized_at[gte]', '1'],
      ['finalized_at[nbt][gte]', '5'],
      ['finalized_at[nbt][lte]', '9'],
    ]);
  });

  it('mounts nested resources on their parent', async () => {
    const { client, calls } = stub([{ body: list([], false) }]);
    await client.terminal.readers.list();
    expect(calls[0]!.url.pathname).toBe('/v1/terminal/readers');
  });

  it('acts on a connected account, from the client or per request', async () => {
    const { client, calls } = stub([{ body: {} }, { body: {} }], { account: 'acct_client' });
    await client.customers.retrieve({ id: 'cus_1' });
    await client.customers.retrieve({ id: 'cus_1' }, { account: 'acct_request' });
    expect(calls[0]!.init.headers['Yorlet-Account']).toBe('acct_client');
    expect(calls[1]!.init.headers['Yorlet-Account']).toBe('acct_request');
  });

  it('sends the API version it was asked for', async () => {
    const { client, calls } = stub([{ body: {} }], { apiVersion: '2026-07-20' });
    await client.customers.retrieve({ id: 'cus_1' });
    expect(calls[0]!.init.headers['Yorlet-Version']).toBe('2026-07-20');
  });

  it('rejects, rather than throws, when a path parameter is missing', async () => {
    const { client, calls } = stub([]);
    let request: Promise<unknown> | undefined;
    expect(() => {
      request = client.customers.retrieve({ id: '' });
    }).not.toThrow();
    await expect(request).rejects.toThrow('Missing required parameter `id`.');
    expect(calls).toHaveLength(0);
  });

  it('refuses to send a request without a key', async () => {
    const previous = process.env.YORLET_API_KEY;
    delete process.env.YORLET_API_KEY;
    try {
      // Built after clearing the variable, which the client reads when it's constructed.
      const client = new Yorlet({ apiKey: undefined, baseUrl: 'https://api.test' });
      await expect(Promise.resolve(client.customers.list())).rejects.toThrow(/No API key/);
    } finally {
      if (previous !== undefined) process.env.YORLET_API_KEY = previous;
    }
  });

  it('lets request headers replace defaults whatever their case', async () => {
    const { client, calls } = stub([{ body: {} }], { defaultHeaders: { 'X-Trace': 'client' } });
    await client.customers.retrieve(
      { id: 'cus_1' },
      { headers: { 'x-trace': 'request', 'yorlet-version': '2026-07-20' } }
    );
    const headers = calls[0]!.init.headers;
    expect(Object.keys(headers).filter((name) => name.toLowerCase() === 'x-trace')).toEqual(['x-trace']);
    expect(headers['x-trace']).toBe('request');
    expect(headers['yorlet-version']).toBe('2026-07-20');
    expect(headers['Yorlet-Version']).toBeUndefined();
  });

  it('sends the idempotency key it is given', async () => {
    const { client, calls } = stub([{ body: {} }]);
    await client.customers.create({ email: 'a@example.com' } as SDK.CustomersCreateParams, {
      idempotencyKey: 'my-key',
    });
    expect(calls[0]!.init.headers['Idempotency-Key']).toBe('my-key');
  });
});

describe('retries', () => {
  const create = (client: Yorlet, options?: SDK.RequestOptions) =>
    client.customers.create({ email: 'a@example.com' } as SDK.CustomersCreateParams, options);

  it('retries a rate-limited POST, honouring Retry-After', async () => {
    const { client, calls } = stub([
      {
        status: 429,
        body: { error: { type: 'rate_limit_exceeded', message: 'Slow down.' } },
        headers: { 'Retry-After': '0' },
      },
      { body: customer('cus_1') },
    ]);
    await create(client);
    expect(calls).toHaveLength(2);
  });

  it("doesn't retry a POST that hit a lock timeout, which can follow a write", async () => {
    const { client, calls } = stub([
      {
        status: 429,
        body: { error: { type: 'lock_timeout', message: 'Try again.' } },
        headers: { 'Retry-After': '0' },
      },
    ]);
    await expect(create(client)).rejects.toBeInstanceOf(SDK.RateLimitError);
    expect(calls).toHaveLength(1);
  });

  it("doesn't retry a POST that failed with 500, or got no response: either may have been processed", async () => {
    const failed = stub([{ status: 500, body: { error: { type: 'internal_server_error', message: 'Oops.' } } }]);
    await expect(create(failed.client)).rejects.toBeInstanceOf(SDK.InternalServerError);
    expect(failed.calls).toHaveLength(1);

    const dropped = stub([new TypeError('fetch failed')]);
    await expect(create(dropped.client)).rejects.toBeInstanceOf(SDK.APIConnectionError);
    expect(dropped.calls).toHaveLength(1);
  });

  it('retries a GET that failed with 500 or got no response', async () => {
    const { client, calls } = stub([
      { status: 503, headers: { 'Retry-After': '0' } },
      new TypeError('fetch failed'),
      { body: customer('cus_1') },
    ]);
    await client.customers.retrieve({ id: 'cus_1' }, { maxRetries: 2 });
    expect(calls).toHaveLength(3);
  });

  it('retries a GET whose body failed to arrive, and reports it as a connection error', async () => {
    let attempts = 0;
    const fetch = (async () => {
      attempts++;
      const body = new ReadableStream({
        start: (controller) => controller.error(new TypeError('terminated')),
      });
      return new Response(body, { status: 200 });
    }) as unknown as typeof globalThis.fetch;
    const client = new Yorlet({ apiKey: 'sk_test_123', baseUrl: 'https://api.test', fetch, maxRetries: 1 });
    await expect(client.customers.retrieve({ id: 'cus_1' })).rejects.toBeInstanceOf(SDK.APIConnectionError);
    expect(attempts).toBe(2);
  });

  it('stops waiting to retry as soon as the request is aborted', async () => {
    const { client, calls } = stub([{ status: 503, headers: { 'Retry-After': '60' } }]);
    const controller = new AbortController();
    const started = Date.now();
    const request = client.customers.retrieve({ id: 'cus_1' }, { signal: controller.signal });
    setTimeout(() => controller.abort(new Error('cancelled')), 20);
    await expect(request).rejects.toThrow('cancelled');
    expect(Date.now() - started).toBeLessThan(1_000);
    expect(calls).toHaveLength(1);
  });

  it('throws a connection error once retries run out', async () => {
    const { client } = stub([new TypeError('fetch failed')]);
    await expect(client.customers.retrieve({ id: 'cus_1' }, { maxRetries: 0 })).rejects.toBeInstanceOf(
      SDK.APIConnectionError
    );
  });
});

const errorClasses: Record<string, new (...args: never[]) => Error> = {
  InvalidRequestError: SDK.InvalidRequestError,
  AuthenticationError: SDK.AuthenticationError,
  PaymentError: SDK.PaymentError,
  PermissionError: SDK.PermissionError,
  NotFoundError: SDK.NotFoundError,
  ConflictError: SDK.ConflictError,
  RateLimitError: SDK.RateLimitError,
  InternalServerError: SDK.InternalServerError,
  APIError: SDK.APIError,
};

describe('errors', () => {
  for (const fixture of errors) {
    it(`maps ${fixture.status} ${typeof fixture.body === 'object' ? fixture.body.error.type : ''} to ${fixture.error}`, async () => {
      const { client } = stub([{ status: fixture.status, body: fixture.body }]);
      const error = (await client.customers
        .retrieve({ id: 'cus_1' }, { maxRetries: 0 })
        .catch((caught: unknown) => caught)) as SDK.APIError;
      expect(error).toBeInstanceOf(errorClasses[fixture.error]!);
      expect(error).toBeInstanceOf(SDK.APIError);
      expect((error as Error).constructor.name).toBe(fixture.error);
      expect(error.status).toBe(fixture.status);
      expect(error.requestId).toBe('req_test');
      if (typeof fixture.body === 'object') {
        const body = fixture.body.error as { message: string; type: string; code?: string; path?: string };
        expect(error.message).toBe(body.message);
        expect(error.type).toBe(body.type);
        expect(error.code).toBe(body.code);
        expect(error.param).toBe(body.path);
      }
    });
  }
});

describe('pagination', () => {
  it('awaits to the first page, and iterates every item across pages by page index', async () => {
    const { client, calls } = stub([
      { body: list([customer('cus_3'), customer('cus_2')], true) },
      { body: list([customer('cus_1')], false) },
      { body: list([customer('cus_3'), customer('cus_2')], true) },
    ]);

    const ids: string[] = [];
    for await (const item of client.customers.list({ limit: 2 })) ids.push(item.id);
    expect(ids).toEqual(['cus_3', 'cus_2', 'cus_1']);
    expect(calls[0]!.url.searchParams.get('offset')).toBeNull();
    expect(calls[1]!.url.searchParams.get('offset')).toBe('1');
    expect(calls[1]!.url.searchParams.get('limit')).toBe('2');

    const page = await client.customers.list({ limit: 2 });
    expect(page.data).toHaveLength(2);
    expect(page.hasNextPage()).toBe(true);
    expect(JSON.parse(JSON.stringify(page))).toEqual(list([customer('cus_3'), customer('cus_2')], true));
  });

  it('continues from the page it started on', async () => {
    const { client, calls } = stub([
      { body: list([customer('cus_2')], true) },
      { body: list([customer('cus_1')], false) },
    ]);
    const first = await client.customers.list({ limit: 1, offset: 4 });
    const second = await first.getNextPage();
    expect(second.data.map(({ id }) => id)).toEqual(['cus_1']);
    expect(second.hasNextPage()).toBe(false);
    expect(calls[1]!.url.searchParams.get('offset')).toBe('5');
  });
});

it('keeps VERSION in step with package.json', () => {
  const pkg = JSON.parse(readFileSync(join(import.meta.dir, '../package.json'), 'utf8')) as { version: string };
  expect(SDK.VERSION).toBe(pkg.version);
});
