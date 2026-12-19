import { type ClientOptions, Core } from './core/http';
import { GeneratedClient } from './generated/client';

/**
 * The API client. Each resource is a property, such as `client.customers`, and nested resources hang off their
 * parent, such as `client.terminal.readers`. Webhook helpers are on `client.webhooks`.
 *
 *     const client = new Yorlet({ apiKey: process.env.YORLET_API_KEY });
 *     const customer = await client.customers.retrieve({ id: 'cus_123' });
 */
export class Yorlet extends GeneratedClient {
  constructor(options: ClientOptions = {}) {
    super(new Core(options));
  }
}
