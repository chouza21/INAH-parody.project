// Audio data for the Godot port: original v0.8 recipes plus synthesized PCM scores.
//
// Op the parent registers in godot/bridge/engine.mjs (this module never touches the worker):
//   ['audio_theme', [{ id: id => typeof id === 'string' && id.length <= 64 }, args => theme(args.id)]]
//
// The score synthesizers are imported and are not reimplemented here:
// componer07(id) returns the original 22050 Hz Float32 PCM for the five 0.7 synthesized themes and
// componerViego08(id) for the two 0.8 Viego scores ("viego", "viegoRomantico").
// Local mp3 scores (local-media/musica/*.mp3) are loaded natively by scripts/audio_casa.gd from
// the read-only media tree; they are intentionally not embedded in this module.
//
// Recipes use the browser event shape [frequency, gain, lowpass, delay, duration, endFrequency]
// of AudioCasa.source(hz, vol, filter, time, len, end): frequency > 0 is a sine with an exponential
// bend towards endFrequency (0 = constant); frequency === 0 is white noise, lowpass > 0 selects a
// filter cutoff in Hz. Missing endFrequency is 0. The native synth (scripts/audio_casa.gd) carries
// the same tables because playback must not depend on a synchronous IPC round trip.
import { componer07, frecuencia07, temaOriginal07 } from '../../src/sonido07.js';
import { componerViego08, temaOriginalViego08 } from '../../src/sonidoViego08.js';

export const RATE = frecuencia07; // 22050 Hz, the original synthesized-theme rate.
export const FX_KEYS = ['teleRota', 'ecoRitual', 'arrastre', 'balas', 'carga', 'disparo', 'atrapado',
  'door', 'can'];
export const STEP_KEYS = ['tile', 'wood'];
export const KNOCK_KEY = 'knock';
export const EFFECT_KEYS = ['puerta07', 'respiracion07', 'crujido07', 'impacto07', 'pasos07', 'pulso07',
  'reloj07', 'interferencia07', 'reforma07', 'atasco07', 'destello08'];
export const RUIDO_KEYS = ['eco', 'telefono', 'pasos'];
export const THEME_IDS = ['persecucion07', 'muerte07-astolfo', 'muerte07-pablo', 'muerte07-switchboy',
  'muerte07-isma', 'viego', 'viegoRomantico'];
// Local mp3 score ids from local-media/ost.js window.temasCasa (referenced by src/sonido.js tema()).
export const LOCAL_TRACK_IDS = ['dia', 'noche', 'final', 'monoco', 'astolfo', 'gabri', 'isma', 'juan',
  'pablo', 'switchboy', 'persecucion'];
// Score tracks without synthesized PCM: local mp3 files live in local-media/musica, while the
// sequencer-only ids from src/musica.js are not reachable from this module.
export const UNAVAILABLE_SCORE_IDS = ['dia', 'noche', 'final', 'monoco', 'persecucion', 'maxim', 'calvo',
  'gojo', 'juan', 'astolfo', 'gabri', 'pablo', 'switchboy', 'isma'];

// musica.js cambiar() start gain per score kind: original 0.39, Viego 0.24 (romantico 0.28),
// non-synthesized local tracks 0.32.
export function themeLevel(id) {
  if (temaOriginalViego08(id)) return id === 'viegoRomantico' ? 0.28 : 0.24;
  if (temaOriginal07(id)) return 0.39;
  return typeof id === 'string' && LOCAL_TRACK_IDS.includes(id) ? 0.32 : null;
}

const event = (frequency, gain, lowpass, delay, duration, end = 0) =>
  [frequency, gain, lowpass, delay, duration, end];

function buildFx() {
  const table = {
    teleRota: [event(62, .13, 0, 0, .15, 36), event(0, .35, 500, .16, .34), event(0, .26, 4100, .25, .28)],
    ecoRitual: [event(0, .15, 170, 0, .17), event(0, .29, 230, .39, .2)],
    arrastre: [],
    balas: [],
    carga: [],
    disparo: [event(0, .58, 1900, 0, .21), event(101, .32, 0, 0, .31, 28), event(0, .16, 220, .18, .4)],
    atrapado: [event(0, .58, 490, 0, .21), event(101, .32, 0, 0, .31, 28), event(0, .16, 220, .18, .4)],
    door: [event(112, .14, 0, 0, .26, 46), event(0, .13, 720, 0, .32)],
    can: [event(1650, .052, 0, 0, .063, 790), event(0, .175, 6400, .045, .56)],
    // Generic step: src/sonido.js fx() takes the tile branch for a truthy key and wood for a falsy one.
    tile: [event(142, .116, 0, 0, .16, 39), event(0, .16, 2400, 0, .19)],
    wood: [event(91, .116, 0, 0, .16, 39), event(0, .16, 710, 0, .19)],
    knock: [],
  };
  for (let i = 0; i < 5; i++) {
    const t = i * .18;
    table.arrastre.push(event(0, .27, 140 + 58 * i, t, .33), event(49 + i * 9, .11, 0, t, .22, 31 + i * 3));
  }
  table.arrastre.push(event(115, .19, 0, .79, .38, 26), event(0, .14, 2600, .54, .42));
  for (const [key, count] of [['balas', 5], ['carga', 2]]) {
    for (let i = 0; i < count; i++) {
      const t = i * .086;
      table[key].push(event(940 + 197 * i, .105, 0, t, .091, 730 + 130 * i), event(0, .09, 2200, t, .05));
    }
  }
  for (let i = 0; i < 3; i++) table.can.push(event(254, .075, 0, .52 + i * .23, .17, 83));
  // llamar(): three double knocks on the original pan bus.
  for (const t of [0, 0.28, 0.69]) {
    table.knock.push(event(124, 0.54, 0, t, 0.33, 54), event(0, 0.39, 1150, t, 0.106),
      event(246, 0.135, 0, t, 0.182, 162));
  }
  return table;
}

// terrorVista07.js efecto(sound, clave).
function buildEffects() {
  const table = {
    puerta07: [event(95, .14, 0, 0, .4, 35), event(0, .1, 860, .15, .25)],
    respiracion07: [event(0, .14, 820, 0, .7), event(0, .19, 450, .72, 1.3)],
    crujido07: [event(223, .055, 0, 0, .42, 94), event(0, .12, 520, .18, .46)],
    impacto07: [event(103, .24, 0, 0, .55, 26), event(0, .28, 480, 0, .63)],
    pasos07: [],
    pulso07: [event(64, .16, 0, 0, .26, 40), event(53, .13, 0, .26, .23, 34)],
    reloj07: [],
    interferencia07: [],
    reforma07: [],
    atasco07: [],
    // terrorVista07.js efecto(sound, 'destello08') 0.8 katana flash.
    destello08: [event(0, .23, 1200, 0, .37), event(704, .18, 0, .05, .22, 214)],
  };
  for (let i = 0; i < 5; i++) table.pasos07.push(event(105, .14, 0, i * .29, .18, 42));
  for (let i = 0; i < 11; i++) table.reloj07.push(event(1210, .04, 0, i * .32 - i * i * .011, .04, 540));
  for (let i = 0; i < 5; i++) {
    table.interferencia07.push(event(0, .075, 3500, i * .09, .08),
      event(820, .026, 0, i * .09, .06, 110 + i * 87));
  }
  for (let i = 0; i < 3; i++) {
    table.reforma07.push(event(0, .2, 650, i * .23, .21), event(164, .14, 0, i * .23, .18, 54));
  }
  for (let i = 0; i < 7; i++) {
    table.atasco07.push(event(83 + i % 3 * 37, .08, 0, i * .17, .19, 202 + i % 4 * 51));
  }
  return table;
}

// anomaliasVista07.js ruido(sound, player, x, z, tipo). Gains are per unit of the positional
// volume 1 / (1 + dist * 0.21); the caller multiplies by it (the original does gain * volumen).
function buildRuido() {
  const table = {
    eco: [event(0, .15, 930, 0, 1.4), event(0, .09, 1450, .35, .8)],
    telefono: [],
    pasos: [event(0, .35, 320, 0, .29), event(101, .16, 0, .038, .21, 39)],
  };
  for (let i = 0; i < 6; i++) {
    for (const f of [850, 1220]) table.telefono.push(event(f, .058, 0, .08 * i, .22, f * .97));
  }
  return table;
}

const FX = buildFx();
const EFFECTS = buildEffects();
const RUIDO = buildRuido();

const copy = events => events.map(entry => [...entry]);

// fx(key) semantics of src/sonido.js AudioCasa.fx: the named keys, the explicit tile/wood step
// keys and knock (llamar). Unknown keys return null here; the native controller keeps the original
// fall-through (non-empty key -> tile, empty key -> wood) because the game calls fx(false).
export function fx(key) {
  return typeof key === 'string' && Object.hasOwn(FX, key) ? copy(FX[key]) : null;
}

export function fxNames() {
  return [...FX_KEYS, ...STEP_KEYS, KNOCK_KEY];
}

export function llamar() {
  return copy(FX.knock);
}

export function effectRecipe(clave) {
  return typeof clave === 'string' && Object.hasOwn(EFFECTS, clave) ? copy(EFFECTS[clave]) : null;
}

export function ruidoRecipe(tipo) {
  return typeof tipo === 'string' && Object.hasOwn(RUIDO, tipo) ? copy(RUIDO[tipo]) : null;
}

export function types() {
  return {
    fx: fxNames(), effects: [...EFFECT_KEYS], ruido: [...RUIDO_KEYS], themes: [...THEME_IDS],
    local: [...LOCAL_TRACK_IDS], unavailable: [...UNAVAILABLE_SCORE_IDS],
  };
}

const themes = new Map();

// Original synthesized score as s16le PCM. Unknown ids (including mp3-only scores) return null.
export function theme(id) {
  if (typeof id !== 'string' || !temaOriginal07(id) && !temaOriginalViego08(id)) return null;
  const cached = themes.get(id);
  if (cached) return cached;
  const data = temaOriginalViego08(id) ? componerViego08(id) : componer07(id);
  const pcm = Buffer.allocUnsafe(data.length * 2);
  for (let i = 0; i < data.length; i++) {
    const value = Number.isFinite(data[i]) ? Math.max(-1, Math.min(1, data[i])) : 0;
    pcm.writeInt16LE(Math.round(value * 32767) || 0, i * 2);
  }
  const result = { id, rate: frecuencia07, format: 's16le', base64: pcm.toString('base64') };
  // Each score is ~1 MB of PCM; keep the two most recent decodes.
  if (themes.size >= 2) themes.delete(themes.keys().next().value);
  themes.set(id, result);
  return result;
}
