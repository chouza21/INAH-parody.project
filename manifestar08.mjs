import {readFileSync,writeFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
const [, ,out]=process.argv;
const window={};window.window=window;window.document={};
for (const [,name] of readFileSync('index.html','utf8').matchAll(/<script src="(local-media\/[^\"]+\.js)"/g)) runInNewContext(readFileSync(name,'utf8'),{window});
const vocals=new Set(['juan','pablo','maxim','gabri','switchboy','isma','protagonista']);
const rows=new Map(), vistos=new WeakSet();
function visitar(o,depth=0) {
 if (!o || typeof o!=='object' || depth>9 || vistos.has(o)) return;
 vistos.add(o);
 if (typeof o.id==='string' && typeof o.text==='string' && vocals.has(o.id) && o.text.trim() && !o.text.startsWith('...')) {
   rows.set(o.id+'|'+o.text,{id:o.id,text:o.text});
 }
 if (Array.isArray(o)) { for(const x of o) visitar(x,depth+1); return; }
 for (const [k,v] of Object.entries(o)) if(typeof v!=='function') visitar(v,depth+1);
}
const files=['cafe08.mjs','precios08.mjs','silla08.mjs','maxim08.mjs','regalos08.mjs','arqueologo08.mjs','relaciones08.mjs','viego08.mjs','social08.mjs','bancoSocial08.mjs','bancoViego08.mjs','relatos.js','dialogos.js','extra.js'];
for (const f of files) visitar(await import(pathToFileURL(resolve('src',f))));
const row=[...rows.values()].filter(x=>!window.locuciones[x.id+'|'+x.text]);
writeFileSync(out,JSON.stringify(row));
console.log('Nuevas',row.length,'caracteres',row.reduce((s,x)=>s+x.text.length,0),Object.fromEntries([...new Set(row.map(x=>x.id))].map(id=>[id,row.filter(x=>x.id===id).length])));
