import { banco } from "./src/archivo.js";
import { sociales } from "./src/sociales.js";
import { guion } from "./src/guion.js";
import { escenas, extras, textos } from "./src/extra.js";
import { habla } from "./src/investigacion.js";
import { noticias, personas } from "./src/dialogos.js";
import { frases } from "./src/frases.mjs";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import assert from "node:assert/strict";
globalThis.window = {};
await import("./local-media/voces.js");
const v = window.locuciones;
const faltan = new Set();
const isma = new Set(Object.keys(v).filter((k) => k.startsWith("isma|")));
await import('./local-media/voz06.js');
await import('./local-media/voz08.js');
function check({ id, text }) {
  if (text === "..." || text === "…") return; // Pausa sin locución.
  const k = id + "|" + text;
  // El manifiesto de Isma pertenece al banco original; banco06 verifica el nuevo.
  if (!v[k] && !v[text]) faltan.add(k);
}
for (const bank of [banco, guion, escenas, sociales])
  for (const line of Object.values(bank).flat())
    check(line.id === "presentador" ? { ...line, id: "presentador" } : line);
for (const [k, t] of Object.entries(extras))
  habla(
    {
      I: "isma",
      M: "maxim",
      A: "astolfo",
      J: "juan",
      P: "pablo",
      G: "gabri",
      S: "switchboy",
    }[k[0]],
    t,
  ).forEach(check);
for (const [, t] of noticias) frases("presentador", t).forEach(check);
for (const [id, p] of Object.entries(personas))
  if (
    [
      "juan",
      "astolfo",
      "gabri",
      "pablo",
      "maxim",
      "isma",
      "switchboy",
    ].includes(id)
  ) {
    for (const text of [
      `Cuando vuelve la luz, ${p.nombre} ya no respira.`,
      `Anoche elegiste eliminar a ${p.nombre}.`,
      `Elegiste eliminar a ${p.nombre}.`,
    ])
      check({ id: "relato", text });
    if (["juan", "gabri", "pablo", "switchboy"].includes(id))
      check({ id: "relato", text: `${p.nombre} murió por intoxicación.` });
  }
import { partida } from "./src/estado.mjs";
import { encuentro } from "./src/encuentros.js";
const casa = [
  "juan",
  "astolfo",
  "gabri",
  "pablo",
  "maxim",
  "isma",
  "switchboy",
];
for (const dia of [3, 4, 5, 6, 7, 8, 9, 10])
  for (const rng of [0, 0.9]) {
    const s = partida(
      JSON.stringify({
        dia,
        casa,
        llegada: {
          juan: 1,
          astolfo: 2,
          pablo: 3,
          gabri: 3,
          switchboy: 3,
          maxim: 4,
          isma: 5,
        },
        vistos: { vigilia: true, boletin: true },
        premios: casa,
        regreso: 5,
        ultimoPablo: 5,
        dinero: 300,
        monocos: 3,
      }),
      () => rng,
    );
    for (const fuera of [true, false])
      for (const id of fuera ? [...casa, "monoco", "gojo"] : casa) {
        const plan = encuentro(s, id, fuera);
        for (const t of [plan.inicio, ...plan.opciones.map((o) => o[1]())])
          for (const l of frases(id, t)) check(l);
      }
  }
const rev = JSON.parse(readFileSync("local-media/voces-provisionales.json"));
for (let { id, text } of rev) check({ id, text });
console.log(
  "Locuciones",
  Object.keys(v).length,
  "provisionales con ID asignado",
  rev.length,
  "faltan",
  faltan.size,
  [...faltan].slice(0, 20),
);
assert.equal(faltan.size, 0);

let doblajeIsma;
try {
  doblajeIsma = JSON.parse(readFileSync("local-media/voces-isma.json"));
} catch (error) {
  if (error.code !== "ENOENT") throw error;
}
const vozIsma = "Aco2zHt3sz52xlzIZYPt";
const pendientesIsma = rev.filter(({ id }) => id === "isma");
if (pendientesIsma.length) {
  assert(!process.argv.includes("--isma-completo"), "Falta la voz de ElevenLabs de Isma");
  assert(pendientesIsma.every(({ voice }) => voice === vozIsma));
  assert.deepEqual(new Set(pendientesIsma.map(({ text }) => "isma|" + text)), isma);
} else {
  assert.equal(doblajeIsma?.voice, vozIsma, "Falta la voz de ElevenLabs de Isma");
  for (const k of isma) {
    const clip = Buffer.from(v[k] ?? "", "base64");
    assert.equal(clip.subarray(0, 4).toString(), "OggS", k);
    assert.equal(createHash("sha256").update(clip).digest("hex"), doblajeIsma.clips[k], k);
  }
  assert.equal(Object.keys(doblajeIsma.clips).length, isma.size);
  console.log(`Isma: ${isma.size} locuciones de ElevenLabs verificadas`);
}
