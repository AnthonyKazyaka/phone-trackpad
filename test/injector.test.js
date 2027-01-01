// The Windows helper compiles, starts and answers. Nothing here moves the mouse, types, or changes
// the clipboard.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { startInjector } from '../server.js';

test('the Windows helper starts, survives nonsense, and refuses a damaged picture', { skip: process.platform !== 'win32' }, async () => {
  let exited;
  const exit = new Promise(resolve => { exited = resolve; });
  const { inject, paste, stop } = await startInjector({ onExit: exited });
  for (const line of ['', 'x', 'd', 'd x -', 'k nosuchkey - 1', 'k a - nonsense', 'm 1', 'm a b', 'p']) inject(line);
  assert.equal(await paste('image', Buffer.from('not a picture')), false);
  stop();
  assert.equal(await exit, 0);
});
