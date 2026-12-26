import test from 'node:test';
import assert from 'node:assert/strict';
import {createRuntime} from '../runtime/index.js';
import {createViewClient} from '../view/index.js';

test('a runtime queries the host only after negotiating access', () => {
  const calls = [];
  const host = {
    version: '1.0.0',
    negotiate(required) {
      calls.push(required);
      return {sdk: '1.0.0', capabilities: ['data.query']};
    },
    data: {query({collection}) {
      calls.push(collection);
      return {items: [], next_cursor: null};
    }},
  };
  const rt = createRuntime(host);
  assert.deepEqual(rt.data.query({collection: 'tasks', limit: 5}).items, []);
  assert.deepEqual(calls, [['data.query'], 'tasks']);
});

test('a view cannot use a missing capability or a disposed bridge', async () => {
  const client = createViewClient({methods: [], call: () => assert.fail('unexpected call')});
  await assert.rejects(client.context.read(), {code: 'sdk_capability_unavailable'});
  client.dispose();
  await assert.rejects(client.context.read(), {code: 'sdk_client_closed'});
});
