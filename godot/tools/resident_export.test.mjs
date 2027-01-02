import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { readFileSync, readdirSync } from 'node:fs';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const asset = name => new URL(`../assets/residents/${name}`, import.meta.url);
const repo = new URL('../../', import.meta.url);

test('export matches the original sprite bytes and source pose samples', async () => {
  const check = spawnSync(process.execPath, [fileURLToPath(new URL('./export_residents.mjs', import.meta.url)), '--check'], { cwd: repo, encoding: 'utf8' });
  assert.equal(check.status, 0, check.stderr);
  globalThis.window = {};
  for (const pack of ['sprites', 'nuevos', 'seis', 'sprites07', 'sprites08']) await import(new URL(`local-media/${pack}.js`, repo));
  const data = JSON.parse(readFileSync(asset('residents.json'), 'utf8'));
  const files = readdirSync(asset('')).filter(name => name.endsWith('.webp'));
  assert.equal(files.length, Object.keys(data.textures).length);
  for (const [key, file] of Object.entries(data.textures)) {
    assert.deepEqual(readFileSync(asset(file)), Buffer.from(window.recortes[key].split(',')[1], 'base64'), key);
  }
  assert.deepEqual(Object.keys(data.residents), ['maxim', 'isma', 'juan', 'astolfo', 'gabri', 'pablo', 'switchboy', 'gojo', 'viego']);
  const { maxim, juan, pablo, switchboy } = data.residents;
  assert.equal(maxim.calvo.normal.crop, 0.58);
  assert.equal(juan.suelo.talk.texture, 'levanta');
  assert.equal(juan.suelo.wounded_talk.texture, 'levantaHerido');
  assert.equal(pablo.aislado.normal.texture, 'pabloAislado07');
  assert.equal(pablo.mesa.formal.scale[0], 0.505);
  assert.equal(pablo.mesa.formal_talk.texture, 'pabloFormal');
  assert.equal(pablo.mesa.formal_talk.head[2], 0.025);
  assert.equal(pablo.mesa.normal.texture, 'mesa');
  assert.equal(switchboy.centro.normal.texture, 'cascosCompleto07');
  assert.deepEqual(switchboy.centro.down, switchboy.tumbado.down);
  assert.equal(data.pursuit_bodies.pablo.texture, 'pasillo');
  // 0.8: Viego poses with expression faces and the new pose set.
  const { viego } = data.residents;
  assert.deepEqual(Object.keys(viego), ['pasillo', 'pasilloAlt', 'estanteria']);
  assert.equal(viego.pasillo.normal.texture, 'viego4');
  assert.equal(viego.estanteria.normal.texture, 'viego3');
  assert.equal(viego.pasillo.expresiones.viego2.texture, 'viego2');
  assert.equal(viego.pasillo.expresiones.viego5.texture, 'viego5');
  assert.ok(data.textures.switchAura && data.textures.switchSuelo);
  assert.ok(data.textures.maximSinKatana08 && data.textures.switchSinCascos08);
  assert.ok(!Object.hasOwn(data.textures, 'isolde08'), 'isolde08 is house decoration, not a figure texture');
});
