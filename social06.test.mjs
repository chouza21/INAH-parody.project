import assert from "node:assert/strict";
import { partida } from "./src/estado.mjs";
import { espontanea } from "./src/relatos.js";
const casa = [
  "juan",
  "isma",
  "maxim",
  "switchboy",
  "gabri",
  "pablo",
  "astolfo",
];
const load = (o) => partida(JSON.stringify(o), () => 0.92);
let s = load({
  dia: 8,
  casa,
  llegada: Object.fromEntries(casa.map((id) => [id, 5])),
  vistos: { boletin: true },
});
assert.equal(s.social?.k, "18.1");
assert.deepEqual(
  new Set(s.seis.agenda.flatMap((r) => r.participantes)),
  new Set(casa),
);
assert.deepEqual(load(s).seis.agenda, s.seis.agenda);
s.completar("18.1");
assert.equal(s.seis.frolop, 8);
assert(!s.seis.agenda.some((e) => e.k.startsWith("MF")));
let seen = new Set();
while (espontanea(s)) {
  let { k } = espontanea(s);
  assert(!seen.has(k));
  seen.add(k);
  s.completar(k);
}
assert(seen.size > 0);
s = load({ ...s, dia: 9 });
assert(s.seis.agenda.every((e) => !seen.has(e.k)));
s.retirar("isma", "ausente");
assert(!espontanea(s)?.participantes.includes("isma"));
console.log(
  "Agenda diaria sin repeticiones, prioridad Frolov y persistencia OK",
);
