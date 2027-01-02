import { componer07, frecuencia07, temaOriginal07 } from "./sonido07.js";
import { componerViego08, temaOriginalViego08 } from "./sonidoViego08.js";

export const temaOriginal = key => temaOriginal07(key) || temaOriginalViego08(key);

// Tempo, fundamental, color, bajo por compás y motivo en corcheas (- = silencio).
const temas = {
  juan: [62, 156, 0.11, [0, -2, -5, -2], "7 - - 4 3 - 0 - - 2 - - 7 5 - -"],
  astolfo: [134, 330, 0.3, [0, 5, 9, 7], "4 9 7 - 14 12 9 4 - 7 2 4 9 - 11 7"],
  gabri: [94, 220, 0.43, [0, 3, -2, 5], "3 - 10 5 - 8 - 3 - 7 6 - 0 - - 10"],
  pablo: [78, 147, 0.28, [0, -4, 3, -5], "12 - - 7 10 - 15 - 14 - 7 - 3 2 - -"],
  switchboy: [
    89,
    277,
    0.52,
    [0, 7, 5, 2],
    "9 - 14 - - 4 7 - 12 16 - 9 - 2 4 -",
  ],
  maxim: [144, 123, 0.72, [0, 1, -2, 3], "0 0 7 1 - 8 7 0 0 3 - 6 1 1 7 -"],
  calvo: [68, 110, 0.48, [0, 1, -2, 3], "0 - 7 1 - - 7 0 - 3 - 6 1 - - -"],
  isma: [110, 247, 0.16, [0, 4, 5, 7], "7 4 - 2 9 - 4 12 11 9 7 - 2 - 9 -"],
  gojo: [73, 165, 0.36, [0, 1, -5, -1], "0 - 13 - - 7 8 - 15 - - 11 6 - 1 -"],
};
export function componer(key) {
  if (temaOriginalViego08(key)) return componerViego08(key);
  if (temaOriginal07(key)) return componer07(key);
  if (!Object.hasOwn(temas, key)) return;
  const [tempo, root, h, bass, seq] = temas[key],
    step = Math.round((22050 * 30) / tempo),
    data = new Float32Array(step * 32);
  function note(i, n, len, vol, color) {
    const w = (2 * Math.PI * root * 2 ** (n / 12)) / 22050;
    for (let j = 0; j < len * step; j++) {
      let t = j / (len * step),
        x = w * j * (key === "calvo" ? 1 - 0.028 * t : 1);
      data[i * step + j] +=
        vol *
        Math.min(1, j / 260) *
        (1 - t) ** 2 *
        (Math.sin(x) +
          color * Math.sin(3 * x) +
          color * 0.45 * Math.sin(5 * x));
    }
  }
  const notes = seq.split(" ");
  for (let i = 0; i < 32; i++) {
    let b = bass[i >> 3];
    if (i % 4 === 0) note(i, b - 12, 4, 0.26, 0.12);
    if (notes[i % 16] !== "-")
      note(i, +notes[i % 16] + (i >= 16 ? b : 0), Math.min(2, 32 - i), 0.29, h);
  }
  return data;
}
export function cambiar(audio, key) {
  const c = audio.ctx,
    t = c.currentTime;
  let at = t;
  if (audio.loop) {
    const { src, g } = audio.loop;
    g.gain.cancelAndHoldAtTime(t);
    at = t + 0.18;
    g.gain.linearRampToValueAtTime(0, at);
    src.stop(at);
    audio.loop = null;
  }
  const original = temaOriginal(key);
  let buffer = audio.bancoMusica07?.get(key);
  if (!buffer) {
    const data = componer(key);
    if (!data) return;
    buffer = c.createBuffer(1, data.length, frecuencia07);
    buffer.copyToChannel(data, 0);
    if (original) (audio.bancoMusica07 ??= new Map()).set(key, buffer);
  }
  const src = c.createBufferSource(),
    g = c.createGain();
  const romantico = key === "viegoRomantico";
  src.buffer = buffer;
  src.loop = !romantico;
  if (!audio.musicGain) {
    audio.musicGain = c.createGain();
    audio.musicDuck = c.createGain();
    audio.musicGain.connect(audio.musicDuck).connect(audio.bus);
    audio.aplicar();
  }
  src.connect(g).connect(audio.musicGain);
  g.gain.setValueAtTime(0, at);
  const nivel = temaOriginalViego08(key) ? (romantico ? 0.28 : 0.24) : original ? 0.39 : 0.32;
  g.gain.linearRampToValueAtTime(nivel, at + (key === "persecucion07" || romantico ? 0.12 : 0.45));
  src.onended = () => {
    src.disconnect();
    g.disconnect();
    if (romantico && audio.loop?.src === src && audio.escena === key) {
      audio.loop = null;
      // Conservar la petición de la escena evita que el siguiente frame repita la señal.
      cambiar(audio, "viego");
    }
  };
  src.start(at);
  audio.loop = { src, g };
}
