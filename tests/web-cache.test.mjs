import { readFile } from 'node:fs/promises';
import vm from 'node:vm';
import test from 'node:test';
import assert from 'node:assert/strict';

const source = (await readFile(new URL('../app/web/sw.js', import.meta.url), 'utf8'))
  .replace('const SHELL = [];', "const SHELL = ['index.html', 'releases/current/main.dart.js'];");
const origin = 'https://tgthr.example';

function worker({ entries = {}, keys = [], fetch = async () => new Response('network') } = {}) {
  const listeners = {}, removed = [], requests = [];
  const cache = {
    match: async key => entries[typeof key === 'string' ? key : key.url],
    put: async () => {},
    addAll: async values => requests.push(...values),
  };
  const context = {
    self: {
      location: { origin },
      clients: { claim: async () => {} },
      skipWaiting: async () => {},
      addEventListener: (name, handler) => { listeners[name] = handler; },
    },
    caches: {
      open: async () => cache,
      keys: async () => keys,
      delete: async key => { removed.push(key); },
      match: () => { throw new Error('Must not read another release or model cache.'); },
    },
    fetch, URL, Response,
    Request: class extends Request {
      constructor(url, options) { super(new URL(url, origin), options); }
    },
  };
  vm.runInNewContext(source, context);
  return {
    removed, requests,
    lifecycle: name => new Promise((resolve, reject) =>
      listeners[name]({ waitUntil: promise => promise.then(resolve, reject) })),
    request: async (path, mode = 'cors') => {
      let response;
      listeners.fetch({
        request: { method: 'GET', url: origin + path, mode },
        respondWith: promise => { response = promise; },
      });
      return response;
    },
  };
}

test('install revalidates mutable shell files instead of filling a new cache with an old HTTP response', async () => {
  const w = worker();
  await w.lifecycle('install');
  assert.equal(w.requests.length, 2);
  assert.ok(w.requests.every(request => request.cache === 'reload'));
});

test('upgrading removes previous app shells and preserves downloaded model caches', async () => {
  const w = worker({ keys: [
    'meethalfway-shell-development', 'meethalfway-shell-old', 'meethalfway-v3-native-design',
    'flutter-app-cache', 'meethalfway-ai-runtime-v1', 'meethalfway-model-user-data', 'litert-models',
  ] });
  await w.lifecycle('activate');
  assert.deepEqual(w.removed.sort(), [
    'flutter-app-cache', 'meethalfway-shell-old', 'meethalfway-v3-native-design',
  ].sort());
});

test('navigation bypasses a previously cached HTTP document', async () => {
  let options;
  const w = worker({ fetch: async (_, opts) => { options = opts; return new Response('new release'); } });
  assert.equal(await (await w.request('/', 'navigate')).text(), 'new release');
  assert.equal(options.cache, 'no-store');
});

test('offline navigation restores this release without consulting other caches', async () => {
  const w = worker({ entries: { 'index.html': new Response('offline app') }, fetch: async () => { throw Error('offline'); } });
  assert.equal(await (await w.request('/', 'navigate')).text(), 'offline app');
});

test('runtime requests read only the matching release cache', async () => {
  const w = worker({ entries: { [origin + '/releases/current/main.dart.js']: new Response('current code') } });
  assert.equal(await (await w.request('/releases/current/main.dart.js')).text(), 'current code');
  assert.equal(await w.request('/api/private'), undefined);
});
