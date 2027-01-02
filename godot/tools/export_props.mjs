#!/usr/bin/env node
// From the repo root: node godot/tools/export_props.mjs [--check]
// Copies original recorte assets used by native props (vigilia silhouette, Isolde portrait).
import assert from 'node:assert/strict';
import { mkdir, readFile, writeFile } from 'node:fs/promises';

const args = process.argv.slice(2);
assert.ok(args.length === 0 || (args.length === 1 && args[0] === '--check'),
  'usage: node godot/tools/export_props.mjs [--check]');
const check = args.length === 1;
const root = new URL('../../', import.meta.url);
const out = new URL('../assets/props/', import.meta.url);
globalThis.window = {};
for (const pack of ['sprites', 'nuevos', 'seis', 'sprites07', 'sprites08']) {
  await import(new URL(`local-media/${pack}.js`, root));
}
const expected = new Map();
for (const name of ['vigilia', 'isolde08']) {
  const url = window.recortes[name];
  assert.ok(url, `missing recorte ${name}`);
  const match = /^data:image\/(webp);base64,([A-Za-z0-9+/=]+)$/.exec(url);
  assert.ok(match, `${name}: expected a base64 WebP recorte`);
  expected.set(`${name}.webp`, Buffer.from(match[2], 'base64'));
}
if (!check) await mkdir(out, { recursive: true });
for (const [name, content] of expected) {
  const path = new URL(name, out);
  if (check) {
    const previous = await readFile(path).catch(() => Buffer.alloc(0));
    assert.ok(content.equals(previous), `Outdated or missing prop export: ${name}`);
  } else await writeFile(path, content);
}
console.log(`PROP_EXPORT ${check ? 'checked' : 'wrote'} ${expected.size} files`);
