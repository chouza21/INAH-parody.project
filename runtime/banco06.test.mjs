import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { banco06 } from './src/banco06.js';

const sections = "6.1 6.2 6.3 7 8.2 8.3 9 10.2 10.3 10.4 11 11.1 11.2 12 13.2 13.5 14.1 14.3 14.4 16.1 16.3 16.4 16.5 17.1 17.3 17.4 17.5 18.1 20.1 20.2 20.3 21.1 21.2 21.3 22.1 22.2 22.3 23.1 23.2 23.3 24 25 26.1 26.2 26.3 27".split(' ');
const ranges = { SR:10, SP:20, SD:10, JL:8, Y:15, JGOT:12, MX:100, MA:25, IG:25, MF:10, P:6 };
for (const [prefix, count] of Object.entries(ranges)) {
  for (let i = 1; i <= count; i++) {
    sections.push(prefix + String(prefix === 'P' ? i + 110 : i).padStart(prefix === 'MX' ? 3 : 2, '0'));
  }
}
assert.deepEqual(Object.keys(banco06).sort(), sections.sort());
const lines = sections.flatMap(key => {
  assert.ok(banco06[key].length, key);
  return banco06[key].map(({id, text}) => {
    assert.ok(id && text && !text.includes('|'), key);
    return `${key}|${id}|${text}`;
  });
});
// Huella del guion 0.6 por clave, voz y orden. Incluye las ocho acotaciones SD.
assert.equal(lines.length, 903);
assert.equal(createHash('sha256').update(lines.join('\n')).digest('hex'),
  "9683dbeae00d15ac3a7ca1e5c9feb67bd268269e80362e53bd29bf1f6ed08abd");
console.log(`${sections.length} secuencias, ${lines.length} líneas verificadas`);

// Opcional: los medios de distribución no se incluyen en el repositorio.
if (process.argv.includes('--voces')) {
  globalThis.window = {};
  await import('./local-media/voces.js');
  const old = new Set(Object.keys(window.locuciones));
  await import('./local-media/voz06.js');
  const voices = new Set(['maxim', 'pablo', 'isma', 'juan', 'gabri', 'switchboy']);
  const spoken = Object.values(banco06).flat().flatMap(({id, text}) => {
    const voice = id === 'doble' ? 'juan' : id;
    return voices.has(voice) && text !== '...' ? [`${voice}|${text}`] : [];
  });
  const needed = new Set(spoken);
  for (const key of needed) assert.ok(window.locuciones[key], key);
  const added = Object.keys(window.locuciones).filter(k => !old.has(k));
  for (const key of added) {
    assert.ok(needed.has(key), key);
    const clip = Buffer.from(window.locuciones[key], 'base64');
    assert.ok(clip.length >= 800 && clip.toString('ascii', 0, 4) === 'OggS', key);
  }
  console.log(`${spoken.length} intervenciones: ${needed.size} clips, ${added.length} nuevos, ${needed.size - added.length} reutilizados`);
}
