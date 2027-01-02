import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

const asset = (name) => readFileSync(new URL(`../assets/house.${name}`, import.meta.url));
const exporter = fileURLToPath(new URL("export_house.mjs", import.meta.url));
const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-6, `${a} != ${b}`);
const nearArray = (a, b) => {
  assert.equal(a.length, b.length);
  a.forEach((v, i) => near(v, b[i]));
};

function glb() {
  const file = asset("glb");
  assert.equal(file.toString("ascii", 0, 4), "glTF");
  assert.equal(file.readUInt32LE(4), 2);
  assert.equal(file.readUInt32LE(8), file.length);
  const jsonLength = file.readUInt32LE(12);
  assert.equal(file.toString("ascii", 16, 20), "JSON");
  const binStart = 20 + jsonLength;
  assert.equal(file.readUInt32LE(binStart) + binStart + 8, file.length);
  assert.equal(file.toString("ascii", binStart + 4, binStart + 8), "BIN\0");
  return [JSON.parse(file.subarray(20, binStart)), file.subarray(binStart + 8)];
}

test("exporter can reproduce both checked-in assets byte for byte", () => {
  const run = spawnSync(process.execPath, [exporter, "--check"], { encoding: "utf8" });
  assert.equal(run.status, 0, `${run.stdout}\n${run.stderr}`);
});

test("default house collision preserves source order, padding and duplicate obstacles", () => {
  const { solids, playerRadius } = JSON.parse(asset("json"));
  assert.equal(playerRadius, 0.24);
  assert.ok(solids.length > 40);
  assert.ok(solids.every((row) => row.length === 4 && row.every(Number.isFinite) && row[2] > 0.24 && row[3] > 0.24));
  nearArray(solids[0], [0, -6, 6.24, 0.31]);
  nearArray(solids[1], [-6, 0, 0.31, 6.24]);
  assert.equal(solids.filter(([x, z]) => x === 5.31 && z === -2.58).length, 2);
  nearArray(solids.at(-1), [3.13, 1.473, 0.74, 0.644]);
});

test("original visible and invisible action volumes stay in the house coordinate system", () => {
  const { interactDistance, actions } = JSON.parse(asset("json"));
  assert.equal(interactDistance, 2.14);
  assert.deepEqual(Object.keys(actions), ["bed", "television", "telephone", "front_door", "fridge"]);
  assert.deepEqual(Object.values(actions).map((obj) => obj.boxes.length), [2, 1, 43, 1, 8]);
  for (const { label, boxes } of Object.values(actions)) {
    assert.ok(label.length > 0);
    for (const [x, y, z, hw, hh, hd] of boxes) {
      assert.ok(Math.max(Math.abs(x), Math.abs(z)) < 6);
      assert.ok(y > 0 && y < 2.9 && hw > 0 && hh > 0 && hd > 0);
    }
  }
  nearArray(actions.front_door.boxes[0], [0, 1.21, 5.585, 1.31 / 2, 2.32 / 2, 0.045 / 2]);
  nearArray(actions.television.boxes[0], [-2.163, 0.976, 1.68, 0.024 / 2, 0.848 / 2, 1.213 / 2]);
  nearArray(actions.fridge.boxes[2].slice(0, 3), [3.13, 0.792, 1.885]);
});

test("GLB has native indexed/rounded geometry, material factors and visible self-contained PNGs", async () => {
  const [doc, bin] = glb();
  assert.equal(doc.asset.version, "2.0");
  assert.equal(doc.buffers.length, 1);
  assert.ok(doc.buffers[0].byteLength <= bin.length);
  assert.equal(doc.buffers[0].uri, undefined);
  for (const b of doc.bufferViews) assert.ok(b.byteOffset + b.byteLength <= bin.length);
  assert.ok(doc.meshes.length > 50);
  const primitives = doc.meshes.flatMap((m) => m.primitives);
  let triangles = 0;
  for (const p of primitives) {
    assert.equal(p.mode, 4);
    const { POSITION, NORMAL, TEXCOORD_0 } = p.attributes;
    assert.equal(doc.accessors[POSITION].type, "VEC3");
    assert.equal(doc.accessors[NORMAL].count, doc.accessors[POSITION].count);
    assert.equal(doc.accessors[TEXCOORD_0].count, doc.accessors[POSITION].count);
    // A material with no exported name indicates a source-only interaction
    // volume leaked into the render scene (e.g. active day-one portrait ray box).
    assert.ok(doc.materials[p.material]?.name, "nonvisual ray volume in rendered GLB");
    const count = doc.accessors[p.indices ?? POSITION].count;
    assert.equal(count % 3, 0);
    triangles += count / 3;
  }
  assert.ok(triangles > 28_000, `${triangles} triangles`);
  assert.ok(doc.images.length >= 16);
  const loadAdapter = createRequire(import.meta.url);
  const { createCanvas, loadImage } = loadAdapter(process.env.HOUSE_CANVAS ?? join(tmpdir(), "lacasa-house-canvas", "node_modules", "@napi-rs", "canvas"));
  for (const [i, image] of doc.images.entries()) {
    assert.equal(image.mimeType, "image/png");
    assert.equal(image.uri, undefined);
    const { byteOffset, byteLength } = doc.bufferViews[image.bufferView];
    assert.equal(bin.subarray(byteOffset, byteOffset + 8).toString("hex"), "89504e470d0a1a0a");
    const decoded = await loadImage(bin.subarray(byteOffset, byteOffset + byteLength));
    const context = createCanvas(decoded.width, decoded.height).getContext("2d");
    context.drawImage(decoded, 0, 0);
    const px = context.getImageData(0, 0, decoded.width, decoded.height).data;
    assert.ok(px.some((byte, j) => j % 4 === 3 && byte > 128), `texture ${i} is transparent or empty`);
  }
  assert.ok(doc.materials.some((mat) => mat.extensions?.KHR_materials_unlit && mat.pbrMetallicRoughness.baseColorTexture));
  assert.ok(doc.materials.some((mat) => mat.alphaMode === "BLEND" && mat.pbrMetallicRoughness.baseColorTexture));
  assert.ok(primitives.some(({ indices }) => indices !== undefined));
});

test("fridge hinge and TV screen retain native editable node hierarchy and transforms", () => {
  const [doc] = glb();
  const get = (name) => {
    const index = doc.nodes.findIndex((n) => n.name === name);
    assert.notEqual(index, -1, name);
    return [doc.nodes[index], index];
  };
  const [screen, screenIdx] = get("TVScreen");
  const [hinge, hingeIdx] = get("FridgeHinge");
  assert.ok(get("televisor")[0].children.includes(screenIdx));
  assert.ok(get("nevera")[0].children.includes(hingeIdx));
  nearArray(screen.translation, [-2.151, 0.984, 1.775]);
  nearArray(hinge.translation, [3.63, 0, 1.885]);
  assert.ok(hinge.children.some((i) => doc.nodes[i].mesh !== undefined));
  const [stock, stockIdx] = get("FridgeStock");
  assert.ok(get("nevera")[0].children.includes(stockIdx));
  assert.equal(stock.children.length, 6);
  for (let id = 0; id < 6; id++) {
    const [can, index] = get(`Can_${id}`);
    assert.ok(stock.children.includes(index));
    assert.ok(can.children.every((i) => doc.nodes[i].mesh !== undefined));
    nearArray(can.translation, [2.79 + id * 0.136, 1.162, 1.684]);
  }
});

test("day/night lighting records native window pane links and source values", () => {
  const [doc] = glb();
  const { lights, windows } = JSON.parse(asset("json"));
  assert.equal(windows.length, 4);
  for (const window of windows) {
    const pane = doc.nodes.find((node) => node.name === window.node);
    assert.ok(pane.mesh !== undefined);
    nearArray(pane.translation, window.position);
    const light = lights.find((l) => l.id === window.light);
    assert.equal(light.role, "window");
    assert.equal(light.dayIntensity, 4);
    assert.equal(light.nightIntensity, 0.14);
    assert.equal(window.dayColor, "#a9bbc8");
    assert.equal(window.nightColor, "#172437");
  }
  const ambient = lights.find((l) => l.role === "ambient");
  assert.equal(ambient.dayIntensity, 0.75);
  assert.equal(ambient.nightIntensity, 0.43);
  assert.equal(lights.filter((l) => l.role === "hallway").length, 4);
  assert.equal(lights.find((l) => l.role === "fridge").intensity, 0);
});
