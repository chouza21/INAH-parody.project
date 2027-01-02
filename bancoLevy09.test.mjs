import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';
import vm from 'node:vm';

const path = (nombre) => new URL(nombre, import.meta.url);
const banco = () => import('./src/bancoLevy09.mjs');

test('catálogo bilingüe: entrada, elecciones y al menos 30 jugadas ambientales', async () => {
  assert.ok(existsSync(path('./src/bancoLevy09.mjs')), 'falta el catálogo');
  const { levyPuerta09, levyDentro09, levyAmbiente09 } = await banco();
  assert.match(levyPuerta09.map(l => l.text).join(' '), /Sarwagya Singh Kushwaha/);
  for (const tema of ['saludo', 'iq', 'yorick', 'noticias3', 'hellmari8', 'ayudaSi', 'ayudaNo', 'maxim', 'reparacion', 'ventana', 'peticion', 'elogio']) {
    assert.ok(levyDentro09[tema]?.length, `falta el tema ${tema}`);
  }
  assert.ok(levyAmbiente09.length >= 30);
  const todos = [...levyPuerta09, ...Object.values(levyDentro09).flat(), ...levyAmbiente09];
  const ids = todos.filter(l => l.id === 'levy').map(l => l.vozId);
  assert.equal(new Set(ids).size, ids.length);
  for (const l of todos) {
    assert.ok(l.text.trim() && l.textEn.trim() && l.text !== l.textEn);
    if (l.id === 'levy') assert.match(l.vozId, /^levy09\.[a-z0-9]+\.[a-z0-9]+$/);
    else assert.ok(l.sinVoz && !l.vozId);
  }
});

function load(script, window = {}) {
  vm.runInNewContext(readFileSync(path(`./local-media/${script}.js`), 'utf8'), {window});
  return window;
}

test('medios autónomos: URI y formato de cada recurso', () => {
  const { levyMedia09 } = load('mediaLevy09');
  const mime = {theme: 'audio/mpeg', edit: 'video/mp4', break: 'audio/mpeg', portrait: 'image/webp', sprite: 'image/webp', doorPortrait: 'image/webp'};
  assert.deepEqual(Object.keys(levyMedia09).sort(), Object.keys(mime).sort());
  for (const [k,v] of Object.entries(levyMedia09)) {
    assert.ok(v.startsWith(`data:${mime[k]};base64,`), k);
    const b = Buffer.from(v.split(',')[1], 'base64');
    if (mime[k] === 'image/webp') assert.equal(b.toString('ascii', 8, 12), 'WEBP');
    if (k === 'edit') assert.equal(b.toString('ascii', 4, 8), 'ftyp');
    if (k === 'sprite') assert.ok(b[20] & 0x10, 'WebP con canal alfa');
  }
});

test('voz autónoma: claves exactas, Ogg Opus y señal no silenciosa', {skip: !process.argv.includes('--voces') && !process.env.LEVY_VOCES}, async () => {
  const { levyPuerta09, levyDentro09, levyAmbiente09 } = await banco();
  const ids = [...levyPuerta09, ...Object.values(levyDentro09).flat(), ...levyAmbiente09].filter(l => l.id === 'levy').map(l => l.vozId).sort();
  const { locuciones } = load('vozLevy09', {locuciones: {existente: 'sin cambios'}});
  assert.equal(locuciones.existente, 'sin cambios');
  delete locuciones.existente;
  assert.deepEqual(Object.keys(locuciones).sort(), ids);
  for (const [k,v] of Object.entries(locuciones)) {
    const b = Buffer.from(v, 'base64');
    assert.equal(b.toString('ascii', 0, 4), 'OggS', k);
    assert.ok(b.includes('OpusHead'), k);
    const r = spawnSync('ffmpeg', ['-v', 'error', '-i', 'pipe:0', '-f', 's16le', 'pipe:1'], {input:b, maxBuffer: 8 * 1024 * 1024});
    assert.equal(r.status, 0, `${k}: ${r.stderr}`);
    assert.ok(r.stdout.length >= 4800 && r.stdout.some(Boolean), k);
  }
});
