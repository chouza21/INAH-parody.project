import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';

test('original normal and special peephole portraits are available at their runtime keys', () => {
  const root = new URL('../assets/portraits/', import.meta.url);
  for (const id of ['juan', 'astolfo', 'monoco', 'gojo', 'vigia', 'plano', 'isma']) {
    const png = readFileSync(new URL(`${id}-default.png`, root));
    assert.equal(png.toString('hex', 0, 8), '89504e470d0a1a0a');
    assert.equal(png.readUInt32BE(16), 720);
    assert.equal(png.readUInt32BE(20), 720);
  }
  assert.notDeepEqual(readFileSync(new URL('juan-default.png', root)), readFileSync(new URL('juan-juanHerido.png', root)));
  assert.notDeepEqual(readFileSync(new URL('isma-default.png', root)), readFileSync(new URL('isma-ismaSonrisa07.png', root)));
  for (const name of ['viego-default.png', 'viego-viego2.png', 'viego-viego5.png', 'arqueologo-default.png']) {
    const png = readFileSync(new URL(name, root));
    assert.equal(png.toString('hex', 0, 8), '89504e470d0a1a0a', name);
    assert.equal(png.readUInt32BE(16), 720, name);
    assert.equal(png.readUInt32BE(20), 720, name);
  }
  assert.notDeepEqual(readFileSync(new URL('viego-default.png', root)), readFileSync(new URL('viego-viego2.png', root)));
  const check = spawnSync(process.execPath, [fileURLToPath(new URL('../tools/export_portraits.mjs', import.meta.url)), '--check'], {encoding: 'utf8', timeout: 10000});
  assert.equal(check.status, 0, `${check.stdout}\n${check.stderr}`);
});
