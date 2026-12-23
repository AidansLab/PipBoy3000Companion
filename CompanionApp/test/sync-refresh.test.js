import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { SyncEngine } from '../src/sync-engine.js';

describe('position-only snapshots', () => {
  const snap = (worldX) => ({
    game: 'F3',
    player: { worldX, worldY: 0, rotZ: 0, worldspace: 0, weaponammo: { current: '0x00004241', usable: [] } },
    inventory: [],
  });
  const engine = () => {
    const sent = [];
    const bridge = {
      connected: true,
      sendCommand: async (c) => sent.push(c),
      sendBatch: async (cs) => sent.push(...cs),
    };
    const e = new SyncEngine(bridge, null);
    e.gameMode = 'F3';
    e.enabled = true;
    e.previousState = snap(0);
    return { e, sent };
  };

  it('send nothing when only the position changed', async () => {
    const { e, sent } = engine();
    await e._processSnapshotInternal(snap(50));
    assert.deepEqual(sent, []);
  });

  it('still send a requested ammo refresh', async () => {
    const { e, sent } = engine();
    e.requestWeaponAmmoRefresh();
    await e._processSnapshotInternal(snap(50));
    assert.ok(sent.some((c) => c.startsWith("player.setav('ammoActive'")), sent.join('\n'));
  });
});
