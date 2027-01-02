import assert from "node:assert/strict";
import { partida } from "./src/estado.mjs";
let p = partida();
assert(!p.dormir(()=>.99));
assert(p.beber(1));
assert(!p.beber(1));
assert.equal(p.energia, 65);
assert(!p.dormir(()=>.99));
p.beber(2);
p = partida(JSON.stringify(p));
assert.equal(p.energia, 30);
assert(!p.noche);
assert(!p.dormir(()=>.99));
p.anochecer();
p.tick(5);
p.beber(3);
assert(p.noche);
assert.equal(p.visita, "juan");
assert(!p.dormir(()=>.99));
p.resolver(true);
p.tick(4);
assert.equal(p.visita, "levy");
assert(p.resolver(true));
assert(p.dormir(()=>.99));
assert.equal(p.postura("juan"), "sofa");
assert.equal(p.latas.length, 3);
for (let r of [0, 0.28, 0.52, 0.85]) {
  let q = partida();
  let order = [];
  for (let day = 1; day <= 10; day++) {
    assert(!q.noche && !q.visita);
    let n = q.latas.length;
    q.anochecer(() => r);
    let list = [];
    q.tick(65);
    while (q.visita) {
      let who = q.visita;
      assert(!q.casa.includes(who));
      list.push(who);
      q = partida(JSON.stringify(q));
      assert.equal(q.visita, who);
      if (day === 3) q.vistos.boletin = true;
      if (q.decisiva()) q.decidir("astolfo");
      else q.resolver(true);
      assert(!q.visita);
      q.tick(1);
      assert(!q.visita);
      q.tick(6);
    }
    if (day === 1) assert.deepEqual(list, ["juan", "levy"]);
    if (day === 2) assert.deepEqual(list, ["astolfo", "monoco"]);
    if (day === 3) {
      assert.equal(list[1], "gojo");
      assert.equal(list[0], ["gabri", "pablo", "switchboy"][Math.floor(r * 3)]);
    }
    if (day >= 3 && day <= 5) order.push(list.find(x=>x!=="monoco"&&x!=="gojo"));
    if (q.pendientePuerta082() && !q.visita && !q.pendientes.length) {
      q.tick(10);
      assert.equal(q.visita, "hellmari");
      assert(q.resolverVisitante07());
    }
    if (q.hellmari081?.fase === "aparecida") assert(q.hellmariInteractuar081());
    assert(q.dormir(()=>.99));
    assert.equal(q.dia, day + 1);
    assert.equal(q.energia, 100);
    if (day === 2) assert.equal(q.postura("juan"), "despensa");
    if (q.casa.includes("pablo")) {
      assert.equal(q.postura("pablo"), q.dia % 2 ? "mesa" : "pasillo");
      if (q.dia % 2) n = Math.max(0, n - 1);
    }
    for (let j = 0; j < 3; j++) {
      q = partida(JSON.stringify(q));
      assert.equal(q.latas.length, n);
    }
    if (q.casa.includes("gabri") && q.postura("gabri") === "bano")
      assert.notEqual(q.postura("gojo"), "aseo");
    if (q.casa.includes("switchboy")) {
      const switchboy = q.postura("switchboy");
      if (["cafeSiesta", "cafeSiestaAstolfo"].includes(switchboy))
        assert.equal(q.cafeina08(), "baja");
      else
        assert.equal(
          switchboy,
          q.dia%6===0?"tumbado":q.dia%4===0?"aura":["sofa","compartido"].includes(q.postura("juan")) || q.postura("isma")==="tercero" || q.postura("maxim")==="calvo" ? "extremo" : "centro",
        );
    }
  }
  assert.equal(new Set(order).size, 3);
  assert(q.casa.includes("levy"));
  assert.equal(q.casa.length, 7 + (q.viego08.entrada ? 1 : 0));
  assert(!q.casa.includes("monoco"));
  assert(q.monocos >= 1);
}
let r = partida();
r.tick(181);
r.tick(50);
r.resolver(false);
assert(!r.casa.length);
r.tick(4);
assert.equal(r.visita,"levy");
assert(r.resolver(false));
assert(r.levy09.ventana);
assert(r.dormir(()=>.99));
assert.equal(
  partida(JSON.stringify({ noche: true, visita: "monoko" })).visita,
  "monoco",
);
let empty = partida(JSON.stringify({ dia: 7, casa: ["pablo"], latas: [] }));
assert.equal(empty.latas.length, 0);
console.log("Calendario, rechazo, persistencia, rutinas y existencias OK");
import { encuentro } from "./src/encuentros.js";
import { guion } from "./src/guion.js";
assert.equal(empty.ultimoPablo, 0);
const grupo = partida(
  JSON.stringify({
    dia: 5,
    casa: ["pablo", "gojo", "gabri"],
    llegada: { pablo: 3, gojo: 4, gabri: 4 },
  }),
);
assert.equal(encuentro(grupo, "gojo", true).inicio.length, 3);
assert(!grupo.casa.includes("gojo"));
const historia = encuentro(grupo, "pablo", false);
assert.equal(historia.evento,"carta");assert.equal(historia.inicio.length,5);
assert(
  historia.opciones.some(([, fn]) =>
    fn().some((l) => l.text.includes("Satoru Gojo")),
  ),
);
globalThis.window = {};
await import("./local-media/voces.js");
for (const l of Object.values(guion).flat())
  assert(window.locuciones[l.id + "|" + l.text], l.text);