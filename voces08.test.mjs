import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';
import { catalogoPrecios08 } from './src/precios08.mjs';
import { lineasCafe08 } from './src/cafe08.mjs';
import { lineasSilla08 } from './src/silla08.mjs';

const html = readFileSync('index.html', 'utf8');
const bank = readFileSync('local-media/voz08.js', 'utf8');
const window = { locuciones: {} };
for (const name of ['voces', 'voz06', 'voz061', 'voz062', 'voz063', 'voz07']) {
  const pos0 = html.indexOf(`src="local-media/${name}.js"`);
  if (pos0 >= 0) runInNewContext(readFileSync(`local-media/${name}.js`, 'utf8'), { window });
}
runInNewContext(bank, { window });
const bankWindow = { locuciones: {} };
runInNewContext(bank, { window: bankWindow });
const clips = Object.entries(bankWindow.locuciones);

test('la 0.8 carga su banco antes del juego e incluye los 500 precios y los estados de cafeína', () => {
  assert(html.indexOf('src="local-media/voz08.js"') > html.indexOf('src="local-media/voz07.js"'));
  assert(html.indexOf('src="local-media/voz08.js"') < html.indexOf('src="juego.js"'));
  assert.equal(catalogoPrecios08.length, 500);
  assert.equal(new Set(catalogoPrecios08.map((l) => l.text)).size, 500);
  for (const line of catalogoPrecios08) assert(window.locuciones[`switchboy|${line.text}`], line.text);
  for (const line of lineasCafe08) {
    if (line.id === 'narrador') continue;
    assert(window.locuciones[`${line.id}|${line.text}`], line.text);
  }
  for (const line of lineasSilla08) assert(window.locuciones[`${line.id}|${line.text}`], line.text);
  assert.equal(clips.length, 919);
  for (const [key, b64] of clips) {
    const raw = Buffer.from(b64, 'base64');
    assert.equal(raw.toString('ascii', 0, 4), 'OggS', key);
    assert(raw.length > 800, key);
  }
});

test('los clips nuevos de 0.8 tienen señal decodificable', () => {
  const muestra = clips.filter((_, i) => i % 97 === 0);
  for (const [key, b64] of muestra) {
    const { status, stdout } = spawnSync('ffmpeg', ['-v', 'error', '-xerror', '-i', 'pipe:0', '-ar', '16000', '-ac', '1', '-f', 's16le', 'pipe:1'], {
      input: Buffer.from(b64, 'base64'), maxBuffer: 8000000,
    });
    assert.equal(status, 0, key);
    assert(stdout.length > 0 && new Int16Array(stdout.buffer, stdout.byteOffset, stdout.length / 2).some((x) => Math.abs(x) > 100), key);
  }
  console.log(clips.length, 'clips 0.8 válidos;', muestra.length, 'decodificados con señal');
});
