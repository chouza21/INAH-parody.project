#!/usr/bin/env node
// From the repo root, after the isolated canvas package used by export_house:
//   npm install --prefix "${TMPDIR:-/tmp}/lacasa-house-canvas" --no-audit --no-fund @napi-rs/canvas@1.2.1
//   node godot/tools/export_anomaly_assets.mjs [--check]
// Runs the original v0.8 view code paths:
//   - src/anomaliasVista07.js retrato(variante) / retrato(null, foto) via anomaliasVista07()
//   - src/visitantes07.mjs pintarFigura07 through anomaliasVista07 figura('espectro'|'vigia')
//   - src/visitantes07.mjs dibujoPlano07()
//   - src/tele.js anomalia07('estatica'|'casa') canvases (fallback TV textures; the
//     native TV screen hook owns real parity, these only avoid a blank screen)
// The plano and TV canvases use host monospace/sans-serif fonts; byte parity for
// --check requires the same canvas version/platform/fonts (see export_house.mjs).
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join } from "node:path";
import * as T from "three";

const args = process.argv.slice(2);
assert.ok(args.length === 0 || (args.length === 1 && args[0] === "--check"),
  "usage: node godot/tools/export_anomaly_assets.mjs [--check]");
const check = args.length === 1;
const require = createRequire(import.meta.url);
const canvasPackage = process.env.HOUSE_CANVAS ?? join(tmpdir(), "lacasa-house-canvas", "node_modules", "@napi-rs", "canvas");
const { createCanvas, Canvas, ImageData } = require(canvasPackage);

function createElement(name) {
  assert.equal(name, "canvas", `unexpected DOM element in anomaly export: ${name}`);
  const canvas = createCanvas(1, 1);
  Object.defineProperty(canvas, "data", { value: undefined });
  canvas.toBlob = (callback, mime) => {
    callback(new Blob([canvas.encodeSync("png")], { type: mime }));
  };
  canvas.toDataURL = (mime = "image/png") => {
    assert.equal(mime, "image/png");
    return `data:image/png;base64,${canvas.encodeSync("png").toString("base64")}`;
  };
  return canvas;
}

globalThis.document = { createElement };
globalThis.ImageData = ImageData;
globalThis.HTMLCanvasElement = Canvas;
// taller.js is already seeded internally. luces.js uses Math.random for the
// window texture; keep the same deterministic stream as export_house.mjs.
let rng = 9707;
Math.random = () => (rng = (rng * 16807) % 2147483647) / 2147483647;

const { decoracion07, fixed, scene, solid, solids, tag } = await import("../../src/taller.js");
const { daylight } = await import("../../src/luces.js");
const { house } = await import("../../src/arquitectura.js");
const { bath, bedrooms, kitchen, living } = await import("../../src/muebles.js");
const { television } = await import("../../src/tele.js");
const { anomaliasVista07 } = await import("../../src/anomaliasVista07.js");
const { dibujoPlano07 } = await import("../../src/visitantes07.mjs");
const { partida } = await import("../../src/estado.mjs");
const { Player } = await import("../../src/jugador.js");

solid(0, 0, 0, 0);
solids.pop();

// Same main.js layout block as export_house.mjs: repaints the identical rnd
// sequence so decoracion07.foto carries the exported original photograph.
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
const forbidden = () => { throw Error("Anomaly export invoked an interaction or audio callback"); };
const state = partida();
const cabecera = between("\nhouse();", "\nconst models = residentes(");
const { tv, mirror } = runSource({ house, living, television, kitchen, bath, bedrooms, tag,
  state, sleep: forbidden }, `${cabecera}\nreturn { tv, mirror };`);
const cam = new T.PerspectiveCamera();
const player = new Player(cam, forbidden, { fx: forbidden });
const talk = { abierta: false, llamada07: ignore, escena07: ignore, panel07: ignore };
const sound = { ctx: null, fx: ignore, source: ignore, speak: ignore, bus: null };
const view = anomaliasVista07({
  state, player, cam, tv, mirror, models: { models: {} }, sound, talk,
  actualizarCuadro: { malla: null }, save: ignore, notice: ignore, invalidar: ignore,
});

function pngFromRGBA(data, width, height) {
  assert.equal(data.length, width * height * 4, "unexpected RGBA8 texture size");
  const canvas = createCanvas(width, height);
  canvas.getContext("2d").putImageData(new ImageData(new Uint8ClampedArray(data), width, height), 0, 0);
  return canvas.encodeSync("png");
}
function pngFromDataTexture(texture, label) {
  assert.ok(texture?.isDataTexture, `${label}: expected a paint() DataTexture`);
  const { data, width, height } = texture.image;
  return pngFromRGBA(data, width, height, label);
}
function findFigure(width, height) {
  // The original figure() helper builds a PlaneGeometry with transparent
  // MeshBasicMaterial(depthWrite:false) and a paint() DataTexture.
  return scene.children.find((o) => o.isMesh && o.geometry?.type === "PlaneGeometry" &&
    Math.abs(o.geometry.parameters.width - width) < 1e-9 &&
    Math.abs(o.geometry.parameters.height - height) < 1e-9 &&
    o.material?.transparent === true && o.material?.depthWrite === false &&
    o.material?.map?.isDataTexture);
}

const images = {};
// Estado normal del cuadro/foto antes de que actualizar() aplique variantes.
// export_house.mjs runs paranormal.actualizar() on a fresh partida(), which
// already carries a day-1 AP01 'dos' anomaly, so house.glb's Cuadro material
// may hold that variant; the native controller always restores these files.
const normalCuadro = decoracion07.cuadro.material.map;
const originalFoto = decoracion07.foto.material.map;
images.cuadro_normal = { png: pngFromDataTexture(normalCuadro, "cuadro_normal"), width: 512, height: 512 };

const discovered = [];
function dayAnomaly(key, extra = {}) {
  state.noche = false;
  state.anomalias07 = { dia: state.dia, noche: 0, diurna: { key, ...extra },
    ventana: null, nocturna: null, descubiertas: discovered };
}
function nightAnomaly(ventana, noct) {
  state.noche = true;
  state.anomalias07 = { dia: state.dia, noche: state.dia, diurna: null,
    ventana: ventana ? { ...ventana } : null, nocturna: noct ? { ...noct } : null, descubiertas: discovered };
}

for (const variante of ["dos", "una", "ninguna", "cuatro", "vigila"]) {
  dayAnomaly("AP01", { variante });
  view.actualizar();
  assert.equal(state.anomaliasActivas07()[0]?.key, "AP01");
  const map = decoracion07.cuadro.material.map;
  assert.notEqual(map, normalCuadro, `${variante}: the cuadro texture was not replaced`);
  images[`cuadro_${variante}`] = { png: pngFromDataTexture(map, `cuadro_${variante}`), width: 512, height: 512 };
}

dayAnomaly("AP05");
view.actualizar();
const fotoMap = decoracion07.foto.material.map;
assert.notEqual(fotoMap, originalFoto, "AP05: the photograph texture was not replaced");
images.foto_ap05 = { png: pngFromDataTexture(fotoMap, "foto_ap05"), width: 512, height: 512 };

dayAnomaly("AP07");
view.actualizar();
const reflejo = findFigure(0.5, 0.92);
assert.ok(reflejo, "AP07: missing espectro figure plane");
assert.ok(Math.abs(reflejo.material.opacity - 0.68) < 1e-9, "AP07: source opacity is 0.68");
images.espectro = { png: pngFromDataTexture(reflejo.material.map, "espectro"), width: 512, height: 512 };

nightAnomaly({ key: "AN01" }, null);
view.actualizar();
assert.equal(state.anomaliasActivas07().map((a) => a.key).join(","), "AN01");
const vigia = findFigure(0.73, 1.44);
assert.ok(vigia, "AN01: missing vigia figure plane");
images.vigia = { png: pngFromDataTexture(vigia.material.map, "vigia"), width: 512, height: 512 };

nightAnomaly(null, { key: "AN06" });
view.actualizar();
// AN06 (like AN02/AN04/AN05/AN07) is filtered out of actualizar() until its
// resta/sala exists; its silhouette reuses the same 'espectro' texture, so no
// extra PNG is needed. Verify the source filter directly:
assert.deepEqual(state.anomaliasActivas07().map((a) => [a.key, !!a.resta, !!a.sala]), [["AN06", false, false]]);
assert.equal(findFigure(0.94, 1.98), undefined, "AN06 must not appear before resta is set");

// TV anomaly canvases from the original tele.js redraw (fallback textures only).
for (const modo of ["estatica", "casa"]) {
  tv.anomalia07(null);
  tv.anomalia07(modo);
  const canvas = tv.mesh.material.map.image;
  assert.equal(canvas.width, 320);
  assert.equal(canvas.height, 240);
  images[`tv_${modo}`] = { png: canvas.encodeSync("png"), width: 320, height: 240 };
}

const planoURL = dibujoPlano07();
const match = /^data:image\/png;base64,([A-Za-z0-9+/=]+)$/.exec(planoURL);
assert.ok(match, "dibujoPlano07() did not return a PNG data URL");
const planoPNG = Buffer.from(match[1], "base64");
assert.equal(planoPNG.readUInt32BE(16), 680, "plano width");
assert.equal(planoPNG.readUInt32BE(20), 460, "plano height");
images.plano = { png: planoPNG, width: 680, height: 460 };

const order = ["cuadro_normal", "cuadro_dos", "cuadro_una", "cuadro_ninguna", "cuadro_cuatro", "cuadro_vigila",
  "foto_ap05", "espectro", "vigia", "plano", "tv_estatica", "tv_casa"];
const expected = new Map();
const manifest = { format: 1, images: {} };
for (const name of order) {
  const { png, width, height } = images[name];
  const bytes = Buffer.isBuffer(png) ? png : Buffer.from(png);
  assert.equal(bytes.readUInt32BE(0), 0x89504e47, `${name}: not a PNG`);
  expected.set(`${name}.png`, bytes);
  manifest.images[name] = { file: `${name}.png`, width, height, bytes: bytes.length,
    sha256: createHash("sha256").update(bytes).digest("hex") };
}
expected.set("anomalies.json", Buffer.from(JSON.stringify(manifest, null, 2) + "\n"));

const out = new URL("../assets/anomalies/", import.meta.url);
if (!check) await mkdir(out, { recursive: true });
const existing = check ? await readdir(out).catch(() => []) : [];
const extras = existing.filter((name) => name.endsWith(".png") && !expected.has(name));
assert.deepEqual(extras, [], "Unused anomaly PNG found; remove it and its .import sidecar explicitly");
for (const [name, bytes] of expected) {
  const path = new URL(name, out);
  const previous = await readFile(path).catch((error) => {
    if (error.code !== "ENOENT") throw error;
    return Buffer.alloc(0);
  });
  if (check) assert.ok(bytes.equals(previous), `Outdated or missing anomaly export: ${name}`);
  else if (!bytes.equals(previous)) await writeFile(path, bytes);
}
console.log(`ANOMALY_EXPORT ${check ? "checked" : "wrote"} ${order.length} textures, ` +
  `${Object.keys(manifest.images).length} manifest entries, fuente: anomaliasVista07/visitantes07/tele`);
