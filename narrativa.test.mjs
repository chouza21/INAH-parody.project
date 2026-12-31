import test from "node:test";
import assert from "node:assert/strict";
import { encuentro } from "./src/encuentros.js";
import { personas } from "./src/dialogos.js";
import * as historias from "./src/relatos.js";
const todos = [
  "juan",
  "astolfo",
  "gabri",
  "pablo",
  "switchboy",
  "maxim",
  "isma",
];
function casa(...ids) {
  return {
    dia: 5,
    casa: ids, apto(id){return this.casa.includes(id)},objetos:{},premios:[],muertes:[],precio:250,
    vistos: { boletin: true },
    veces: {},
    llegada: { maxim: 4, isma: 4 },
    postura: (id) =>
      ({ juan: "sofa", astolfo: "cama", isma: "tabique", maxim: "silla" })[id],
    naturaleza: { astolfo: "impostor" },
    decisiva: () => false,
  };
}
const texto = (a) => a.map((l) => l.text).join(" ");
function respuesta(s, id, q, fuera = false) {
  const opcion = encuentro(s, id, fuera).opciones.find((o) => o[0] === q);
  assert.ok(opcion?.[2], id + q);
  return texto(opcion[1]());
}
const origen = "¿De dónde vienes?";
test("Los visitantes y la investigación distinguen recuerdos sin revelar etiquetas", () => {
  const s = casa(...todos);
  for (const [id, lugar, evasion] of [
    ["gabri", "Ciudad Porcelana", "De por ahí"],
    ["pablo", "bizantino", "fronteras"],
    ["switchboy", "Champiñón", "muchas tiendas"],
    ["isma", "Ceuta", "unas cuantas ciudades"],
  ]) {
    for (const fuera of id === "isma" ? [true, false] : [false]) {
      s.naturaleza[id] = "humano";
      assert.ok(respuesta(s, id, origen, fuera).includes(lugar));
      s.naturaleza[id] = "impostor";
      assert.ok(respuesta(s, id, origen, fuera).includes(evasion));
      for (const [q, fn] of encuentro(s, id, fuera).opciones)
        assert.ok(
          !/De Ceuta, rey|Del Imperio bizantino|En Constantinopla|Ciudad Porcelana|Reino Champiñón/.test(
            JSON.stringify(fn()),
          ),
          q,
        );
    }
  }
  assert.match(respuesta(s, "maxim", origen, true), /policía/);
  assert.match(respuesta(s, "maxim", origen), /policía/);
  s.dia+=2;
  assert.match(respuesta(s, "maxim", origen), /Rusia/);
  assert.match(
    respuesta(s, "isma", "¿Qué pasó en el baño de la obra?"),
    /escapismo/,
  );
});
test("Bancos ampliados, advertencias, ultimátum y Monoco", () => {
  const s = casa(...todos);
  s.dia = 8;s.alcohol={};s.descuento=5;s.objetos.colmillo="pablo";s.recibido=5;s.naturaleza.switchboy="humano";s.vistos.S02=true;
  s.regreso = 5;
  s.vistos.vigilia = true;
  s.postura = (id) =>
    ({ juan: "suelo", astolfo: "butaca", gabri: "bano", pablo: "pasillo" })[id];
  for (const [id, n] of Object.entries({
    maxim: 20,
    isma: 20,
    gabri: 24,
    switchboy: 26,
    juan: 12,
    pablo: 8,
    astolfo: 11,
  })) {
    const o = encuentro(s, id, false).opciones.find(
      ([q]) => q === "Cuéntame algo más.",
    );
    assert.ok(o, id);
    for (let i = 0; i < 100; i++) {
      const k = o[2]();
      if (s.vistos[k]) break;
      assert.ok(o[1]().length);
      s.vistos[k] = true;
    }
    assert.equal(
      Object.keys(s.vistos).filter((k) => k.startsWith("v51:" + id + ":"))
        .length,
      n,
      id,
    );
  }
  assert.ok(personas.monoco.entrada.includes("No feet, no friendship"));
  assert.equal(
    encuentro(s, "gojo", true).opciones.filter((o) => o[2]?.startsWith("GO"))
      .length,
    8,
  );
  s.decisiva = () => true;
  const fin = encuentro(s, "gojo", true);
  assert.deepEqual(fin.opciones, []);
  assert.equal(fin.inicio.at(-1).text, "¿A quién vas a eliminar?");
});
const escuchar = (s, id) =>
  encuentro(s, id, false).opciones.find(([q]) => q.startsWith("Escuchar"));
test("Social diaria: día 3 garantizado, 60 %, una pareja presente y sin repetir", () => {
  const s = casa("juan", "astolfo", "maxim");
  const generar = historias.generarSocial;
  assert.equal(typeof generar, "function");
  s.dia = 2;
  generar(s, () => 0);
  assert.equal(s.social, null);
  s.dia = 3;
  generar(s, () => 0.999);
  const anterior = s.parejaAnterior;
  assert.ok(anterior);
  const saved = structuredClone(s.social);
  generar(s, () => 0);
  assert.deepEqual(s.social, saved);
  for (const id of s.casa)
    assert.equal(!!escuchar(s, id), saved.participantes.includes(id));
  s.dia++;
  generar(s, () => 0.6);
  assert.equal(s.social, null);
  s.dia++;
  generar(s, () => 0.599);
  assert.notEqual(s.parejaAnterior, anterior);
  const [a, b] = s.social.participantes;
  s.casa = [a];
  assert.ok(!escuchar(s, a));
  s.dia++;
  generar(s, () => 0);
  assert.equal(s.social, null);
});
test("Las tres pistas sociales se ajustan a la naturaleza y se priorizan inéditas", () => {
  for (const [a, b, clave] of [
    ["gabri", "pablo", "compleja"],
    ["pablo", "gabri", "interrogatorio"],
    ["maxim", "isma", "fucking sense"],
  ]) {
    const s = casa(a, b);
    s.naturaleza[b] = "impostor";
    const vistas = new Set();
    let pista = false;
    for (let i = 0; i < 15; i++) {
      historias.generarSocial(s, () => 0);
      const [, fn, k] = escuchar(s, a);
      assert.equal(escuchar(s, b)[2], k);
      if (vistas.has(k)) break;
      vistas.add(k);
      s.vistos[k] = true;
      const t = texto(fn());
      if (t.includes(clave)) pista = true;
      if (b === "pablo") assert.ok(!t.includes("Del Imperio bizantino"));
      s.dia++;
    }
    assert.ok(pista, b);
  }
});
test("Duelo al día siguiente, por víctima y superviviente, antes del humor y una sola vez", () => {
  const s = casa("juan", "isma", "maxim", "pablo", "switchboy", "astolfo");
  s.bolsa = { id: "gabri", dia: 6 };
  assert.doesNotMatch(
    texto(encuentro(s, "juan", false).inicio),
    /nuestro gilipollas/,
  );
  s.dia++;
  s.naturaleza.isma = "impostor";
  for (const [id, pista] of [
    ["juan", "nuestro gilipollas"],
    ["isma", "reorganizar"],
    ["pablo", "Gabriel"],
    ["switchboy", "chill"],
    ["maxim", "Fantastic"],
    ["astolfo", "horrible"],
  ]) {
    const a = encuentro(s, id, false);
    assert.ok(texto(a.inicio).includes(pista), id);
    assert.ok(a.evento);
    s.vistos[a.evento] = true;
    assert.notEqual(encuentro(s, id, false).evento, a.evento);
  }
  s.bolsa = { id: "astolfo", dia: 6 };
  s.decision = "astolfo";
  s.casa = ["juan"];
  assert.match(texto(encuentro(s, "juan", false).inicio), /dejase en paz/);
});
test("Los rótulos no delatan al impostor antes de escuchar la respuesta", () => {
  const s = casa(...todos);
  for (const id of ["gabri", "pablo", "switchboy", "isma"]) {
    for (const fuera of id === "isma" ? [true, false] : [false]) {
      const rotulos = (tipo) => {
        s.naturaleza[id] = tipo;
        return encuentro(s, id, fuera).opciones.map(([q]) => q);
      };
      assert.deepEqual(rotulos("humano"), rotulos("impostor"));
    }
  }
});
test("Preguntas según postura y reacción conservada si se visita más tarde", () => {
  const s = casa("maxim", "isma");
  for (const [id, pos, pista] of [
    ["isma", "cocina", "nevera"],
    ["isma", "tabique", "pintar"],
    ["maxim", "muro", "iluminación"],
    ["maxim", "silla", "amigos"],
  ]) {
    s.postura = () => pos;
    assert.ok(respuesta(s, id, "¿Qué te parece este sitio?").includes(pista));
  }
  s.bolsa = { dia: 6, id: "astolfo" };
  s.decision = "astolfo";
  s.dia = 8;s.alcohol={};s.descuento=5;s.objetos.colmillo="pablo";s.recibido=5;s.naturaleza.switchboy="humano";s.vistos.S02=true;
  assert.doesNotMatch(texto(encuentro(s, "maxim", false).inicio), /Anoche/);
});