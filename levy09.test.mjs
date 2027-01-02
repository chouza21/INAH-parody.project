import test from 'node:test';
import assert from 'node:assert/strict';
import {partida} from './src/estado.mjs';
const rng=()=>.99;
const load=s=>partida(JSON.stringify(s),rng);
test('Levy ofrece consejos según lo que ya ha ocurrido, y Maxim no repite su exhibición',()=>{
  const s=load({dia:1,casa:['levy']});
  assert.deepEqual(s.temasLevy09(),['general','sobreEl']);
  s.levy09.presentado=true;
  assert.deepEqual(s.temasLevy09(),['general','iq']);
  s.casa.push('maxim'); s.estados.maxim='alojado'; s.vistos.boletin=true;
  s.muertes.push({id:'juan',dia:6}); s.hellmari081.puertaDia=8; s.dia=9;
  assert.deepEqual(s.temasLevy09(),['general','iq','noticias','yorick','hellmari','maxim']);
  s.levy09.maxim=true;
  assert.ok(!load(s).temasLevy09().includes('maxim'));
});
for (const accept of [true,false]) test(`Levy llama después de Juan y entra ${accept?'por la puerta':'rompiendo el cristal'}`,()=>{
  const s=load({}); s.anochecer(rng);
  assert.deepEqual(s.pendientes,['juan','levy']);
  s.tick(4); assert.equal(s.visita,'juan'); assert.ok(s.resolver(true));
  s.tick(4); assert.equal(s.visita,'levy'); assert.ok(s.resolver(accept));
  assert.ok(s.apto('levy')); assert.equal(s.naturaleza.levy,'humano');
  assert.equal(s.levy09.ventana,!accept); assert.equal(s.llegada.levy,1);
  assert.equal(load(s).levy09.ventana,!accept);
});
test('una partida de la noche 1 guardada tras Juan conserva la llamada de Levy',()=>{
  const s=load({dia:1,noche:true,atendida:true,pendientes:[],siguiente:4,casa:['juan'],presentados:['juan']});
  s.tick(5);
  assert.equal(s.visita,'levy');
  assert.ok(s.resolver(true));
  const re=load(s); re.tick(100);
  assert.equal(re.visita,null);
});
test('la ventana cuesta $60 y solo puede repararla Isma disponible',()=>{
  const s=load({dia:4,casa:['levy'],dinero:61,levy09:{ventana:true}});
  assert.equal(s.repararVentanaLevy09(),false);
  s.casa.push('isma'); s.estados.isma='alojado';
  assert.equal(s.repararVentanaLevy09(),true); assert.equal(s.dinero,1);
  assert.equal(s.repararVentanaLevy09(),false); assert.equal(load(s).levy09.ventana,false);
});
for(const roll of [.49999,.5]) test(`ayuda de Levy con tirada ${roll}: no se vuelve a tirar para el mismo ataque`,()=>{
  const s=load({dia:9,noche:true,casa:['levy','astolfo'],persecucion:{activa:{id:'astolfo',x:0,z:1,v:7}}});
  assert.equal(s.levyAyuda09(()=>roll),roll<.5?'ayuda':'ocupado');
  assert.equal(s.levyAyuda09(()=>{throw Error('segunda tirada')}),null);
  assert.equal(load(s).levyAyuda09(()=>{throw Error('tirada tras cargar')}),null);
});
