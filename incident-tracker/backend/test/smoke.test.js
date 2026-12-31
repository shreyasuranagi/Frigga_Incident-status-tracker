// Run against a started, seeded server: npm test
import test from 'node:test';
import assert from 'node:assert/strict';

const API = process.env.API_URL || 'http://localhost:5000/api';
const call = async (method, path, body) => {
  const res = await fetch(API + path, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: body && JSON.stringify(body),
  });
  return { status: res.status, data: res.status === 204 ? null : await res.json() };
};

test('incident lifecycle and error cases', async () => {
  assert.equal((await call('GET', '/health')).status, 200);
  const service = await call('POST', '/services', { name: `Test ${Date.now()}`, category: 'Test' });
  assert.equal(service.status, 201);
  const created = await call('POST', '/incidents', {
    title: 'Smoke', summary: 'Smoke test', severity: 'major', affectedServices: [service.data._id],
  });
  assert.equal(created.status, 201);
  assert.equal(created.data.updates.length, 1);
  const path = `/incidents/${created.data._id}`;
  const move = (status, extra) => call('PATCH', `${path}/status`, { status, message: 'note', ...extra });

  assert.equal((await move('resolved')).status, 409);
  assert.equal((await move('bogus')).status, 400);
  assert.equal((await call('PATCH', `${path}/status`, { status: 'identified' })).status, 400);
  for (const s of ['identified', 'monitoring', 'resolved']) assert.equal((await move(s)).status, 200);
  assert.equal((await move('investigating')).status, 409);
  assert.equal((await move('investigating', { reopen: true })).status, 200);
  assert.equal((await call('GET', '/incidents?status=nope')).status, 400);
  assert.equal((await call('DELETE', path)).status, 204);
  assert.equal((await call('DELETE', path)).status, 404);
});
