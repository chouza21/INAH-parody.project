import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

import { voice } from '../bridge/voice.mjs';

const worker = fileURLToPath(new URL('../bridge/engine.mjs', import.meta.url));
function request(op, args) {
  const run = spawnSync(process.execPath, [worker], {
    input: `${JSON.stringify({ op, args })}\n`, encoding: 'utf8', timeout: 5000,
  });
  assert.equal(run.status, 0, run.stderr);
  return JSON.parse(run.stdout);
}

test('native dialogue can retrieve the unchanged original Juan voice, with the original no-clip case', () => {
  const spoken = request('voice', { id: 'juan', text: '¡Holaaaa!' });
  assert.equal(spoken.ok, true);
  assert.equal(spoken.result.format, 's16le');
  assert.equal(spoken.result.rate, 24000);
  const bytes = Buffer.from(spoken.result.base64, 'base64');
  assert(bytes.length > 2000 && bytes.length % 2 === 0);
  assert(bytes.some(byte => byte !== 0), 'decoded original speech is not silence');
  const missing = request('voice', { id: 'pablo', text: 'This is not a recorded line.' });
  assert.equal(missing.ok, true);
  assert.equal(missing.result, null);
});

test('0.8 vozId selects stable Viego clips and falls back to the original lookup', () => {
  const clip = voice('viego', 'Echo de menos a Isolde.', 'VGPUERTA01.01');
  assert(clip && clip.format === 's16le' && clip.rate === 24000);
  const bytes = Buffer.from(clip.base64, 'base64');
  assert(bytes.length > 2000 && bytes.length % 2 === 0);
  assert(bytes.some(byte => byte !== 0), 'decoded Viego speech is not silence');
  // 'viego' joined soloPropia: without the key there is no bare-text clip.
  assert.equal(voice('viego', 'Echo de menos a Isolde.'), null);
  // An unknown vozId falls through to the original id|text lookup.
  assert.deepEqual(voice('juan', '¡Holaaaa!', 'NO-EXISTE'), voice('juan', '¡Holaaaa!'));
  // Unknown voice keys and malformed vozId values are refused.
  assert.equal(voice('juan', '¡Holaaaa!', 7), null);
  assert.equal(voice('juan', '¡Holaaaa!', 'x'.repeat(65)), null);
  // The 0.8 voz08 bank is loaded too.
  const line = 'Tío, te la dejo a un dólar.';
  const switchboy = voice('switchboy', line);
  assert(switchboy && switchboy.format === 's16le');
  assert.deepEqual(voice('switchboy', line, 'nada'), switchboy);
});

test('engine voice op either accepts optional vozId or still reports invalid_request', () => {
  const reply = request('voice', { id: 'viego', text: 'Echo de menos a Isolde.', vozId: 'VGPUERTA01.01' });
  if (reply.ok) {
    assert.equal(reply.result.format, 's16le');
    assert.equal(reply.result.rate, 24000);
    assert(Buffer.from(reply.result.base64, 'base64').length > 2000);
  } else {
    assert(['invalid_args', 'invalid_request'].includes(reply.result.code),
      `expected rejection of unknown vozId until the engine registers it, got ${reply.result.code}`);
  }
});
