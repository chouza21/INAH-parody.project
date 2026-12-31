import assert from 'node:assert/strict';
import {partida} from './src/estado.mjs';
const ids=['gabri','pablo','switchboy','isma'];
for(const dos of [false,true])for(const extra of [0,1,2,3]){
 const tiradas=[dos?1/3-1e-8:1/3,(extra+.5)/ids.length,...(dos?[0]:[])];
 const s=partida(null,()=>tiradas.shift() ?? .99);
 const restantes=ids.filter((_,j)=>j!==extra);
 assert.equal(tiradas.length,0);ids.forEach((id,j)=>assert.equal(s.naturaleza[id], extra===j||(dos&&id===restantes[0])?'impostor':'humano'));
 assert.equal(s.naturaleza.maxim,'humano');assert.equal(s.naturaleza.juan,'humano');assert.equal(s.naturaleza.astolfo,'impostor');
 let t=partida(JSON.stringify(s),()=>assert.fail('nuevo sorteo'));assert.deepEqual(t.naturaleza,s.naturaleza);
}
console.log('Uno o dos impostores extra (2/3 y 1/3), elegibles y persistencia OK');
const roster=['juan','astolfo',...ids,'maxim'];
for(const target of roster){
 let s=partida(JSON.stringify({dia:7,casa:roster,noche:true,visita:'gojo',energia:0,pendientes:[],llegada:Object.fromEntries(roster.map(x=>[x,2]))}),()=>0);
 assert.equal(s.decidir('expulsar'),false);assert.equal(s.resolver(false),false);
 assert.equal(s.decidir(target),true);assert.equal(s.decision,target);assert.equal(s.estados[target],'muerto');
 s=partida(JSON.stringify(s)); assert(!s.casa.includes(target)); assert.equal(s.bolsa.id,target);assert.equal(s.bolsa.dia,7);
 assert.equal(s.decidir('astolfo'),false);assert.equal(s.dormir(()=>.99),target==='astolfo');
 assert.equal(s.final,target==='astolfo'?null:'giro');
}
console.log('7 decisiones, incluido otro impostor, y guardado OK');

let d=partida(JSON.stringify({dia:2,casa:['juan','astolfo'],llegada:{juan:1,astolfo:2},noche:true,atendida:true,energia:15}));
assert(d.dormir(()=>.99));assert(d.social);assert.deepEqual(partida(JSON.stringify(d)).social,d.social);
console.log('Social garantizada y persistida día 3 OK');