import type { HttpMethod } from './http';

/** One API operation, generated from the OpenAPI spec into `generated/operations.ts`. */
export interface Operation {
  method: HttpMethod;
  /** With `{param}` placeholders, such as `/v1/customers/{id}`. */
  path: string;
  /** Params that go in the path. */
  pathParams: readonly string[];
  /** Params that go in the query string. Everything else goes in the body. */
  query: readonly string[];
  /** Whether the operation takes a JSON body. */
  body: boolean;
  /** False when the operation needs no API key. */
  auth: boolean;
  /**
   * How a list operation pages: `offset` is a page index (the API skips `offset * limit` objects), `cursor` takes the
   * last ID seen as `starting_after`. `null` for anything that isn't a list.
   */
  pagination: 'cursor' | 'offset' | null;
}
