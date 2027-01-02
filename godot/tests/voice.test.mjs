import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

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
