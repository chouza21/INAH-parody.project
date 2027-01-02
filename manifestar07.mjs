import {vocesPablo07} from './src/dialogosPablo07.mjs';
import {vocesTerror07} from './src/terror07.mjs';
import {vocesParanormales07} from './src/visitantes07.mjs';
import {vocesObra07} from './src/obra07.mjs';
import {vocesSocial07} from './src/social07.mjs';
import {writeFileSync} from 'node:fs';
export const intervenciones07=[...vocesPablo07,...vocesTerror07,...vocesParanormales07(),...vocesObra07,...vocesSocial07].filter(l=>l.text?.trim());
export const claves07=new Map(intervenciones07.map(l=>[l.vozId||l.id+'|'+l.text,{id:l.id,text:l.text}]));
if(import.meta.main){
 globalThis.window={recortes:{}};
 for(const name of ['voces','nuevos','pablo','local','seis','voz06','voz061','voz062','voz063']) await import(`./local-media/${name}.js`);
 const nuevas=[...claves07].filter(([key])=>!window.locuciones[key]).map(([,row])=>row);
 console.log('Intervenciones, claves, sin clip previo:',intervenciones07.length,claves07.size,nuevas.length,Object.entries(Object.groupBy(nuevas,r=>r.id)).map(([k,a])=>[k,a.length]));
 if(process.argv[2]) writeFileSync(process.argv[2],JSON.stringify(nuevas));
}
