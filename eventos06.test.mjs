import assert from "node:assert/strict";
import { partida } from "./src/estado.mjs";
import { plan06, personales } from "./src/seis.js";
import { encuentro } from "./src/encuentros.js";
const casa = ["juan", "pablo", "maxim", "isma", "switchboy", "gabri"];
const base = {
  casa,
  dia: 10,
  estados: { astolfo: "muerto" },
  llegada: Object.fromEntries(casa.map((id) => [id, 5])),
  muertes: [{ id: "astolfo", dia: 7 }],
  presentados: ["gojo"],
  monocos: 2,
  regreso: 6,
  vino: 9,
  objetos: { carta: "switchboy" },
  vistos: { boletin: true },
  seis: {
    ritual: 8,
    yorick: 9,
    doble: "confrontado",
    gotica: true,
    decisionGotica: 9,
  },
};
const load = (o, r = 0.99) => partida(JSON.stringify(o), () => r);
for (let r of [0.299, 0.3]) {
  const s = load(base, r);
  assert.equal(s.seis.tvTirada, 10);
  assert.equal(!!s.seis.tv, r < 0.3);
  assert.equal(load({ ...s, dia: 11 }, 0).seis.tv, s.seis.tv);
  if (r < 0.3) assert.equal(s.postura("switchboy"), "secundario");
}
let s = load(base, 0.299);
// Maxim estaba en el sofá, Juan en el fregadero e Isma en el tabique.
assert.deepEqual(s.seis.testigos, ["maxim"]);
assert.deepEqual(load(s, 0.9).seis.testigos, ["maxim"]);
const rebaja = load({ ...base, precio: 150, seis: {} }, 0.1);
assert(rebaja.debeSalir());
assert(!rebaja.seis.tvTirada, "El ritual obligatorio tiene prioridad sobre el televisor");
let plan = (id) => plan06(s, id, false, encuentro(s, id, false));
const keys = (id) => personales(s, id).map((x) => x.k);
const mx = new Set(keys("maxim"));
assert.equal(keys("isma").filter((k) => /^IG/.test(k)).length, 25);
assert.equal(keys("maxim").filter((k) => /^MA/.test(k)).length, 25);
assert.equal(keys("switchboy").filter((k) => /^SR/.test(k)).length, 10);
s = load({ ...base, dia: 7, vino: 0 });
for (const k of keys("maxim")) mx.add(k);
assert.deepEqual(
  Array.from(
    { length: 93 },
    (_, i) => "MX" + String(i + 1).padStart(3, "0"),
  ).filter((k) => !mx.has(k)),
  [],
);
s = load(base);
s.seis.eventos = [
  "sofa",
  "aura",
  "funeral",
  "reforma",
  "mueble",
  "silencio",
  "academia",
];
for (const [id, re, choice] of [
  ["pablo", /Campeonato/, /Gana Maxim/],
  ["juan", /sofá\?/, /Isma ·/],
  ["juan", /funeral/, /ofrenda/],

]) {
  let option = plan(id).opciones.find((a) => re.test(a[0]) && a[3]?.seguir);
  assert(option, id + re);
  let meta = option[3];
  meta.fin();
  const answer = meta.seguir().opciones.find((a) => choice.test(a[0]));
  assert(answer);
  answer[3].fin();
}
assert.equal(s.dinero, 18);
assert.equal(s.seis.campeon, "maxim");
assert.equal(s.seis.sofa, "isma");
assert(!plan('isma').opciones.some(o=>/cambiarías/.test(o[0])));
const encargo = plan('isma').opciones.find(o=>o[2]==='obra07:aceptar:mesa');
assert(encargo && encargo[3].fin());
assert.equal(load(s).misionObra07().fase,'pendiente');
assert.equal(load(s).seis.campeon, "maxim");
s = load({ ...s, dia: 11 });
assert(!s.seis.sofa);
for (const id of ["inspector", "vendedor", "repartidor", "persona"]) {
  s.visita = id;
  const p = plan06(s, id, true, null);
  assert(p.inicio.length);
  p.opciones.at(-1)[3].fin();
  assert(!s.visita);
  assert(!s.casa.includes(id));
  assert.equal(s.dinero, 18);
}
console.log("TV 30 %, banco individual, decisiones, visitas y persistencia OK");
