import test from "node:test";
import assert from "node:assert/strict";
import { registerHooks } from "node:module";
// El módulo de geometría crea la escena al importarse; no hace falta GPU.
const hooks = registerHooks({ resolve(spec, ctx, next) {
  if (spec === "./arquitectura.js") return { shortCircuit:true, url:"data:text/javascript,export const tile=()=>true" };
  return next(spec, ctx);
}});
const { AudioCasa } = await import("./src/sonido.js");
hooks.deregister();
globalThis.window = globalThis;
Object.defineProperty(globalThis, "localStorage", { value: null, writable: true });
test("Pablo no toma una voz genérica de otro personaje", async () => {
  const a = new AudioCasa();
  a.cache = new Map();
  a.ctx = { decodeAudioData: b => b, createBufferSource: () => ({ connect(){}, start(){}, stop(){} }) };
  window.locuciones = { Sí: "YQ==" };
  await a.speak("Sí", "pablo");
  assert.ok(!a.speaking);
  window.locuciones["pablo|Sí"] = "Yg==";
  await a.speak("Sí", "pablo");
  assert.equal(a.speaking.key, "pablo|Sí");
  await a.speak("Sí", "juan");
  assert.equal(a.speaking.key, "Sí");
});
test("tema por escena, sin reinicios ni peticiones de temas ausentes", () => {
  const pistas = [];
  globalThis.Audio = class {
    constructor(url) { this.url = url; this.inicios = 0; pistas.push(this); }
    async play() { this.inicios++; this.paused = false; }
    pause() { this.paused = true; }
  };
  window.temasCasa = ["dia", "juan"];
  const a = new AudioCasa();
  a.ctx = { state: "running" };
  a.tema("dia");
  a.tema("dia");
  assert.equal(pistas.length, 1);
  assert.equal(pistas[0].inicios, 1);
  assert.equal(pistas[0].url, "local-media/musica/dia.mp3");
  assert.ok(pistas[0].loop);
  a.tema("juan");
  assert.ok(pistas[0].paused);
  a.tema(null);
  assert.ok(pistas[1].paused);
  a.tema("noche");
  assert.equal(pistas.length, 2);
});
test("controles de pausa independientes y persistentes", () => {
  const campos = [];
  const menu = { append() {} };
  globalThis.document = { getElementById: () => menu, createElement(tag) {
    const el = { style: {}, append() {} };
    if (tag === "input") campos.push(el);
    return el;
  }};
  const data = new Map();
  globalThis.localStorage = { getItem: k => data.get(k), setItem: (k,v) => data.set(k,v) };
  const a = new AudioCasa();
  a.volVoz = { gain:{} };
  a.pista = {};
  assert.equal(campos.length, 4);
  campos[0].value = "42";
  campos[0].oninput();
  assert.equal(a.volVoz.gain.value, 0.42);
  campos[3].checked = true;
  campos[3].oninput();
  assert.equal(a.pista.volume, 0);
  assert.equal(a.volVoz.gain.value, 0.42);
  new AudioCasa();
  assert.equal(Number(campos[4].value), 42);
  assert.ok(campos[7].checked);
});
test("catálogo único con guion, banco, reacciones, P101 e intervenciones mixtas", async () => {
  const { catalogo } = await import("./audio-pablo.mjs");
  const textos = catalogo(`### Pablo
«Uno. | Dos».
### Switchboy
«Tres».
## 16. Nuevos diálogos de Pablo
**P101. Aura.**
«Dos | Cuatro».
## 17. Goyo
«Cinco».
Pablo: «Seis».
Juan: «Siete».`);
  assert.ok(textos.length > 100);
  assert.equal(new Set(textos).size, textos.length);
  for (const x of ["Uno.", "Dos", "Cuatro", "Seis"]) assert.ok(textos.includes(x));
  for (const x of ["Tres", "Cinco", "Siete"]) assert.ok(!textos.includes(x));
});
test("preparación local no consume créditos y excluye las voces existentes", async () => {
  const { preparar } = await import("./audio-pablo.mjs");
  const docs = ["Buenas.", "Otra", "Falta"];
  const plan = preparar(docs, { "pablo|Buenas.": "YQ==" }, (_, i) => i === 1 ? "Yg==" : null);
  assert.deepEqual(plan.pendientes.map(f => f.text), ["Falta"]);
  assert.deepEqual(plan.clips, { "pablo|Otra": "Yg==" });
});
test("la generación requiere confirmación explícita, cantidad y clave", async () => {
  const { limite } = await import("./audio-pablo.mjs");
  assert.equal(limite([], "clave"), 0);
  assert.throws(() => limite(["--generar", "1"], ""));
  assert.throws(() => limite(["--generar", "-1"], "clave"));
  assert.equal(limite(["--generar", "2"], "clave"), 2);
});