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
for (const pack of ['sprites', 'nuevos', 'seis', 'sprites07']) await import(new URL(`local-media/${pack}.js`, root));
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
for (const [id, fiche] of Object.entries(fichas)) {
  if (Object.keys(fiche.poses).length === 0) continue;
  if (Object.values(fiche.poses).some(pose => pose.expresiones)) throw Error('Expression probe needs updating');
  const skinned = {};
  for (const pos of Object.keys(fiche.poses)) {
    const { root: mesh, head } = manager.models[id];
    const sample = ({ talk = false, down = false, wounded = false, wine = false, night = false,
      formal = false, aura = false, dead = false } = {}) => {
      Object.assign(state, { estados: { [id]: down ? 'inconsciente' : wounded ? 'herido' : 'alojado' },
        postura: () => pos, vino: wine ? 1 : 0, noche: night, dia: formal ? 3 : 1,
        seis: { eventos: aura ? ['aura'] : [] } });
      manager.habla(id, talk, null, dead ? { pos } : null);
      assert.equal(mesh.rotation.order, 'YXZ');
      return record(mesh, head);
    };
    const normal = sample();
    const spec = { normal };
    for (const [key, flags] of Object.entries({ talk: { talk: true }, down: { down: true },
      wounded: { wounded: true }, wounded_talk: { wounded: true, talk: true }, wine: { wine: true },
      wine_talk: { wine: true, talk: true }, wine_down: { wine: true, down: true },
      formal: { formal: true }, formal_talk: { formal: true, talk: true },
      aura: { aura: true }, aura_talk: { aura: true, talk: true } })) {
      const measured = sample(flags);
      const fallback = flags.talk ? spec.talk ?? normal : key === 'wine_down' ? spec.down ?? normal : normal;
      if (JSON.stringify(measured) !== JSON.stringify(fallback)) spec[key] = measured;
    }
    // Round-off from the Float32 vertex UV is irrelevant; retain the exact pose crop.
    for (const item of Object.values(spec)) item.crop = Number(item.crop.toFixed(7));
    // A real worker need only send the posture key, not reimplement any world offsets.
    const moved = new Map(['sofa', 'silla'].map(furniture => [furniture, transformarOcupanteObra07({
      obra07: {}, muebleMovidoObra07: key => key === furniture,
    }, id, pos, [0, 0, 0], 0)]));
    for (const [furniture, pose] of moved) {
      if (pose.yaw !== 0 || pose.base.some(n => Math.abs(n) > 1e-8)) spec.furniture = furniture;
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

const pursuit_bodies = {};
for (const id of ['astolfo', 'gabri', 'isma', 'pablo', 'switchboy']) {
  Object.assign(state, { casa: [], muertes: [{ id, causa: 'persecucion', suelo: [0, 0] }], seis: {} });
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
