import {
  box,
  cyl,
  solid,
  wood,
  dark,
  brass,
  cream,
  iron,
  green,
  red,
  furniture as F,
} from "./taller.js";
import { movible, mueblesMovibles, decoracion07 } from "./taller.js";
import { pendant, windowAt } from "./luces.js";
import { art } from "./decoracion.js";
function wall(x, z, w, d) {
  solid(x, z, w, d);
  box(x, 1.4, z, w, 2.8, d, "#c6b59b", "papel");
  box(x, 0.44, z, w + 0.02, 0.88, d + 0.02, "#7c8070", "yeso");
  for (let y of [0.09, 0.9, 2.73])
    box(x, y, z, w + 0.05, y === 0.9 ? 0.045 : 0.14, d + 0.05, dark, "madera");
}
function partition(x, a, b, door, width = 1.24) {
  let l = door - width / 2,
    r = door + width / 2;
  wall(x, (a + l) / 2, 0.14, l - a);
  wall(x, (r + b) / 2, 0.14, b - r);
  box(x, 2.5, door, 0.14, 0.6, width, "#bbaa94", "papel");
  for (let z of [l, r]) box(x, 1.11, z, 0.24, 2.22, 0.095, wood, "madera");
  box(x, 2.19, door, 0.24, 0.1, width + 0.14, wood, "madera");
  box(x, 0.014, door, 0.2, 0.028, width, wood);
  box(x - Math.sign(x) * 0.1, 1.2, l - 0.24, 0.055, 0.12, 0.085, cream);
}
export const tile = (x, z) => x > 1.2 && z > -2;
export function house() {
  box(0, -0.06, 0, 12, 0.12, 12, "#ac7655", "tabla");
  box(0, 2.85, 0, 12, 0.1, 12, "#c9bda9", "yeso");
  for (let s of [-6, 6]) {
    wall(0, s, 12, 0.14);
    wall(s, 0, 0.14, 12);
  }
  wall(-3.6, -1.1, 4.8, 0.14);
  for (let z of [-2, 1]) wall(3.6, z, 4.8, 0.14);
  partition(-1.2, -6, -1.1, -2.38);
  partition(-1.2, -1.1, 6, 3.55, 2.1);
  partition(1.2, -6, -2, -3.56);
  partition(1.2, -2, 1, -0.38, 1.08);
  partition(1.2, 1, 6, 3.04, 1.55);
  partition(4.45, 1.07, 2.97, 2.03, 1);
  wall(5.22, 2.97, 1.55, 0.13);
  box(3.6, 0, 3.5, 4.8, 0.018, 5, "#af9f85", "baldosa");
  box(3.6, 0, -0.5, 4.8, 0.018, 3, "#9bafae", "baldosa");
  for (let z of [-1.89, 0.89])
    box(3.6, 1.32, z, 4.65, 2.64, 0.04, "#b9cecc", "baldosa");
  box(5.89, 1.32, -0.5, 0.04, 2.64, 2.8, "#b9cecc", "baldosa");
  for (let z of [-1.43, 0.41])
    box(1.31, 1.32, z, 0.04, 2.64, 0.83, "#b9cecc", "baldosa");
  for (let x of [-3.6, 3.55]) {
    windowAt(x, -5.84, 1);
    windowAt(x, 5.84, -1);
  }
  pendant(-3.3, -3.65, 4);
  pendant(-3.74, 2.44, 6);
  pendant(3.7, -3.96, 5);
  pendant(3.57, -0.52, 6, true);
  pendant(3.36, 3.65, 6);
  decoracion07.luzPasillo.push(...pendant(0, 4.46, 3), ...pendant(0, -1.93, 3.7));
  mueblesMovibles.cuadroPasillo=movible(() => {
    decoracion07.cuadro=art(-1.1,1.52,-.65,.71,Math.PI/2,true);
  });
  pendant(5.15, 2, 3, false, false);
  for (let i = 0; i < 14; i++)
    box(
      0.997,
      0.47,
      -2.66 + i * 0.086,
      0.18,
      0.72,
      0.071,
      "#ada28d",
      "yeso",
      0.028,
    );
  solid(1, -2.1, 0.2, 1.24);
  box(0, 0.012, 0.27, 1.23, 0.024, 7.64, "#884941", "tela");
  for (let x of [-0.54, 0.54])
    box(x, 0.026, 0.27, 0.034, 0.005, 7.5, "#c49960");
  entrance();
}
function entrance() {
  F(0, 5.846, 1.32, 2.38, 0.14, dark);
  for (let x of [-0.67, 0.67])
    box(x, 1.18, 5.75, 0.115, 2.39, 0.14, wood, "madera");
  box(0, 2.36, 5.75, 1.46, 0.11, 0.14, wood, "madera");
  for (let y of [0.54, 1.64])
    for (let x of [-0.28, 0.28]) {
      box(x, y, 5.763, 0.47, 0.86, 0.036, wood, "madera");
      box(x, y, 5.74, 0.4, 0.79, 0.026, dark, "madera");
    }
  for (let [x, y, r, c] of [
    [0, 1.57, 0.043, brass],
    [0, 1.57, 0.021, iron],
    [-0.48, 1.12, 0.06, brass],
    [-0.48, 1.12, 0.014, iron],
    [-0.48, 0.955, 0.067, brass],
  ])
    cyl(x, y, 5.7 + (c === iron ? -0.016 : 0), r, 0.09, c).rotation.x = 1.57;
  for (let x of [-0.72, -0.34]) box(x, 1.4, 5.68, 0.09, 0.13, 0.048, brass);
  for (let i = 0; i <= 19; i++)
    cyl(
      -0.72 + i * 0.02,
      1.4 - 0.095 * Math.sin((i * Math.PI) / 19),
      5.65,
      0.016,
      0.026,
      brass,
    ).rotation.z = i % 2 ? 1.57 : 0;
  box(0, 0.017, 5.22, 1.18, 0.034, 0.69, "#996e47", "tela");
  mueblesMovibles.mesita = movible(() => {
  F(0.9, 4.86, 0.34, 0.82, 1.1);
  box(0.89, 0.844, 4.86, 0.42, 0.055, 1.19, dark, "madera");
  for (let z of [4.73, 4.85]) {
    cyl(0.86, 0.884, z, 0.039, 0.014, brass);
    box(0.8, 0.884, z, 0.12, 0.015, 0.022, brass);
  }
  });
  solid(-0.94, 5.17, 0.33, 1.13);
  box(-1, 1.87, 5.17, 0.14, 0.13, 1.13, dark);
  for (let [z, c] of [
    [4.94, green],
    [5.41, "#664739"],
  ]) {
    cyl(-0.88, 1.88, z, 0.04, 0.16, brass);
    box(-0.91, 1.32, z, 0.215, 1.03, 0.39, c, "tela", 0.09);
    for (let a of [-1, 1])
      box(
        -0.83,
        1.43,
        z + a * 0.18,
        0.16,
        0.74,
        0.116,
        c,
        "tela",
        0.05,
      ).rotation.x = -a * 0.13;
  }
}
