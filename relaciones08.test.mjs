import test from 'node:test';
import assert from 'node:assert/strict';
import {partida} from './src/estado.mjs';
import * as relaciones from './src/relaciones08.mjs';
const cargar = (raw) => partida(JSON.stringify(raw), () => .9);
test('la relación es direccional, se limita y no reaplica un mismo suceso tras recargar',()=>{
 let s=cargar({casa:['maxim','isma'], dia:8});
 assert.equal(s.relacion08('maxim','isma'),0);
 const anterior=s.relacion08('isma','maxim');
 assert.equal(s.cambiarRelacion08('maxim','isma',-55,'prueba'),true);
 assert.equal(s.relacion08('maxim','isma'),-20);
 s=cargar(s);
 assert.equal(s.cambiarRelacion08('maxim','isma',+5,'prueba'),false);
 assert.equal(s.relacion08('maxim','isma'),-20);
 assert.equal(s.relacion08('isma','maxim'),anterior);
 assert.equal(s.cambiarRelacion08('maxim','yo',+40,'ayuda'),true);
 assert.equal(s.relacion08('maxim','yo'),20);
 assert.equal(s.cambiarRelacion08('maxim','maxim',1,'autopuntos'),false);
});
test('las relaciones no modifican la naturaleza y las partidas anteriores conservan su reparto',()=>{
 let s=cargar({naturaleza:{pablo:'humano', switchboy:'impostor'},casa:['pablo','switchboy'],dia:8});
 for (const id of s.casa) s.cambiarRelacion08(id,'yo',20,'prueba');
 s=cargar(s);
 assert.equal(s.naturaleza.pablo,'humano');
 assert.equal(s.naturaleza.switchboy,'impostor');
});
test('Switchboy tiene un 20 % exacto sin romper el cupo de uno o dos impostores extra',()=>{
 for(const dos of [0,.5]) for(const rol of [0,.2-1e-8,.2,.99]) {
   const tiradas=[dos,rol,.45,.75];
   const {naturaleza}=partida(null,()=>tiradas.shift() ?? .99);
   assert.equal(naturaleza.switchboy,rol<.2?'impostor':'humano');
   assert.equal(Object.values(naturaleza).filter(k=>k==='impostor').length,dos<1/3?3:2);
 }
});
test('una conversación nueva de Maxim da un punto, no sus repeticiones ni un favor con efecto propio',()=>{
 const s=cargar({casa:['maxim'],dia:8});
 const registrar=(...args)=>relaciones.registrarCharla08(s,'maxim',...args);
 assert(registrar('IG01',{},[{id:'maxim',text:'¿Sabes jugar al ajedrez?'}]));
 assert(!registrar('IG01',{},[{id:'maxim',text:'¿Sabes jugar al ajedrez?'}]));
 assert(!registrar('IG02',{fin(){}},[{id:'maxim',text:'Gracias'}]));
 assert(!registrar('IG03',{},[{id:'protagonista',text:'¿Estás ahí?'}]));
 assert(registrar('MX02',{mas:true,fin(){}},[{id:'maxim',text:'Vale, escucha.'}]));
 assert.equal(s.relacion08('maxim','yo'),2);
});
