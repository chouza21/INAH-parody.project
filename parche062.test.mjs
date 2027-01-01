import assert from 'node:assert/strict';
import { partida } from './src/estado.mjs';
import { turno } from './src/persecucion061.mjs';
import { plan06 } from './src/seis.js';
import { encuentro } from './src/encuentros.js';
import { personas } from './src/dialogos.js';
const load=(s,r=.9)=>partida(JSON.stringify(s),()=>r);
const base={dia:11,casa:['isma','pablo','juan','switchboy'],llegada:{isma:4,pablo:5,juan:1,switchboy:3},vistos:{boletin:true}};
assert.equal(load({...base,dia:10}).novedades062.tele,0);
assert.equal(load({...base,casa:['pablo']}).novedades062.tele,0);
assert.equal(load({...base,dia:12}).novedades062.tele,0);
let s=load(base);
assert.equal(s.novedades062.tele,11);
assert.equal(load({...s,dia:12}).novedades062.tele,11);
function plan(id) { return plan06(s,id,false,encuentro(s,id,false)); }
assert(plan('pablo').opciones.some(o=>o[0]==='Dime algo importante' && o[1]().length));
assert(plan('pablo').opciones.some(o=>o[0].includes('tele')));
assert.equal(personas.doble.nombre,'Juan²');
// Los movimientos ya aplicados se conservan; el encargo antiguo pendiente se reemplaza por la cadena 0.7.
for (let i=0;i<3;i++) {
  assert(s.aceptarMueble(i)); assert(s.moverMueble(i));
  s=load(s); assert(s.novedades062.movidos.includes(i));
  assert(!s.moverMueble(i));
}
assert(!s.capitulo063.oferta);
assert(!plan('isma').opciones.some(o=>o[2]==='reforma063'));
assert.equal(load({...base,seis:{viaje:7}}).novedades062.eco,null);
assert.equal(load({...base,seis:{ritual:8}}).novedades062.eco.ritual,8);
const cont=s=>Object.values(s.naturaleza).filter(x=>x==='impostor').length;
assert.equal(cont(partida(null,()=>1/3-1e-8)),3);
assert.equal(cont(partida(null,()=>1/3)),2);
assert.equal(partida(null,()=>.9).naturaleza.juan,'humano');
const chase=(o={})=>load({dia:4,noche:true,energia:60,casa:['astolfo'],...o});
s=chase({dia:3}); assert.equal(turno(s,20,()=>0),null);
s=chase();assert.equal(turno(s,4.99,()=>0),null);assert.equal(turno(s,.01,()=>.01),null);
assert.equal(turno(s,5,()=>.009,()=>true),null); assert.equal(s.persecucion.pendiente.id,'astolfo');
s=load(s);assert.equal(turno(s,0,()=>1,()=>false),'astolfo');assert.equal(turno(load(s),20,()=>0),null);
s=chase({energia:59.9});assert.equal(turno(s,5,()=>.03),null);assert.equal(turno(s,5,()=>.029),'astolfo');
s=chase();assert.equal(turno(s,5,()=>{throw Error('tirada en la puerta')},()=>false,true),null);assert.equal(s.persecucion.reloj,0);
console.log('0.6.2: TV en día 11, muebles persistentes, Juan², ritual, umbral y persecución OK');
