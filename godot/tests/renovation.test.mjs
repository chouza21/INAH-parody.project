import assert from 'node:assert/strict';
import { test } from 'node:test';
import { partida } from '../../src/estado.mjs';
import { misionesObra07, opcionesIsmaObra07, transformacionMuebleObra07 } from '../../src/obra07.mjs';
import { dialogueHost } from '../bridge/dialogue_host.mjs';
import { renovationView, commitRenovation, tickRenovation } from '../bridge/renovation.mjs';

const seed = { dia: 9, dinero: 35, latas: [1, 3], casa: ['isma'], estados: { isma: 'alojado' }, vistos: { boletin: true } };
const groups = ['mesaCocina', 'silla', 'nevera', 'sofa', 'cuadroPasillo', 'televisor'];
const load = s => partida(JSON.stringify(s), () => .99);
const reload = load;
function acknowledgeIsma(s, label) {
  const ui = dialogueHost(s);
  let view = ui.open('resident', 'isma');
  for (let n = 0; view.pending && n < 32; ++n) view = ui.key('Enter');
  const choice = view.options.find(o => o.label === label);
  assert.ok(choice, `${label} missing from Isma menu: ${JSON.stringify(view.options)}`);
  view = ui.key(`Digit${choice.number}`);
  view = ui.key('Enter');
  for (let n = 0; view.pending && n < 32; ++n) view = ui.key('Enter');
  assert.equal(view.pending, false);
}

test('original Isma dialogue, worker confirmation and reload drive all six jobs', () => {
  let state = load(seed);
  for (const [i, m] of misionesObra07.entries()) {
    assert.equal(renovationView(state).action, null);
    assert.equal(commitRenovation(state, m.id), false);
    acknowledgeIsma(state, `Aceptar encargo: ${m.nombre}`);
    state = reload(state);
    const view = renovationView(state);
    assert.deepEqual(view.action, { id: m.id, group: groups[i], instruction: m.instruccion,
      confirm: `Confirmar: ${m.instruccion}`, next: transformacionMuebleObra07(state, m.id, true) });
    assert.equal(commitRenovation(state, 'other'), false);
    assert.equal(state.pedirHerramientasObra07(), false);
    assert.equal(commitRenovation(state, m.id), true);
    assert.equal(commitRenovation(state, m.id), false);
    state = reload(state);
    assert.equal(renovationView(state).action, null);
    assert.deepEqual(renovationView(state).transforms[groups[i]], view.action.next);
    acknowledgeIsma(state, `Informar a Isma: ${m.nombre}`);
    assert.equal(state.obra07.informadas, i + 1);
  }
  assert.deepEqual(state.latas, [1, 3]);
  assert.equal(state.pedirHerramientasObra07(), true);
  assert.equal(state.dinero, 0);
  assert.equal(state.recibirHerramientasObra07(), false);
  acknowledgeIsma(state, 'Hablar de ampliar la casa');
  assert.equal(renovationView(state).preparing, false);
  state.dia++;
  assert.equal(state.recibirHerramientasObra07(), true);
  assert.equal(renovationView(state).preparing, false);
  const chapter = structuredClone(state.capitulo063);
  acknowledgeIsma(state, 'Entregar las herramientas de construcción');
  assert.equal(renovationView(reload(state)).preparing, true);
  assert.deepEqual(state.capitulo063, chapter);
});

test('pending actions are blocked without touching saved state during danger or after the ending', () => {
  const state = load({ ...seed, obra07: { aceptada: true } });
  for (const [key, value] of [['final', 'fin'], ['acecho07', { activo: { id: 'juan' } }],
    ['persecucion', { activa: { id: 'juan' } }]]) {
    const original = state[key];
    state[key] = value;
    const before = JSON.stringify(state);
    assert.equal(renovationView(state).action, null);
    assert.equal(commitRenovation(state, 'mesa'), false);
    assert.equal(JSON.stringify(state), before);
    state[key] = original;
  }
});

test('legacy saved moves combine with new jobs; pending 062 requests do not return', () => {
  const s = load({ ...seed, obra07: { informadas: 6 },
    novedades062: { tele: 11, movidos: [0, 1, 2], pedido: { i: 0, dia: 7 } } });
  assert.equal(s.novedades062.pedido, null);
  const view = renovationView(s);
  assert.equal(view.action, null);
  assert.deepEqual(view.transforms.mesa, [0, .21, 0, 0]);
  assert.deepEqual(view.transforms.mesita, [0, -.23, 0, 0]);
  assert.deepEqual(view.transforms.silla, transformacionMuebleObra07(s, 'silla'));
  assert.deepEqual(view.transforms.televisor, [-.03, 0, 0, 0]);
  assert.equal(view.tv_broken, true);
  s.persecucion.activa = {id: 'juan'};
  assert.equal(tickRenovation(s), false);
  s.persecucion.activa = null;
  assert.equal(tickRenovation(s), true);
  assert.equal(tickRenovation(s), false);
  assert.deepEqual(renovationView(reload(s)).transforms.televisor, [.14, .13, 0, 0]);
  const oldChapter = load({ ...seed, capitulo063: { numero: 2, pacto: 8 } });
  assert.equal(renovationView(oldChapter).preparing, true);
  assert.equal(opcionesIsmaObra07(oldChapter).length, 1);
});
