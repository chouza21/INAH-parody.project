#!/usr/bin/env node
// From the repo root, after npm ci:
//   npm install --prefix "${TMPDIR:-/tmp}/lacasa-house-canvas" --no-audit --no-fund @napi-rs/canvas@1.2.1
//   node godot/tools/export_screens.mjs [--check]
// Renders the television surfaces from the original src/tele.js television()
// update()/anomalia07() canvases. No screen art is redrawn here.
// SCREENS_CANVAS (or HOUSE_CANVAS) can override the isolated canvas module.
import assert from 'node:assert/strict';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createRequire, registerHooks } from 'node:module';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const args = process.argv.slice(2);
assert.ok(args.length === 0 || (args.length === 1 && args[0] === '--check'),
  'usage: node godot/tools/export_screens.mjs [--check]');
const check = args.length === 1;
const require = createRequire(import.meta.url);
const canvasPackage = process.env.SCREENS_CANVAS ?? process.env.HOUSE_CANVAS ??
  join(tmpdir(), 'lacasa-house-canvas', 'node_modules', '@napi-rs', 'canvas');
const { createCanvas } = require(canvasPackage);

const root = new URL('../../', import.meta.url);
const out = new URL('../assets/screens/', import.meta.url);
globalThis.window = {};
globalThis.document = { createElement: (tag) => { assert.equal(tag, 'canvas'); return createCanvas(1, 1); } };

// tele.js only needs scene.add for its plane and point() for its light.
const source = new URL('src/tele.js', root).href;
const adapters = new Map([
  ['./taller.js', 'export const scene = { add() {} }; export const mueblesMovibles = {};'],
  ['./luces.js', 'export function point() { return { intensity: 0 }; }'],
]);
const adapterURLs = new Map([...adapters].map(([path, code]) => [new URL(`.screens-probe/${path.slice(2)}`, root).href, code]));
const hooks = registerHooks({
  resolve(specifier, context, next) {
    if (context.parentURL === source && adapters.has(specifier)) {
      return { shortCircuit: true, url: new URL(`.screens-probe/${specifier.slice(2)}`, root).href };
    }
    if (adapterURLs.has(specifier)) return { shortCircuit: true, url: specifier };
    return next(specifier, context);
  },
  load(url, context, next) {
    if (adapterURLs.has(url)) return { shortCircuit: true, format: 'module', source: adapterURLs.get(url) };
    return next(url, context);
  },
});
const { television } = await import(source);
const { noticias } = await import(new URL('src/dialogos.js', root));
hooks.deregister();

const tv = television();
const png = () => tv.mesh.material.map.image.encodeSync('png');
const expected = new Map();
for (let day = 1; day <= noticias.length; day++) {
  tv.update(day, false);
  expected.set(`screen-day-${day}.png`, Buffer.from(png()));
}
tv.update(1, true);
expected.set('screen-broken.png', Buffer.from(png()));
// Inverted uses this same day texture rotated by pi at runtime (normal.rotation).
tv.anomalia07('estatica');
expected.set('screen-static.png', Buffer.from(png()));
tv.anomalia07('casa');
expected.set('screen-casa.png', Buffer.from(png()));
if (!check) await mkdir(out, { recursive: true });
for (const [name, content] of expected) {
  const path = new URL(name, out);
  if (check) {
    const previous = await readFile(path).catch(() => Buffer.alloc(0));
    assert.ok(content.equals(previous), `Outdated or missing screen export: ${name}`);
  } else {
    await writeFile(path, content);
  }
}
console.log(`SCREEN_EXPORT ${check ? 'checked' : 'wrote'} ${expected.size} PNGs`);
