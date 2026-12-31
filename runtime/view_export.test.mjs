import assert from 'node:assert/strict';
import test from 'node:test';
import * as T from 'three';
import { createCanvas, loadImage } from '@napi-rs/canvas';
import { Reflector } from 'three/addons/objects/Reflector.js';
import { captureView } from './view_export.mjs';

function fixture() {
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(69, 16 / 9, 0.038, 32);
  camera.position.z = 5;
  const renderer = {};
  return { scene, camera, renderer, capture: () => captureView(scene, camera, renderer) };
}

const id = (resource) => String(resource.id);
function unpack(field, read = 'readFloatLE') {
  const bytes = Buffer.from(field, 'base64');
  assert.equal(bytes.length % 4, 0);
  return Array.from({ length: bytes.length / 4 }, (_, i) => bytes[read](i * 4));
}

test('export preserves indexed Three geometry, world transforms and isolated per-renderer deltas', () => {
  const { scene, camera, capture } = fixture();
  const parent = new T.Group();
  const geometry = new T.PlaneGeometry(2, 1);
  const material = new T.MeshBasicMaterial({ color: 0x8797bc, alphaTest: 0.23, side: T.DoubleSide });
  const mesh = new T.Mesh(geometry, material);
  const raycast = mesh.raycast;
  mesh.castShadow = true;
  parent.position.set(1, 0, -2);
  mesh.position.set(0, 0.5, 0);
  parent.add(mesh);
  scene.add(parent);

  const first = capture();
  assert.deepEqual(JSON.parse(JSON.stringify(first)), first);
  assert.deepEqual(first.meshes[0].matrix.slice(12, 15), [1, 0.5, -2]);
  assert.equal(first.meshes[0].geometry, id(geometry));
  assert.equal(first.meshes[0].castShadow, true);
  assert.deepEqual(unpack(first.geometries[id(geometry)].p), [...geometry.attributes.position.array]);
  assert.deepEqual(unpack(first.geometries[id(geometry)].n), [...geometry.attributes.normal.array]);
  assert.deepEqual(unpack(first.geometries[id(geometry)].uv), [...geometry.attributes.uv.array]);
  assert.deepEqual(unpack(first.geometries[id(geometry)].i, 'readInt32LE'), [...geometry.index.array]);
  assert.equal(first.materials[id(material)].unlit, true);
  assert.equal(first.materials[id(material)].alphaTest, 0.23);
  assert.equal(first.materials[id(material)].doubleSided, true);
  assert.deepEqual(first.materials[id(material)].color, material.color.toArray());

  first.meshes[0].matrix[12] = 100;
  first.materials[id(material)].color[0] = 10;
  const second = capture();
  assert.deepEqual(second.geometries, {});
  assert.deepEqual(second.materials, {});
  assert.deepEqual(second.textures, {});
  assert.equal(second.meshes[0].matrix[12], 1);
  assert.equal(mesh.raycast, raycast);
  assert.equal(mesh.geometry, geometry);
  assert.deepEqual(captureView(scene, camera, {}).materials[id(material)].color, material.color.toArray());
});

test('dynamic sprite UVs and vertex deformation refresh only changed definitions under the same ID', () => {
  const { scene, capture } = fixture();
  const geometry = new T.PlaneGeometry(1, 1, 2, 2);
  const mesh = new T.Mesh(geometry, new T.MeshLambertMaterial());
  scene.add(mesh);
  capture();

  geometry.attributes.uv.setY(1, 0.625);
  geometry.attributes.position.setZ(1, 0.1875);
  geometry.attributes.uv.needsUpdate = geometry.attributes.position.needsUpdate = true;
  mesh.scale.set(0.9, 1.8, 1);
  const changed = capture();
  const updated = changed.geometries[id(geometry)];
  assert.equal(changed.meshes[0].geometry, id(geometry));
  assert.equal(changed.meshes[0].matrix[5], 1.8);
  assert.equal(unpack(updated.uv)[3], 0.625);
  assert.equal(unpack(updated.p)[5], 0.1875);
  assert.deepEqual(changed.materials, {});

  geometry.attributes.uv.needsUpdate = geometry.attributes.position.needsUpdate = true;
  assert.deepEqual(capture().geometries, {});
  geometry.setAttribute('uv', geometry.attributes.uv.clone());
  assert.deepEqual(capture().geometries, {});
  geometry.deleteAttribute('uv');
  assert.equal('uv' in capture().geometries[id(geometry)], false);
});

test('draw ranges intersect visible groups without changing original groups or index', () => {
  const { scene, capture } = fixture();
  const geometry = new T.BoxGeometry();
  geometry.setDrawRange(3, 10);
  const materials = geometry.groups.map(() => new T.MeshLambertMaterial());
  materials[1].visible = false;
  const mesh = new T.Mesh(geometry, materials);
  scene.add(mesh);
  const before = [...geometry.index.array];

  const first = capture();
  assert.deepEqual(first.meshes.map((m) => m.material), [id(materials[0])]);
  assert.deepEqual(unpack(first.geometries[first.meshes[0].geometry].i, 'readInt32LE'), before.slice(3, 6));
  assert.deepEqual([...geometry.index.array], before);
  assert.equal(geometry.groups.length, 6);
  assert.deepEqual(geometry.drawRange, { start: 3, count: 10 });

  materials[1].visible = true;
  const second = capture();
  assert.equal(second.meshes[0].id, first.meshes[0].id);
  assert.deepEqual(second.meshes.map((m) => m.material), [id(materials[0]), id(materials[1])]);
  assert.deepEqual(unpack(second.geometries[second.meshes[1].geometry].i, 'readInt32LE'), before.slice(6, 12));
  assert.equal(first.meshes[0].geometry in second.geometries, false);

  const nonindexed = new T.PlaneGeometry().toNonIndexed();
  nonindexed.setDrawRange(3, 3);
  const single = new T.Mesh(nonindexed, materials[0]);
  scene.add(single);
  assert.deepEqual(unpack(capture().geometries[id(nonindexed)].i, 'readInt32LE'), [3, 4, 5]);
});

test('visibility, layers and the camera frustum suppress drawables without changing interaction objects', () => {
  const { scene, camera, renderer, capture } = fixture();
  const parent = new T.Group();
  const mesh = new T.Mesh(new T.BoxGeometry(), new T.MeshBasicMaterial());
  parent.add(mesh);
  scene.add(parent);
  parent.visible = false;
  assert.deepEqual(capture().meshes, []);
  parent.visible = true;
  mesh.material.visible = false;
  assert.deepEqual(capture().meshes, []);
  mesh.material.visible = true;
  mesh.layers.set(3);
  assert.deepEqual(capture().meshes, []);
  camera.layers.enable(3);
  mesh.position.x = 100;
  assert.deepEqual(capture().meshes, []);
  assert.equal(mesh.geometry.boundingSphere, null);
  mesh.frustumCulled = false;
  assert.equal(capture().meshes.length, 1);

  mesh.frustumCulled = true;
  mesh.castShadow = true;
  renderer.shadowMap = { enabled: true };
  assert.equal(capture().meshes.length, 1, 'retain off-screen shadow casters for native shadows');
  assert.equal(mesh.visible, true);
  assert.equal(mesh.parent, parent);
});

test('InstancedMesh preserves active count, local matrices and a separate world transform', () => {
  const { scene, capture } = fixture();
  const mesh = new T.InstancedMesh(new T.PlaneGeometry(), new T.MeshBasicMaterial(), 3);
  const matrix = new T.Matrix4();
  mesh.count = 2;
  mesh.position.set(1, 0.125, -1.5);
  mesh.setMatrixAt(0, matrix.makeTranslation(-1, 0, 0));
  mesh.setMatrixAt(1, matrix.makeTranslation(0, 1, 0));
  mesh.setColorAt(0, new T.Color(0.5, 0.25, 1));
  scene.add(mesh);
  const first = capture().meshes[0];
  assert.deepEqual(first.matrix.slice(12, 15), [1, 0.125, -1.5]);
  assert.equal(first.instances.length, 2);
  assert.deepEqual(first.instances[0].slice(12, 15), [-1, 0, 0]);
  assert.deepEqual(first.instances[1].slice(12, 15), [0, 1, 0]);
  assert.deepEqual(first.instanceColors[0], [0.5, 0.25, 1]);

  mesh.setMatrixAt(1, matrix.makeTranslation(0, 0, -2));
  mesh.instanceMatrix.needsUpdate = true;
  const second = capture();
  assert.deepEqual(second.geometries, {});
  assert.deepEqual(second.meshes[0].instances[1].slice(12, 15), [0, 0, -2]);
  mesh.count = 0;
  assert.deepEqual(capture().meshes, []);
});

async function pixels(definition) {
  const png = Buffer.from(definition.png, 'base64');
  assert.equal(png.subarray(1, 4).toString('ascii'), 'PNG');
  const image = await loadImage(png);
  const context = createCanvas(image.width, image.height).getContext('2d');
  context.drawImage(image, 0, 0);
  return [...context.getImageData(0, 0, image.width, image.height).data];
}

test('CanvasTexture and a regular image map export in native UV orientation and update by version', async () => {
  const { scene, capture } = fixture();
  const canvas = createCanvas(1, 2);
  const context = canvas.getContext('2d');
  context.fillStyle = '#ff0000';
  context.fillRect(0, 0, 1, 1);
  context.fillStyle = '#0000ff';
  context.fillRect(0, 1, 1, 1);
  const canvasMap = new T.CanvasTexture(canvas);
  const imageMap = new T.Texture(await loadImage(canvas.toBuffer('image/png')));
  const canvasMaterial = new T.MeshBasicMaterial({ map: canvasMap });
  const geometry = new T.PlaneGeometry();
  scene.add(new T.Mesh(geometry, canvasMaterial), new T.Mesh(geometry, new T.MeshBasicMaterial({ map: imageMap })));
  const first = capture();
  const expected = [0, 0, 255, 255, 255, 0, 0, 255];
  assert.deepEqual(await pixels(first.textures[id(canvasMap)]), expected);
  assert.deepEqual(await pixels(first.textures[id(imageMap)]), expected);
  assert.equal(first.textures[id(canvasMap)].flipY, false);
  assert.equal(first.materials[id(canvasMaterial)].texture, id(canvasMap));
  assert.deepEqual(capture().textures, {});

  canvasMap.needsUpdate = true;
  assert.deepEqual(capture().textures, {}, 'identical encoded pixels do not cross the bridge again');
  context.clearRect(0, 0, 1, 1);
  canvasMap.needsUpdate = true;
  const frame = capture();
  assert.deepEqual(Object.keys(frame.textures), [id(canvasMap)]);
  assert.deepEqual(await pixels(frame.textures[id(canvasMap)]), [0, 0, 255, 255, 0, 0, 0, 0]);
  assert.deepEqual(frame.materials, {});
});

test('DataTexture painter maps retain alpha, wrapping and texture transform metadata', async () => {
  const { scene, capture } = fixture();
  const map = new T.DataTexture(new Uint8Array([255, 0, 0, 128, 0, 255, 0, 255]), 1, 2);
  map.colorSpace = T.SRGBColorSpace;
  map.wrapS = map.wrapT = T.RepeatWrapping;
  map.repeat.set(2, 3);
  map.offset.set(0.125, -0.5);
  map.needsUpdate = true;
  scene.add(new T.Mesh(new T.PlaneGeometry(), new T.MeshLambertMaterial({ map })));
  const first = capture().textures[id(map)];
  assert.deepEqual(await pixels(first), [255, 0, 0, 128, 0, 255, 0, 255]);
  assert.deepEqual(first.repeat, [2, 3]);
  assert.deepEqual(first.offset, [0.125, -0.5]);
  assert.equal(first.repeatEnabled, true);
  assert.equal(first.colorSpace, T.SRGBColorSpace);

  map.flipY = true;
  map.rotation = Math.PI / 2;
  const flipped = capture().textures[id(map)];
  assert.deepEqual(await pixels(flipped), [0, 255, 0, 255, 255, 0, 0, 128]);
  assert.equal(flipped.flipY, false);
  assert.equal(flipped.uvMatrix.length, 9);
  assert.deepEqual(map.matrix.elements, new T.Matrix3().elements, 'must not edit original texture transform');
});

test('material deltas detect tint, map swapping, emissive map, alpha and blending without needsUpdate', () => {
  const { scene, capture } = fixture();
  const map = new T.CanvasTexture(createCanvas(1, 1));
  const material = new T.MeshStandardMaterial({ map, color: 0x8797bc, opacity: 0.35, transparent: true,
    depthWrite: false, roughness: 0.2, blending: T.AdditiveBlending });
  const mesh = new T.Mesh(new T.PlaneGeometry(), material);
  scene.add(mesh);
  const first = capture().materials[id(material)];
  assert.equal(first.blending, T.AdditiveBlending);
  assert.equal(first.roughness, 0.2);
  assert.equal(first.depthWrite, false);
  assert.equal(first.opacity, 0.35);
  assert.equal(first.transparent, true);

  const secondMap = new T.CanvasTexture(createCanvas(1, 1));
  material.map = secondMap;
  material.color.setHex(0x172437);
  material.emissive.setHex(0xff1406);
  material.emissiveMap = secondMap;
  material.emissiveIntensity = 1.6;
  material.opacity = 0.5;
  const changed = capture();
  assert.deepEqual(Object.keys(changed.textures), [id(secondMap)]);
  assert.deepEqual(changed.geometries, {});
  assert.equal(changed.meshes[0].material, id(material));
  assert.deepEqual(changed.materials[id(material)].color, material.color.toArray());
  assert.equal(changed.materials[id(material)].texture, id(secondMap));
  assert.equal(changed.materials[id(material)].emissiveTexture, id(secondMap));
  assert.deepEqual(changed.materials[id(material)].emissive, material.emissive.toArray());
  assert.equal(changed.materials[id(material)].emissiveIntensity, 1.6);
  assert.deepEqual(capture().materials, {});
});

test('Reflector exports native mirror dimensions and the reflected scene without a WebGL pass', () => {
  const { scene, capture } = fixture();
  const mirror = new Reflector(new T.PlaneGeometry(1.18, 0.97), { color: 0x909f9d });
  mirror.onBeforeRender = () => assert.fail('native capture ran the WebGL reflection');
  const reflected = new T.Mesh(new T.BoxGeometry(), new T.MeshBasicMaterial());
  reflected.position.set(1, 0, 8);
  scene.add(mirror, reflected);
  const first = capture();
  const surface = first.meshes.find(draw => draw.id === id(mirror));
  const material = first.materials[surface.material];
  assert.deepEqual(material.color, new T.Color(0x909f9d).toArray());
  assert.equal(material.unlit, true);
  assert.equal(material.mirrorFallback, true);
  assert.deepEqual(surface.mirrorSize, [1.18, 0.97]);
  assert.ok(first.meshes.some(draw => draw.id === id(reflected)));
  assert.deepEqual(first.textures, {});
  mirror.visible = false;
  assert.deepEqual(capture().meshes, []);
});

test('capture exports world-space lights, day/night ambient, fog and projection shift', () => {
  const { scene, camera, capture } = fixture();
  scene.background = new T.Color(0x19191c);
  scene.fog = new T.FogExp2(0x191922, 0.053);
  const hemisphere = new T.HemisphereLight(0xfff1de, 0x927c74, 0.75);
  const spot = new T.SpotLight(0xffc580, 7, 5, 1.18, 0.68, 1.55);
  spot.position.set(1, 2.24, 0);
  spot.castShadow = true;
  spot.target.position.x = 1;
  const point = new T.PointLight(0xff1608, 0, 1.65);
  const directional = new T.DirectionalLight(0xffffff, 0.4);
  const group = new T.Group();
  group.position.set(2, 0, 3);
  group.add(spot, spot.target);
  scene.add(hemisphere, group, point, directional);
  camera.setViewOffset(1280, 720, 1280 * 0.22, 0, 1280, 720);

  const first = capture();
  assert.equal(first.camera.shiftX, camera.projectionMatrix.elements[8]);
  assert.ok(Math.abs(first.camera.shiftX - 0.44) < 1e-12);
  assert.ok(Math.abs(first.camera.fov - camera.fov) < 1e-12);
  assert.deepEqual(first.env.background, scene.background.toArray());
  assert.deepEqual(first.env.fogColor, scene.fog.color.toArray());
  assert.equal(first.env.fogDensity, 0.053);
  assert.equal(first.env.fogType, 'exp2');
  assert.deepEqual(first.env.hemisphere[0].ground, hemisphere.groundColor.toArray());
  assert.deepEqual(first.env.hemisphere[0].direction, [0, 1, 0]);
  assert.equal(first.env.ambientEnergy, 0.75);
  const loaded = first.lights.find((l) => l.id === id(spot));
  assert.deepEqual(loaded.matrix.slice(12, 15), [3, 2.24, 3]);
  assert.deepEqual(loaded.target, [3, 0, 3]);
  assert.equal(loaded.angle, 1.18);
  assert.equal(loaded.penumbra, 0.68);
  assert.equal(loaded.decay, 1.55);
  assert.equal(loaded.castShadow, true);
  assert.deepEqual(first.lights.map((l) => l.type), ['spot', 'point', 'directional']);
  assert.equal(first.lights[1].intensity, 0);

  hemisphere.intensity = 0.43;
  point.intensity = 0.72;
  group.visible = false;
  scene.fog = new T.Fog(0x221919, 3, 12);
  camera.clearViewOffset();
  const second = capture();
  assert.equal(second.camera.shiftX, undefined);
  assert.equal(second.env.ambientEnergy, 0.43);
  assert.equal(second.env.fogType, 'linear');
  assert.equal(second.env.fogNear, 3);
  assert.equal(second.env.fogFar, 12);
  assert.deepEqual(second.lights.map((l) => l.intensity), [0.72, 0.4]);
});

test('orthographic camera describes its projected size and offsets', () => {
  const { scene } = fixture();
  const camera = new T.OrthographicCamera(-3, 5, 2, -2, 0.1, 100);
  const view = captureView(scene, camera);
  assert.equal(view.camera.orthographic, true);
  assert.equal(view.camera.size, 4);
  assert.equal(view.camera.aspect, 2);
  assert.equal(view.camera.shiftX, 0.25);
});

test('Three.Sprite exports a camera-facing quad with scale, center, rotation and material changes', () => {
  const { scene, camera, capture } = fixture();
  const parent = new T.Group();
  const map = new T.CanvasTexture(createCanvas(1, 1));
  const material = new T.SpriteMaterial({ map, opacity: 0.3, depthWrite: false });
  const sprite = new T.Sprite(material);
  sprite.scale.set(2, 1, 1);
  sprite.center.set(0, 0.5);
  sprite.material.rotation = Math.PI / 2;
  parent.position.set(0, 0, -0.5);
  parent.add(sprite);
  scene.add(parent);
  const original = sprite.geometry;

  const first = capture();
  const mesh = first.meshes[0];
  assert.equal(mesh.id, id(sprite));
  assert.deepEqual(unpack(first.geometries[mesh.geometry].uv), [0, 0, 1, 0, 1, 1, 0, 1]);
  assert.ok(Math.abs(mesh.matrix[0]) < 1e-12);
  assert.deepEqual(mesh.matrix.slice(1, 3), [2, 0]);
  assert.equal(mesh.matrix[4], -1);
  assert.deepEqual(mesh.matrix.slice(13, 15), [1, -0.5]);
  assert.equal(first.materials[id(material)].unlit, true);
  assert.equal(first.materials[id(material)].transparent, true);
  assert.equal(first.materials[id(material)].depthWrite, false);

  camera.rotation.z = Math.PI / 2;
  material.opacity = 0.6;
  const second = capture();
  assert.deepEqual(second.geometries, {});
  assert.equal(second.meshes[0].id, id(sprite));
  assert.ok(Math.abs(second.meshes[0].matrix[0] + 2) < 1e-12);
  assert.equal(second.materials[id(material)].opacity, 0.6);
  assert.equal(sprite.geometry, original);
});
