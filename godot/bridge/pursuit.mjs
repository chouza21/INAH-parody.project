// Native bridge for the original v0.8 pursuit (acecho061) and death-cinematic (terror07) rules.
// The rules themselves stay in src/persecucion061.mjs and src/terror07.mjs: this module only
// validates JSON arguments, supplies the live partida and returns plain JSON results.
//
// Registration (see godot/bridge/README.md, section "Pursuit / terror operations"):
//
//   import { pursuitOperations } from './pursuit.mjs';
//   ...
//   for (const [name, fields, run, optional] of pursuitOperations(() => state)) {
//     operations.set(name, [fields, run, optional]);
//   }
//
// `getState` must return the worker's *current* partida, because engine.mjs replaces it on
// `load`/`reset`/`retry_day`. Every op returns a JSON-serialisable result; the reply envelope
// already carries the whole save state.
//
// Walking collision (`libre(x,z)` in acecho061.js):
//   libre(x,z) = Math.abs(x) > 5.79 || Math.abs(z) > 5.72 || blocked(x,z)
// The bounds test is part of the original view and lives here. `blocked` is dynamic in the
// browser (models.hits + block + door.hits), so Godot evaluates its own native collision
// (house solids with renovation, fridge door, resident footprints) into a compact bit grid and
// sends it with every path query. Format (see GRID / encodeGrid):
//   { origin: -5.8, step: 0.1, n: 116, bits: base64 }
// Cell (i,j) covers [origin+i*step, origin+(i+1)*step) on x and z; index = j*n + i (row-major,
// z rows); bit = (byte[index>>3] >> (index&7)) & 1, LSB first; 1 means blocked. Points outside
// the grid are blocked. Cell centres are sampled at origin+(i+.5)*step, so the bridge predicate
// equals the caller's predicate up to half a cell (0.05 m).
import {
  turno07, ruta, tramo, marcha07, iniciarCarga, avanzarCarga, disparar, contacto07,
  prioridadAcecho07, puedeAcechar07,
} from '../../src/persecucion061.mjs';
import {
  prepararMuerte07, terminarMuerte07, pantallaMuerte07, gabriAtasco07, olorBano07,
} from '../../src/terror07.mjs';

export const GRID = Object.freeze({ origin: -5.8, step: 0.1, n: 116 });

// Mirror of `nombres` in src/terrorVista07.js (not exported there).
export const nombresTerror07 = Object.freeze({
  protagonista: 'Tú', astolfo: 'Astolfo', pablo: 'Pablo', isma: 'Isma', switchboy: 'Switchboy',
});

export function encodeGrid(blocked, { origin = GRID.origin, step = GRID.step, n = GRID.n } = {}) {
  const bytes = new Uint8Array(Math.ceil((n * n) / 8));
  for (let j = 0; j < n; j++) {
    for (let i = 0; i < n; i++) {
      if (blocked(origin + (i + 0.5) * step, origin + (j + 0.5) * step)) {
        const index = j * n + i;
        bytes[index >> 3] |= 1 << (index & 7);
      }
    }
  }
  return { origin, step, n, bits: Buffer.from(bytes).toString('base64') };
}

// The exact blocked cell test for a validated grid description.
export function gridBlocked(grid, x, z) {
  const i = Math.floor((x - grid.origin) / grid.step);
  const j = Math.floor((z - grid.origin) / grid.step);
  if (!(i >= 0 && j >= 0 && i < grid.n && j < grid.n)) return true;
  const index = j * grid.n + i;
  return ((grid.cells[index >> 3] >> (index & 7)) & 1) === 1;
}

// Compile a validated grid record into the `bloqueado` callback used by ruta/tramo.
export function obstaculo(grid) {
  const cells = Buffer.from(grid.bits, 'base64');
  const compiled = { origin: grid.origin, step: grid.step, n: grid.n, cells };
  return (x, z) => Math.abs(x) > 5.79 || Math.abs(z) > 5.72 || gridBlocked(compiled, x, z);
}

const finite = value => typeof value === 'number' && Number.isFinite(value);
const nonNegative = value => finite(value) && value >= 0;
const bool = value => typeof value === 'boolean';
const text = value => typeof value === 'string';
const record = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const pair = value => Array.isArray(value) && value.length === 2 && value.every(finite);
const list = predicate => value => Array.isArray(value) && value.every(predicate);
const gridSpec = value => record(value) && finite(value.origin) && finite(value.step) && value.step > 0 &&
  Number.isSafeInteger(value.n) && value.n > 0 && value.n <= 2048 && text(value.bits) &&
  value.bits.length <= 4 * Math.ceil((value.n * value.n) / 8) + 4 &&
  /^[A-Za-z0-9+/]*={0,2}$/.test(value.bits) &&
  Buffer.from(value.bits, 'base64').length === Math.ceil((value.n * value.n) / 8) &&
  Object.keys(value).every(key => key in { origin: 1, step: 1, n: 1, bits: 1 });
const probability = value => finite(value) && value >= 0 && value < 1;
const rngList = list(probability);

function rngFrom(values) {
  if (values === undefined) return Math.random;
  let index = 0;
  return () => {
    if (index >= values.length) throw Error('Deterministic rng sequence exhausted');
    return values[index++];
  };
}

// Returns the op-table entries in engine.mjs `operations` shape: [name, fields, run, optional].
export function pursuitOperations(getState) {
  const state = () => getState();
  const ops = [];
  const add = (name, fields, run, optional = {}) => ops.push([name, fields, run, optional]);

  // --- chase evaluation (persecucion061.mjs) -----------------------------------------------
  add('pursuit_turno',
    { dt: nonNegative, visible: list(text) },
    args => turno07(state(), args.dt, rngFrom(args.rng), id => args.visible.includes(id)),
    { rng: rngList });

  add('pursuit_marcha',
    { dt: nonNegative, player: pair, tramo: bool },
    args => {
      const s = state();
      const a = s.persecucion.activa;
      if (!a) return null;
      const [px, pz] = args.player;
      // acecho061.paso(): mirar = fase !== 'seguir' || (player.x < -1.65 && player.z < -1.45)
      const mirar = args.mirar === undefined ? (a.fase !== 'seguir' || (px < -1.65 && pz < -1.45)) : args.mirar;
      const distancia = Math.hypot(a.x - px, a.z - pz);
      const detectado = mirar && distancia < 5.5 && args.tramo;
      a.jugador = [px, pz];
      const plan = marcha07(a, args.dt, [px, pz], detectado);
      return { plan, mirar, detectado, distancia };
    },
    { mirar: bool });

  add('pursuit_ruta', { desde: pair, hasta: pair, grid: gridSpec },
    args => ruta(args.desde, args.hasta, obstaculo(args.grid)));

  add('pursuit_tramo', { a: pair, b: pair, grid: gridSpec },
    args => tramo(args.a, args.b, obstaculo(args.grid)));

  add('pursuit_prioridad', {}, () => prioridadAcecho07(state()));

  add('pursuit_puede', { id: text }, args => puedeAcechar07(state(), args.id));

  add('pursuit_apto', { id: text }, args => state().apto(args.id));

  // Estado de la persecución (mutaciones de la vista original, guardadas en la partida).
  add('pursuit_start',
    { id: text, x: finite, z: finite, player: pair },
    args => {
      const s = state();
      // Original acecho061.empezar() guard before recording the chase.
      if (s.persecucion.activa || s.final || !s.noche || s.dia < 5 ||
          prioridadAcecho07(s) || !puedeAcechar07(s, args.id)) return false;
      s.persecucion.activa = { id: args.id, v: 7, fase: 'observar', x: args.x, z: args.z, t: 0, visto: false,
        jugador: [args.player[0], args.player[1]] };
      s.persecucion.noche = s.dia;
      return true;
    });

  add('pursuit_pendiente', { id: text }, args => {
    const s = state();
    if (!puedeAcechar07(s, args.id)) return false;
    s.persecucion.pendiente = { id: args.id };
    return true;
  });

  add('pursuit_retirar', {}, () => {
    const p = state().persecucion;
    const previous = p.activa ? p.activa.id : null;
    p.activa = null;
    return previous;
  });

  add('pursuit_mover', { x: finite, z: finite }, args => {
    const a = state().persecucion.activa;
    if (!a) return false;
    a.x = args.x;
    a.z = args.z;
    return true;
  });

  add('pursuit_reiniciar_punto', {}, () => {
    const a = state().persecucion.activa;
    if (!a || a.fase !== 'paseo') return false;
    a.punto = 0;
    return true;
  });

  // colocarGuardado(): a chase saved by an older build is resumed as 'seguir'.
  add('pursuit_migrar', {}, () => {
    const a = state().persecucion.activa;
    if (!a || a.v === 7) return false;
    Object.assign(a, { v: 7, fase: 'seguir', alerta: a.t });
    return true;
  });

  add('pursuit_visto', {}, () => {
    const a = state().persecucion.activa;
    if (!a) return false;
    a.visto = true;
    return true;
  });

  add('pursuit_recoger', {}, () => {
    const s = state();
    if (!s.persecucion.activa || s.revolver) return false;
    s.revolver = true;
    return true;
  });

  add('pursuit_carga_start', {}, args => iniciarCarga(state(), rngFrom(args.rng)), { rng: rngList });

  add('pursuit_carga_step', { dt: nonNegative }, args => avanzarCarga(state(), args.dt));

  add('pursuit_shot', { id: text }, args => disparar(state(), args.id));

  add('pursuit_contact', { dist: nonNegative, despejado: bool }, args => {
    const s = state();
    const hit = contacto07(s, args.dist, args.despejado);
    // acecho061.paso(): if (s.terror07.gabri) s.terror07.jugador = b;
    if (hit && s.terror07.gabri && args.player !== undefined) {
      s.terror07.jugador = [args.player[0], args.player[1]];
    }
    return hit;
  }, { player: pair });

  // --- death scripts and aftershave (terror07.mjs) -----------------------------------------
  add('terror_preparar', {}, () => prepararMuerte07(state()));

  add('terror_terminar', {}, () => terminarMuerte07(state()));

  add('terror_pantalla', {}, () => pantallaMuerte07(state()));

  add('terror_fin_gabri', {}, () => state().finGabri07());

  add('terror_bano', {}, () => state().bano07());

  add('terror_jugador', { player: pair }, args => {
    const s = state();
    if (!s.terror07.gabri) return false;
    s.terror07.jugador = [args.player[0], args.player[1]];
    return true;
  });

  add('terror_textos', {}, () => {
    const s = state();
    return {
      nombres: nombresTerror07,
      olor_bano: olorBano07,
      gabri_titulo: `En casa / Noche ${s.dia}`,
      gabri_lineas: gabriAtasco07.map(({ id, text: line }) => ({ id, text: line })),
    };
  });

  return ops;
}
