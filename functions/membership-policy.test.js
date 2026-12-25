import test from 'node:test';
import assert from 'node:assert/strict';
import { EMAIL_REQUEST_LIMIT, EMAIL_PATTERN, IP_REQUEST_LIMIT, WINDOW_MS, nextWindow } from './membership-policy.js';

test('accepts ordinary email addresses and rejects malformed values', () => {
  assert.equal(EMAIL_PATTERN.test('learner@example.com'), true);
  assert.equal(EMAIL_PATTERN.test('not-an-email'), false);
});

test('allows requests inside the window up to the configured limit', () => {
  const now = 100000;
  let record;
  for (let index = 0; index < EMAIL_REQUEST_LIMIT; index += 1) record = nextWindow(record, now, EMAIL_REQUEST_LIMIT);
  assert.equal(record.allowed, true);
  assert.equal(nextWindow(record, now, EMAIL_REQUEST_LIMIT).allowed, false);
});

test('resets a request window after one hour', () => {
  const record = { windowStart: 100000, count: IP_REQUEST_LIMIT };
  const next = nextWindow(record, record.windowStart + WINDOW_MS, IP_REQUEST_LIMIT);
  assert.deepEqual(next, { windowStart: record.windowStart + WINDOW_MS, count: 1, allowed: true });
});
