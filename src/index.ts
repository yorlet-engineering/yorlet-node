import { Yorlet } from './client';
import { Webhooks } from './custom/webhooks';
import { meta } from './generated/meta';

export { Yorlet };
export default Yorlet;

export type { ClientOptions, RequestOptions } from './core/http';
export * from './core/errors';
export type { Page, PagePromise } from './core/pagination';
// Model types are exported at the top level, and also under `Types` for any whose name is taken by the client.
export type * from './generated/types';
export type * as Types from './generated/types';
export { eventTypes } from './generated/types';
export { Webhooks };
export type { HeadersLike, VerifyOptions } from './custom/webhooks';
export { VERSION } from './version';

/** The API version this release was built for, and sends unless the client's `apiVersion` overrides it. */
export const API_VERSION = meta.apiVersion;

/** Webhook helpers without a client, for a handler that only verifies events. */
export const webhooks = new Webhooks();
