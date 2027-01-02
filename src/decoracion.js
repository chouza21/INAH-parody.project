import {
  box,
  cyl,
  wood,
  dark,
  brass,
  iron,
  cream,
  green,
  red,
  rnd,
  decal,
  solid,
} from "./taller.js";
export const retratosSalon08=[];
export function art(x, y, z, w, a = 0, family = false) {
  let h = w * 0.74;
  box(x, y, z, w, h, 0.055, dark, "madera").rotation.y = a;
  const m=decal(
    x + 0.032 * Math.sin(a),
    y,
    z + 0.032 * Math.cos(a),
    w * 0.89,
    h * 0.86,
    (g) => {
      g.fillStyle = "#dbc594";
      g.fillRect(0, 0, 512, 512);
      g.fillStyle = "#efdbac";
      g.beginPath();
      g.arc(120 + Math.abs(Math.sin(x * 5 + z)) * 270, 114, 49, 0, 7);
      g.fill();
      for (let i = 0; i < 4; i++) {
        g.fillStyle = ["#a69b83", "#747a6c", "#435650", "#293939"][i];
        for (let j = 0; j < 512; j++)
          g.fillRect(
            j,
            230 +
              i * 56 +
              Math.sin(j * 0.012 + i * 2 + x + z) * 56 +
              rnd() * 12,
            1,
            512,
          );
      }
      if (family)
        for (let [u, v] of [
          [128, 156],
          [346, 178],
          [237, 273],
        ]) {
          g.fillStyle = "#3a2920";
          g.beginPath();
          g.ellipse(u, v, 51, 70, 0, 0, 7);
          g.fill();
          g.fillRect(u - 68, v + 77, 139, 257);
          g.fillStyle = "#bd9676";
          g.beginPath();
          g.ellipse(u, v + 15, 41, 54, 0, 0, 7);
          g.fill();
          g.fillStyle = "#503727";
          for (let d of [-17, 17]) g.fillRect(u + d - 5, v + 9, 11, 6);
        }
      for (let i = 0; i < 24000; i++) {
        g.fillStyle = "#f8eaca33";
        g.fillRect(rnd() * 512, rnd() * 512, 2, 3);
      }
    },
    a,
  );
  if (family) {
    m.userData.retrato08 = true;
    m.userData.original08=m.material.map;
    retratosSalon08.push(m);
  }
  return m;
}
export function table(x, z, w, h, d) {
  solid(x, z, w, d);
  box(x, h - 0.04, z, w, 0.08, d, wood, "madera", 0.022);
  for (let i of [-1, 1])
    for (let j of [-1, 1])
      box(
        x + i * (w / 2 - 0.07),
        h / 2,
        z + j * (d / 2 - 0.07),
        0.077,
        h,
        0.077,
        dark,
        "madera",
      );
}
export function chair(x, z, s) {
  table(x, z, 0.49, 0.48, 0.48);
  for (let i of [-1, 0, 1])
    box(x + i * 0.18, 0.7, z + s * 0.195, 0.045, 0.58, 0.04, dark);
  return box(x, 0.98, z + s * 0.195, 0.48, 0.13, 0.06, wood, "madera");
}
export function bottle(x, y, z, c = green) {
  cyl(x, y + 0.105, z, 0.048, 0.21, c);
  cyl(x, y + 0.236, z, 0.048, 0.055, c, 0.02);
  cyl(x, y + 0.3, z, 0.02, 0.08, c);
  cyl(x, y + 0.105, z, 0.049, 0.093, cream);
}
export function rug(x, z, w, d) {
  for (let [i, c] of [
    [0, red],
    [0.062, "#cc9f65"],
    [0.084, dark],
    [0.14, red],
    [0.18, "#683633"],
  ])
    box(x, 0.014 + i * 0.04, z, w - 2 * i, 0.016, d - 2 * i, c, "tela");
  for (let j = -2; j <= 2; j++)
    for (let k = -1; k <= 1; k++) {
      let a = x + k * w * 0.25,
        b = z + j * d * 0.15;
      box(a, 0.033, b, 0.23, 0.004, 0.23, "#bc935f", "tela").rotation.y = 0.785;
      box(a, 0.036, b, 0.14, 0.004, 0.14, green).rotation.y = 0.785;
    }
}
export function photos() {
  art(0, 1.61, -5.86, 1.47);
  for (let j = 0; j < 3; j++)
    art(-1.06, 1.58, -0.58 + j * 1.04, 0.71, Math.PI / 2, j !== 1);
  art(1.06, 1.59, 1.52, 0.62, -Math.PI / 2, true);
}
