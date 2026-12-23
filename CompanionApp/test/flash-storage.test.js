import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { ensureStorageSpace } from '../src/flash-fw.js';

describe('ensureStorageSpace', () => {
  // Runs the real on-device expression against a fake Storage.
  const run = async (files, total, boot0Bytes) => {
    const store = new Map(Object.entries(files));
    const Storage = {
      getFree: () => total - [...store.values()].reduce((a, b) => a + b, 0),
      compact() {},
      list: () => [...store.keys()],
      read: (n) => (store.has(n) ? { length: store.get(n) } : undefined),
      erase: (n) => store.delete(n),
    };
    const bridge = {
      eval: async (expr) => JSON.stringify(new Function('require', `return ${expr}`)(() => Storage)),
      sendCommand: async () => {},
    };
    await ensureStorageSpace(bridge, () => {}, boot0Bytes);
    return [...store.keys()];
  };

  it('leaves Storage alone when the new .boot0 fits', async () => {
    assert.deepEqual(await run({ '.boot0': 15000, ERROR: 10 }, 40000, 19000), ['.boot0', 'ERROR']);
  });

  it('frees the old .boot0 when space is less than the new one needs', async () => {
    // 18000 free: enough for the old fixed 17 KB limit, not for a 19000 byte file.
    assert.deepEqual(await run({ '.boot0': 15000 }, 33000, 19000), []);
  });

  it('fails when the new .boot0 cannot fit', async () => {
    await assert.rejects(run({ other: 25000 }, 33000, 19000), /Not enough free/);
  });
});
