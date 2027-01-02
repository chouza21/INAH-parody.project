import * as T from "three";
import {
  box,
  actions,
  cyl,
  solid,
  tag,
  scene,
  white,
  iron,
  cream,
  red,
  green,
  brass,
} from "./taller.js";
import { point } from "./luces.js";
import { bottle } from "./decoracion.js";
export function fridge(state, save, sfx, notice) {
  const hinge = new T.Group();
  scene.add(hinge);
  hinge.position.set(3.63, 0, 1.885);
  let angle = 0,
    goal = 0;
  let light = point(3.13, 1.68, 1.935, 0xcbeaff, 0, 1.48);
  function hits(x, z, a = angle) {
    let u = x - 3.63,
      v = z - 1.885,
      dx = u * Math.cos(a) - v * Math.sin(a),
      dz = u * Math.sin(a) + v * Math.cos(a);
    return Math.hypot(dx - Math.max(-1, Math.min(0, dx)), dz) < 0.32;
  }
  function toggle() {
    goal = goal ? 0 : 1.64;
    sfx("door");
  }
  const label = () => (goal ? "Cerrar nevera" : "Abrir nevera");
  solid(3.13, 1.473, 1, 0.808);
  for (let x of [2.67, 3.59])
    tag(box(x, 1, 1.47, 0.08, 1.98, 0.762, white, null, 0.024), label, toggle);
  box(3.13, 1, 1.16, 0.91, 1.97, 0.085, "#96a7a4");
  for (let y of [0.093, 0.577, 0.972, 1.368, 1.89])
    box(3.13, y, 1.49, 0.916, 0.05, 0.611, white);
  for (let [y, h] of [
    [0.792, 1.527],
    [1.762, 0.387],
  ])
    tag(
      box(-0.5, y, 0, 1, h, 0.122, "#d7dcbd", null, 0.037, hinge),
      label,
      toggle,
    );
  tag(
    box(-0.884, 1.265, 0.094, 0.049, 0.46, 0.075, iron, null, 0.02, hinge),
    label,
    toggle,
  );
  for (let [x, y, c] of [
    [-0.27, 1.718, red],
    [-0.43, 1.821, green],
    [-0.691, 1.76, brass],
  ])
    tag(
      box(x, y, 0.067, 0.095, 0.086, 0.024, c, null, 0.01, hinge),
      label,
      toggle,
    ).rotation.z = x;
  for (let i = 0; i < 4; i++) {
    bottle(2.84 + i * 0.174, 0.605, 1.48, i % 2 ? green : red);
    cyl(2.84 + i * 0.18, 0.24, 1.5, 0.085, 0.24, cream);
  }
  const stock = new Map();
  // Las latas conservan su hueco mientras sigan en la nevera.
  const slots = Array.from({ length: 6 }, (_, index) => {
    const slot = { id: null, parts: [] };
    let x = 2.79 + index * 0.136,
      y = 1.162,
      z = 1.684;
    const parts = slot.parts;
    const drink = () => {
      if (angle < 1.53 || slot.id === null || !state.beber(slot.id)) return;
      sync();
      save();
      sfx("can");
    };
    for (let [dy, r, h, c] of [
      [0, 0.057, 0.301, "#963e28"],
      [0, 0.059, 0.145, "#f3c976"],
      [0.151, 0.056, 0.018, white],
      [-0.147, 0.056, 0.016, white],
      [0.088, 0.058, 0.012, brass],
      [-0.088, 0.058, 0.012, brass],
    ])
      parts.push(
        tag(
          cyl(x, y + dy, z, r, h, c, r, scene),
          () => (angle > 1.53 ? "Beber cerveza" : ""),
          drink,
        ),
      );
    parts.push(
      tag(
        box(x, y, z + 0.059, 0.042, 0.053, 0.006, red, null, 0, scene),
        () => (angle > 1.53 ? "Beber cerveza" : ""),
        drink,
      ),
    );
    parts.at(-1).rotation.z = 0.785;
    parts.forEach((o) => o.removeFromParent());
    return slot;
  });
  const repisaCafe = new T.Group();
  repisaCafe.name = "capuchinos08";
  scene.add(repisaCafe);
  const cafes = new Map();
  function taza(id) {
    const grupo = new T.Group();
    const beber = () => {
      if (angle < 1.53 || !state.beberCafe08(id)) return;
      sync();
      save();
      sfx("can");
    };
    cyl(0, .068, 0, .053, .131, "#c69b6b", .037, grupo);
    cyl(0, .143, 0, .059, .019, cream, .056, grupo);
    cyl(0, .096, 0, .055, .061, "#603e37", .046, grupo);
    box(0,.098,.052,.045,.036,.004,"#f2dcab",null,0,grupo);
    for (const pieza of grupo.children)
      tag(pieza, () => angle > 1.53 ? "Beber capuchino" : "", beber);
    repisaCafe.add(grupo);
    return grupo;
  }
  function syncCafe() {
    const ids = new Set(state.capuchinos ?? []);
    for (const [id, grupo] of cafes) {
      if (ids.has(id)) continue;
      grupo.children.forEach(pieza => { actions.delete(pieza); pieza.geometry.dispose(); });
      grupo.removeFromParent();
      cafes.delete(id);
    }
    for (const id of ids) if (!cafes.has(id)) cafes.set(id,taza(id));
    const columnas = Math.max(6, Math.ceil(Math.sqrt(ids.size*1.65)));
    const filas = Math.max(3, Math.ceil(ids.size / columnas));
    const pasoX = .76 / columnas, pasoZ = .43 / filas;
    const escala = Math.min(1, pasoX/.126, pasoZ/.126);
    let i = 0;
    for (const grupo of cafes.values()) {
      grupo.position.set(2.75 + pasoX * (i % columnas + .5), 1.394, 1.74 - pasoZ * (Math.floor(i / columnas) + .5));
      grupo.scale.setScalar(escala);
      i++;
    }
  }
  function sync() {
    syncCafe();
    const ids = new Set(state.latas);
    for (const slot of slots) {
      if (slot.id === null || ids.has(slot.id)) continue;
      stock.delete(slot.id);
      slot.parts.forEach((o) => o.removeFromParent());
      slot.id = null;
    }
    for (const id of ids) {
      if (stock.size === slots.length) break;
      if (stock.has(id)) continue;
      const preferred = slots[id % slots.length];
      const slot =
        preferred.id === null ? preferred : slots.find((s) => s.id === null);
      slot.id = id;
      scene.add(...slot.parts);
      stock.set(id, slot.parts);
    }
  }
  sync();
  return {
    hits,
    stock,
    cafes,
    toggle,
    sync,
    update(dt, x, z) {
      if (angle === goal) return;
      let next =
        angle +
        Math.sign(goal - angle) * Math.min(dt * 2.88, Math.abs(goal - angle));
      if (hits(x, z, next)) {
        goal = goal ? 0 : 1.64;
        notice("Necesito dejar espacio a la puerta.");
        return;
      }
      angle = next;
      hinge.rotation.y = angle;
      light.intensity = 0.72 * angle;
    },
    get angle() {
      return angle;
    },
  };
}
