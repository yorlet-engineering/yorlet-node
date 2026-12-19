# Yorlet Node.js library

The official Node.js library for the [Yorlet API](https://docs.yorlet.com). It's written in TypeScript, has no dependencies, and handles pagination, retries, errors and webhook verification.

## Install

```sh
npm install @yorlet/node
```

It needs Node.js 20.3 or later, and also runs on Bun and Deno.

## Use

```ts
import Yorlet from '@yorlet/node';

const yorlet = new Yorlet(); // Reads YORLET_API_KEY, or pass { apiKey: '...' }

const customer = await yorlet.customers.retrieve({ id: 'cus_123' });
await yorlet.customers.update({ id: customer.id, email: 'tenant@example.com' });
```

Every method takes one object of parameters, with path parameters such as `id` alongside the rest, and returns the API's JSON, typed. Resources that belong to another are nested under it, such as `yorlet.terminal.readers` or `yorlet.deposits.charges`.

Requests go to production (`https://api.yorlet.com`). To use your sandbox, pass a sandbox key with `baseUrl: 'https://api.yorlet.io'`, or set `YORLET_API_URL`.

### API versions

Each release of this library is built for one [API version](https://docs.yorlet.com/development/api-changelog), exported as `API_VERSION`, and sends it as `Yorlet-Version` with every request. Responses keep the shape the types describe until you upgrade the library. To pin another version, pass `apiVersion`:

```ts
const yorlet = new Yorlet({ apiVersion: '2026-11-13' });
```

### Connected accounts

To act on an account connected to yours, pass `account`, for every request or for one. It's sent as `Yorlet-Account`:

```ts
const yorlet = new Yorlet({ account: 'acct_123' });
await yorlet.customers.list({}, { account: 'acct_456' });
```

### Pagination

List methods can be awaited for one page, or iterated with `for await` to get every item, fetching later pages as you go:

```ts
for await (const customer of yorlet.customers.list({ limit: 50 })) {
  console.log(customer.id);
}

const page = await yorlet.customers.list({ limit: 20 }); // Just the first page
page.data;
page.hasNextPage();
const next = await page.getNextPage();
```

### Errors

Each kind of failure has its own error class, and all of them extend `APIError`:

```ts
import Yorlet, { APIError, NotFoundError } from '@yorlet/node';

try {
  await yorlet.customers.retrieve({ id: 'cus_123' });
} catch (error) {
  if (error instanceof NotFoundError) console.log(error.message, error.requestId);
  else if (error instanceof APIError) console.log(error.status, error.type, error.code, error.param);
  else throw error;
}
```

| Class                 | When                                                             |
| --------------------- | ---------------------------------------------------------------- |
| `InvalidRequestError` | 400 or 422: a parameter is missing or invalid. `param` says which |
| `AuthenticationError` | 401: the API key is missing or invalid                           |
| `PaymentError`        | 402: a payment failed                                            |
| `PermissionError`     | 403: the key isn't allowed to do this, or a product isn't enabled |
| `NotFoundError`       | 404                                                              |
| `ConflictError`       | 409                                                              |
| `RateLimitError`      | 429, after retries                                               |
| `InternalServerError` | 5xx                                                              |
| `APIConnectionError`  | The API couldn't be reached. `APITimeoutError` when it timed out |

### Retries

Requests that certainly weren't processed are retried twice by default, waiting longer each time and honouring `Retry-After`:

- `GET` and `DELETE` requests are retried on a 429, a 5xx error or a network failure.
- `POST` requests are retried only on a 429. A `POST` that failed with a 5xx or got no response may have been processed, so it's left to you.

`new Yorlet({ maxRetries: 0, timeout: 10_000 })` changes the defaults for every request, and the second argument to any method changes them for one. It also takes `idempotencyKey`, sent as `Idempotency-Key`, and `headers` and `signal`.

## Webhooks

Verify each delivery before trusting it. `constructEvent` checks the `Yorlet-Signature` header and the timestamp, and returns a typed event that narrows on `type`:

```ts
import { SignatureVerificationError, webhooks } from '@yorlet/node';
import express from 'express';

const app = express();

app.post('/webhooks', express.raw({ type: 'application/json' }), (req, res) => {
  let event;
  try {
    // The raw body, not parsed JSON
    event = webhooks.constructEvent(req.body, req.headers, process.env.YORLET_WEBHOOK_SECRET!);
  } catch (error) {
    if (error instanceof SignatureVerificationError) return res.sendStatus(400);
    throw error;
  }

  switch (event.type) {
    case 'customer.created':
      console.log('New customer:', event.data.object.id);
      break;
  }
  res.sendStatus(200);
});
```

With the Fetch API, pass `await request.text()` and `request.headers`. You can also pass the `Yorlet-Signature` header's value on its own. In tests, `webhooks.generateTestHeaders({ payload, secret })` signs a payload the same way the API does.

## Contributing

This library is generated from the Yorlet API's OpenAPI spec, with hand-written code for what a spec can't describe, such as webhooks. Its source lives in Yorlet's API repository and is copied here on each change, so pull requests here are ported over by hand. See [CONTRIBUTING.md](CONTRIBUTING.md).
