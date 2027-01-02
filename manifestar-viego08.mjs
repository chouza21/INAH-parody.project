import { writeFileSync } from 'node:fs';
import { bancoViego08 } from './src/bancoViego08.mjs';

const rows = [];
for (const escena of Object.values(bancoViego08)) {
  for (const linea of escena.lineas) {
    if (linea.id !== 'viego' || !linea.text.trim()) continue;
    rows.push({ id: 'viego', clave: linea.vozId, text: linea.text });
  }
}
const out = process.argv[2];
if (!out) throw new Error('Falta la ruta de salida');
writeFileSync(out, JSON.stringify(rows));
console.log('Líneas de Viego:', rows.length, '· claves únicas:', new Set(rows.map((r) => r.clave)).size,
  '· textos únicos:', new Set(rows.map((r) => r.text)).size);
