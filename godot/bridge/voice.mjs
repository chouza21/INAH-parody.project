import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { execFileSync } from 'node:child_process';

// Original local spoken dialogue only. No score, soundtrack or network access.
// Script order mirrors index.html: voz08 and vozViego08 are the 0.8 banks.
const names = ['voces', 'nuevos', 'local', 'seis', 'voz06', 'voz061', 'voz062', 'voz063', 'voz07',
  'voz08', 'vozViego08'];
// src/sonido.js speak() soloPropia list: these speakers never borrow a bare-text clip.
const speakerOnly = new Set(['yorick', 'vendedor', 'repartidor', 'inspector', 'persona', 'jugador',
  'relato', 'pablo', 'viego']);
const rate = 24000;
const cache = new Map();
let voices;

function load() {
  const window = { recortes: {}, locuciones: Object.create(null) };
  for (const name of names) {
    const path = new URL(`../../local-media/${name}.js`, import.meta.url);
    let source;
    try { source = readFileSync(path, 'utf8'); }
    catch (error) { if (error.code === 'ENOENT') continue; throw error; }
    runInNewContext(source, { window }, { filename: path.pathname, timeout: 500, contextCodeGeneration: { strings: false, wasm: false } });
  }
  voices = window.locuciones;
}

export function voice(id, line, vozId) {
  if (vozId !== undefined && (typeof vozId !== 'string' || vozId.length > 64)) return null;
  if (!voices) load();
  const speaker = id === 'doble' ? 'juan' : id;
  const specific = `${speaker}|${line}`;
  // src/sonido.js 0.8 speak(text, id, vozId): a stable line id wins when it names a clip.
  const key = vozId && Object.hasOwn(voices, vozId) ? vozId
    : speakerOnly.has(speaker) || Object.hasOwn(voices, specific) ? specific : line;
  if (cache.has(key)) return cache.get(key);
  const encoded = Object.hasOwn(voices, key) ? voices[key] : null;
  if (typeof encoded !== 'string' || encoded.length > 2_500_000) return null;
  const ogg = Buffer.from(encoded, 'base64');
  if (ogg.toString('ascii', 0, 4) !== 'OggS' || !ogg.subarray(0, 128).includes(Buffer.from('OpusHead'))) return null;
  let pcm;
  try {
    pcm = execFileSync('ffmpeg', ['-nostdin', '-hide_banner', '-loglevel', 'error', '-f', 'ogg', '-i', 'pipe:0',
      '-vn', '-sn', '-dn', '-ac', '1', '-ar', String(rate), '-f', 's16le', 'pipe:1'], {
      input: ogg, timeout: 850, maxBuffer: 2_500_000, windowsHide: true,
    });
  } catch { return null; }
  if (!pcm.length || pcm.length % 2 !== 0) return null;
  const result = { format: 's16le', rate, base64: pcm.toString('base64') };
  // Avoid unbounded decoded PCM growth over long sessions.
  if (cache.size >= 24) cache.delete(cache.keys().next().value);
  cache.set(key, result);
  return result;
}
