import assert from 'node:assert/strict';
import { test } from 'node:test';
import { partida } from '../../src/estado.mjs';
import { dialogueHost } from '../bridge/dialogue_host.mjs';

function porch(seed) {
  const state = partida(JSON.stringify({ dia: 2, noche: true, vistos: { boletin: true }, ...seed }), () => 0.99);
  return dialogueHost(state).open('door');
}

test('peephole dialogue exposes the runtime portrait id and key', () => {
  const juan = porch({ visita: 'juan' });
  assert.equal(juan.open, true);
  assert.deepEqual(juan.portrait, { id: 'juan', key: 'default', special: false });
  const gojo = porch({ dia: 6, visita: 'gojo' });
  assert.deepEqual(gojo.portrait, { id: 'gojo', key: 'serio', special: false }, 'day 6+ gojo portrait');
  const herido = porch({ visita: 'juan', salida: 2 });
  assert.deepEqual(herido.portrait, { id: 'juan', key: 'juanHerido', special: false });
  const vigia = porch({ visita: 'vigia' });
  assert.equal(vigia.open, true);
  assert.deepEqual(vigia.portrait, { id: 'vigia', key: 'default', special: true }, 'special visitor portrait');
  const gabri = porch({ visita: 'gabri', seis: { trabajo: 2 } });
  assert.equal(gabri.open, true);
  assert.equal(gabri.portrait.id, 'gabri');
});
