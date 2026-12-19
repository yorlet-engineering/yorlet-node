// Hand-written: verifying webhooks isn't an API operation, so the spec can't describe it. Mounted on the client as
// `client.webhooks` through `extraResources` in the SDK overrides.
import { SignatureVerificationError } from '../core/errors';
import type { Core } from '../core/http';
import {
  DEFAULT_TOLERANCE_SECONDS,
  type HeadersLike,
  sign,
  signatureHeader,
  verifySignature,
} from '../core/webhook-signature';
import type { WebhookEvent } from '../generated/types';

export type { HeadersLike };

export interface VerifyOptions {
  /** Seconds the timestamp may be from now. Defaults to 300. */
  tolerance?: number;
}

const toText = (payload: unknown) => {
  if (typeof payload === 'string') return payload;
  if (payload instanceof Uint8Array) return new TextDecoder().decode(payload);
  throw new SignatureVerificationError(
    'Pass the raw request body as a string or Buffer. A parsed object can no longer be verified: for example, use ' +
      "`express.raw({ type: 'application/json' })` or `await request.text()`."
  );
};

export class Webhooks {
  // Takes the core like every resource, though verifying needs no requests.
  constructor(_core?: Core) {}

  /**
   * Verifies a delivery's signature and returns its event. Throws `SignatureVerificationError` if the signature
   * doesn't match or the timestamp is too old; respond with 400 then.
   *
   *     const event = client.webhooks.constructEvent(body, request.headers, process.env.YORLET_WEBHOOK_SECRET);
   *     if (event.type === 'customer.created') { ... }
   *
   * @param payload The raw request body, exactly as received.
   * @param headers The `Yorlet-Signature` header's value, or all the request headers: a `Headers` object or a plain
   *   object such as Express's `req.headers`.
   * @param secret The endpoint's signing secret, `whsec_…`.
   */
  constructEvent(
    payload: string | Uint8Array,
    headers: string | HeadersLike,
    secret: string,
    options: VerifyOptions = {}
  ): WebhookEvent {
    const text = toText(payload);
    verifySignature({
      payload: text,
      header: signatureHeader(headers),
      secret,
      tolerance: options.tolerance ?? DEFAULT_TOLERANCE_SECONDS,
    });
    try {
      return JSON.parse(text) as WebhookEvent;
    } catch (error) {
      throw new SignatureVerificationError('The payload is signed but is not valid JSON.', { cause: error });
    }
  }

  /** Like `constructEvent`, but returns whether the signature is valid instead of throwing. */
  verify(
    payload: string | Uint8Array,
    headers: string | HeadersLike,
    secret: string,
    options: VerifyOptions = {}
  ): boolean {
    try {
      verifySignature({ payload: toText(payload), header: signatureHeader(headers), secret, ...options });
      return true;
    } catch (error) {
      if (error instanceof SignatureVerificationError) return false;
      throw error;
    }
  }

  /** A signed `Yorlet-Signature` header for a payload, for testing your webhook handler without the API. */
  generateTestHeaders({
    payload,
    secret,
    timestamp = Math.floor(Date.now() / 1000),
  }: {
    payload: string;
    secret: string;
    timestamp?: number;
  }): Record<'Yorlet-Signature', string> {
    return { 'Yorlet-Signature': `t=${timestamp},v1=${sign({ payload, timestamp, secret })}` };
  }
}
