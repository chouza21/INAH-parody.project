import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { banco } from "./src/archivo.js";
import { guion } from "./src/guion.js";

export function catalogo(documento) {
  const textos = new Set();
  for (const f of [...Object.values(guion), ...Object.values(banco)].flat()) {
    if (f.id === "pablo") textos.add(f.text);
  }
  let seccion = false;
  for (const linea of documento.split(/\r?\n/)) {
    if (linea.startsWith("#"))
      seccion = linea === "### Pablo" || linea === "## 16. Nuevos diálogos de Pablo";
    if (!linea.startsWith("Pablo: ") && !(seccion && linea.startsWith("«"))) continue;
    const cita = linea.match(/«(.+)»/);
    if (cita) for (const frase of cita[1].split("|")) textos.add(frase.trim());
  }
  return [...textos];
}

export function preparar(textos, voces, leer) {
  const pendientes = [], clips = {};
  textos.forEach((text, i) => {
    const id = createHash("sha256").update(text).digest("hex").slice(0, 16);
    const key = "pablo|" + text;
    const audio = leer(id, i);
    if (audio) clips[key] = audio;
    else if (!voces[key]) pendientes.push({ id, text });
  });
  return { pendientes, clips };
}

export function limite(args, clave) {
  if (!args.length) return 0;
  const n = Number(args[1]);
  if (args.length !== 2 || args[0] !== "--generar" || !Number.isSafeInteger(n) || n < 1 || !clave)
    throw Error("Para generar: --generar N y variable ELEVENLABS_API_KEY");
  return n;
}

const voz = "ZAdlJehUGvLhy1S4UNqb";
const temas = "dia noche isma switchboy monoco juan pablo gabri astolfo final".split(" ");
const archivo = id => `local-media/pablo/${id}.mp3`;
async function generar({ id, text }, clave) {
  const respuesta = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voz}?output_format=mp3_44100_128`, {
    method: "POST", redirect: "error",
    headers: { "xi-api-key": clave, "Content-Type": "application/json", Accept: "audio/mpeg" },
    body: JSON.stringify({ text, model_id: "eleven_multilingual_v2", language_code: "es" }),
  });
  if (!respuesta.ok || !respuesta.headers.get("content-type")?.startsWith("audio/"))
    throw Error(`ElevenLabs: HTTP ${respuesta.status} para ${id}`);
  const audio = Buffer.from(await respuesta.arrayBuffer());
  if (!audio.length) throw Error(`Respuesta vacía para ${id}`);
  writeFileSync(archivo(id), audio, { flag: "wx" });
}

async function main(args) {
  const leer = ruta => readFileSync(ruta, "utf8");
  const lista = "pablo.json";
  if (args[0] === "--catalogo" && args.length === 2) {
    writeFileSync(lista, JSON.stringify(catalogo(leer(args[1])), null, 2) + "\n");
    args = [];
  }
  const clave = process.env.ELEVENLABS_API_KEY;
  const n = limite(args, clave);
  const textos = JSON.parse(leer(lista));
  const voces = "local-media/voces.js";
  const actuales = existsSync(voces) ? JSON.parse(leer(voces).trim().replace(/^window\.locuciones\s*=\s*/, "").replace(/;$/, "")) : {};
  const plan = () => preparar(textos, actuales, id => existsSync(archivo(id)) && readFileSync(archivo(id), "base64"));
  let { pendientes, clips } = plan();
  if (n) {
    mkdirSync("local-media/pablo", { recursive: true });
    for (const frase of pendientes.slice(0, n)) await generar(frase, clave);
    ({ pendientes, clips } = plan());
  }
  const musica = temas.filter(t => existsSync(`local-media/musica/${t}.mp3`));
  mkdirSync("local-media", { recursive: true });
  writeFileSync("local-media/pendientes.json", JSON.stringify(pendientes, null, 2) + "\n");
  writeFileSync("local-media/pablo.js", `window.temasCasa = ${JSON.stringify(musica)};\nObject.assign(window.locuciones ??= {}, ${JSON.stringify(clips)});\n`);
  console.log({ frases: textos.length, pendientes: pendientes.length, caracteres: pendientes.reduce((n, f) => n + f.text.length, 0), adicionales: Object.keys(clips).length, musica });
}
if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url)
  await main(process.argv.slice(2));
