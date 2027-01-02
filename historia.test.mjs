import assert from "node:assert/strict";
import { partida } from "./src/estado.mjs";
// Este recorrido comprueba el catálogo base en sus posturas habituales,
// sin que un evento de aura u obra cambie el pasillo o el baño al recargar.
const reload = (s) => partida(JSON.stringify(s), () => 0.99);
for (const final of ["astolfo","rechazar"]) {
  let s = partida(null,()=>.9);
  let bolsa;
  for (let d = 1; d <= 10; d++) {
    assert.equal(s.dia, d);
    if (d === 4) s.salir();
    if (d === 5) {
      assert.equal(s.escena, final !== "rechazar");
      s.escena = false;
      s.vistos.vigilia = final !== "rechazar";
    }
    s.anochecer(() => 0.99);
    s.tick(50);
    let cola = [];
    while (s.visita) {
      let id = s.visita;
      cola.push(id);
      s = reload(s);
      if (d === 3 && !s.vistos.boletin) {
        assert(s.bloqueada());
        s.vistos.boletin = true;
      }
      if (id === "gojo" && d >= 7) {
        assert.equal(s.resolver(true), false);
        s.decidir(final);
      } else s.resolver(!(id === "astolfo" && final === "rechazar"));
      assert(!s.casa.includes("gojo"));
      s.tick(5);
    }
    if (d === 1) assert.deepEqual(cola, ["juan", "levy"]);
    if (d === 2) assert.deepEqual(cola, ["astolfo", "monoco"]);
    if (d === 3) assert.deepEqual(cola, ["switchboy", "gojo"]);
    if (d === 5) assert(s.regreso && cola.includes("juan"));
    if (d === 6) assert(cola.includes("gojo"));
    if (d === 7) assert.equal(cola.includes("gojo"), final !== "rechazar");
    assert(s.dormir(()=>.99));
    s = reload(s);
    if (d >= 7) {
      assert.equal(!!s.bolsa, final === "astolfo");
      if (s.bolsa) {
        assert(!s.casa.includes(s.bolsa.id));
        assert.equal(s.estados[s.bolsa.id], "muerto");
        bolsa ??= s.bolsa;
        assert.deepEqual(s.bolsa, bolsa);
      }
    }
  }
  assert.equal(
    s.estados.astolfo,
    {
      astolfo: "muerto",
      rechazar: "rechazado",
    }[final],
  );
}
let vacia = partida(
  JSON.stringify({
    dia: 7,
    casa: ["astolfo"],
    decision: "conservar",naturaleza:{isma:"humano",gabri:"humano",pablo:"humano",switchboy:"humano"},
    noche: true,
    atendida: true,
    energia: 0,
    pendientes: [],
  }),
);
assert(vacia.dormir(()=>.99));
assert(!vacia.bolsa);
vacia.anochecer(() => 0.95);
vacia.tick(60);
vacia.resolver(true);
assert(vacia.dormir(()=>.99));
assert(vacia.bolsa);
import { relatos, disponibles, siguiente } from "./src/relatos.js";
import { banco } from "./src/archivo.js";
import { encuentro } from "./src/encuentros.js";
import { frases } from "./src/frases.mjs";
const todos = ["juan", "astolfo", "gabri", "pablo", "switchboy"];
let a = partida(
  JSON.stringify({
    dia: 3,
    naturaleza:{pablo:"humano",switchboy:"humano",gabri:"humano"},casa: todos,
    llegada: { juan: 1, astolfo: 2, gabri: 4, pablo: 5, switchboy: 3 },
  }),
);
assert.equal(a.naturaleza.astolfo, "impostor");
assert(!disponibles(a, "A").some((r) => r.vigilia || r.noticia));
assert(!disponibles(a, "JA").some((r) => r.ataque));
assert(!disponibles(a, "J").some((r) => r.ataque));
assert(
  !encuentro(a, "astolfo", false).opciones.some((o) => o[2] === "astolfo0"),
);
a.dia = 6;
a.regreso = 5;
a.vistos = { boletin: true, vigilia: true };
a.ultimoPablo = 5;
for (const id of todos) {
  const p = encuentro(a, id, false);
  for (let n = 0; n < 6; n++)
    assert(
      p.opciones.some((o) => o[2] === id + n),
      id + n,
    );
}
for (const [g, n] of Object.entries({
  A: 25,
  J: 25,
  JA: 50,
  P: 30,
  GP: 10,
  S: 13,
})) {
  const disponiblesHoy = disponibles(a, g);
  assert.equal(disponiblesHoy.length, n, g);
  const vistos = new Set();
  for (let i = 0; i < n; i++) {
    let r = siguiente(a, g);
    assert(!vistos.has(r.k));
    vistos.add(r.k);
    assert.deepEqual(frases("test", r.lineas), banco[r.k]);
    assert(r.lineas.length >= 1);
    if (g === "P") assert(r.lineas.length >= 6);
    a.vistos[r.k] = true;
    a = reload(a);
  }
}
assert.equal(relatos.length, 153);
a.retirar("juan", "ausente");
a.retirar("pablo", "muerto");
assert(!disponibles(a, "JA").length && !disponibles(a, "GP").length);
globalThis.window = {};
await import("./local-media/voces.js");
for (const l of Object.values(banco).flat())
  if (l.id !== "presentador")
    assert(
      window.locuciones[l.id + "|" + l.text] || window.locuciones[l.text],
      l.text,
    );
console.log("Continuación y rechazo, ausencia, muerte diferida y 153 secuencias OK");
const antigua = partida(
  JSON.stringify({
    dia: 3,
    noche: true,
    visita: "monoco",
    pendientes: [],
    casa: ["juan", "astolfo"],
  }),
);
assert.equal(antigua.visita, "gojo");
assert.deepEqual(antigua.pendientes, []);
const tardia = partida(JSON.stringify({ dia: 6, casa: ["astolfo", "gojo"] }));
assert.equal(tardia.emision(), 3);
tardia.vistos.boletin = true;
assert.equal(tardia.emision(), 6);
assert(!tardia.casa.includes("gojo"));