// Parity of godot/bridge/pursuit.mjs against the original rules called directly.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { partida } from '../../src/estado.mjs';
import {
  turno07, ruta, tramo, marcha07, iniciarCarga, avanzarCarga, disparar, contacto07,
  prioridadAcecho07, puedeAcechar07,
} from '../../src/persecucion061.mjs';
import {
  prepararMuerte07, terminarMuerte07, pantallaMuerte07, gabriAtasco07, olorBano07, guionesMuerte07,
} from '../../src/terror07.mjs';
import { pursuitOperations, encodeGrid, obstaculo, gridBlocked, GRID, nombresTerror07 } from '../bridge/pursuit.mjs';

const base = {
  dia: 5, noche: true, energia: 100, vistos: { boletin: true }, pendientes: [], atendida: true,
  casa: ['astolfo', 'gabri'], estados: { astolfo: 'alojado', gabri: 'alojado' },
  naturaleza: { astolfo: 'impostor', gabri: 'impostor' },
  persecucion: { noche: 0, reloj: 0, diaReloj: 0, pendiente: null, activa: null },
  terror07: { banoDesde: 0, banoHasta: 0, jugador: null, gabri: null, muerte: null },
};
const load = (seed = base) => partida(JSON.stringify({ ...base, ...seed }), () => 0.99);
const plain = value => JSON.parse(JSON.stringify(value));

// Emulates engine.mjs dispatch/validation for the op table returned by pursuitOperations.
function host(seed) {
  let state = load(seed);
  const table = new Map(pursuitOperations(() => state).map(([name, fields, run, optional]) => [name, { fields, run, optional }]));
  return {
    get state() { return state; },
    set state(next) { state = next; },
    call(op, args = {}) {
      const entry = table.get(op);
      assert.ok(entry, `missing op ${op}`);
      assert.ok(args !== null && typeof args === 'object' && !Array.isArray(args), `${op}: args must be a record`);
      assert.ok(Object.keys(entry.fields).every(key => Object.hasOwn(args, key) && entry.fields[key](args[key], args)),
        `${op}: missing/invalid fields ${JSON.stringify(args)}`);
      assert.ok(Object.keys(args).every(key => Object.hasOwn(entry.fields, key) ||
        (Object.hasOwn(entry.optional, key) && entry.optional[key](args[key]))), `${op}: extra field`);
      return entry.run(args);
    },
  };
}

function sequence(seed = 7) {
  let value = seed;
  return () => (value = (value * 16807) % 2147483647) / 2147483647;
}
const arrayRng = (seed, count) => { const next = sequence(seed); return Array.from({ length: count }, next); };

// Independent decoder for the documented bit layout: cell(i,j) => index j*n+i, LSB first.
function gridPredicate(grid) {
  const raw = Buffer.from(grid.bits, 'base64');
  return (x, z) => {
    if (Math.abs(x) > 5.79 || Math.abs(z) > 5.72) return true;
    const i = Math.floor((x - grid.origin) / grid.step), j = Math.floor((z - grid.origin) / grid.step);
    if (i < 0 || j < 0 || i >= grid.n || j >= grid.n) return true;
    const k = j * grid.n + i;
    return ((raw[k >> 3] >> (k & 7)) & 1) === 1;
  };
}

test('pursuit_turno follows turno07 with the Godot-supplied visibility set', () => {
  const op = host();
  const direct = load();
  for (let step = 0; step < 400; step++) {
    const visible = step % 37 === 0 ? ['astolfo', 'gabri'] : step % 11 === 0 ? ['gabri'] : [];
    const values = arrayRng(1000 + step, 2);
    let cursor = 0;
    const id = op.call('pursuit_turno', { dt: 0.1, visible, rng: values });
    const expected = turno07(direct, 0.1, () => values[cursor++], candidate => visible.includes(candidate));
    assert.equal(id, expected, `step ${step}`);
    assert.deepEqual(plain(op.state.persecucion), plain(direct.persecucion), `state at step ${step}`);
    if (id) {
      // A successful turn hands the id to empezar(); both sides restart the night roll.
      for (const target of [op.state, direct]) { target.persecucion.activa = null; target.persecucion.noche = 0; }
    }
  }
  // No roll before reglas07.espera seconds: the clock gates the draw.
  const fresh = host();
  for (let i = 0; i < 49; i++) assert.equal(fresh.call('pursuit_turno', { dt: 0.1, visible: [], rng: [0.0] }), null);
  assert.equal(fresh.state.persecucion.noche, 0, 'still waiting');
  assert.equal(fresh.call('pursuit_turno', { dt: 0.1, visible: ['astolfo'], rng: [0.0, 0.0] }), null, 'blocked by visibility');
  assert.equal(fresh.state.persecucion.noche, 5, 'roll consumed the night');
  assert.deepEqual(plain(fresh.state.persecucion.pendiente), { id: 'astolfo' });
  assert.equal(fresh.call('pursuit_turno', { dt: 0.1, visible: [] }), 'astolfo', 'hidden pending id is returned when seen');
  assert.equal(fresh.state.persecucion.pendiente, null);
});

test('pursuit_turno refuses while priority, final or before night five', () => {
  assert.equal(host({ dia: 4 }).call('pursuit_turno', { dt: 30, visible: [] }), null);
  assert.equal(host({ pendientes: ['isma'] }).call('pursuit_turno', { dt: 30, visible: [] }), null);
  assert.equal(host({ final: 'fin' }).call('pursuit_turno', { dt: 30, visible: [] }), null);
  assert.equal(host({ noche: false }).call('pursuit_turno', { dt: 30, visible: [] }), null);
  const op = host();
  assert.throws(() => op.call('pursuit_turno', { dt: '1', visible: [] }));
  assert.throws(() => op.call('pursuit_turno', { dt: 1, visible: [1] }));
  assert.throws(() => op.call('pursuit_turno', { dt: 1, visible: [], rng: [0.5, 2] }));
  assert.equal(op.call('pursuit_turno', { dt: 1, visible: [], rng: [0.9] }), null, 'no draw before the 5 s wait');
});

test('pursuit_start records the original activa payload only for legal chases', () => {
  const op = host();
  assert.equal(op.call('pursuit_puede', { id: 'astolfo' }), true);
  assert.equal(op.call('pursuit_puede', { id: 'juan' }), false);
  assert.equal(op.call('pursuit_prioridad'), false);
  assert.equal(op.call('pursuit_apto', { id: 'gabri' }), true);
  assert.equal(op.call('pursuit_start', { id: 'juan', x: 0, z: 0, player: [1, 1] }), false);
  assert.equal(op.call('pursuit_start', { id: 'astolfo', x: 1.5, z: -2.5, player: [-2, 3] }), true);
  assert.deepEqual(plain(op.state.persecucion.activa), {
    id: 'astolfo', v: 7, fase: 'observar', x: 1.5, z: -2.5, t: 0, visto: false, jugador: [-2, 3],
  });
  assert.equal(op.state.persecucion.noche, 5);
  assert.equal(op.call('pursuit_start', { id: 'gabri', x: 0, z: 0, player: [0, 0] }), false, 'already active');
  assert.equal(op.call('pursuit_retirar'), 'astolfo');
  assert.equal(op.state.persecucion.activa, null);
  assert.equal(op.call('pursuit_retirar'), null);
  for (const seed of [{ dia: 4 }, { pendientes: ['isma'] }, { final: 'fin' }, { noche: false }]) {
    assert.equal(host(seed).call('pursuit_start', { id: 'astolfo', x: 0, z: 0, player: [0, 0] }), false);
  }
  assert.equal(op.call('pursuit_pendiente', { id: 'gabri' }), true);
  assert.deepEqual(plain(op.state.persecucion.pendiente), { id: 'gabri' });
  assert.equal(op.call('pursuit_pendiente', { id: 'juan' }), false);
  assert.equal(op.call('pursuit_visto'), false, 'no active chase');
  assert.equal(op.call('pursuit_migrar'), false, 'nothing to migrate');
  // colocarGuardado(): legacy v6 chases resume as 'seguir' with alerta = t.
  const legacy = host();
  legacy.state.persecucion.activa = { id: 'astolfo', v: 6, fase: 'paseo', x: 0, z: 0, t: 12.5, visto: false, jugador: [0, 1] };
  assert.equal(legacy.call('pursuit_migrar'), true);
  assert.deepEqual(plain(legacy.state.persecucion.activa), { id: 'astolfo', v: 7, fase: 'seguir', x: 0, z: 0, t: 12.5, visto: false, jugador: [0, 1], alerta: 12.5 });
  assert.equal(legacy.call('pursuit_migrar'), false);
});

test('pursuit_marcha reproduces marcha07 plans, detection and hidden timer', () => {
  const steps = [
    [0.5, [0, 2], true, undefined, 'startup'],
    [1.4, [0, 2], false, undefined, 'still startup'],
    [0.6, [0, 2], false, undefined, 'paseo begins'],
    [0.4, [0, 2], true, undefined, 'detectado -> seguir'],
    [1.0, [-2, -2], false, undefined, 'hidden 1'],
    [1.0, [-2, -2], false, undefined, 'hidden 2'],
    [1.0, [-2, -2], false, undefined, 'hidden 3 -> retirar'],
  ];
  const op = host();
  assert.equal(op.call('pursuit_start', { id: 'astolfo', x: 0.4, z: 2.9, player: [0, 2] }), true);
  const direct = load(op.state);
  let sawSeguir = false, sawPaseo = false, sawRetirar = false;
  for (const [dt, player, tramoOk, mirar, label] of steps) {
    const args = { dt, player, tramo: tramoOk };
    if (mirar !== undefined) args.mirar = mirar;
    const result = op.call('pursuit_marcha', args);
    const a = direct.persecucion.activa;
    const expectedMirar = a.fase !== 'seguir' || (player[0] < -1.65 && player[1] < -1.45);
    const effective = mirar === undefined ? expectedMirar : mirar;
    const distancia = Math.hypot(a.x - player[0], a.z - player[1]);
    const detectado = effective && distancia < 5.5 && tramoOk;
    a.jugador = [player[0], player[1]];
    const plan = marcha07(a, dt, player, detectado);
    assert.deepEqual(plain(result), plain({ plan, mirar: effective, detectado, distancia }), label);
    assert.deepEqual(plain(op.state.persecucion.activa), plain(direct.persecucion.activa), label + ' activa');
    sawSeguir ||= op.state.persecucion.activa.fase === 'seguir';
    sawPaseo ||= op.state.persecucion.activa.fase === 'paseo';
    sawRetirar ||= plan.retirar === true;
    if (plan.retirar) break;
  }
  assert.ok(sawPaseo && sawSeguir && sawRetirar, 'covered paseo, seguir and retirar');
  assert.equal(op.call('pursuit_retirar'), 'astolfo');
  assert.equal(op.state.persecucion.activa, null, 'retirar stops the active chase');
  assert.equal(op.call('pursuit_marcha', { dt: 0.1, player: [0, 0], tramo: false }), null, 'no active chase after retiring');
});

test('pursuit_marcha explicit mirar overrides the original expression', () => {
  const op = host();
  op.call('pursuit_start', { id: 'astolfo', x: 0, z: 3, player: [0, 2] });
  const result = op.call('pursuit_marcha', { dt: 3, player: [0, 3.5], tramo: true, mirar: false });
  assert.equal(result.mirar, false);
  assert.equal(result.detectado, false);
  assert.deepEqual(plain(result.plan), { meta: [0, -3.55], velocidad: 0.79 }, 'paseo plan, not seguir');
  assert.equal(op.state.persecucion.activa.fase, 'paseo');
  const walk = op.call('pursuit_marcha', { dt: 0.1, player: [0, 3.5], tramo: false, mirar: false });
  assert.ok(walk.plan.meta !== undefined);
  const hidden = op.call('pursuit_marcha', { dt: 0.1, player: [-2, -2], tramo: false });
  assert.equal(hidden.mirar, true, 'looking at the hideout counts as mirar while paseo');
  assert.equal(hidden.detectado, false, 'tramo false keeps it hidden');
});

test('grid encoding, base64 bits and path helpers match direct ruta/tramo', () => {
  const rects = [[-2.4, 0.2, 1.9, 0.35], [1.2, 2.6, 0.5, 1.2], [3.4, -1.4, 0.45, 1.6], [-4.2, -3.1, 1.1, 0.5]];
  const analytic = (x, z) => rects.some(([cx, cz, hw, hd]) => Math.abs(cx - x) < hw && Math.abs(cz - z) < hd);
  const grid = encodeGrid(analytic);
  assert.deepEqual(Object.keys(grid).sort(), ['bits', 'n', 'origin', 'step']);
  assert.equal(grid.origin, GRID.origin);
  assert.equal(grid.step, GRID.step);
  assert.equal(grid.n, GRID.n);
  assert.equal(Buffer.from(grid.bits, 'base64').length, Math.ceil((GRID.n * GRID.n) / 8));
  const lookup = gridPredicate(grid);
  for (let i = 0; i < GRID.n; i += 3) {
    for (let j = 0; j < GRID.n; j += 3) {
      const x = GRID.origin + (i + 0.5) * GRID.step, z = GRID.origin + (j + 0.5) * GRID.step;
      assert.equal(lookup(x, z), Math.abs(x) > 5.79 || Math.abs(z) > 5.72 || analytic(x, z), `cell ${i},${j}`);
    }
  }
  assert.equal(gridBlocked({ ...grid, cells: Buffer.from(grid.bits, 'base64') }, -2.4, 0.2), true);
  assert.equal(gridBlocked({ ...grid, cells: Buffer.from(grid.bits, 'base64') }, 0, 1.2), false);
  assert.equal(gridBlocked({ ...grid, cells: Buffer.from(grid.bits, 'base64') }, 99, 0), true);
  const op = host();
  const pairs = [
    [[-4.8, -1.2], [4.2, 3.9]], [[0, -3.4], [0, 3.6]], [[2.6, 0.9], [-2.6, -1.1]],
    [[-5, 4.9], [5, -4.9]], [[0.2, 0.2], [0.2, 0.2]], [[5.5, 5.5], [0, 0]], [[-2.4, 0.2], [4, 4]],
  ];
  for (const [a, b] of pairs) {
    const viaOp = op.call('pursuit_ruta', { desde: a, hasta: b, grid });
    assert.deepEqual(plain(viaOp), plain(ruta(a, b, lookup)), `ruta ${JSON.stringify([a, b])}`);
    assert.deepEqual(plain(viaOp), plain(ruta(a, b, obstaculo(grid))));
    for (const [c, d] of [[a, b], [[0, 0], [0, 0.3]], [[-2.4, -0.1], [2.4, 0.5]], [[-3, 2.8], [3, 2.8]]]) {
      assert.equal(op.call('pursuit_tramo', { a: c, b: d, grid }), tramo(c, d, lookup));
    }
  }
  const path = op.call('pursuit_ruta', { desde: [-4.8, -1.2], hasta: [4.2, 3.9], grid });
  assert.ok(path.length > 1, 'ruta follows a cell chain');
  assert.ok(Math.hypot(path[0][0] + 4.8, path[0][1] + 1.2) < 0.4, 'first cell is next to the origin');
  assert.deepEqual(path.at(-1), [4.2, 3.9]);
  // A thick wall with free ends forces a detour; the straight tramo is blocked.
  const wall = (x, z) => Math.abs(x) < 2.2 && z > -0.25 && z < 0.25;
  const wallGrid = encodeGrid(wall);
  const wallLookup = gridPredicate(wallGrid);
  assert.equal(op.call('pursuit_tramo', { a: [0, -1], b: [0, 1], grid: wallGrid }), false);
  assert.equal(op.call('pursuit_tramo', { a: [4, -1], b: [4, 1], grid: wallGrid }), true);
  const detour = op.call('pursuit_ruta', { desde: [0, -1.2], hasta: [0, 1.2], grid: wallGrid });
  assert.ok(detour.length > 4, 'detour around wall');
  assert.ok(detour.some(([x]) => Math.abs(x) >= 2.2), 'path goes around the wall end');
  assert.deepEqual(plain(detour), plain(ruta([0, -1.2], [0, 1.2], wallLookup)), 'grid route deterministic');
  // Malformed grids are rejected before any rule runs.
  for (const bad of [{}, { origin: 0, step: 0, n: 4, bits: '' }, { origin: 0, step: 1, n: 3, bits: 'AA==' },
    { origin: 0, step: 1, n: 3, bits: 'not base64!' }, { origin: 0, step: 1, n: 3, bits: 'AAAA', extra: 1 },
    { origin: 0, step: 1, n: 2, bits: 'AAAA' }]) {
    assert.throws(() => op.call('pursuit_ruta', { desde: [0, 0], hasta: [1, 1], grid: bad }));
  }
});

test('carga, disparo and the record of the fallen resident match the original rules', () => {
  const seed = { revolver: true, municion: 2, casa: ['astolfo'], estados: { astolfo: 'alojado' } };
  const op = host(seed);
  assert.equal(op.call('pursuit_carga_start'), false, 'no active chase');
  assert.equal(op.call('pursuit_carga_step', { dt: 1 }), null);
  assert.equal(op.call('pursuit_start', { id: 'astolfo', x: 1.2, z: -0.6, player: [0, 2] }), true);
  assert.equal(op.call('pursuit_shot', { id: 'astolfo' }), false, 'not loaded');
  assert.equal(op.call('pursuit_carga_start'), true, 'v7 load starts');
  assert.equal(op.call('pursuit_carga_start'), false, 'already loading');
  assert.deepEqual(plain(op.state.persecucion.activa.carga), { total: 1.15, falta: 1.15, caera: false });
  const direct = load(op.state);
  assert.equal(iniciarCarga(direct), false, 'direct: already loading');
  assert.equal(avanzarCarga(direct, 0.5), null);
  assert.equal(op.call('pursuit_carga_step', { dt: 0.5 }), null);
  assert.deepEqual(plain(op.state.persecucion.activa), plain(direct.persecucion.activa), 'load progress parity');
  assert.equal(avanzarCarga(direct, 0.7), 'lista');
  assert.equal(op.call('pursuit_carga_step', { dt: 0.7 }), 'lista');
  assert.deepEqual(plain(op.state.persecucion.activa), plain(direct.persecucion.activa), 'loaded parity');
  assert.equal(op.state.persecucion.activa.lista, true);
  assert.equal(op.call('pursuit_carga_step', { dt: 0.1 }), null, 'no load in progress');
  assert.equal(op.call('pursuit_shot', { id: 'gabri' }), false, 'wrong id');
  // Directly compare disparar() on the same activa object.
  direct.persecucion.activa = plain(op.state.persecucion.activa);
  assert.equal(disparar(direct, 'astolfo'), true);
  assert.equal(op.call('pursuit_shot', { id: 'astolfo' }), true);
  assert.deepEqual(plain({ municion: op.state.municion, activa: op.state.persecucion.activa, casa: op.state.casa,
    muertes: op.state.muertes, bolsa: op.state.bolsa }),
  plain({ municion: direct.municion, activa: direct.persecucion.activa, casa: direct.casa,
    muertes: direct.muertes, bolsa: direct.bolsa }));
  assert.equal(op.state.municion, 1);
  assert.equal(op.state.persecucion.activa, null);
  assert.equal(op.state.casa.includes('astolfo'), false);
  const death = op.state.muertes.at(-1);
  assert.equal(death.id, 'astolfo');
  assert.equal(death.causa, 'persecucion');
  assert.deepEqual(death.suelo, [1.2, -0.6]);
  assert.equal(op.state.bolsa.suelo[0], 1.2);
  assert.equal(op.call('pursuit_shot', { id: 'astolfo' }), false, 'no active chase');
  // Recoger el revólver: solo durante una persecución activa y una sola vez.
  assert.equal(op.call('pursuit_recoger'), false, 'already held');
  const empty = host({ revolver: false, casa: ['astolfo'], estados: { astolfo: 'alojado' } });
  assert.equal(empty.call('pursuit_recoger'), false, 'no chase');
  empty.call('pursuit_start', { id: 'astolfo', x: 1, z: 1, player: [0, 0] });
  assert.equal(empty.call('pursuit_recoger'), true);
  assert.equal(empty.state.revolver, true);
  assert.equal(empty.call('pursuit_recoger'), false);
  // Munición vacía: no se puede cargar ni disparar.
  const dry = host({ revolver: true, municion: 0, casa: ['astolfo'], estados: { astolfo: 'alojado' } });
  dry.call('pursuit_start', { id: 'astolfo', x: 1, z: 1, player: [0, 0] });
  assert.equal(dry.call('pursuit_carga_start'), false);
});

test('contacto07 night deaths, gabri encounter and the after-chase flags', () => {
  const op = host({ casa: ['astolfo'], estados: { astolfo: 'alojado' } });
  op.call('pursuit_start', { id: 'astolfo', x: 1.2, z: 0.4, player: [1.2, 0.9] });
  assert.equal(op.call('pursuit_contact', { dist: 0.9, despejado: true }), null, 'out of reach');
  assert.equal(op.call('pursuit_contact', { dist: 0.3, despejado: false }), null, 'not clear');
  assert.equal(op.call('pursuit_mover', { x: 1.4, z: 0.4 }), true);
  assert.equal(op.call('pursuit_reiniciar_punto'), false, 'only resets a paseo');
  const hit = op.call('pursuit_contact', { dist: 0.3, despejado: true });
  assert.equal(hit.id, 'astolfo');
  assert.equal(op.state.persecucion.activa, null);
  assert.equal(op.state.final, 'cinematica07');
  assert.equal(op.state.finPersecucion, true);
  assert.deepEqual(plain(op.state.terror07.muerte), { dia: 5, clave: 'astolfo-noche' });
  assert.equal(op.state.casa.includes('astolfo'), true, 'registrarMuerteNocturna07 leaves casa untouched');
  const direct = load({ casa: ['astolfo'], estados: { astolfo: 'alojado' } });
  direct.persecucion.activa = { id: 'astolfo', v: 7, fase: 'seguir', x: 1.4, z: 0.4, t: 3, visto: false, jugador: [1.2, 0.9] };
  assert.equal(contacto07(direct, 0.3, true).id, 'astolfo');
  assert.deepEqual(plain({ final: op.state.final, finPersecucion: op.state.finPersecucion, muerte: op.state.terror07.muerte, casa: op.state.casa }),
    plain({ final: direct.final, finPersecucion: direct.finPersecucion, muerte: direct.terror07.muerte, casa: direct.casa }));

  const gabri = host({ casa: ['gabri'], estados: { gabri: 'alojado' } });
  gabri.call('pursuit_start', { id: 'gabri', x: 2.0, z: 1.0, player: [2.0, 1.5] });
  gabri.call('pursuit_visto');
  assert.equal(gabri.state.persecucion.activa.visto, true);
  assert.equal(gabri.call('pursuit_contact', { dist: 0.4, despejado: true, player: [2.0, 1.5] }).id, 'gabri');
  assert.equal(gabri.state.persecucion.activa, null);
  assert.equal(gabri.state.final ?? null, null, 'gabri does not kill');
  assert.deepEqual(plain(gabri.state.terror07.gabri), { dia: 5, x: 2.0, z: 1.0 });
  assert.deepEqual(gabri.state.terror07.jugador, [2.0, 1.5]);
  assert.equal(gabri.state.terror07.banoDesde, 6, 'clogged bath starts next morning');
  assert.equal(gabri.state.terror07.banoHasta, 7);
  assert.equal(gabri.call('pursuit_prioridad'), true, 'gabri blocks further chases');
  assert.equal(gabri.call('terror_jugador', { player: [4, 5] }), true);
  assert.deepEqual(gabri.state.terror07.jugador, [4, 5]);
  assert.equal(gabri.call('terror_fin_gabri'), true);
  assert.equal(gabri.state.terror07.gabri, null);
  assert.equal(gabri.state.terror07.jugador, null);
  assert.equal(gabri.call('terror_fin_gabri'), false);
  assert.equal(gabri.call('terror_jugador', { player: [4, 5] }), false, 'no gabri scene');
  // Baño atascado: ventana de días y reparación de Isma.
  assert.equal(gabri.call('terror_bano'), false, 'day 5 before the clog');
  gabri.state.dia = 6;
  gabri.state.noche = true;
  assert.equal(gabri.call('terror_bano'), true);
  gabri.state.dia = 8;
  assert.equal(gabri.call('terror_bano'), false);
  gabri.state.dia = 6;
  gabri.state.casa = ['isma']; gabri.state.estados.isma = 'alojado';
  assert.equal(gabri.state.repararBano07(), true);
  assert.equal(gabri.call('terror_bano'), false);
});

test('terror preparation, ending, screen, gabri script and texts', () => {
  const giro = host({ final: 'giro', decision: 'conservar',
    persecucion: { noche: 0, reloj: 0, diaReloj: 0, pendiente: null, activa: { id: 'astolfo' } } });
  assert.equal(giro.call('terror_pantalla'), null, 'no screen before fin');
  const script = giro.call('terror_preparar');
  assert.equal(script.id, 'astolfo');
  assert.equal(script.titulo, 'GAME OVER — ELEGISTE A LA PERSONA EQUIVOCADA');
  assert.equal(script.duracion, guionesMuerte07['astolfo-ultimatum'].duracion);
  assert.equal(giro.state.final, 'cinematica07');
  assert.equal(giro.state.persecucion.activa, null, 'prepararMuerte07 clears an active chase');
  const direct = load({ final: 'giro', decision: 'conservar',
    persecucion: { noche: 0, reloj: 0, diaReloj: 0, pendiente: null, activa: { id: 'astolfo' } } });
  assert.deepEqual(plain(script), plain(prepararMuerte07(direct)));
  assert.deepEqual(plain(giro.state.terror07.muerte), plain(direct.terror07.muerte));
  assert.equal(giro.state.final, direct.final, 'giro final');
  assert.equal(giro.call('terror_terminar'), true);
  assert.equal(giro.state.final, 'fin');
  assert.equal(giro.call('terror_terminar'), false);
  const screen = giro.call('terror_pantalla');
  assert.equal(terminarMuerte07(direct), true);
  assert.equal(direct.final, 'fin');
  assert.deepEqual(plain(screen), plain(pantallaMuerte07(direct)));
  assert.equal(screen.id, script.id);

  assert.equal(host({ final: 'giro', decision: 'astolfo' }).call('terror_preparar'), null, 'right choice, no script');

  const drink = host({ final: 'fin', capitulo063: { muerte: 'intoxicacion', numero: 2 } });
  const intoxicacion = drink.call('terror_preparar');
  assert.equal(intoxicacion.id, 'intoxicacion');
  assert.equal(intoxicacion.titulo, 'GAME OVER — INTOXICACIÓN');
  assert.deepEqual(intoxicacion.lineas, []);
  assert.deepEqual(intoxicacion.pistas, []);
  assert.equal(intoxicacion.duracion, 16);
  assert.equal(drink.state.final, 'cinematica07');
  assert.equal(drink.call('terror_terminar'), true);
  assert.equal(drink.call('terror_pantalla').detalle,
    'El cuerpo no resistió dos días seguidos bebiendo hasta perder el conocimiento.');
  assert.equal(host({ final: 'fin' }).call('terror_preparar'), null);

  const texts = host().call('terror_textos');
  assert.equal(texts.olor_bano, olorBano07);
  assert.equal(texts.gabri_titulo, 'En casa / Noche 5');
  assert.deepEqual(plain(texts.gabri_lineas), plain(gabriAtasco07));
  assert.deepEqual(plain(texts.nombres), plain(nombresTerror07));
  assert.equal(texts.nombres.protagonista, 'Tú');
});

test('op table is closed over JSON-safe arguments', () => {
  const table = pursuitOperations(() => load());
  const names = table.map(entry => entry[0]);
  assert.equal(new Set(names).size, names.length);
  for (const name of ['pursuit_turno', 'pursuit_marcha', 'pursuit_ruta', 'pursuit_tramo', 'pursuit_start',
    'pursuit_retirar', 'pursuit_carga_start', 'pursuit_carga_step', 'pursuit_shot', 'pursuit_contact',
    'pursuit_prioridad', 'pursuit_puede', 'terror_preparar', 'terror_terminar', 'terror_pantalla',
    'terror_fin_gabri', 'terror_bano', 'pursuit_apto', 'pursuit_recoger', 'pursuit_pendiente',
    'pursuit_mover', 'pursuit_visto', 'pursuit_reiniciar_punto', 'terror_jugador', 'terror_textos']) {
    assert.ok(names.includes(name), name);
  }
  for (const entry of table) {
    assert.equal(entry.length, 4);
    assert.ok(entry[1] && typeof entry[1] === 'object' && typeof entry[2] === 'function' && entry[3]);
    for (const check of [...Object.values(entry[1]), ...Object.values(entry[3])]) assert.equal(typeof check, 'function');
  }
  assert.equal(puedeAcechar07(load(), 'astolfo'), true);
  assert.equal(prioridadAcecho07(load()), false);
});
