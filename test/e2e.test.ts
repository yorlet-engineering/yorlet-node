// Runs the SDK against a real API. Set YORLET_E2E=1 and a sandbox YORLET_API_KEY, and YORLET_API_URL to point it at
// sandbox (https://api.yorlet.io) or a local gateway. It only creates a webhook endpoint, and deletes it afterwards.
import { afterAll, describe, expect, it } from 'bun:test';

import Yorlet, { AuthenticationError, InvalidRequestError, NotFoundError } from '../src';

const enabled = process.env.YORLET_E2E === '1';

/** Why this run must not touch the API, if it mustn't: production, or a live key. */
const unsafe = () => {
  const url = process.env.YORLET_API_URL;
  if (!url) return 'YORLET_API_URL is unset, so requests would go to production.';
  let hostname: string;
  try {
    hostname = new URL(url).hostname.toLowerCase().replace(/\.$/, '');
  } catch {
    return `YORLET_API_URL (${url}) isn't a URL.`;
  }
  if (hostname === 'api.yorlet.com') return 'YORLET_API_URL points at production.';
  if (/live/.test(process.env.YORLET_API_KEY ?? '')) return 'YORLET_API_KEY is a live key.';
  return undefined;
};

// Checked while the file loads, so a failure stops every test in it before any request is sent.
const reason = enabled ? unsafe() : undefined;
if (reason) throw new Error(`Refusing to run the end-to-end tests: ${reason}`);

describe.skipIf(!enabled)('against the API', () => {
  const client = new Yorlet();
  const cleanup: Array<() => Promise<unknown>> = [];
  afterAll(async () => {
    for (const step of cleanup) await step().catch(() => {});
  });

  it('lists customers, and walks pages without repeating any', async () => {
    const page = await client.customers.list({ limit: 2 });
    expect(page.object).toBe('list');
    const ids: string[] = [];
    for await (const customer of client.customers.list({ limit: 2 })) {
      ids.push(customer.id);
      if (ids.length === 6) break;
    }
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('creates, retrieves and deletes a webhook endpoint', async () => {
    const endpoint = await client.webhookEndpoints.create({
      url: 'https://example.com/yorlet-node-e2e',
      enabled_events: ['customer.created'],
      connected_accounts: false,
      disabled: true,
      description: `yorlet-node e2e ${Date.now()}`,
    });
    cleanup.push(() => client.webhookEndpoints.delete({ id: endpoint.id }));
    expect(endpoint.object).toBe('webhook_endpoint');
    const retrieved = await client.webhookEndpoints.retrieve({ id: endpoint.id });
    expect(retrieved.id).toBe(endpoint.id);
  });

  it('throws typed errors', async () => {
    await expect(client.customers.retrieve({ id: 'cus_does_not_exist' })).rejects.toBeInstanceOf(NotFoundError);
    await expect(
      client.webhookEndpoints.create({
        url: 'not a url',
        enabled_events: ['customer.created'],
        connected_accounts: false,
        disabled: true,
      })
    ).rejects.toBeInstanceOf(InvalidRequestError);
    await expect(new Yorlet({ apiKey: 'sk_test_invalid' }).customers.list()).rejects.toBeInstanceOf(
      AuthenticationError
    );
  });
});
