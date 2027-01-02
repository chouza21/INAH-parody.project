#!/usr/bin/env node
// From the repo root: node godot/tools/export_pursuit_assets.mjs [--check]
// Renders the exact figuraAcecho() textures/meshes used by acecho061 (plain recortes with the
// original width/height/frente, the 'caido' body tint and the eyed astolfo death-cinematic cutout)
// and derives a walkable-height map from house.glb for native line-of-sight occlusion.
// Uses the repository's Three.js dependency, local image packs and the same isolated
// @napi-rs/canvas package as export_house.mjs (HOUSE_CANVAS overrides its directory).
import assert from 'node:assert/strict';
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { registerHooks } from 'node:module';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import * as T from 'three';
import { GRID } from '../bridge/pursuit.mjs';

const args = process.argv.slice(2);
assert.ok(args.length === 0 || (args.length === 1 && args[0] === '--check'),
  'usage: node godot/tools/export_pursuit_assets.mjs [--check]');
const check = args.length === 1;
const root = new URL('../../', import.meta.url);
const source = new URL('src/figuras.js', root).href;
const out = new URL('../assets/pursuit/', import.meta.url);

const require = createRequire(import.meta.url);
const canvasPackage = process.env.HOUSE_CANVAS ?? join(tmpdir(), 'lacasa-house-canvas', 'node_modules', '@napi-rs', 'canvas');
const { createCanvas, Canvas, Image, ImageData } = require(canvasPackage);

globalThis.window = {};
for (const pack of ['sprites', 'nuevos', 'seis', 'sprites07']) await import(new URL(`local-media/${pack}.js`, root));
const originals = new Map(Object.entries(window.recortes).map(([key, url]) => {
  const match = /^data:image\/webp;base64,([A-Za-z0-9+/=]+)$/.exec(url);
  assert.ok(match, `${key}: expected base64 WebP`);
  return [key, Buffer.from(match[1], 'base64')];
}));

function webpDimensions(bytes) {
  assert.equal(bytes.toString('ascii', 0, 4), 'RIFF');
  assert.equal(bytes.toString('ascii', 8, 12), 'WEBP');
  switch (bytes.toString('ascii', 12, 16)) {
    case 'VP8X': return [1 + bytes.readUIntLE(24, 3), 1 + bytes.readUIntLE(27, 3)];
    case 'VP8L': {
      assert.equal(bytes[20], 0x2f);
      const flags = bytes.readUInt32LE(21);
      return [1 + (flags & 0x3fff), 1 + ((flags >>> 14) & 0x3fff)];
    }
    case 'VP8 ':
      assert.equal(bytes.toString('hex', 23, 26), '9d012a');
      return [bytes.readUInt16LE(26) & 0x3fff, bytes.readUInt16LE(28) & 0x3fff];
    default: throw Error('Unsupported WebP header');
  }
}

// Real canvas/Image so the original eye-glow filter and radial gradients are actually rendered.
globalThis.document = {
  createElement(type) {
    assert.equal(type, 'canvas');
    const canvas = createCanvas(1, 1);
    Object.defineProperty(canvas, 'data', { value: undefined });
    return canvas;
  },
};
globalThis.Image = Image;
globalThis.ImageData = ImageData;
globalThis.HTMLCanvasElement = Canvas;

const adapters = new Map([
  ['./muebles.js', 'export function despensa() {} export function reparacion() {}'],
  ['./taller.js', 'import { Scene } from "three"; export const scene = new Scene(); export function tag() {}'],
]);
const adapterURLs = new Map([...adapters].map(([path, code]) => [new URL(`.pursuit-probe/${path.slice(2)}`, root).href, code]));
const hooks = registerHooks({
  resolve(specifier, context, next) {
    if (context.parentURL === source && adapters.has(specifier)) {
      return { shortCircuit: true, url: new URL(`.pursuit-probe/${specifier.slice(2)}`, root).href };
    }
    if (adapterURLs.has(specifier)) return { shortCircuit: true, url: specifier };
    return next(specifier, context);
  },
  load(url, context, next) {
    if (adapterURLs.has(url)) return { shortCircuit: true, format: 'module', source: adapterURLs.get(url) };
    return next(url, context);
  },
});
const { figuraAcecho, ready } = await import(source);
await ready;
hooks.deregister();

// Everything below is sampled by running the original figuraAcecho(), never copied by hand.
function sample(id, caido, sinTerror) {
  const { root: mesh, frente } = figuraAcecho(id, caido, sinTerror);
  const { geometry, material } = mesh;
  return {
    texture: material.map.name, width: geometry.parameters.width, height: geometry.parameters.height,
    frente: frente.toArray(), color: material.color.getHexString(), alpha_test: material.alphaTest,
    double_sided: material.side === T.DoubleSide, image_size: [material.map.image.width, material.map.image.height],
  };
}

const ids = ['astolfo', 'gabri', 'isma', 'pablo', 'switchboy'];
const figures = {};
const textures = new Map();
const textureFiles = {};
for (const id of ids) {
  const plain = sample(id, false, true);
  const body = sample(id, true, true);
  assert.ok(plain.texture !== body.texture || id !== 'switchboy', 'switchboy body uses its plain recorte');
  figures[id] = { plain, body };
}
// Death cinematics call figuraAcecho(g.id, false, g.id !== 'astolfo'): only astolfo gets the eyed,
// desaturated 384x512 canvas texture. Others reuse the plain recorte above.
const astolfo = figuraAcecho('astolfo', false, false);
assert.equal(astolfo.root.material.color.getHexString(), 'ffffff');
assert.ok(astolfo.root.material.map.image instanceof Canvas, 'expected the rendered eye-glow canvas');
const terrorPng = Buffer.from(astolfo.root.material.map.image.encodeSync('png'));
assert.equal(astolfo.root.material.map.image.width, 384);
assert.equal(astolfo.root.material.map.image.height, 512);
figures.astolfo.terror = { ...sample('astolfo', false, true), texture: 'astolfo_terror' };
// The terror canvas only recolours the plain astolfo recorte, so the mesh metrics must match.
assert.deepEqual([figures.astolfo.terror.width, figures.astolfo.terror.height, figures.astolfo.terror.frente],
  [figures.astolfo.plain.width, figures.astolfo.plain.height, figures.astolfo.plain.frente]);

for (const variant of Object.values(figures)) {
  for (const entry of Object.values(variant)) {
    if (entry.texture === 'astolfo_terror') continue;
    assert.ok(originals.has(entry.texture), `unknown recorte ${entry.texture}`);
    textures.set(entry.texture, originals.get(entry.texture));
  }
}
textures.set('astolfo_terror', terrorPng);
for (const key of textures.keys()) textureFiles[key] = key === 'astolfo_terror' ? 'astolfo_terror.png' : `${key}.webp`;

const variantOf = entry => ({
  texture: entry.texture,
  width: Number(entry.width.toFixed(6)),
  height: entry.height,
  frente: entry.frente.map(n => Number(n.toFixed(6))),
  color: entry.color,
});
const figureMeta = {};
for (const [id, variant] of Object.entries(figures)) {
  figureMeta[id] = { plain: variantOf(variant.plain), body: variantOf(variant.body) };
  if (variant.terror) figureMeta[id].terror = variantOf(variant.terror);
}
const variants = Object.values(figures).flatMap(variant => Object.values(variant));
const materials = {
  alpha_scissor: variants[0].alpha_test,
  plain: variants[0].color,
  body: figures.astolfo.body.color,
  double_sided: variants.every(entry => entry.double_sided),
};
assert.equal(materials.alpha_scissor, 0.23);
assert.equal(materials.body, '635756');
assert.ok(materials.double_sided);

// ---------------------------------------------------------------------------------------------
// Walkable height map derived from house.glb (occlusion for enVision/ve()).
// Each 0.1 m cell stores the highest opaque surface below the ceiling, in centimetres.
const glb = await readFile(new URL('../assets/house.glb', import.meta.url));
assert.equal(glb.readUInt32LE(0), 0x46546c67);
const jsonLength = glb.readUInt32LE(12);
assert.equal(glb.toString('ascii', 16, 20), 'JSON');
const gltf = JSON.parse(glb.toString('utf8', 20, 20 + jsonLength));
const binStart = 20 + jsonLength;
assert.equal(glb.toString('ascii', binStart + 4, binStart + 8), 'BIN\0');
const bin = glb.subarray(binStart + 8, binStart + 8 + glb.readUInt32LE(binStart));

function floats(accessorIndex) {
  const accessor = gltf.accessors[accessorIndex];
  const view = gltf.bufferViews[accessor.bufferView];
  const start = (view.byteOffset ?? 0) + (accessor.byteOffset ?? 0);
  assert.equal(accessor.componentType, 5126);
  assert.equal(accessor.type, 'VEC3');
  const stride = view.byteStride ?? 12;
  assert.equal(stride, 12, 'interleaved positions are not expected in the exported house');
  const out = new Float32Array(accessor.count * 3);
  for (let i = 0; i < accessor.count * 3; i++) out[i] = bin.readFloatLE(start + i * 4);
  return out;
}
function indices(accessorIndex, count) {
  const accessor = gltf.accessors[accessorIndex];
  const view = gltf.bufferViews[accessor.bufferView];
  const start = (view.byteOffset ?? 0) + (accessor.byteOffset ?? 0);
  const out = new Uint32Array(accessor.count);
  for (let i = 0; i < count; i++) {
    switch (accessor.componentType) {
      case 5123: out[i] = bin.readUInt16LE(start + i * 2); break;
      case 5125: out[i] = bin.readUInt32LE(start + i * 4); break;
      case 5121: out[i] = bin.readUInt8(start + i); break;
      default: throw Error(`unexpected index component ${accessor.componentType}`);
    }
  }
  return out;
}

const origin = GRID.origin, step = GRID.step, n = GRID.n;
const heights = new Float32Array(n * n);
let triangles = 0;
const va = new T.Vector3(), vb = new T.Vector3(), vc = new T.Vector3();
function rasterTriangle(a, b, c) {
  const area = (b.x - a.x) * (c.z - a.z) - (c.x - a.x) * (b.z - a.z);
  if (Math.abs(area) < 1e-10) return; // vertical faces project to zero area
  // The floor and ceiling are single 12 m slabs (72 m² each) and are exactly coplanar with the
  // wall tops at y = 2.80, so they cannot be filtered by height; every real prop or wall cap is
  // far below 4 m² of XZ footprint.
  if (Math.abs(area) * 0.5 > 4) return;
  const minX = Math.min(a.x, b.x, c.x), maxX = Math.max(a.x, b.x, c.x);
  const minZ = Math.min(a.z, b.z, c.z), maxZ = Math.max(a.z, b.z, c.z);
  const i0 = Math.max(0, Math.floor((minX - origin) / step) - 1);
  const i1 = Math.min(n - 1, Math.floor((maxX - origin) / step) + 1);
  const j0 = Math.max(0, Math.floor((minZ - origin) / step) - 1);
  const j1 = Math.min(n - 1, Math.floor((maxZ - origin) / step) + 1);
  for (let j = j0; j <= j1; j++) {
    const z = origin + (j + 0.5) * step;
    for (let i = i0; i <= i1; i++) {
      const x = origin + (i + 0.5) * step;
      const w0 = ((b.x - x) * (c.z - z) - (c.x - x) * (b.z - z)) / area;
      const w1 = ((c.x - x) * (a.z - z) - (a.x - x) * (c.z - z)) / area;
      const w2 = 1 - w0 - w1;
      if (w0 < -1e-6 || w1 < -1e-6 || w2 < -1e-6) continue;
      const y = w0 * a.y + w1 * b.y + w2 * c.y;
      const k = j * n + i;
      if (y > heights[k]) heights[k] = y;
    }
  }
}
function nodeMatrix(node) {
  const position = node.translation ? new T.Vector3(...node.translation) : new T.Vector3();
  const quaternion = node.rotation ? new T.Quaternion(...node.rotation) : new T.Quaternion();
  const scale = node.scale ? new T.Vector3(...node.scale) : new T.Vector3(1, 1, 1);
  return new T.Matrix4().compose(position, quaternion, scale);
}
function visit(index, parent) {
  const node = gltf.nodes[index];
  const world = parent.clone().multiply(nodeMatrix(node));
  if (node.mesh !== undefined) {
    for (const primitive of gltf.meshes[node.mesh].primitives) {
      if ((primitive.mode ?? 4) !== 4) continue;
      const positions = floats(primitive.attributes.POSITION);
      const vertexCount = positions.length / 3;
      const order = primitive.indices !== undefined ? indices(primitive.indices, gltf.accessors[primitive.indices].count) : null;
      const count = order ? order.length : vertexCount;
      for (let t = 0; t + 2 < count; t += 3) {
        const ia = order ? order[t] : t, ib = order ? order[t + 1] : t + 1, ic = order ? order[t + 2] : t + 2;
        va.set(positions[ia * 3], positions[ia * 3 + 1], positions[ia * 3 + 2]).applyMatrix4(world);
        vb.set(positions[ib * 3], positions[ib * 3 + 1], positions[ib * 3 + 2]).applyMatrix4(world);
        vc.set(positions[ic * 3], positions[ic * 3 + 1], positions[ic * 3 + 2]).applyMatrix4(world);
        rasterTriangle(va, vb, vc);
        triangles++;
      }
    }
  }
  for (const child of node.children ?? []) visit(child, world);
}
for (const rootIndex of gltf.scenes[gltf.scene ?? 0].nodes) visit(rootIndex, new T.Matrix4());

const heightBytes = Buffer.alloc(n * n);
let occupied = 0;
for (let k = 0; k < heights.length; k++) {
  const value = Math.min(250, Math.max(0, Math.round(heights[k] * 100)));
  if (value > 5) occupied++;
  heightBytes[k] = value;
}
assert.ok(occupied > n * n * 0.05, `vision map looks empty (${occupied} cells)`);

const metadata = {
  format: 1,
  source: 'figuraAcecho() from src/figuras.js and house.glb triangles',
  textures: textureFiles,
  materials,
  figures: figureMeta,
  vision: {
    origin, step, n, ceiling: 250,
    note: 'cell (i,j) at origin+(index+.5)*step; height in cm of the tallest surface below 2.55 m; 0 = none',
    heights: heightBytes.toString('base64'),
  },
};
const expected = new Map([...textures].map(([key, bytes]) => [textureFiles[key], bytes]));
expected.set('pursuit.json', Buffer.from(JSON.stringify(metadata, null, 2) + '\n'));
if (!check) await mkdir(out, { recursive: true });
const extras = (await readdir(out)).filter(name => (name.endsWith('.webp') || name.endsWith('.png')) && !expected.has(name));
assert.deepEqual(extras, [], 'Unused pursuit texture found; remove it and its .import sidecar explicitly');
for (const [name, content] of expected) {
  const path = new URL(name, out);
  const previous = await readFile(path).catch(error => {
    if (error.code !== 'ENOENT') throw error;
    return Buffer.alloc(0);
  });
  if (check) assert.ok(content.equals(previous), `Outdated or missing pursuit export: ${name}`);
  else if (!content.equals(previous)) await writeFile(path, content);
}
console.log(`PURSUIT_EXPORT ${check ? 'checked' : 'wrote'} ${textures.size} textures, ` +
  `${ids.length} figures, ${triangles} glb triangles, ${occupied} vision cells`);
