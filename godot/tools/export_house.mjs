#!/usr/bin/env node
// From the repo root, after npm ci (does not change repo package dependencies):
//   npm install --prefix "${TMPDIR:-/tmp}/lacasa-house-canvas" --no-audit --no-fund @napi-rs/canvas@1.2.1
//   node godot/tools/export_house.mjs [--check]
// HOUSE_CANVAS can override the isolated package directory. The TV text uses the
// host's sans-serif fonts; use the same canvas version/platform/fonts for byte parity.
import assert from "node:assert/strict";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join } from "node:path";
import * as T from "three";
import { GLTFExporter } from "three/addons/exporters/GLTFExporter.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

const args = process.argv.slice(2);
assert.ok(args.length === 0 || (args.length === 1 && args[0] === "--check"),
  "usage: node godot/tools/export_house.mjs [--check]");
const check = args.length === 1;
const require = createRequire(import.meta.url);
const canvasPackage = process.env.HOUSE_CANVAS ?? join(tmpdir(), "lacasa-house-canvas", "node_modules", "@napi-rs", "canvas");
const { createCanvas, Canvas, ImageData } = require(canvasPackage);

function createElement(name) {
  assert.equal(name, "canvas", `unexpected DOM element in static house: ${name}`);
  const canvas = createCanvas(1, 1);
  // The adapter's native data() method is not a DOM Canvas property. Three's
  // exporter treats any non-undefined image.data as a raw DataTexture buffer,
  // which converted each native canvas to a transparent PNG.
  Object.defineProperty(canvas, "data", { value: undefined });
  // Supply PNGs in submission order so GLTFExporter lays out bufferViews deterministically.
  canvas.toBlob = (callback, mime) => {
    assert.equal(mime, "image/png");
    callback(new Blob([canvas.encodeSync("png")], { type: mime }));
  };
  return canvas;
}

globalThis.document = { createElement };
globalThis.ImageData = ImageData;
globalThis.HTMLCanvasElement = Canvas;
globalThis.FileReader = class {
  async readAsArrayBuffer(blob) {
    this.result = await blob.arrayBuffer();
    this.onloadend();
  }
};
// taller.js is already seeded internally. luces.js uses Math.random for the
// window texture instead; make that (and new-game state setup) repeatable too.
let rng = 9707;
Math.random = () => (rng = (rng * 16807) % 2147483647) / 2147483647;

const { actions, decoracion07, fixed, mueblesMovibles, scene, solid, solids, tag } = await import("../../src/taller.js");
const { contacts, daylight } = await import("../../src/luces.js");
const { house } = await import("../../src/arquitectura.js");
const { bath, bedrooms, kitchen, living } = await import("../../src/muebles.js");
const { television } = await import("../../src/tele.js");
const { telefono } = await import("../../src/telefono.js");
const { fridge, obraVista07 } = await import("../../src/obraVista07.js");
const { casa062 } = await import("../../src/casa062.js");
const { cuadro06 } = await import("../../src/cuadro06.js");
const { anomaliasVista07 } = await import("../../src/anomaliasVista07.js");
const { investigacionVista07 } = await import("../../src/investigacionVista07.js");
const { partida } = await import("../../src/estado.mjs");
const { retratosSalon08 } = await import("../../src/decoracion.js");
const { Player } = await import("../../src/jugador.js");

// Probe the real function rather than hard-coding or reapplying its padding.
solid(0, 0, 0, 0);
const [, , playerRadius, depthRadius] = solids.pop();
assert.equal(playerRadius, depthRadius);

// Run the two contiguous, trusted v0.8 layout blocks from main.js without
// executing the DOM game loop, instantiating the AudioCasa, or duplicating the
// invisible ray-box dimensions. Boundaries deliberately fail on source drift.
const main = await readFile(new URL("../../src/main.js", import.meta.url), "utf8");
function between(start, end) {
  assert.equal(main.split(start).length, 2, `unexpected main.js layout anchor: ${start}`);
  assert.equal(main.split(end).length, 2, `unexpected main.js layout anchor: ${end}`);
  const i = main.indexOf(start), j = main.indexOf(end, i);
  assert.ok(j > i, `out-of-order main.js layout anchors: ${start}, ${end}`);
  return main.slice(i, j);
}
function runSource(deps, body) {
  return Function(...Object.keys(deps), `"use strict";\n${body}`)(...Object.values(deps));
}

const ignore = () => {};
const forbidden = () => { throw Error("Static export invoked an interaction or audio callback"); };
const state = partida();
// Deterministic baseline: the local anomaly roll in partida() is random and
// would otherwise hide/alter scene objects at export time (e.g. AP02 books).
state.anomalias07 = { dia: state.dia, diurna: null, noche: state.dia, ventana: null, nocturna: null, descubiertas: [] };
const cabecera = between("\nhouse();", "\nconst models = residentes(");
const { tv, mirror } = runSource({ house, living, television, kitchen, bath, bedrooms, tag,
  state, sleep: forbidden }, `${cabecera}\nreturn { tv, mirror };`);
const zonaCode = between("\nfunction zona(", "\nconst door = fridge(");
const talk = { visita: forbidden, noticiasTV: forbidden, telefono: forbidden, llamada07: ignore, fotoPuerta07: ignore };
const cam = new T.PerspectiveCamera();
const player = new Player(cam, forbidden, { fx: forbidden });
const doorZones = runSource({ T, scene, tag, state, talk, mueblesMovibles }, `
  const zones = [];
  const originalTag = tag;
  {
    const tag = (obj, ...args) => { zones.push(obj); return originalTag(obj, ...args); };
    ${zonaCode}
  }
  return zones;
`);
assert.equal(doorZones.length, 2, "expected front door and TV ray volumes");
const [entryZone, tvZone] = doorZones;
const beds = [...actions.keys()].filter((m) => actions.get(m).label() === "Dormir");
const door = fridge(state, forbidden, forbidden, forbidden);
const hinge = mueblesMovibles.nevera.grupo.children.find((o) => o.isGroup);
assert.ok(hinge?.children.length, "missing fridge door hierarchy");
const fridgeParts = [...actions.keys()].filter((m) => actions.get(m).label() === "Abrir nevera");
const context = { state, player, cam, door, talk, scene, models: { models: {} },
  renderer: { shadowMap: {} }, sound: { fx: forbidden }, invalidar: ignore, tag, aim: forbidden,
  save: forbidden, notice: forbidden };
casa062(state, player, tv, forbidden, context.sound, forbidden, ignore);
const obra = obraVista07(context);
telefono(talk.telefono);
const phoneParts = [...actions.keys()].filter((m) => actions.get(m).label() === "Usar teléfono");
const actualizarCuadro = cuadro06(state, forbidden, forbidden);
const paranormal = anomaliasVista07({ ...context, tv, mirror, actualizarCuadro });
const investigacion = investigacionVista07({ ...context, objetivoFoto: paranormal.objetivoFoto });
contacts();
tv.update(state.emision(), !!state.novedades062.tele);
daylight(!state.noche);
paranormal.actualizar();
obra.actualizar();
investigacion.actualizar();
scene.updateMatrixWorld(true);

// Name the runtime targets of the native anomaly/cuadro views so they stay
// individually addressable (named meshes are excluded from batching below).
const deco = decoracion07;
deco.cuadro.name = "Cuadro";
deco.foto.name = "Foto";
deco.reloj.forEach((mesh, i) => { mesh.name = `Reloj_${i}`; });
deco.libros.forEach((mesh, i) => { mesh.name = `Libro_${i}`; });
// anomaliasVista07 already re-parented the kitchen chair group and the ceiling
// bulbs out of `fixed`; locate them wherever they now live.
let bombilla = 0;
for (const mesh of scene.children.filter(
  (m) => m.isMesh && m.position.x === 0 && m.position.y === 2.305 && [4.46, -1.93].includes(m.position.z),
)) mesh.name = `Bombilla_${bombilla++}`;
for (const group of scene.children.filter((o) => !o.isMesh && o.children?.some((m) =>
  m.isMesh && Math.abs(m.position.x - 2.336) < 0.25 && Math.abs(m.position.z - 3.976) < 0.25 && m.position.y < 1))) {
  group.name = "SillaCocina";
}
if (actualizarCuadro.malla) actualizarCuadro.malla.name = "CuadroYorick";
// Family portraits: the 0.8 Viego scene swaps every retratoSalon08 texture.
const retratosNames = retratosSalon08.map((mesh, i) => {
  if (!mesh.name) mesh.name = `Retrato_${i}`;
  return mesh.name;
});

function actionVolume(meshes, label = actions.get(meshes[0])?.label()) {
  assert.ok(label, "no source label for action volume");
  return { label, boxes: meshes.map((mesh) => {
    // Precise vertex-derived world AABB, including rotation of fridge magnets.
    const aabb = new T.Box3().setFromObject(mesh, true);
    assert.ok(!aabb.isEmpty());
    return [...aabb.getCenter(new T.Vector3()).toArray(), ...aabb.getSize(new T.Vector3()).multiplyScalar(0.5).toArray()];
  }) };
}
const visit = state.visita;
state.visita = true; // Query the original label in its enabled state only.
const frontDoorAction = actionVolume([entryZone]);
state.visita = visit;
const aimRange = between("\nfunction aim()", "\nfunction capture()").match(/\bray\.far\s*=\s*(\d+(?:\.\d+)?)\s*;/);
assert.ok(aimRange, "source interaction range not found");
const metadata = {
  schemaVersion: 1,
  snapshot: "new-game-day-1",
  // No axis remapping: native scene and Three both use Y up; preserves source x/z.
  playerRadius,
  solids,
  interactDistance: Number(aimRange[1]),
  actions: {
    bed: actionVolume(beds),
    television: actionVolume([tvZone]),
    telephone: actionVolume(phoneParts),
    front_door: frontDoorAction,
    fridge: { ...actionVolume(fridgeParts), hingeNode: "FridgeHinge",
      hingeBoxes: fridgeParts.flatMap((m, i) => m.parent === hinge ? [i] : []) },
  },
  spawn: { position: cam.position.toArray(), yaw: player.yaw, pitch: player.pitch },
  movable: Object.fromEntries(Object.entries(mueblesMovibles).map(([name, o]) =>
    [name, { pivot: o.pivote, solidIndices: o.volumenes.map((box) => solids.indexOf(box)) }])),
  lights: [], // Authored values, not renderer-equivalent Godot light energies.
  windows: [],
  retratos: retratosNames,
};
const sourceLights = [];
scene.traverse((o) => { if (o.isLight) sourceLights.push(o); });
const originalIntensities = sourceLights.map((o) => o.intensity);
const hexColor = (color) => `#${color.getHexString()}`;
const panes = decoracion07.ventanas;
function lightingAt(isDay) {
  daylight(isDay);
  return { intensities: sourceLights.map((o) => o.intensity),
    paneColors: panes.map(({ cristal }) => hexColor(cristal.material.color)) };
}
const day = lightingAt(true), night = lightingAt(false);
daylight(!state.noche);
sourceLights.forEach((o, i) => {
  const [dayIntensity, nightIntensity] = [day.intensities[i], night.intensities[i]];
  let role = "fixture";
  if (o.isHemisphereLight) role = "ambient";
  else if (dayIntensity !== nightIntensity) role = "window";
  else if (decoracion07.luzPasillo.includes(o)) role = "hallway";
  else if (o.parent === mueblesMovibles.televisor.grupo) role = "television";
  else if (o.parent === mueblesMovibles.nevera.grupo) role = "fridge";
  else if (originalIntensities[i] === 0) role = "portrait";
  const light = { id: `Light_${i}`, role, type: o.type, color: hexColor(o.color),
    intensity: originalIntensities[i], dayIntensity, nightIntensity };
  if (o.isHemisphereLight) light.ground = `#${o.groundColor.getHexString()}`;
  else Object.assign(light, { position: o.getWorldPosition(new T.Vector3()).toArray(), range: o.distance,
    decay: o.decay, shadow: o.castShadow });
  if (o.isSpotLight) Object.assign(light, { target: o.target.getWorldPosition(new T.Vector3()).toArray(),
    angle: o.angle, penumbra: o.penumbra });
  metadata.lights.push(light);
});
panes.forEach(({ cristal, x, z, sign }, index) => {
  cristal.name = `WindowPane_${index}`;
  const light = metadata.lights.find((l) => l.role === "window" && l.position[0] === x &&
    Math.abs(l.position[2] - z) < 0.6 && sign * (l.position[2] - z) > 0);
  assert.ok(light, `missing day/night light for window ${index}`);
  metadata.windows.push({ node: cristal.name, light: light.id, inward: [0, 0, sign],
    position: cristal.getWorldPosition(new T.Vector3()).toArray(),
    dayColor: day.paneColors[index], nightColor: night.paneColors[index] });
});

// Exclude non-rendered interaction boxes and runtime lights from the visual asset.
// A shader Reflector cannot travel through glTF, but its source plane/transform can.
const mirrorColor = mirror.material.uniforms.color.value;
mirror.material = new T.MeshStandardMaterial({ color: mirrorColor, metalness: 0.75, roughness: 0.14 });
mirror.name = "BathroomMirror";
const telephone = new T.Group();
telephone.name = "Telephone";
telephone.add(...phoneParts);
scene.add(telephone);
const movable = new T.Group();
movable.name = "Movables";
for (const [name, { grupo }] of Object.entries(mueblesMovibles)) {
  grupo.name = name;
  movable.add(grupo);
}
scene.add(movable);
tv.mesh.name = "TVScreen";
hinge.name = "FridgeHinge";
const stock = new T.Group();
stock.name = "FridgeStock";
mueblesMovibles.nevera.grupo.add(stock);
for (const [id, parts] of door.stock) {
  const can = new T.Group();
  can.name = `Can_${id}`;
  can.position.copy(parts[0].position);
  stock.add(can);
  // Stock pieces are direct children of the fridge; preserve world geometry
  // while centering each reusable can at its own source slot.
  can.add(...parts);
  for (const part of parts) part.position.sub(can.position);
}
fixed.name = "Static";
const shadowInstances = scene.children.find((o) => o.isInstancedMesh);
assert.equal(shadowInstances?.count, solids.length, "source contact shadows must match source solids");
const shadows = new T.Group();
shadows.name = "ContactShadows";
for (let i = 0; i < shadowInstances.count; i++) {
  const quad = new T.Mesh(shadowInstances.geometry, shadowInstances.material);
  shadowInstances.getMatrixAt(i, quad.matrix);
  quad.matrix.decompose(quad.position, quad.quaternion, quad.scale);
  shadows.add(quad);
}
shadowInstances.removeFromParent();
scene.add(shadows);

const imageCache = new WeakMap();
function convertTexture(texture) {
  // GLTFExporter flips CanvasTexture through drawImage, but its putImageData
  // path ignores canvas transforms. Lift source data to a canvas so asymmetric
  // window art and photographs are oriented correctly without modifying UVs.
  if (!texture?.isDataTexture) return texture;
  if (!imageCache.has(texture)) {
    const { data, width, height } = texture.image;
    const c = createElement("canvas");
    c.width = width;
    c.height = height;
    c.getContext("2d").putImageData(new ImageData(new Uint8ClampedArray(data), width, height), 0, 0);
    const mapped = new T.CanvasTexture(c);
    for (const key of ["colorSpace", "flipY", "wrapS", "wrapT", "magFilter", "minFilter", "generateMipmaps", "anisotropy", "channel"])
      mapped[key] = texture[key];
    imageCache.set(texture, mapped);
  }
  return imageCache.get(texture);
}

const materialCache = new WeakMap();
let materialCount = 0;
function convertMaterial(source) {
  assert.ok(source.isMeshBasicMaterial || source.isMeshLambertMaterial || source.isMeshStandardMaterial,
    `unexpected source material: ${source.type}`);
  if (!materialCache.has(source)) {
    const material = source.isMeshLambertMaterial ? new T.MeshStandardMaterial({
      color: source.color, metalness: 0, roughness: 1, transparent: source.transparent,
      opacity: source.opacity, side: source.side, alphaTest: source.alphaTest,
      depthWrite: source.depthWrite, emissive: source.emissive, emissiveIntensity: source.emissiveIntensity,
    }) : source.clone();
    material.map = convertTexture(source.map);
    material.emissiveMap = source.emissiveIntensity ? convertTexture(source.emissiveMap) : null;
    if (source.isMeshLambertMaterial && !source.emissiveIntensity) material.emissive.set(0);
    material.name = source.name || `Material_${++materialCount}`;
    materialCache.set(source, material);
  }
  return materialCache.get(source);
}

const triangleCount = (m) => (m.geometry.index?.count ?? m.geometry.attributes.position.count) / 3;
function visitMesh(root) {
  const meshes = [];
  root.traverseVisible((o) => { if (o.isMesh && o.material.visible) meshes.push(o); });
  return meshes;
}
const before = visitMesh(scene);
const triangles = before.reduce((n, o) => n + triangleCount(o), 0);
scene.traverse((o) => { if (o.isMesh && o.material.visible) o.material = convertMaterial(o.material); });
for (const parent of [fixed, telephone, shadows, ...stock.children, hinge, ...movable.children]) {
  // Batch by material and indexing without welding, simplifying, or changing UVs.
  // Keep the hierarchy/pivots and individually named surfaces editable in Godot.
  const batches = new Map();
  for (const mesh of parent.children) {
    if (!mesh.isMesh || !mesh.visible || !mesh.material.visible || mesh.name || mesh.children.length) continue;
    if (mesh === decoracion07.foto || decoracion07.reloj.includes(mesh)) continue;
    const key = `${mesh.material.name}/${Boolean(mesh.geometry.index)}`;
    if (!batches.has(key)) batches.set(key, []);
    batches.get(key).push(mesh);
  }
  let index = 0;
  for (const batch of batches.values()) {
    const [first] = batch;
    if (batch.length === 1) {
      first.name = `${parent.name}_Surface_${++index}`;
      continue;
    }
    const geometries = batch.map((m) => {
      m.updateMatrix();
      return m.geometry.clone().applyMatrix4(m.matrix);
    });
    const geometry = mergeGeometries(geometries);
    assert.ok(geometry, `cannot batch ${parent.name} ${first.material.name}`);
    parent.remove(...batch);
    const mesh = new T.Mesh(geometry, first.material);
    mesh.name = `${parent.name}_Surface_${++index}`;
    parent.add(mesh);
  }
}
const nonvisual = [];
scene.traverse((o) => {
  if (o.isLight || !o.visible || (o.isMesh && !o.material.visible) ||
      (o.type === "Object3D" && !o.children.length)) nonvisual.push(o);
});
for (const node of nonvisual) node.removeFromParent();
scene.name = "LaCasa";
scene.updateMatrixWorld(true);
const after = visitMesh(scene);
assert.equal(after.reduce((n, o) => n + triangleCount(o), 0), triangles, "geometry lost or added while batching");

const bin = Buffer.from(await new GLTFExporter().parseAsync(scene, { binary: true, trs: true }));
const json = Buffer.from(JSON.stringify(metadata, null, 2) + "\n");
const dir = new URL("../assets/", import.meta.url);
if (!check) await mkdir(dir, { recursive: true });
for (const [name, bytes] of [["house.glb", bin], ["house.json", json]]) {
  const path = new URL(name, dir);
  if (check) assert.ok(bytes.equals(await readFile(path)), `${name} is stale; rerun the exporter`);
  else await writeFile(path, bytes);
}
console.log(`${check ? "Verified" : "Exported"} ${before.length} source pieces → ${after.length} native meshes, ${triangles} triangles, ${solids.length} solids and ${Object.keys(metadata.actions).length} action groups.`);
