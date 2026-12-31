import assert from "node:assert/strict";
import { partida } from "./src/estado.mjs";
const cargar = (o, r = 0.98) => partida(JSON.stringify(o), () => r);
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
let s = cargar(base);
assert(s.cobrar("pablo"));
assert.equal(s.dinero, 312);
assert(!s.cobrar("pablo"));
assert.equal(s.precio, 150);
assert(!s.comprar());
assert(s.expedicion("switchboy"));
assert(!s.apto("switchboy"));
s.anochecer(() => 0.99);
s.tick(6);
assert.equal(s.visita, "switchboy");
s = cargar(s);
assert(s.resolver(true));
assert.equal(s.seis.ritual, 10);
assert.equal(s.naturaleza.switchboy, "humano");
assert(s.comprar());
s = cargar({
  ...base,
  estados: { astolfo: "muerto" },
  muertes: [{ id: "astolfo", dia: 8 }],
});
assert(!s.invocar());
s.anochecer(() => 0.99);
assert(s.invocar());
assert(!s.invocar());
assert(!s.vender("juan"));
s.energia = 0;
assert(s.dormir(() => 0.99));
s.anochecer(() => 0.99);
s.tick(8);
assert.equal(s.visita, "yorick");
assert(s.vender("astolfo"));
assert.equal(s.dinero, 350);
s = cargar(s);
assert(!s.vender("astolfo"));
assert.equal(s.estados.astolfo, "muerto");
s = cargar({ ...base, visita: "monoco", noche: true });
assert(s.dolar());
assert(!s.dolar());
assert.equal(s.dinero, 299);
s.resolver(false);
s.energia = 0;
assert(s.dormir(() => 0.99));
s.anochecer(() => 0.99);
s.tick(6);
assert.equal(s.visita, "monoco");
const antes = s.latas.length;
assert(s.regalo());
assert(!s.regalo());
assert.equal(s.latas.length, antes + 6);
console.log("0.6: dinero, ritual, muerte permanente, Yorick y seis latas OK");
