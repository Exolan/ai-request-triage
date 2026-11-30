import { test } from 'node:test';
import assert from 'node:assert/strict';

const SERVER_URL = 'http://127.0.0.1:3000/api/triage';

test('Timeout manual_review', async () => {
  const start = performance.now();

  const res = await fetch(SERVER_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ text: '[timeout]' }),
  });

  const result = await res.json();
  const duration = performance.now() - start;

  assert.ok(duration < 400, `Request: ${duration} ms`);

  assert.deepEqual(result, {
    status: 'manual_review',
    topic: null,
    draft: null,
  });

  assert.equal(res.status, 200);
});

test('Error manual_review', async () => {
  const response = await fetch(SERVER_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text: '[error]' }),
  });

  const result = await response.json();
  assert.deepEqual(result, {
    status: 'manual_review',
    topic: null,
    draft: null,
  });

  assert.equal(response.status, 200);
});
