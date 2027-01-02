import test from 'node:test';
import assert from 'node:assert/strict';
import { partida } from './src/estado.mjs';
import { turno07 } from './src/persecucion061.mjs';
const base = {dia:8,noche:true,energia:0,atendida:true,pendientes:[],vistos:{boletin:true,vigilia:true},tiempo:20};
const load = extra => partida(JSON.stringify({...base,...extra}),()=>.99);
const mari = {primerDia:5,habilitada:true}; // partida 0.8.1: visita normal completada, pero sin prólogo oscuro

test('la visita oscura va al final de la noche 8 y solo se completa una vez',()=>{
  const s = load({hellmari081:mari,pendientes:['juan']});
  assert.equal(s.hellmariAnochecer081(()=>0),false);
  assert.equal(s.ofrecerVisitante07(),null);
  s.pendientes=[];
  assert.equal(s.ofrecerVisitante07(),'hellmari');
  assert.equal(s.dormir(()=>.99),false);
  const copia=load(s);
  assert.equal(copia.visita,'hellmari');
  assert.ok(copia.resolverVisitante07());
  assert.equal(copia.hellmari081.puertaDia,8);
  assert.equal(copia.ofrecerVisitante07(),null);
  assert.equal(copia.soloDescanso082(),true);
  copia.naturaleza.astolfo='impostor'; copia.casa=['astolfo']; copia.estados.astolfo='alojado';
  assert.equal(turno07(copia,99,()=>0),null);
  assert.equal(copia.beber(copia.latas[0]),false);
  assert.ok(copia.dormir(()=>.99));
  assert.equal(copia.soloDescanso082(),false);
});

test('sin prólogo no hay aparición; desde la noche 9 se sortea solo de noche y espera entre 60 y 180 s',()=>{
  const sintro=load({dia:9,hellmari081:mari});
  assert.equal(sintro.hellmariAnochecer081(()=>0),false);
  const s=load({dia:9,noche:false,hellmari081:{...mari,puertaDia:8}});
  assert.equal(s.hellmariAnochecer081(()=>0),false);
  s.noche=true;
  const tirada=[.1999,.99,.5];
  assert.equal(s.hellmariAnochecer081(()=>tirada.shift()),true);
  assert.equal(s.hellmari081.sitio,'espejo');
  assert.equal(s.hellmari081.restante,120);
  assert.equal(s.hellmari081.vista,false);
  assert.equal(s.hellmariTick081(120),'persiguiendo');
});

test('guardados con las figuras antiguas no recrean apariciones en ventana o espejo',()=>{
  const s=load({anomalias07:{noche:6,ventana:{key:'AN01'}}});
  assert.equal(s.anomaliaActiva07('AN01'),null);
  const d=load({noche:false,anomalias07:{dia:6,diurna:{key:'AP07'}}});
  assert.equal(d.anomaliaActiva07('AP07'),null);
});