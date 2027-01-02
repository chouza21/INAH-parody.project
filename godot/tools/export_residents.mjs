#!/usr/bin/env node
// From the repo root: node godot/tools/export_residents.mjs [--check]
// Uses the repository's Three.js dependency and local image packs; no encoder or browser needed.
import assert from 'node:assert/strict';
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { registerHooks } from 'node:module';
import { centroSofa07, misionesObra07, transformacionMuebleObra07, transformarOcupanteObra07 } from '../../src/obra07.mjs';
import * as T from 'three';

const args = process.argv.slice(2);
assert.ok(args.length === 0 || (args.length === 1 && args[0] === '--check'),
  'usage: node godot/tools/export_residents.mjs [--check]');
const check = args.length === 1;
const root = new URL('../../', import.meta.url);
const source = new URL('src/figuras.js', root).href;
const out = new URL('../assets/residents/', import.meta.url);

globalThis.window = {};
for (const pack of ['sprites', 'nuevos', 'seis', 'sprites07', 'sprites08']) {
  await import(new URL(`local-media/${pack}.js`, root));
}
const originals = new Map(Object.entries(window.recortes).map(([key, url]) => {
  const match = /^data:image\/webp;base64,([A-Za-z0-9+/=]+)$/.exec(url);
  assert.ok(match, `${key}: expected base64 WebP`);
  return [key, Buffer.from(match[1], 'base64')];
}));
const imagesByURL = new Map(Object.entries(window.recortes).map(([key, url]) => [url, originals.get(key)]));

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

// Adapt only the scene edges: all geometry, materials and variant selection are
// executed by the original figuras.js. Pixels for picking are read in Godot.
globalThis.document = {
  createElement(type) {
    assert.equal(type, 'canvas');
    return { getContext: () => ({ drawImage() {}, getImageData: () => ({ data: new Uint8Array(0) }) }) };
  },
};
globalThis.Image = class {
  async decode() { [this.width, this.height] = webpDimensions(imagesByURL.get(this.src)); }
};
const adapters = new Map([
  ['./muebles.js', 'export function despensa() {} export function reparacion() {}'],
  ['./taller.js', 'import { Scene } from "three"; export const scene = new Scene(); export function tag() {}'],
]);
const adapterURLs = new Map([...adapters].map(([path, code]) => [new URL(`.resident-probe/${path.slice(2)}`, root).href, code]));
const hooks = registerHooks({
  resolve(specifier, context, next) {
    if (context.parentURL === source && adapters.has(specifier)) {
      return { shortCircuit: true, url: new URL(`.resident-probe/${specifier.slice(2)}`, root).href };
    }
    if (adapterURLs.has(specifier)) return { shortCircuit: true, url: specifier };
    return next(specifier, context);
  },
  load(url, context, next) {
    if (adapterURLs.has(url)) return { shortCircuit: true, format: 'module', source: adapterURLs.get(url) };
    return next(url, context);
  },
});
const { fichas, ready, residentes } = await import(source);
const { scene } = await import(new URL('.resident-probe/taller.js', root));
await ready;
hooks.deregister();

const textures = {};
const sampledTextures = new Set();
const shapes = [];
const materials = {};
function record(mesh, head) {
  const { geometry, material, position, rotation, scale } = mesh;
  const { widthSegments: x, heightSegments: y, width, height } = geometry.parameters;
  const points = geometry.attributes.position;
  const depths = Array.from({ length: points.count }, (_, i) => points.getZ(i));
  let depth = [];
  if (depths.some(z => z !== 0)) {
    if (depths.every((z, i) => z === depths[i % (x + 1)])) depth = ['x', depths.slice(0, x + 1)];
    else if (depths.every((z, i) => z === depths[Math.floor(i / (x + 1)) * (x + 1)])) {
      depth = ['y', depths.filter((_, i) => i % (x + 1) === 0)];
    } else depth = ['xy', depths];
  }
  const shape = { x, y, depth };
  let index = shapes.findIndex(entry => JSON.stringify(entry) === JSON.stringify(shape));
  if (index === -1) index = shapes.push(shape) - 1;
  const texture = material.map.name;
  assert.ok(/^[A-Za-z0-9]+$/.test(texture) && originals.has(texture), `Unknown sprite: ${texture}`);
  textures[texture] = `${texture}.webp`;
  sampledTextures.add(texture);
  return {
    texture, position: position.toArray(), rotation: rotation.toArray().slice(0, 3),
    scale: scale.toArray().map((n, i) => n * [width, height, 1][i]),
    crop: 1 - geometry.attributes.uv.getY(points.count - 1), shape: index,
    ...(head ? { head: head.position.toArray() } : {}),
  };
}
const state = { casa: [], estados: {}, postura: () => '', dia: 1, seis: { eventos: [] } };
const manager = residentes(state, () => {}, () => {});
const residents = {};
const VARIANT_BY_ID = { maxim: 'maximSinKatana', switchboy: 'switchboySinCascos' };
const VARIANTS = Object.fromEntries(Object.entries(VARIANT_BY_ID).map(([id, flag]) => [flag, id]));
for (const [id, fiche] of Object.entries(fichas)) {
  if (Object.keys(fiche.poses).length === 0) continue;
  const skinned = {};
  for (const pos of Object.keys(fiche.poses)) {
    const { root: mesh, head } = manager.models[id];
    const sample = ({ talk = false, down = false, wounded = false, wine = false, night = false,
      formal = false, aura = false, dead = false, expression = null, variant = null } = {}) => {
      const day = formal ? 3 : 1;
      const regalos08 = variant === 'maximSinKatana' ? { maxim: day }
        : variant === 'switchboySinCascos' ? { switchboy: day } : {};
      const objetos = variant === 'maximSinKatana' ? { katana: 'yo' } : {};
      Object.assign(state, {
        estados: { [id]: down ? 'inconsciente' : wounded ? 'herido' : 'alojado' },
        postura: () => pos, vino: wine ? 1 : 0, noche: night, dia: day,
        seis: { eventos: aura ? ['aura'] : [] }, regalos08, objetos,
      });
      manager.habla(id, talk, expression, dead ? { pos } : null);
      assert.equal(mesh.rotation.order, 'YXZ');
      return record(mesh, head);
    };
    let furnitureKind = '';
    for (const furniture of ['sofa', 'silla']) {
      const moved = transformarOcupanteObra07({
        obra07: {}, muebleMovidoObra07: key => key === furniture,
      }, id, pos, [0, 0, 0], 0);
      if (moved.yaw !== 0 || moved.base.some(n => Math.abs(n) > 1e-8)) furnitureKind = furniture;
    }
    const buildSpec = variant => {
      const normal = sample({ variant });
      const spec = { normal };
      for (const [key, flags] of Object.entries({ talk: { talk: true }, down: { down: true },
        wounded: { wounded: true }, wounded_talk: { wounded: true, talk: true }, wine: { wine: true },
        wine_talk: { wine: true, talk: true }, wine_down: { wine: true, down: true },
        formal: { formal: true }, formal_talk: { formal: true, talk: true },
        aura: { aura: true }, aura_talk: { aura: true, talk: true } })) {
        const measured = sample({ ...flags, variant });
        const fallback = flags.talk ? spec.talk ?? normal : key === 'wine_down' ? spec.down ?? normal : normal;
        if (JSON.stringify(measured) !== JSON.stringify(fallback)) spec[key] = measured;
      }
      const expressions = fiche.poses[pos].expresiones ?? {};
      if (Object.keys(expressions).length > 0) {
        spec.expresiones = {};
        for (const [name, expected] of Object.entries(expressions)) {
          const measured = sample({ talk: true, expression: name, variant });
          assert.equal(measured.texture, expected, `${id}/${pos}: expression ${name} must use ${expected}`);
          spec.expresiones[name] = measured;
        }
      }
      if (furnitureKind) spec.furniture = furnitureKind;
      // Round-off from the Float32 vertex UV is irrelevant; retain the exact pose crop.
      const roundCrop = item => {
        if (item && typeof item === 'object' && Object.hasOwn(item, 'crop')) {
          item.crop = Number(item.crop.toFixed(7));
        }
      };
      for (const [key, item] of Object.entries(spec)) {
        if (key === 'expresiones') for (const entry of Object.values(item)) roundCrop(entry);
        else roundCrop(item);
      }
      return spec;
    };
    const spec = buildSpec(null);
    const cfg = fiche.poses[pos];
    // Static anchor data used by the native social-scene overrides.
    spec.config = {
      base: [...cfg.base], yaw: cfg.yaw, width: cfg.width, tilt: cfg.tilt ?? 0,
      centro: !!cfg.centro, cabeza: cfg.cabeza ?? null, crop: cfg.crop ?? 1, map: cfg.map,
    };
    const variant = VARIANT_BY_ID[id];
    if (variant) {
      const variantSpec = buildSpec(variant);
      if (id === 'maxim') assert.equal(variantSpec.normal.texture, 'maximSinKatana08');
      if (id === 'switchboy') assert.equal(variantSpec.normal.texture, 'switchSinCascos08');
      spec.variantes = { [variant]: variantSpec };
    }
    skinned[pos] = spec;
    if (!materials.regular) {
      const { material } = mesh;
      const tint = flags => { sample(flags); return material.color.getHexString(); };
      materials.regular = { alpha_scissor: material.alphaTest, alpha_pick: 35, emission: material.emissive.getHexString(),
        day: tint({}), night: tint({ night: true }), down: tint({ down: true }), dead: tint({ dead: true }) };
    }
  }
  residents[id] = skinned;
}

// Portrait art referenced by figuras.js itself: every ficha.puerta key plus the
// Viego porch close-up expression used by bancoViego08 (VGPUERTA03).
assert.equal(fichas.viego?.puerta, 'viego1');
for (const key of ['viego1', 'viego1B']) {
  assert.ok(originals.has(key), `Missing portrait texture in source packs: ${key}`);
  textures[key] = `${key}.webp`;
}

// 0.8 coverage: all figure textures from sprites08, while house-only art stays out.
for (const key of ['viego1', 'viego1B', 'viego2', 'viego3', 'viego4', 'viego4B', 'viego5',
  'maximSinKatana08', 'switchSinCascos08']) {
  assert.ok(Object.hasOwn(textures, key), `figuras.js 0.8 texture was not exported: ${key}`);
}
assert.ok(!Object.hasOwn(textures, 'isolde08'),
  'isolde08 is house decoration art, not a figuras.js resident texture');
const portraitKeys = new Set(['viego1', 'viego1B']);
for (const key of Object.keys(textures)) {
  assert.ok(sampledTextures.has(key) || portraitKeys.has(key), `Unused resident texture export: ${key}`);
}
for (const key of sampledTextures) assert.ok(Object.hasOwn(textures, key), `Missing sampled texture: ${key}`);

const pursuit_bodies = {};
for (const id of ['astolfo', 'gabri', 'isma', 'pablo', 'switchboy']) {
  Object.assign(state, { casa: [], estados: {}, vino: 0, noche: false, dia: 1,
    regalos08: {}, objetos: {}, muertes: [{ id, causa: 'persecucion', suelo: [0, 0] }], seis: {} });
  manager.place();
  assert.equal(scene.children.length, 1);
  const body = scene.children[0];
  pursuit_bodies[id] = record(body);
  materials.pursuit = { alpha_scissor: body.material.alphaTest, alpha_pick: 64, dead: body.material.color.getHexString() };
  body.removeFromParent();
}

const furniture = Object.fromEntries(['sofa', 'silla'].map(id => [id, {
  mission: misionesObra07.findIndex(mission => mission.id === id),
  moved: transformacionMuebleObra07({}, id, true),
  legacy: transformacionMuebleObra07({ novedades062: { movidos: [2] } }, id, false),
  legacy_moved: transformacionMuebleObra07({ novedades062: { movidos: [2] } }, id, true),
}]));
const metadata = { format: 1, textures, materials, shapes, residents, pursuit_bodies, furniture, sofa_pivot: centroSofa07 };
const expected = new Map(Object.entries(textures).map(([key, filename]) => [filename, originals.get(key)]));
expected.set('residents.json', Buffer.from(JSON.stringify(metadata, null, 2) + '\n'));
if (!check) await mkdir(out, { recursive: true });
const extras = (await readdir(out)).filter(name => name.endsWith('.webp') && !expected.has(name));
assert.deepEqual(extras, [], 'Unused resident WebP found; remove it and its .import sidecar explicitly');
for (const [name, content] of expected) {
  const path = new URL(name, out);
  const previous = await readFile(path).catch(error => {
    if (error.code !== 'ENOENT') throw error;
    return Buffer.alloc(0);
  });
  if (check) assert.ok(content.equals(previous), `Outdated or missing resident export: ${name}`);
  else if (!content.equals(previous)) await writeFile(path, content);
}
console.log(`RESIDENT_EXPORT ${check ? 'checked' : 'wrote'} ${Object.keys(textures).length} textures, ` +
  `${Object.values(residents).reduce((n, group) => n + Object.keys(group).length, 0)} poses, ${shapes.length} meshes`);
