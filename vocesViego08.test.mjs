import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';
import { bancoViego08 } from './src/bancoViego08.mjs';

const html = readFileSync('index.html', 'utf8');
const bank = readFileSync('local-media/vozViego08.js', 'utf8');
const window = { locuciones: {} };
runInNewContext(bank, { window });
const clips = Object.entries(window.locuciones);
const lineas = Object.values(bancoViego08).flatMap((e) => e.lineas).filter((l) => l.id === 'viego');

test('todas las líneas de Viego (Diego) tienen clip con su ID estable', () => {
  const pos = html.indexOf('src="local-media/vozViego08.js"');
  assert(pos > html.indexOf('src="local-media/voz08.js"'));
  assert(pos < html.indexOf('src="juego.js"'));
  assert.equal(lineas.length, 256);
  assert.equal(clips.length, 256);
  assert.equal(new Set(clips.map(([k]) => k)).size, 256);
  for (const linea of lineas) {
    const b64 = window.locuciones[linea.vozId];
    assert(typeof b64 === 'string' && b64.length > 1000, linea.vozId);
    assert.equal(Buffer.from(b64, 'base64').toString('ascii', 0, 4), 'OggS', linea.vozId);
  }
});

test('los 256 clips de Viego se decodifican con señal', () => {
  for (const [key, b64] of clips) {
    const { status, stdout } = spawnSync('ffmpeg', ['-v', 'error', '-xerror', '-i', 'pipe:0', '-ar', '16000', '-ac', '1', '-f', 's16le', 'pipe:1'], {
      input: Buffer.from(b64, 'base64'), maxBuffer: 8000000,
    });
    assert.equal(status, 0, key);
    const pcm = new Int16Array(stdout.buffer, stdout.byteOffset, stdout.length / 2);
    assert(stdout.length > 0 && pcm.some((x) => Math.abs(x) > 100), key);
  }
  console.log(clips.length, 'clips de Viego decodificados con señal');
});
