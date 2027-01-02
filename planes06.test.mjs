import assert from "node:assert/strict";
import { partida } from "./src/estado.mjs";
import { encuentro } from "./src/encuentros.js";
import { plan06 } from "./src/seis.js";
const casa = ["juan", "isma", "maxim", "switchboy", "gabri", "pablo"];
const base = {
  dia: 10,
  casa,
  llegada: Object.fromEntries(casa.map((i) => [i, 4])),
  vistos: { boletin: true },
  dinero: 300,
  descuento: 7,
  objetos: { carta: "switchboy" },
  premios: ["pablo"],
};
const load = (o) => partida(JSON.stringify(o), () => 0.98);
let s = load(base);
const plan = (id, p = false) =>
  plan06(s, id, p, null) ?? plan06(s, id, p, encuentro(s, id, p));
function pick(p, re) {
  const o = p.opciones.find(([t]) => re.test(t));
  assert(o, String(re));
  const l = o[1]();
  assert(Array.isArray(l));
  const m = o[3];
  if (o[2]) s.completar(o[2]);
  m?.fin?.();
  return m?.seguir?.();
}
let a = plan("switchboy");
assert(a.exclusivo);
assert.equal(a.inicio.length, 9);
pick(a, /Irse/);
assert(!s.apto("switchboy"));
s.anochecer(() => 0.99);
s.tick(6);
a = plan("switchboy", true);
assert.equal(a.inicio.length, 11);
pick(a, /entrar/);
assert.equal(s.seis.ritual, 10);
assert(s.apto("switchboy"));
s = load({
  ...base,
  noche: true,
  visita: "yorick",
  estados: { astolfo: "muerto" },
  muertes: [{ id: "astolfo", dia: 7 }],
});
a = plan("yorick", true);
pick(a, /Entregar/);
assert.equal(s.dinero, 350);
let ju = pick(plan("yorick", true), /Irse/);
assert.equal(ju.id, "juan");
pick(ju, /Sí/);
assert(s.seis.gotica);
s = load({ ...base, descuento: 0, visita: "doble", noche: true, regreso: 7 });
let d = pick(plan("doble", true), /entrar/);
assert(d.inicio.length >= 7);
for (let r of [/dónde/, /bosque/, /colmillo/]) pick(d, r);
assert(!s.casa.includes("doble"));
s = load({ ...base, descuento: 0, cafe08: { financiada: true, diaToma: 10, tomas: 1, diaPeticion: 10 } });
for (const id of casa) {
  let p = plan(id);
  assert(
    p.opciones.some((o) => o[3]?.mas),
    id,
  );
}
console.log(
  "Planes 0.6: despedida, ritual, Yorick, gótica, doble y sección adicional OK",
);
