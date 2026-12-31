import assert from 'node:assert/strict';
import {test} from 'node:test';

test('preserves initial outcomes, manual rebuilds and listening milestones', async t => {
  const events = [];
  let onLoad;
  const script = {dataset: {}, addEventListener(type, fn) { if (type === 'load') onLoad = fn; }};
  t.after(() => {
    delete globalThis.window;
    delete globalThis.document;
    delete globalThis.location;
  });
  globalThis.window = {};
  globalThis.location = new URL('https://bassimatte.github.io/filigrana/');
  globalThis.document = {
    querySelector: () => null, createElement: () => script, head: {appendChild() {}},
  };
  const {trackFiligranaEvent: track} = await import('../dist/analytics.js');
  track('drawing_loaded', {source:'starter', outcome:'found', filename:'private'});
  window.umami = {track: (name, data) => events.push([name, data])};
  onLoad();
  track('paths_analyzed', {outcome:'none'});
  for (const duration of ['30s', '2m', '5m']) track('listen_milestone', {duration, source:'listen'});
  assert.deepEqual(events, [
    ['filigrana_drawing_loaded', {source:'starter', outcome:'found'}],
    ['filigrana_paths_analyzed', {outcome:'none'}],
    ...['30s', '2m', '5m'].map(t => ['filigrana_listen_milestone_' + t, {source:'listen'}]),
  ]);
  track('listen_milestone', {duration:'private'});
  assert.ok(!JSON.stringify(events).includes('private'));
});
