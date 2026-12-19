// Verifies the `Yorlet-Signature` header the API sends with each webhook delivery: `t=<timestamp>,v1=<signature>`,
// where the signature is the hex HMAC-SHA256 of `<timestamp>.<body>`, keyed with the endpoint's whole signing secret
// (`whsec_…`). Several `v1` entries can be present, and entries with other schemes are ignored.
import { createHmac, timingSafeEqual } from 'node:crypto';

import { SignatureVerificationError } from './errors';

export const SIGNATURE_HEADER = 'yorlet-signature';
export const DEFAULT_TOLERANCE_SECONDS = 5 * 60;

export type HeadersLike = Headers | Record<string, string | string[] | undefined | null>;

/** The signature header's value, from the header itself or from all of a request's headers. */
export const signatureHeader = (headers: string | HeadersLike | null | undefined): string | undefined => {
  if (headers === null || headers === undefined) return undefined;
  if (typeof headers === 'string') return headers;
  if (typeof (headers as Headers).get === 'function') return (headers as Headers).get(SIGNATURE_HEADER) ?? undefined;
  const entry = Object.entries(headers).find(([key]) => key.toLowerCase() === SIGNATURE_HEADER);
  const value = entry?.[1];
  return (Array.isArray(value) ? value[0] : value) ?? undefined;
};

export const sign = ({ payload, timestamp, secret }: { payload: string; timestamp: number; secret: string }) =>
  createHmac('sha256', secret).update(`${timestamp}.${payload}`).digest('hex');

/** Throws `SignatureVerificationError` unless one of the `v1` signatures matches and the timestamp is recent. */
export const verifySignature = ({
  payload,
  header,
  secret,
  tolerance = DEFAULT_TOLERANCE_SECONDS,
  now = Math.floor(Date.now() / 1000),
}: {
  payload: string;
  header: string | undefined;
  secret: string;
  tolerance?: number;
  now?: number;
}) => {
  if (!header) {
    throw new SignatureVerificationError(
      'Missing the Yorlet-Signature header. Pass the request headers, or the header itself, as received.'
    );
  }
  const entries = header.split(',').map((entry) => {
    const separator = entry.indexOf('=');
    return [entry.slice(0, separator).trim(), entry.slice(separator + 1).trim()] as const;
  });
  const timestampValue = entries.find(([key]) => key === 't')?.[1];
  const timestamp = Number(timestampValue);
  if (!timestampValue || !Number.isInteger(timestamp)) {
    throw new SignatureVerificationError('The Yorlet-Signature header has no valid timestamp.');
  }
  if (Math.abs(now - timestamp) > tolerance) {
    throw new SignatureVerificationError(
      `The webhook timestamp is more than ${tolerance} seconds from now. Check your clock, or it may be a replay.`
    );
  }

  const expected = Buffer.from(sign({ payload, timestamp, secret }));
  const matches = entries.some(([key, signature]) => {
    if (key !== 'v1' || !signature) return false;
    const candidate = Buffer.from(signature);
    return candidate.byteLength === expected.byteLength && timingSafeEqual(candidate, expected);
  });
  if (!matches) {
    throw new SignatureVerificationError(
      'No signature matches the payload. Check the signing secret, and pass the raw request body, not parsed JSON.'
    );
  }
};
