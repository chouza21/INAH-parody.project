import * as T from "three";
import { MeshBVH, acceleratedRaycast } from "three-mesh-bvh";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { moverCaja07 } from "./geometria07.mjs";
export const scene = new T.Scene(),
  fixed = new T.Group(),
  solids = [],
  mats = new Map(),
  actions = new Map();
scene.add(fixed);
scene.fog = new T.FogExp2(0x19191c, 0.053);
let seed = 47;
export const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
export const wood = "#885337",
  dark = "#492e26",
  brass = "#ce9752",
  iron = "#363537",
  cream = "#e6d9bc",
  white = "#e5e4d7",
  green = "#55685d",
  red = "#813934";
export function paint(fn, n = 512) {
  let c = document.createElement("canvas");
  c.width = c.height = n;
  let g = c.getContext("2d", { willReadFrequently: true });
  fn(g, n);
  let t = new T.DataTexture(
    new Uint8Array(g.getImageData(0, 0, n, n).data.buffer),
    n,
    n,
  );
  t.flipY = true;
  t.generateMipmaps = true;
  t.minFilter = T.LinearMipMapLinearFilter;
  t.magFilter = T.LinearFilter;
  t.needsUpdate = true;
  t.colorSpace = T.SRGBColorSpace;
  t.wrapS = t.wrapT = T.RepeatWrapping;
  t.anisotropy = 4;
  return t;
}
function texture(type) {
  return paint((g, n) => {
    g.fillStyle = "#eeeae4";
    g.fillRect(0, 0, n, n);
    for (let i = 0; i < 600; i++) {
      g.fillStyle = `rgba(64,39,20,${rnd() * 0.045})`;
      g.beginPath();
      g.arc(rnd() * n, rnd() * n, rnd() * 32, 0, 7);
      g.fill();
    }
    if (type === "papel")
      for (let x = 0; x < n; x += 32) {
        g.fillStyle = "#44311b23";
        g.fillRect(x, 0, 3, n);
        for (let y = 0; y < n; y += 64) {
          g.beginPath();
          g.ellipse(x + 16, y + 22, 4, 11, 0.48, 0, 7);
          g.fill();
        }
      }
    if (type === "madera" || type === "tabla")
      for (let i = 0; i < 3500; i++) {
        g.fillStyle = `rgba(50,21,5,${rnd() * 0.14})`;
        g.fillRect(rnd() * n, rnd() * n, rnd() * 160, rnd() * 2);
      }
    if (type === "tabla" || type === "baldosa") {
      let a = type === "tabla" ? 256 : 64,
        b = type === "tabla" ? 32 : 64;
      for (let y = 0; y < n; y += b)
        for (let x = (y / b) % 2 && a > 64 ? -128 : 0; x < n; x += a) {
          g.fillStyle = `rgba(53,26,10,${rnd() * 0.24})`;
          g.fillRect(x, y, a, b);
          g.strokeStyle = "#392d2699";
          g.lineWidth = 2;
          g.strokeRect(x, y, a, b);
          if (a === 64) {
            g.fillStyle = "#324841aa";
            g.fillRect(x - 5, y - 5, 10, 10);
          }
        }
    }
    let d = g.getImageData(0, 0, n, n);
    for (let i = 0; i < d.data.length; i += 4) {
      let l = (rnd() - 0.5) * (type === "tela" ? 100 : 43);
      for (let k = 0; k < 3; k++) d.data[i + k] += l;
    }
    g.putImageData(d, 0, 0);
  });
}
export function mat(c, type = "liso") {
  if (c.isMaterial) return c;
  let key = c + type;
  if (!mats.has(key))
    mats.set(
      key,
      type === "luz"
        ? new T.MeshBasicMaterial({ color: c })
        : new T.MeshLambertMaterial({ color: c, map: maps[type] || null }),
    );
  return mats.get(key);
}
const maps = Object.fromEntries(
  ["papel", "madera", "tabla", "tela", "yeso", "baldosa"].map((k) => [
    k,
    texture(k),
  ]),
);
function mesh(geo, x, y, z, c, t, parent) {
  let m = new T.Mesh(geo, mat(c, t));
  m.position.set(x, y, z);
  parent.add(m);
  m.castShadow = m.receiveShadow = true;
  return m;
}
export function box(x, y, z, w, h, d, c, t, r = 0, parent = fixed) {
  let geo = r
    ? new RoundedBoxGeometry(w, h, d, 1, r)
    : new T.BoxGeometry(w, h, d);
  if (!r && maps[t]) {
    let uv = geo.attributes.uv;
    for (let i = 0; i < uv.count; i++) {
      let face = i >> 3;
      uv.setXY(
        i,
        (uv.getX(i) * (face === 0 ? d : w)) / 2,
        (uv.getY(i) * (face === 1 ? d : h)) / 2,
      );
    }
  }
  return mesh(geo, x, y, z, c, t, parent);
}
export function cyl(x, y, z, r, h, c, top = r, parent = fixed) {
  return mesh(new T.CylinderGeometry(top, r, h, 24), x, y, z, c, null, parent);
}
export function solid(x, z, w, d) {
  solids.push([x, z, w / 2 + 0.24, d / 2 + 0.24]);
}
export function block(x, z) {
  return solids.some(
    ([a, b, w, d]) => Math.abs(a - x) < w && Math.abs(z - b) < d,
  );
}
export const mueblesMovibles = {};
export const decoracion07 = { libros: [], reloj: [], ventanas: [], luzPasillo: [] };
// Conserva las piezas y colisiones por mueble antes de fusionar el decorado.
export function movible(dibujar, pivote) {
  const i = fixed.children.length, j = solids.length;
  dibujar();
  const grupo = new T.Group();
  const piezas = fixed.children.slice(i);
  grupo.add(...piezas);
  scene.add(grupo);
  const volumenes = solids.slice(j), origenes = volumenes.map(v=>[...v]);
  const [px,pz] = pivote ?? origenes[0] ?? [0,0];
  return { grupo, piezas, volumenes, origenes, pivote:[px,pz], mover(dx=0,dz=0,dy=0,yaw=0) {
    const c=Math.cos(yaw), s=Math.sin(yaw);
    grupo.rotation.y=yaw;
    grupo.position.set(dx+px-c*px-s*pz,dy,dz+pz+s*px-c*pz);
    volumenes.forEach((v,k) => Object.assign(v,moverCaja07(origenes[k],[px,pz],dx,dz,yaw)));
    grupo.updateMatrixWorld(true);
  } };
}
export function furniture(x, z, w, h, d, c = wood, t = "madera", r = 0.015) {
  solid(x, z, w, d);
  return box(x, h / 2, z, w, h, d, c, t, r);
}
export function tag(obj, label, act) {
  actions.set(obj, { label, act });
  return obj;
}
export function batch() {
  let groups = new Map();
  for (let m of [...fixed.children]) {
    if (!m.isMesh || actions.has(m) || decoracion07.foto===m || decoracion07.libros.includes(m) || m.userData.retrato08 ||
        decoracion07.reloj.includes(m) || decoracion07.ventanas.some(w=>w.cristal===m)) continue;
    let key = m.material;
    if (!groups.has(key)) groups.set(key, []);
    m.updateMatrix();
    let g = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry;
    groups.get(key).push(g.applyMatrix4(m.matrix));
    fixed.remove(m);
  }
  for (let [material, arr] of groups) {
    let obj = mesh(mergeGeometries(arr), 0, 0, 0, material, null, fixed);
    if (obj.geometry.attributes.position.count > 450) {
      obj.geometry.boundsTree = new MeshBVH(obj.geometry);
      obj.raycast = acceleratedRaycast;
    }
  }
}
export function decal(x, y, z, w, h, fn, angle = 0) {
  let m = mesh(
    new T.PlaneGeometry(w, h),
    x,
    y,
    z,
    new T.MeshLambertMaterial({ map: paint(fn) }),
    null,
    fixed,
  );
  m.rotation.y = angle;
  return m;
}
