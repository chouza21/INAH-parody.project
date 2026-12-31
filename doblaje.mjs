// Las sustituciones locales se cargan al final, sin modificar las voces de reserva.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
const base = "local-media/";
const lista = JSON.parse(
  readFileSync(base + "voces-provisionales.json", "utf8"),
).filter(({ id }) => id !== "isma"); // Isma usa doblaje-isma.py y se aplica en un único lote.
const [id, n, ...rest] = process.argv.slice(2);
const limite = Number(n ?? 0);
if (
  rest.length ||
  (id && !lista.some((l) => l.id === id)) ||
  !Number.isSafeInteger(limite) ||
  limite < 0 ||
  (limite && !process.env.ELEVENLABS_API_KEY)
)
  throw Error(
    "Uso: node doblaje.mjs [personaje [cantidad]]; para generar configura ELEVENLABS_API_KEY.",
  );
const dir = base + "sustituciones/";
mkdirSync(dir, { recursive: true });
let generadas = 0;
const clips = {},
  faltan = {};
function guardar() {
  writeFileSync(
    dir + "../local.js",
    `Object.assign(window.locuciones,${JSON.stringify(clips)});\n`,
  );
}
for (const frase of lista) {
  const key = frase.id + "|" + frase.text;
  const archivo = dir + createHash("sha256").update(key).digest("hex") + ".mp3";
  if (!existsSync(archivo) && frase.id === id && generadas < limite) {
    const response = await fetch(
      "https://api.elevenlabs.io/v1/text-to-speech/" +
        encodeURIComponent(frase.voice),
      {
        method: "POST",
        redirect: "error",
        headers: {
          "xi-api-key": process.env.ELEVENLABS_API_KEY,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          text: frase.text,
          model_id: "eleven_multilingual_v2",
          language_code: "es",
        }),
      },
    );
    if (
      !response.ok ||
      !response.headers.get("content-type")?.startsWith("audio/")
    )
      throw Error(
        `ElevenLabs ${response.status}. Ejecuta node doblaje.mjs para aplicar lo guardado.`,
      );
    const audio = Buffer.from(await response.arrayBuffer());
    if (!audio.length) throw Error("Audio vacío");
    writeFileSync(archivo, audio, { flag: "wx" });
    generadas++;
  }
  if (existsSync(archivo)) clips[key] = readFileSync(archivo, "base64");
  else faltan[frase.id] = (faltan[frase.id] || 0) + 1;
}
guardar();
console.log({ generadas, aplicadas: Object.keys(clips).length, faltan });
