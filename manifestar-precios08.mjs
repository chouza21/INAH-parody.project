import { writeFile } from 'node:fs/promises';
import { catalogoPrecios08 } from './src/precios08.mjs';
import assert from 'node:assert/strict';
const filas=catalogoPrecios08.map(({id,text,precio})=>({id,text,precio}));
assert.equal(filas.length,500);
assert.equal(new Set(filas.map(f=>f.text)).size,500);
await writeFile(process.argv[2],JSON.stringify(filas));
console.log(filas.length,'líneas exactas;',filas.reduce((s,f)=>s+f.text.length,0),'caracteres');
