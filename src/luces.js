import * as T from "three";
import {
  solids,
  scene,
  box,
  cyl,
  mat,
  brass,
  iron,
  cream,
  paint,
  solid,
  decoracion07,
} from "./taller.js";
export function contacts() {
  let map = paint((g, n) => {
    g.filter = "blur(27px)";
    g.fillStyle = "black";
    g.fillRect(73, 73, n - 146, n - 146);
  });
  let material = new T.MeshBasicMaterial({
    transparent: true,
    opacity: 0.54,
    depthWrite: false,
    map,
  });
  let tiles = new T.InstancedMesh(
    new T.PlaneGeometry(),
    material,
    solids.length,
  );
  let node = new T.Object3D();
  solids.forEach(([x, z, a, b], i) => {
    node.position.set(x, 0.04, z);
    node.scale.set(
      (a * 2 - 0.48) * 1.25 + 0.22,
      (b * 2 - 0.48) * 1.25 + 0.22,
      1,
    );
    node.rotation.x = -Math.PI / 2;
    node.updateMatrix();
    tiles.setMatrixAt(i, node.matrix);
  });
  tiles.raycast = () => {};
  scene.add(tiles);
}
const sky = new T.HemisphereLight(0xfff1de, 0x927c74, 0.56);
scene.add(sky);
const panes = new T.MeshBasicMaterial({
  map: paint((g, n) => {
    let l = g.createLinearGradient(0, 0, 0, n);
    l.addColorStop(0, "#e1e9fa");
    l.addColorStop(1, "#6c838c");
    g.fillStyle = l;
    g.fillRect(0, 0, n, n);
    for (let i = 0; i < 28; i++) {
      let x = i * 19,
        y = 70 + Math.sin(7 * i) * 112 + 135;
      g.fillStyle = "#19273749";
      g.fillRect(x, y, 5, n - y);
      for (let j = 0; j < 7; j++) {
        g.beginPath();
        g.moveTo(x, y + j * 25);
        g.lineTo(x - 15 - j * 4, y + j * 25 + 56);
        g.lineTo(x + 15 + j * 4, y + j * 25 + 56);
        g.fill();
      }
    }
    for (let i = 0; i < 1300; i++) {
      g.fillStyle = "#36454c19";
      g.fillRect(Math.random() * n, Math.random() * n, 1, Math.random() * 80);
    }
  }),
});
const windows = [];
export function daylight(day) {
  panes.color.set(day ? 0xa9bbc8 : 0x172437);
  sky.intensity = day ? 0.75 : 0.43;
  windows.forEach((l) => (l.intensity = day ? 4 : 0.14));
}
export function point(x, y, z, color, power, range) {
  let l = new T.PointLight(color, power, range, 1.65);
  scene.add(l);
  l.position.set(x, y, z);
  return l;
}
export function pendant(x, z, power, cold = false, shadow = true) {
  let color = cold ? 0xc0eaff : 0xffc580;
  cyl(x, 2.61, z, 0.017, 0.38, iron);
  cyl(x, 2.4, z, 0.24, 0.18, brass, 0.085);
  cyl(x, 2.305, z, 0.215, 0.035, mat(cold ? "#e7fbff" : "#ffe4a3", "luz"));
  const fill=point(x, 2.17, z, color, power * 0.46, 4.2);
  if (!shadow) return [fill];
  let l = new T.SpotLight(color, power, 5, 1.18, 0.68, 1.55);
  l.position.set(x, 2.24, z);
  l.target.position.set(x, 0, z);
  l.castShadow = true;
  l.shadow.mapSize.set(512, 512);
  l.shadow.bias = -0.0006;
  l.shadow.normalBias = 0.018;
  scene.add(l, l.target);
  return [fill,l];
}
export function lamp(x, y, z, h) {
  if (!y) solid(x, z, 0.44, 0.44);
  cyl(x, y + 0.025, z, 0.155, 0.05, iron);
  cyl(x, y + h / 2, z, 0.022, h, brass);
  cyl(x, y + h, z, 0.23, 0.29, mat("#ffc775", "luz"), 0.135);
  point(x, y + h - 0.18, z, 0xffa74d, 2.4, 2.6);
}
export function windowAt(x, z, sign) {
  box(x, 1.55, z, 2.28, 1.66, 0.08, iron);
  const cristal=box(x, 1.55, z + 0.05 * sign, 2.14, 1.51, 0.03, panes);
  decoracion07.ventanas.push({x,z,sign,cristal});
  for (let i of [-0.54, 0, 0.54])
    box(x + i, 1.55, z + 0.08 * sign, 0.048, 1.55, 0.05, iron);
  box(x, 1.77, z + 0.08 * sign, 2.16, 0.045, 0.04, iron);
  box(x, 0.72, z + 0.09 * sign, 2.36, 0.08, 0.23, cream);
  box(x, 2.49, z + 0.15 * sign, 2.76, 0.035, 0.04, brass);
  for (let s of [-1, 1])
    for (let i = 0; i < 10; i++)
      box(
        x + s * (1.25 - i * 0.058),
        1.43,
        z + sign * (0.155 + 0.046 * (i % 2)),
        0.088,
        2.1 + 0.024 * Math.sin(i),
        0.085,
        "#897065",
        "tela",
        0.03,
      );
  windows.push(point(x, 1.6, z + 0.36 * sign, 0xb5deff, 3, 4.4));
}
