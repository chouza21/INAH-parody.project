import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { registerHooks } from 'node:module';
import { test } from 'node:test';

import * as audio from '../bridge/audio.mjs';
import { componer07, frecuencia07, temaOriginal07 } from '../../src/sonido07.js';
import { componerViego08, temaOriginalViego08 } from '../../src/sonidoViego08.js';

const root = new URL('../../', import.meta.url);

// src/sonido.js imports the Three.js house builder only for tile(); stub that edge like audio.test.mjs.
const hooks = registerHooks({
  resolve(spec, ctx, next) {
    if (spec === './arquitectura.js') {
      return { shortCircuit: true, url: 'data:text/javascript,export const tile=()=>true' };
    }
    return next(spec, ctx);
  },
});
const { AudioCasa } = await import('../../src/sonido.js');
hooks.deregister();

const normalize = args => [0, 1, 2, 3, 4, 5].map(i => args[i] ?? 0);

function captureFx(key) {
  const events = [];
  const casa = Object.create(AudioCasa.prototype);
  casa.ctx = {};
  casa.source = (...args) => events.push(normalize(args));
  casa.fx(key);
  return events;
}

function captureLlamar() {
  const events = [];
  const casa = Object.create(AudioCasa.prototype);
  casa.ctx = {};
  casa.pan = {};
  casa.source = (...args) => events.push(normalize(args));
  casa.llamar();
  return events;
}

// Pull one top-level function out of an original module without evaluating the whole browser graph.
function originalFunction(file, name) {
  const source = readFileSync(new URL(file, root), 'utf8');
  const start = source.indexOf(`function ${name}(`);
  assert.notEqual(start, -1, `${name} exists in ${file}`);
  let depth = 0, quote = null, escape = false, began = false, end = -1;
  for (let i = source.indexOf('{', start); i < source.length; i++) {
    const ch = source[i];
    if (quote) {
      if (escape) escape = false;
      else if (ch === '\\') escape = true;
      else if (ch === quote) quote = null;
      continue;
    }
    if (ch === '"' || ch === "'" || ch === '`') { quote = ch; continue; }
    if (ch === '{') { depth++; began = true; }
    else if (ch === '}') { depth--; if (began && depth === 0) { end = i + 1; break; } }
  }
  assert.notEqual(end, -1, `${name} body ends in ${file}`);
  return new Function(`return (${source.slice(start, end)})`)();
}

function captureEffect(clave) {
  const events = [];
  const sound = { ctx: {}, bus: {}, source: (...args) => events.push(normalize(args)) };
  originalFunction('src/terrorVista07.js', 'efecto')(sound, clave);
  return events;
}

function captureRuido(tipo, x, z, player) {
  const events = [];
  const sound = {
    ctx: { createStereoPanner: () => ({ pan: { value: 0 }, connect() {} }) },
    bus: {},
    source: (...args) => events.push(normalize(args.slice(0, 6))),
  };
  originalFunction('src/anomaliasVista07.js', 'ruido')(sound, player, x, z, tipo);
  return events;
}

const close = (a, b, label) => {
  assert.equal(a.length, b.length, `${label}: event count`);
  for (let i = 0; i < a.length; i++) {
    assert.equal(a[i].length, b[i].length, `${label}[${i}]: event shape`);
    for (let j = 0; j < a[i].length; j++) {
      assert(Math.abs(a[i][j] - b[i][j]) < 1e-12, `${label}[${i}][${j}]: ${a[i][j]} vs ${b[i][j]}`);
    }
  }
};

test('theme("persecucion07") is the exact s16le encoding of the original componer07 PCM', () => {
  const direct = componer07('persecucion07');
  assert.equal(frecuencia07, 22050);
  const reply = audio.theme('persecucion07');
  assert.equal(reply.id, 'persecucion07');
  assert.equal(reply.rate, 22050);
  assert.equal(reply.format, 's16le');
  const bytes = Buffer.from(reply.base64, 'base64');
  assert.equal(bytes.length, direct.length * 2);
  assert.equal(bytes.length, 312404 * 2);
  const decoded = new Int16Array(bytes.buffer, bytes.byteOffset, bytes.length / 2);
  let peak = 0, energy = 0;
  for (let i = 0; i < direct.length; i++) {
    const expected = Math.round(Math.max(-1, Math.min(1, direct[i])) * 32767) || 0;
    assert.equal(decoded[i], expected, `sample ${i}`);
    peak = Math.max(peak, Math.abs(decoded[i]));
    energy += decoded[i] * decoded[i];
  }
  assert(peak > 1000 && energy / direct.length > 1e6, 'theme is audible, not silence');
  // The bridge memoizes and returns the same payload on repeat calls.
  assert.equal(audio.theme('persecucion07').base64, reply.base64);
});

test('all seven original themes have the original length; unknown and mp3-only ids return null', () => {
  const lengths = { 'persecucion07': 312404, 'muerte07-astolfo': 423360, 'muerte07-pablo': 520380,
    'muerte07-switchboy': 388080, 'muerte07-isma': 463050, 'viego': 546840,
    'viegoRomantico': 138695 };
  for (const [id, samples] of Object.entries(lengths)) {
    assert.equal(temaOriginal07(id) || temaOriginalViego08(id), true, id);
    const pcm = temaOriginalViego08(id) ? componerViego08(id) : componer07(id);
    assert.equal(pcm.length, samples, id);
    const reply = audio.theme(id);
    assert.equal(reply.id, id);
    assert.equal(reply.rate, 22050);
    assert.equal(reply.format, 's16le');
    assert.equal(Buffer.from(reply.base64, 'base64').length, samples * 2, id);
  }
  for (const id of [null, undefined, '', 'noche', 'persecucion', 'dia', 'juan', 'no-existe', 7]) {
    assert.equal(audio.theme(id), null, String(id));
  }
  for (const id of audio.UNAVAILABLE_SCORE_IDS) assert.equal(audio.theme(id), null, id);
});

test('viego and viegoRomantico match src/sonidoViego08.js sample for sample', () => {
  for (const id of ['viego', 'viegoRomantico']) {
    assert.equal(temaOriginalViego08(id), true);
    const direct = componerViego08(id);
    const reply = audio.theme(id);
    const bytes = Buffer.from(reply.base64, 'base64');
    assert.equal(bytes.length, direct.length * 2, id);
    const decoded = new Int16Array(bytes.buffer, bytes.byteOffset, bytes.length / 2);
    let peak = 0, energy = 0;
    for (let i = 0; i < direct.length; i++) {
      const expected = Math.round(Math.max(-1, Math.min(1, direct[i])) * 32767) || 0;
      assert.equal(decoded[i], expected, `${id} sample ${i}`);
      peak = Math.max(peak, Math.abs(decoded[i]));
      energy += decoded[i] * decoded[i];
    }
    assert(peak > 1000 && energy / direct.length > 1e6, `${id} is audible`);
    assert.equal(audio.theme(id).base64, reply.base64, `${id} memoized`);
  }
  assert.notEqual(audio.theme('viego').base64, audio.theme('viegoRomantico').base64);
  assert.equal(audio.themeLevel('viego'), 0.24);
  assert.equal(audio.themeLevel('viegoRomantico'), 0.28);
  assert.equal(audio.themeLevel('persecucion07'), 0.39);
  assert.equal(audio.themeLevel('dia'), 0.32);
  assert.equal(audio.themeLevel('no-existe'), null);
});

test('fx recipes reproduce every AudioCasa.fx branch and llamar() exactly', () => {
  assert.deepEqual(audio.fxNames().sort(), [...audio.FX_KEYS, ...audio.STEP_KEYS, 'knock'].sort());
  for (const key of audio.FX_KEYS) {
    const captured = captureFx(key);
    assert(captured.length > 0, `${key} emits events`);
    assert.deepEqual(audio.fx(key), captured, key);
  }
  // The generic branch is `a(key ? 142 : 91, ...)`: tile for a truthy key, wood for a falsy one.
  assert.deepEqual(audio.fx('tile'), captureFx(true), 'tile step');
  assert.deepEqual(audio.fx('wood'), captureFx(false), 'wood step');
  assert.deepEqual(audio.llamar(), captureLlamar(), 'three double knocks');
  assert.deepEqual(audio.fx('knock'), captureLlamar(), 'knock alias');
  assert.notDeepEqual(audio.fx('tile'), audio.fx('wood'));
  assert.equal(audio.fx('nope'), null);
  assert.equal(captureFx('tile').length, 2);
  // Every event is a finite six-number browser recipe with a positive duration.
  for (const key of audio.fxNames()) {
    for (const entry of audio.fx(key)) {
      assert.equal(entry.length, 6, key);
      assert(entry.every(Number.isFinite), key);
      assert(entry[4] > 0, `${key} duration`);
      assert(entry[1] > 0, `${key} gain`);
    }
  }
  // fx() returns detached copies.
  const copy = audio.fx('door');
  copy[0][1] = 999;
  assert.equal(audio.fx('door')[0][1], 0.14);
});

test('terror effect recipes match terrorVista07.js efecto() for all eleven keys', () => {
  assert.deepEqual([...audio.EFFECT_KEYS].sort(), ['atasco07', 'crujido07', 'destello08', 'impacto07',
    'interferencia07', 'pasos07', 'puerta07', 'pulso07', 'reforma07', 'reloj07', 'respiracion07'].sort());
  for (const clave of audio.EFFECT_KEYS) {
    const captured = captureEffect(clave);
    assert(captured.length > 0, `${clave} emits events`);
    assert.deepEqual(audio.effectRecipe(clave), captured, clave);
    for (const entry of audio.effectRecipe(clave)) {
      assert.equal(entry.length, 6, clave);
      assert(entry.every(Number.isFinite), clave);
    }
  }
  assert.equal(captureEffect('puerta07').length, 2);
  assert.equal(captureEffect('pasos07').length, 5);
  assert.equal(captureEffect('reloj07').length, 11);
  assert.equal(captureEffect('destello08').length, 2);
  assert.deepEqual(audio.effectRecipe('destello08'),
    [[0, 0.23, 1200, 0, 0.37, 0], [704, 0.18, 0, 0.05, 0.22, 214]]);
  assert.equal(audio.effectRecipe('puerta'), null);
  assert.equal(audio.effectRecipe(null), null);
});

test('ruido recipes match anomaliasVista07.js ruido() with positional volume', () => {
  const player = { x: 1.3, z: -0.4, yaw: 0.7 };
  const places = { eco: [5.4, -2.2], telefono: [1, 5.19], pasos: [-2.9, -3.3] };
  for (const tipo of audio.RUIDO_KEYS) {
    const [x, z] = places[tipo];
    const dist = Math.hypot(x - player.x, z - player.z);
    const volumen = 1 / (1 + dist * 0.21);
    const captured = captureRuido(tipo, x, z, player);
    const recipe = audio.ruidoRecipe(tipo);
    assert(recipe.length > 0, `${tipo} emits events`);
    // The original multiplies only the gain column by volumen.
    assert.equal(captured.length, recipe.length, tipo);
    for (let i = 0; i < recipe.length; i++) {
      const expected = [...recipe[i]];
      expected[1] = recipe[i][1] * volumen;
      close([captured[i]], [expected], tipo);
    }
    assert.deepEqual(audio.ruidoRecipe(tipo), recipe);
  }
  assert.equal(audio.ruidoRecipe('pasos')[0][1], 0.35);
  assert.equal(audio.ruidoRecipe('telefono').length, 12);
  assert.equal(audio.ruidoRecipe('nada'), null);
});

test('types() lists every portable recipe and the score ids that are not portable', () => {
  const catalog = audio.types();
  for (const key of [...audio.FX_KEYS, ...audio.STEP_KEYS, 'knock']) assert(catalog.fx.includes(key), key);
  assert(catalog.fx.includes('arrastre'), 'arrastre fx recipe exists');
  assert.deepEqual(catalog.effects, audio.EFFECT_KEYS);
  assert.deepEqual(catalog.ruido, audio.RUIDO_KEYS);
  assert.deepEqual(catalog.themes, audio.THEME_IDS);
  assert.deepEqual(catalog.local, audio.LOCAL_TRACK_IDS);
  assert(catalog.unavailable.includes('dia') && catalog.unavailable.includes('noche'));
  assert.equal(catalog.themes.length, 7);
  assert(catalog.themes.includes('viego') && catalog.themes.includes('viegoRomantico'));
});

test('local track list and native tables match local-media/ost.js and scripts/audio_casa.gd', async () => {
  const { runInNewContext } = await import('node:vm');
  const window = {};
  runInNewContext(readFileSync(new URL('local-media/ost.js', root), 'utf8'), { window });
  assert.deepEqual(audio.LOCAL_TRACK_IDS, [...window.temasCasa]);
  for (const id of audio.LOCAL_TRACK_IDS) {
    assert(FileSyncExists(`local-media/musica/${id}.mp3`), `local-media/musica/${id}.mp3 exists`);
  }
  const gd = readFileSync(new URL('godot/scripts/audio_casa.gd', root), 'utf8');
  const list = name => {
    const start = gd.indexOf(`const ${name} := [`);
    assert.notEqual(start, -1, `${name} exists in audio_casa.gd`);
    const end = gd.indexOf(']', start);
    return [...gd.slice(start, end).matchAll(/"([^"]+)"/g)].map(match => match[1]);
  };
  assert.deepEqual(list('LOCAL_TRACK_IDS'), audio.LOCAL_TRACK_IDS);
  assert.deepEqual(list('THEME_IDS'), audio.THEME_IDS);
  assert.deepEqual(list('EFFECT_KEYS'), audio.EFFECT_KEYS);
  assert.deepEqual(list('FX_KEYS'), audio.FX_KEYS);
  assert.deepEqual(list('RUIDO_KEYS'), audio.RUIDO_KEYS);
  assert(gd.includes('"destello08": [[0, 0.23, 1200, 0, 0.37, 0], [704, 0.18, 0, 0.05, 0.22, 214]]'),
    'audio_casa.gd has the destello08 recipe');
  assert(gd.includes('"arrastre":'), 'audio_casa.gd has the arrastre recipe');
});

function FileSyncExists(path) {
  return existsSync(new URL(path, root));
}
