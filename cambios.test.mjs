import assert from "node:assert/strict";
import { partida } from "./src/estado.mjs";
import { encuentro } from "./src/encuentros.js";
const cargar = (o) => partida(JSON.stringify(o), () => 0.9),
  noche = (s) => {
    s.noche = true;
    s.atendida = true;
    s.energia = 0;
    if (s.prepararMari07()) {
      s.pendientes = s.pendientes.filter(id => id !== "vigia");
      s.visita = "vigia";
      assert(s.resolverVisitante07());
    }
    if (s.pendientePuerta082()) {
      s.visita = "hellmari";
      assert(s.resolverVisitante07());
    }
    assert(s.dormir(() => 0.99));
  };
let s = cargar({});
assert.equal(s.dinero, 20);
assert(s.pedir());
assert(!s.pedir());
assert.equal(s.dinero, 18);
assert.equal(s.latas.length, 6);
s = cargar(s);
noche(s);
assert.equal(cargar(s).latas.length, 12);
assert.equal(new Set(s.latas).size, 12);
s.dinero = 1;
assert(!s.pedir());
for (const r of [0.349, 0.35]) {
  let t = cargar({
    casa: ["juan"],
    dia: 4,
    llegada: { juan: 1 },
    noche: true,
    atendida: true,
    energia: 0,
  });
  t.pedir();
  let f = [0.249, 0.1, r];
  t.dormir(() => f.shift() ?? 0.9);
  assert.equal(t.latas.length, 6);
  assert.equal(t.estados.juan, r < 0.35 ? "muerto" : "inconsciente");
  assert(!t.apto("juan"));
  t = cargar(t);
  noche(t);
  assert.equal(t.apto("juan"), r >= 0.35);
  if (r < 0.35) assert.equal(t.muertes.length, 1);
}
let a = cargar({
  dia: 5,
  vistos: { vigilia: true },
  casa: ["astolfo", "pablo", "maxim", "switchboy", "isma", "juan"],
  llegada: { maxim: 4, isma: 3, juan: 1, pablo: 3, astolfo: 2, switchboy: 4 },
});
assert(encuentro(a, "astolfo", false).opciones.some((o) => o[2] === "q372"));
assert.equal(encuentro(a, "pablo", false).evento, "carta");
a.completar("carta");
assert(a.entregar("carta"));
assert(!a.entregar("carta"));
assert.equal(a.precio, 200);
a = cargar(a);
for (let i = 0; i < 3; i++) {
  assert.equal(a.postura("maxim"), "muro");
  noche(a);
}
assert.equal(a.precio, 150);
assert.equal(a.postura("maxim"), "vino");
assert(!a.comprar());
a.dinero = 150;
assert(!a.comprar()); assert(a.expedicion("switchboy"));a.visita="switchboy";assert(a.resolver(true));
assert(a.comprar());
assert(!a.comprar());
assert.equal(a.dinero, 0);
noche(a);
assert.equal(a.postura("maxim"), "calvo");
assert.equal(a.postura("juan"), "fregadero");
a.salir();
a.visita = "juan";
a.resolver(true);
assert.equal(a.objetos.colmillo, "yo");
assert(a.entregar("colmillo"));
assert.equal(cargar(a).objetos.colmillo, "pablo");
a.generarPremios(() => 0);
assert(a.premios.length <= 2);
let z = cargar({
  dia: 5,
  casa: ["juan"],
  llegada: { juan: 1 },
  premios: ["juan"],
});
assert(z.cobrar("juan"));
assert(!cargar(z).cobrar("juan"));
assert.equal(z.dinero, 22);
console.log("Economía, entrega, alcohol, objetos, calendario y venta OK");