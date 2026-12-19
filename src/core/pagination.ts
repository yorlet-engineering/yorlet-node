/** The shape of every list response. */
export interface ListResponse {
  data: unknown[];
  has_more: boolean;
}

export type Item<R extends ListResponse> = R['data'][number];

export interface PageMethods<R extends ListResponse> {
  /** Whether there's another page after this one. */
  hasNextPage(): boolean;
  /** Fetches the page after this one. Throws when there isn't one; check `hasNextPage()` first. */
  getNextPage(): Promise<Page<R>>;
  /** This page, then each page after it. */
  iterPages(): AsyncGenerator<Page<R>>;
  /** Every item on this page and the pages after it, fetched as needed. */
  [Symbol.asyncIterator](): AsyncGenerator<Item<R>>;
}

/** A list response with methods for walking to later pages. Its own fields are exactly the API's response. */
export type Page<R extends ListResponse> = R & PageMethods<R>;

/**
 * Adds the page methods without making them enumerable, so logging or serializing a page shows only the response.
 * `fetchNext` fetches the page after this one, however the operation pages.
 */
export const makePage = <R extends ListResponse>(response: R, fetchNext: () => Promise<Page<R>>): Page<R> => {
  const page = { ...response } as Page<R>;
  const methods: PageMethods<R> = {
    hasNextPage: () => response.has_more && response.data.length > 0,
    getNextPage: () => {
      if (!methods.hasNextPage()) throw new Error('No more pages. Check `hasNextPage()` first.');
      return fetchNext();
    },
    iterPages: async function* () {
      let current: Page<R> = page;
      yield current;
      while (current.hasNextPage()) {
        current = await current.getNextPage();
        yield current;
      }
    },
    [Symbol.asyncIterator]: async function* () {
      for await (const current of page.iterPages()) yield* current.data as Item<R>[];
    },
  };
  const keys: (keyof PageMethods<R>)[] = ['hasNextPage', 'getNextPage', 'iterPages', Symbol.asyncIterator];
  for (const key of keys) Object.defineProperty(page, key, { value: methods[key], enumerable: false });
  return page;
};

/**
 * What a list method returns. Await it for the first page, or iterate it with `for await` to get every item across
 * pages:
 *
 *     const page = await client.customers.list({ limit: 10 });
 *     for await (const customer of client.customers.list()) { ... }
 */
export class PagePromise<R extends ListResponse> implements PromiseLike<Page<R>>, AsyncIterable<Item<R>> {
  constructor(private readonly promise: Promise<Page<R>>) {}

  // Thenable on purpose: awaiting a list call gives its first page.
  then<A = Page<R>, B = never>(
    onfulfilled?: ((value: Page<R>) => A | PromiseLike<A>) | null,
    onrejected?: ((reason: unknown) => B | PromiseLike<B>) | null
  ): Promise<A | B> {
    return this.promise.then(onfulfilled, onrejected);
  }

  catch<B = never>(onrejected?: ((reason: unknown) => B | PromiseLike<B>) | null): Promise<Page<R> | B> {
    return this.promise.catch(onrejected);
  }

  async *[Symbol.asyncIterator](): AsyncGenerator<Item<R>> {
    yield* await this.promise;
  }
}
