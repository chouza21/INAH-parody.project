import { box, tag, cream, iron, brass } from "./taller.js";

// Teléfono de pared sobre la consola del recibidor, mirando al pasillo.
export function telefono(abrir) {
  const label = () => "Usar teléfono";
  const pieza = (x, y, z, w, h, d, c, r = 0.008) =>
    tag(box(x, y, z, w, h, d, c, null, r), label, abrir);
  const base = pieza(1.05, 1.43, 5.19, 0.115, 0.47, 0.33, "#9d3626", 0.035);
  pieza(0.974, 1.43, 5.09, 0.077, 0.37, 0.075, iron, 0.032);
  for (const y of [1.27, 1.59])
    pieza(0.95, y, 5.09, 0.12, 0.102, 0.116, iron, 0.033);
  pieza(0.985, 1.563, 5.255, 0.022, 0.063, 0.148, cream);
  pieza(0.97, 1.563, 5.255, 0.012, 0.014, 0.101, brass);
  for (let i = 0; i < 12; i++)
    pieza(
      0.98,
      1.476 - Math.floor(i / 3) * 0.053,
      5.205 + (i % 3) * 0.05,
      0.03,
      0.038,
      0.036,
      cream,
    );
  for (let i = 0; i <= 24; i++)
    pieza(
      0.95 + i * 0.003,
      1.225 - 0.205 * Math.sin((i * Math.PI) / 24),
      5.09 + i * 0.006,
      0.014,
      0.032,
      0.014,
      iron,
      0.005,
    );
  return base;
}
