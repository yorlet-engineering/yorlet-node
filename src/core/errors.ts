/** The base class for every error this library throws. */
export class YorletError extends Error {
  constructor(message: string, options?: { cause?: unknown }) {
    super(message, options);
    this.name = new.target.name;
  }
}

/** The API answered with an error status. Catch a subclass to handle one kind of failure. */
export class APIError extends YorletError {
  /** The HTTP status. */
  readonly status: number;
  /** The error type from the response, such as `invalid_request` or `not_found`. */
  readonly type: string;
  /** A more specific code, when the API sends one, such as `resource_missing`. */
  readonly code?: string;
  /** For validation errors, the parameter the error is about, such as `email`. */
  readonly param?: string;
  /** The `Request-Id` header. Quote it to support. */
  readonly requestId?: string;
  readonly headers: Headers;
  /** The parsed response body. */
  readonly body: unknown;

  constructor(
    message: string,
    details: {
      status: number;
      type: string;
      code?: string;
      param?: string;
      requestId?: string;
      headers: Headers;
      body: unknown;
    }
  ) {
    super(message);
    this.status = details.status;
    this.type = details.type;
    this.code = details.code;
    this.param = details.param;
    this.requestId = details.requestId;
    this.headers = details.headers;
    this.body = details.body;
  }

  /** Reads the `{ error: { type, message, code, path } }` envelope and picks the subclass for its type and status. */
  static from(status: number, body: unknown, headers: Headers): APIError {
    const envelope = (body as { error?: { message?: string; type?: string; code?: string; path?: string } } | undefined)
      ?.error;
    const message =
      envelope?.message ?? (typeof body === 'string' && body ? body : `Request failed with status ${status}.`);
    const details = {
      status,
      type: envelope?.type ?? 'api_error',
      code: envelope?.code,
      param: envelope?.path,
      requestId: headers.get('request-id') ?? undefined,
      headers,
      body,
    };
    const ErrorClass = errorClassFor(details.type, status);
    return new ErrorClass(message, details);
  }
}

/** 400 or 422: the request was malformed or a parameter was invalid. `param` says which, when the API knows. */
export class InvalidRequestError extends APIError {}
/** 401: the API key is missing, invalid or revoked. */
export class AuthenticationError extends APIError {}
/** 402: a payment failed, such as a declined card. */
export class PaymentError extends APIError {}
/** 403: the key isn't allowed to do this, such as a restricted key without the permission or a product not enabled. */
export class PermissionError extends APIError {}
/** 404: the object doesn't exist, or belongs to another account. */
export class NotFoundError extends APIError {}
/** 409: the request conflicts with the current state. */
export class ConflictError extends APIError {}
/** 429: too many requests, or a lock on the object timed out. Retried automatically before this is thrown. */
export class RateLimitError extends APIError {}
/** 5xx: something went wrong on the API's side. */
export class InternalServerError extends APIError {}

/** The API's error types, and the class for each. Anything else is classified by its status. */
const classByType: Record<string, typeof APIError> = {
  bad_request: InvalidRequestError,
  invalid_request: InvalidRequestError,
  provider_error: InvalidRequestError,
  unprocessable_entity: InvalidRequestError,
  unauthorized: AuthenticationError,
  payment_error: PaymentError,
  forbidden: PermissionError,
  exceeded_limit: PermissionError,
  not_found: NotFoundError,
  conflict: ConflictError,
  invite_pending: ConflictError,
  lock_timeout: RateLimitError,
  rate_limit_exceeded: RateLimitError,
  internal_server_error: InternalServerError,
};

const errorClassFor = (type: string, status: number): typeof APIError => {
  const byType = classByType[type];
  if (byType) return byType;
  if (status === 400 || status === 422) return InvalidRequestError;
  if (status === 401) return AuthenticationError;
  if (status === 402) return PaymentError;
  if (status === 403) return PermissionError;
  if (status === 404) return NotFoundError;
  if (status === 409) return ConflictError;
  if (status === 429) return RateLimitError;
  if (status >= 500) return InternalServerError;
  return APIError;
};

/** The request never got a response: a network failure. */
export class APIConnectionError extends YorletError {}

/** The request took longer than the timeout. */
export class APITimeoutError extends APIConnectionError {}

/** A webhook's signature didn't match, or its timestamp was too old. Respond with 400 and don't trust the body. */
export class SignatureVerificationError extends YorletError {}
