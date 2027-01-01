import * as T from "three";
import { Reflector } from "three/addons/objects/Reflector.js";
import {
  box,
  cyl,
  wood,
  dark,
  brass,
  cream,
  white,
  iron,
  red,
  green,
  furniture as F,
  fixed,
  movible,
  mueblesMovibles,
  decoracion07,
  solid,
  rnd,
  mat,
  scene,
} from "./taller.js";
import { centroSofa07 } from "./obra07.mjs";
import { lamp } from "./luces.js";
import { art, table, chair, rug, bottle, photos } from "./decoracion.js";
function wardrobe(x, z, w, s) {
  F(x, z, w, 2.13, 0.62, dark);
  for (let i of [-1, 1]) {
    box(
      x + i * w * 0.245,
      1.08,
      z + s * 0.33,
      w * 0.475,
      1.98,
      0.045,
      wood,
      "madera",
    );
    box(x + i * 0.079, 1.07, z + s * 0.38, 0.026, 0.23, 0.05, brass);
  }
}
function bed(x, z, s, main) {
  let w = main ? 1.69 : 1.04;
  F(x, z, 2.21, 0.36, w, dark);
  box(x - s * 1.04, 0.59, z, 0.13, 0.98, w + 0.08, wood, "madera", 0.04);
  let bed = box(x, 0.45, z, 2.09, 0.24, w, cream, "tela", 0.09);
  for (let i of main ? [-0.41, 0.41] : [0])
    box(
      x - s * 0.69,
      0.612,
      z + i,
      0.53,
      0.19,
      0.74,
      white,
      "tela",
      0.092,
    ).rotation.z = -s * 0.12;
  let cover = box(
    x + s * 0.36,
    0.53,
    z,
    1.46,
    0.29,
    w + 0.065,
    main ? "#52706c" : "#887867",
    "tela",
    0.095,
  );
  box(x - s * 0.254, 0.676, z, 0.26, 0.061, w + 0.04, cream, "tela", 0.024);
  for (let j of [0.65, 0.7, 0.87])
    box(x + s * j, 0.677, z, 0.03, 0.009, w - 0.09, "#c29c72");
  return [cover, bed];
}
export function bedrooms() {
  let main = bed(-4.64, -4.21, 1, true);
  F(-5.41, -2.86, 0.75, 0.66, 0.68);
  lamp(-5.49, 0.66, -2.77, 0.44);
  box(-5.22, 0.759, -3, 0.14, 0.196, 0.282, iron, null, 0.03);
  for (let i = 0; i < 4; i++)
    box(
      -5.145,
      0.776,
      -3 + i * 0.05 - 0.075,
      0.01,
      0.054,
      0.018,
      mat("#dd4924", "luz"),
    );
  wardrobe(-2.16, -5.43, 1.5, 1);
  F(-4.67, -1.6, 1.95, 0.93, 0.64);
  for (let i = 0; i < 4; i++) {
    box(-4.67, 0.16 + 0.217 * i, -1.94, 1.86, 0.18, 0.04, dark, "madera");
    box(-4.67, 0.16 + 0.217 * i, -1.976, 0.23, 0.026, 0.04, brass);
  }
  for (let i = 0; i < 3; i++)
    box(
      -4.29,
      0.975 + 0.08 * i,
      -1.61,
      0.55,
      0.09,
      0.43,
      [green, cream, red][i],
      "tela",
      0.04,
    ).rotation.y = 0.11 * i;

  art(-5.85, 1.8, -4.21, 1.26, Math.PI / 2);
  rug(-2.7, -3.96, 1.42, 2.13);
  bed(4.62, -4.83, -1, false);
  F(5.41, -3.83, 0.68, 0.59, 0.63);
  lamp(5.41, 0.59, -3.83, 0.45);
  wardrobe(2.23, -5.4, 1.35, 1);
  chair(3.35, -2.53, 1);
  for (let i = 0; i < 3; i++) {
    let x = i === 1 ? 4.6 : 5.31,
      y = i === 2 ? 0.55 : 0;
    solid(x, -2.58, 0.65, 0.64);
    box(x, y + 0.275, -2.58, 0.65, 0.55, 0.64, "#ac825b", "yeso");
    box(x, y + 0.278, -2.58, 0.1, 0.56, 0.65, "#d7ba87");
  }
  return main;
}
function seat(x, z, n, s) {
  let c = n === 1 ? "#8f5446" : "#737653",
    w = n * 0.749;
  F(x, z, 1, 0.36, w + 0.32, c, "tela", 0.09);
  box(x - s * 0.4, 0.65, z, 0.24, 0.81, w + 0.28, c, "tela", 0.11);
  for (let i of [-1, 1])
    box(x, 0.49, z + i * (w / 2 + 0.065), 1, 0.41, 0.19, c, "tela", 0.09);
  for (let i = 0; i < n; i++) {
    let b = z - w / 2 + 0.375 + i * 0.749;
    box(x + s * 0.066, 0.413, b, 0.74, 0.21, 0.74, c, "tela", 0.08);
    box(x - s * 0.265, 0.784, b, 0.21, 0.601, 0.74, c, "tela", 0.1).rotation.z =
      s * 0.15;
  }
}
export function living() {
  // El cuadro móvil sustituye al primero de la hilera de fotos del pasillo.
  const inicio = fixed.children.length;
  photos();
  for (const pieza of fixed.children.slice(inicio)) {
    if (pieza.position.z === -.58 && pieza.position.x < 0) pieza.removeFromParent();
  }
  mueblesMovibles.sofa = movible(() => seat(...centroSofa07, 3, 1), centroSofa07);
  seat(-2.09, -0.28, 1, -1);
  lamp(-5.39, 0.0, 0.35, 1.47);
  art(-5.86, 1.8, 2.41, 1.72, Math.PI / 2);
  rug(-3.85, 2.54, 2.91, 3.54);
  mueblesMovibles.mesa = movible(() => {
  table(-3.69, 2.43, 0.88, 0.48, 1.72);
  box(-3.66, 0.51, 2.74, 0.44, 0.058, 0.32, red, "tela").rotation.y = 0.21;
  cyl(-3.56, 0.566, 2.14, 0.073, 0.17, cream);
  cyl(-3.56, 0.654, 2.14, 0.064, 0.006, dark);
  });
  F(-1.72, 1.68, 0.74, 0.55, 1.44);
  mueblesMovibles.televisor = movible(() => {
  // El soporte permanece fijo; la carcasa y el cristal sobresalen de él.
  solid(-1.805, 1.68, .69, 1.21);
  box(-1.77, 0.976, 1.68, 0.63, 0.85, 1.21, "#342c28", null, 0.066);
  box(-2.079, 0.984, 1.775, 0.139, 0.69, 0.88, "#202829", null, 0.069);
  for (let i = 0; i < 2; i++)
    cyl(-2.11, 1.05 + i * 0.156, 1.193, 0.057, 0.058, brass).rotation.z = 1.57;
  });
  F(-4.2, -0.796, 2.69, 2.21, 0.31, dark);
  for (let i = 0; i < 5; i++) {
    let y = 0.112 + i * 0.413;
    box(-4.2, y, -0.492, 2.7, 0.063, 0.34, wood, "madera");
    for (let j = 0; j < 20; j++) {
      if (i === 3 && j < 7) continue;
      let h = 0.19 + 0.16 * rnd(),
        x = -5.45 + j * 0.128,
        c = [red, green, cream, "#414858", wood][Math.floor(rnd() * 5)];
      decoracion07.libros.push(box(x, y + 0.032 + h / 2, -0.49, 0.119, h, 0.227, c, "tela"),
        box(x, y + 0.086, -0.373, 0.117, 0.012, 0.013, brass));
    }
  }
  solid(-4.2, -0.48, 2.7, 0.31);
  decoracion07.foto = art(-5.06, 1.556, -0.39, 0.47, 0, true);
  art(-4.41, 2.44, -0.69, 0.55, 0, true);
  let x = -1.354;
  for (let [r, c] of [
    [0.33, dark],
    [0.284, cream],
  ]) {
    cyl(x, 1.92, 1.719, r, 0.071, c).rotation.z = 1.57;
    x -= 0.022;
  }
  for (let i = 0; i < 12; i++)
    box(
      -1.431,
      1.92 + 0.237 * Math.cos(i * 0.524),
      1.719 + 0.237 * Math.sin(i * 0.524),
      0.013,
      0.044,
      0.014,
      iron,
    ).rotation.x = i * 0.524;
  decoracion07.reloj.push(box(-1.45, 2, 1.719, 0.016, 0.205, 0.016, iron),
    box(-1.45, 1.92, 1.658, 0.016, 0.018, 0.137, iron));
}
let respaldo;
export function reparacion(torcido) {
  if (respaldo) respaldo.rotation.z = torcido ? 0.14 : 0;
}
const llenas = new T.Group(),
  vacias = new T.Group();
export function despensa(vino) {
  (vino ? llenas : vacias).removeFromParent();
  const grupo = vino ? vacias : llenas;
  if (!grupo.parent) scene.add(grupo);
}
export function kitchen() {
  F(5.52, 4.418, 0.71, 0.88, 2.62, green);
  box(5.52, 0.914, 4.418, 0.78, 0.08, 2.69, cream, "yeso");
  for (let j = 0; j < 4; j++) {
    let z = 3.48 + j * 0.63;
    box(5.66, 1.972, z, 0.48, 0.77, 0.611, wood, "madera");
    box(5.402, 1.97, z, 0.05, 0.704, 0.548, green);
    box(5.349, 1.8, z - 0.18, 0.06, 0.12, 0.028, brass);
    box(5.144, 0.47, z, 0.05, 0.73, 0.604, wood, "madera");
    box(5.1, 0.69, z, 0.044, 0.03, 0.18, brass);
  }
  box(5.48, 0.96, 3.79, 0.511, 0.03, 0.771, iron);
  box(5.48, 0.976, 3.79, 0.415, 0.012, 0.674, "#798787");
  cyl(5.8, 1.112, 3.79, 0.03, 0.34, iron);
  box(5.68, 1.267, 3.79, 0.28, 0.05, 0.05, iron);
  for (let i = 0; i < 3; i++) {
    cyl(5.42, 0.997 + i * 0.024, 3.98, 0.125, 0.024, cream, 0.145);
  }
  for (let i = 0; i < 6; i++)
    cyl(
      5.42 + Math.sin(i * 3) * 0.08,
      1.059,
      3.98 + Math.cos(i * 2) * 0.07,
      0.017,
      0.006,
      wood,
    );
  box(5.538, 0.961, 5.064, 0.649, 0.03, 0.827, iron);
  for (let x of [5.36, 5.71])
    for (let z of [4.886, 5.25]) {
      cyl(x, 0.991, z, 0.13, 0.03, "#777575");
      cyl(x, 1.01, z, 0.099, 0.022, iron);
    }
  box(5.075, 0.441, 5.066, 0.093, 0.611, 0.792, iron);
  box(5.024, 0.42, 5.066, 0.02, 0.375, 0.622, "#16191c");
  box(5.01, 0.677, 5.066, 0.046, 0.048, 0.67, cream);
  mueblesMovibles.silla = movible(() => { respaldo = chair(2.53, 5.392, 1); });
  chair(2.336, 3.976, -1);
  mueblesMovibles.mesaCocina = movible(() => {
  table(2.6, 4.654, 1.46, 0.81, 0.76);
  for (let x of [2.28, 2.87]) {
    cyl(x, 0.828, 4.66, 0.157, 0.028, white, 0.179);
    cyl(x, 0.904, 4.906, 0.054, 0.187, "#90a4a1", 0.066);
    box(x + 0.212, 0.826, 4.66, 0.026, 0.019, 0.249, iron);
  }
  bottle(2, 0.81, 4.89);
  });
  bottle(5.62, 0.955, 4.4);
  solid(1.63, 1.55, 0.49, 0.49);
  cyl(1.63, 0.336, 1.55, 0.219, 0.651, iron, 0.25);
  cyl(1.63, 0.67, 1.55, 0.26, 0.06, green);
  F(5.78, 2, 0.19, 1.9, 1.64, dark);
  for (let i = 0; i < 4; i++) {
    box(5.611, 0.35 + i * 0.44, 2, 0.32, 0.052, 1.63, wood);
    for (let j = 0; j < 5; j++) {
      const x = 5.59,
        y = 0.38 + i * 0.44,
        z = 1.4 + j * 0.297;
      const c = [green, red, wood][(i + j) % 3];
      for (const group of [llenas, vacias]) {
        const empty = group === vacias;
        if (empty && j !== [1, 4, 0, -1][i]) continue;
        const glass = empty
          ? new T.MeshStandardMaterial({
              color: 0xb6d5cd,
              transparent: true,
              opacity: 0.35,
              roughness: 0.2,
            })
          : c;
        cyl(x, y + 0.105, z, 0.048, 0.21, glass, 0.048, group);
        cyl(x, y + 0.236, z, 0.048, 0.055, glass, 0.02, group);
        cyl(x, y + 0.3, z, 0.02, 0.08, glass, 0.02, group);
        cyl(x, y + 0.105, z, 0.049, 0.093, cream, 0.049, group);
      }
    }
  }
  despensa(false);
  solid(5.61, 2, 0.36, 1.62);
}
export function bath() {
  F(3.04, -1.54, 1.25, 0.78, 0.568, green);
  box(3.04, 0.846, -1.54, 1.36, 0.16, 0.644, white, null, 0.06);
  cyl(3.04, 0.929, -1.5, 0.235, 0.023, "#97a5a4");
  cyl(3.04, 1.04, -1.781, 0.024, 0.24, iron);
  box(3.04, 1.15, -1.69, 0.054, 0.04, 0.22, iron);
  for (let i = 0; i < 3; i++)
    cyl(3.4 + 0.091 * i, 1.021, -1.65, 0.042, 0.192, [cream, green, red][i]);
  box(3.04, 1.772, -1.816, 1.261, 1.05, 0.081, iron);
  let mirror = new Reflector(new T.PlaneGeometry(1.18, 0.97), {
    textureWidth: 384,
    textureHeight: 384,
    color: 0x909f9d,
  });
  mirror.position.set(3.04, 1.77, -1.766);
  scene.add(mirror);
  solid(4.01, 0.42, 0.66, 0.823);
  box(4.01, 0.581, 0.69, 0.571, 0.924, 0.293, white, null, 0.061);
  cyl(4.01, 0.245, 0.31, 0.183, 0.47, white, 0.303);
  cyl(4.01, 0.49, 0.31, 0.318, 0.04, cream);
  cyl(4.01, 0.514, 0.31, 0.217, 0.015, "#778581");
  F(5.28, -0.48, 1.034, 0.511, 2.391, white);
  box(5.28, 0.512, -0.48, 0.88, 0.04, 2.165, "#718587");
  box(4.817, 2.341, -0.48, 0.036, 0.034, 2.47, iron);
  for (let j = 0; j < 19; j++)
    box(
      4.827 + (j % 2) * 0.059,
      1.4,
      -1.61 + j * 0.082,
      0.075,
      1.867,
      0.109,
      "#73958d",
      "tela",
      0.03,
    );
  box(3.29, 0.026, -0.661, 1.05, 0.024, 0.61, green, "tela");
  for (let x of [2.06, 2.56])
    box(
      x,
      1.349,
      0.78,
      0.419,
      0.721,
      0.067,
      x > 2.3 ? green : cream,
      "tela",
      0.029,
    );
  return mirror;
}
