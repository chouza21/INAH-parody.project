#!/usr/bin/env node
// From the repo root, after npm ci:
//   npm install --prefix "${TMPDIR:-/tmp}/lacasa-house-canvas" --no-audit --no-fund @napi-rs/canvas@1.2.1
//   node godot/tools/export_portraits.mjs [--check]
// Renders the original peephole portraits from src/figuras.js exterior() and
// src/visitantes07.mjs retratoVisitante07(); no art is redrawn here.
// PORTRAITS_CANVAS (or HOUSE_CANVAS) can override the isolated canvas module.
import assert from 'node:assert/strict';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createRequire, registerHooks } from 'node:module';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const args = process.argv.slice(2);
assert.ok(args.length === 0 || (args.length === 1 && args[0] === '--check'),
  'usage: node godot/tools/export_portraits.mjs [--check]');
const check = args.length === 1;
const require = createRequire(import.meta.url);
const canvasPackage = process.env.PORTRAITS_CANVAS ?? process.env.HOUSE_CANVAS ??
  join(tmpdir(), 'lacasa-house-canvas', 'node_modules', '@napi-rs', 'canvas');
const { createCanvas, Image, ImageData } = require(canvasPackage);

const root = new URL('../../', import.meta.url);
const out = new URL('../assets/portraits/', import.meta.url);
globalThis.window = {};
globalThis.ImageData = ImageData;
globalThis.HTMLCanvasElement = Object.getPrototypeOf(createCanvas(1, 1)).constructor;
globalThis.document = {
  createElement(tag) {
    assert.equal(tag, 'canvas');
    return createCanvas(1, 1);
  },
};
globalThis.Image = Image;
for (const pack of ['sprites', 'nuevos', 'seis', 'sprites07', 'sprites08']) {
  await import(new URL(`local-media/${pack}.js`, root));
}

// figuras.js pulls in the house builder only for resident placement; the
// peephole portrait uses none of it. Keep the original module intact and stub
// only those scene edges (same approach as export_residents.mjs).
const source = new URL('src/figuras.js', root).href;
const adapters = new Map([
  ['./muebles.js', 'export function despensa() {} export function reparacion() {}'],
  ['./taller.js', 'import { Scene } from "three"; export const scene = new Scene(); export function tag() {}'],
]);
const adapterURLs = new Map([...adapters].map(([path, code]) => [new URL(`.portrait-probe/${path.slice(2)}`, root).href, code]));
const hooks = registerHooks({
  resolve(specifier, context, next) {
    if (context.parentURL === source && adapters.has(specifier)) {
      return { shortCircuit: true, url: new URL(`.portrait-probe/${specifier.slice(2)}`, root).href };
    }
    if (adapterURLs.has(specifier)) return { shortCircuit: true, url: specifier };
    return next(specifier, context);
  },
  load(url, context, next) {
    if (adapterURLs.has(url)) return { shortCircuit: true, format: 'module', source: adapterURLs.get(url) };
    return next(url, context);
  },
});
const { exterior, fichas, ready } = await import(source);
const { esVisitanteAnomalia07, retratoVisitante07 } = await import(new URL('src/visitantes07.mjs', root));
await ready;
hooks.deregister();

// Runtime portrait keys reachable from charla.js retrato()/spritePuerta07:
// juanHerido (s.salida), ismaSonrisa07 (replica), serio (gojo día 6+),
// gabriVuelta07 (seis.trabajo), switchVuelta (seis.viaje), pena (gabri porch),
// venta (switchboy porch 'precio').
const variants = {
  juan: ['juanHerido'],
  isma: ['ismaSonrisa07'],
  gojo: ['serio'],
  gabri: ['gabriVuelta07', 'pena'],
  switchboy: ['switchVuelta', 'venta'],
  // Viego 0.8 porch close-ups named by bancoViego08 expressions.
  viego: ['viego1B', 'viego2', 'viego5'],
};
const mirilla = exterior();
const png = dataURL => {
  const match = /^data:image\/png;base64,([A-Za-z0-9+/=]+)$/.exec(dataURL);
  assert.ok(match, 'expected a base64 PNG from the original portrait renderer');
  return Buffer.from(match[1], 'base64');
};
const expected = new Map();
for (const [id, ficha] of Object.entries(fichas)) {
  expected.set(`${id}-default.png`, png(mirilla(null, id, ficha.puerta)));
}
for (const id of ['vigia', 'plano']) {
  assert.ok(esVisitanteAnomalia07(id));
  expected.set(`${id}-default.png`, png(retratoVisitante07(id)));
}
for (const [id, keys] of Object.entries(variants)) {
  for (const key of keys) expected.set(`${id}-${key}.png`, png(mirilla(null, id, key)));
}
// Procedural 'arqueologo' portrait drawn inside src/charla.js retrato(); reproduce
// those exact 720x720 canvas rectangles as the same id-default.png key convention.
{
  const canvas = createCanvas(720, 720);
  const g = canvas.getContext('2d');
  g.fillStyle = '#192025'; g.fillRect(0, 0, 720, 720);
  g.fillStyle = '#74624c'; g.fillRect(182, 238, 356, 42); g.fillRect(256, 126, 207, 129);
  g.fillStyle = '#352920'; g.fillRect(248, 287, 223, 236); g.fillRect(151, 496, 415, 225);
  g.fillStyle = '#c2a062'; g.fillRect(280, 335, 59, 15); g.fillRect(382, 335, 59, 15);
  expected.set('arqueologo-default.png', canvas.toBuffer('image/png'));
}
for (const [name, bytes] of expected) {
  assert.equal(bytes.readUInt32BE(16), 720, `${name}: expected 720px width`);
  assert.equal(bytes.readUInt32BE(20), 720, `${name}: expected 720px height`);
}
if (!check) await mkdir(out, { recursive: true });
for (const [name, content] of expected) {
  const path = new URL(name, out);
  if (check) {
    const previous = await readFile(path).catch(() => Buffer.alloc(0));
    assert.ok(content.equals(previous), `Outdated or missing portrait export: ${name}`);
  } else {
    await writeFile(path, content);
  }
}
console.log(`PORTRAIT_EXPORT ${check ? 'checked' : 'wrote'} ${expected.size} PNGs`);
