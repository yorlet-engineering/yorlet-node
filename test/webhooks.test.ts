import { afterEach, describe, expect, it, setSystemTime } from 'bun:test';

import Yorlet, { SignatureVerificationError, type WebhookEvent, webhooks } from '../src';
import webhookFixtures from './fixtures/webhooks.json';

type Vector = {
  name: string;
  now: number;
  header: string | null;
  valid: boolean;
  payload?: string;
  secret?: string;
};
const fixtures = webhookFixtures as { secret: string; payload: string; cases: Vector[] };
const valid = fixtures.cases[0]!;

afterEach(() => setSystemTime());

describe('webhooks.constructEvent', () => {
  for (const vector of fixtures.cases) {
    it(`${vector.valid ? 'accepts' : 'rejects'}: ${vector.name}`, () => {
      setSystemTime(new Date(vector.now * 1000));
      const payload = vector.payload ?? fixtures.payload;
      const secret = vector.secret ?? fixtures.secret;
      const headers = vector.header === null ? {} : { 'yorlet-signature': vector.header };
      const construct = () => webhooks.constructEvent(payload, headers, secret);
      if (vector.valid) expect(construct()).toEqual(JSON.parse(fixtures.payload));
      else expect(construct).toThrow(SignatureVerificationError);
      expect(webhooks.verify(payload, headers, secret)).toBe(vector.valid);
    });
  }

  it('returns an event whose type narrows its shape', () => {
    setSystemTime(new Date(valid.now * 1000));
    const event: WebhookEvent = webhooks.constructEvent(fixtures.payload, valid.header!, fixtures.secret);
    if (event.type !== 'customer.created') throw new Error('expected customer.created');
    expect(event.data.object.id).toBe('cus_123');
  });

  it('takes the header itself, Fetch Headers, or a plain object in any case, and a Buffer body', () => {
    setSystemTime(new Date(valid.now * 1000));
    for (const headers of [
      valid.header!,
      new Headers({ 'Yorlet-Signature': valid.header! }),
      { 'Yorlet-Signature': valid.header! },
    ]) {
      expect(webhooks.constructEvent(Buffer.from(fixtures.payload), headers, fixtures.secret).id).toBe(
        'evt_1a2b3c4d5e6f'
      );
    }
  });

  it('explains what to do when given a parsed body', () => {
    expect(() => webhooks.constructEvent(JSON.parse(fixtures.payload), valid.header!, fixtures.secret)).toThrow(
      /raw request body/
    );
  });

  it('is mounted on the client, and signs test headers it accepts', () => {
    const client = new Yorlet({ apiKey: 'sk_test_123' });
    const payload = JSON.stringify({ type: 'customer.created' });
    const headers = client.webhooks.generateTestHeaders({ payload, secret: fixtures.secret });
    expect(client.webhooks.constructEvent(payload, headers, fixtures.secret).type).toBe('customer.created');
  });

  it('honours a custom tolerance', () => {
    const vector = fixtures.cases.find(({ name }) => name === 'timestamp too old')!;
    setSystemTime(new Date(vector.now * 1000));
    expect(webhooks.verify(fixtures.payload, vector.header!, fixtures.secret, { tolerance: 600 })).toBe(true);
  });
});
