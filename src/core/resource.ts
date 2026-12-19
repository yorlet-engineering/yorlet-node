import type { Core } from './http';

/** The base of every resource class, generated or custom. `core` sends the requests. */
export abstract class APIResource {
  constructor(protected readonly core: Core) {}
}
