import test from 'node:test';
import assert from 'node:assert/strict';
import { partida } from './src/estado.mjs';
import { socialesHoy, generarSocial, reaccion } from './src/relatos.js';
import { candidatosSocial08, resolverSocial08, enmarcarSocial08 } from './src/social08.mjs';
import { extensionCafe08 } from './src/cafe08.mjs';
import { extensionMaxim08 } from './src/maxim08.mjs';
import { extensionViego08 } from './src/viego08.mjs';

const casa=['juan','isma','maxim','switchboy','gabri','pablo'];
const cargar=(o={})=>partida(JSON.stringify({dia:12,casa,
  llegada:Object.fromEntries(casa.map(id=>[id,10])), ...o}),()=>.92);

test('la agenda prioriza la presentación anterior y ofrece un grupo nuevo con tres participantes',()=>{
  const s=cargar();
  assert.equal(s.social.k,'18.1');
  assert.deepEqual(new Set(s.seis.agenda.flatMap(r=>r.participantes)),new Set(casa));
  const r=candidatosSocial08(s).find(x=>x.k==='social08:negociacion');
  assert.deepEqual(r.participantes,['switchboy','maxim','pablo']);
  assert.equal(r.lineas.length,9);
  let t=cargar({...s, objetos:{...s.objetos,switch:'yo'}});
  assert(!candidatosSocial08(t).some(x=>x.k===r.k));
  s.retirar('maxim','muerto');
  assert(!socialesHoy(s).some(x=>x.participantes.includes('maxim')));
});

test('Frolop queda registrado, escala sin duplicados al recargar, y desbloquea hostilidad solo a -10',()=>{
  let s=cargar();
  s.completar('18.1');
  assert.equal(s.relacion08('maxim','isma'),-1);
  assert.equal(s.relacion08('isma','maxim'),0);
  assert(!candidatosSocial08(s).some(x=>x.k==='social08:frolopManana'));
  for(const [k,dia,valor] of [['MF01',13,-2],['MF02',14,-5],['MF03',15,-8],['MF04',16,-11]]) {
    s=cargar({...s,dia});
    s.seis.agenda=[{k,dia,participantes:['maxim','isma']}];
    generarSocial(s,()=>.93);
    s.completar(k); s.completar(k);
    assert.equal(s.relacion08('maxim','isma'),valor);
  }
  s=cargar({...s,dia:17});
  assert(candidatosSocial08(s).some(x=>x.k==='social08:frolopManana'));
  assert.equal(resolverSocial08(s,'social08:respetaEspacio'),true);
  assert.equal(resolverSocial08(s,'social08:respetaEspacio'),false);
  assert.equal(s.relacion08('maxim','isma'),-6);
});

test('Pablo se extiende con sus amigos sin cambiar las escenas anteriores',()=>{
  const s=cargar();
  function largo() { return candidatosSocial08(s).find(x=>x.k.startsWith('social08:pabloGabri:')).lineas.length; }
  assert.equal(largo(),8);
  s.cambiarRelacion08('pablo','gabri',-5,'t:hostil'); assert.equal(largo(),4);
  s.cambiarRelacion08('pablo','gabri',15,'t:amistad'); assert.equal(largo(),14);
  s.cambiarRelacion08('pablo','gabri',10,'t:max'); assert.equal(largo(),20);
});

test('la amistad máxima de Pablo hacia Maxim se puede alcanzar mediante escenas',()=>{
  const s=cargar();
  s.maxim08={ajedrez:4,ultimoAjedrez:s.dia};
  for(let dia=s.dia;dia<25;dia++) {
    s.dia=dia;
    s.vistos['18.1']=true; s.seis.frolop=10;
    generarSocial(s,()=>.5);
    for (const {k} of socialesHoy(s)) s.completar(k);
  }
  assert.equal(s.relacion08('pablo','maxim'),20);
  assert(s.vistos['social08:pabloMaxim:maximo']);
});

test('la pelea por la televisión afecta solo a Juan hacia Switchboy, una vez',()=>{
  let s=cargar();
  s.seis.tv=s.dia; s.seis.testigos=['juan','isma'];
  generarSocial(s,()=>.9); generarSocial(s,()=>.1);
  assert.equal(s.relacion08('juan','switchboy'),-5);
  assert.equal(s.relacion08('switchboy','juan'),7);
  s=cargar(s);
  assert.equal(s.relacion08('juan','switchboy'),-5);
});

test('la ubicación narrativa fija no depende del azar ni reescribe el evento legado',()=>{
  const s=cargar();
  const viejo={k:'MI05',participantes:['maxim','isma'],lineas:[]};
  assert.equal(enmarcarSocial08(s,viejo).lugar,'cocina');
  assert.equal(enmarcarSocial08(s,{...viejo,k:'gagTV062:12'}).lugar,'salon');
  assert.equal(enmarcarSocial08(s,{...viejo,k:'JM03',participantes:['juan','maxim']}).lugar,'despensa');
  assert(!Object.hasOwn(viejo,'lugar'));
});

test('la expedición se escucha con cuarto privado sin desplazar a Pablo durante su investigación',()=>{
  const s=cargar({regreso:10,objetos:{colmillo:'pablo'}});
  s.maxim08={cuarto:10};
  s.pabloAislado07=()=>true;
  const expedicion=()=>candidatosSocial08(s).find(x=>x.k==='social08:expedicion');
  assert.equal(expedicion()?.lugar,'investigacion');
  s.pabloAislado07=()=>false;
  assert.equal(expedicion()?.lugar,'cocina');
});

test('el duelo conserva el relato previo y solo cambia de tono según la relación direccional',()=>{
  const muerte={id:'maxim',dia:11,causa:'jugador',testigos:['pablo','isma']};
  const s=cargar({muertes:[muerte],bolsa:muerte,casa:casa.filter(id=>id!=='maxim')});
  const normal=reaccion(s,'pablo').inicio;
  s.cambiarRelacion08('maxim','pablo',20,'t:pablo');
  assert.deepEqual(reaccion(s,'pablo').inicio,normal);
  s.cambiarRelacion08('pablo','maxim',10,'t:maxim');
  const amistad=reaccion(s,'pablo').inicio;
  assert.deepEqual(amistad.slice(0,-1),normal);
  assert.match(amistad.at(-1).text,/echar de menos/i);
  s.cambiarRelacion08('isma','maxim',-15,'t:isma');
  assert.match(reaccion(s,'isma').inicio.at(-1).text,/no nos llevábamos/i);
});

test('café, ajedrez y Viego comparten la agenda y el punto de finalización',()=>{
  const s=cargar();
  Object.assign(s,extensionCafe08({cafe08:{roboGabri:true}}),extensionMaxim08(),extensionViego08({viego08:{entrada:9,retratos:10}}));
  if (!s.casa.includes('viego')) s.casa.push('viego');
  s.estados.viego='alojado'; s.llegada.viego=9;
  const pool=candidatosSocial08(s);
  const cafe=pool.find(x=>x.k==='cafe08:disputa');
  const ajedrez=pool.find(x=>x.k==='ajedrez08:0');
  const viego=pool.find(x=>x.k==='VGIS05');
  assert.deepEqual(cafe.participantes,['switchboy','gabri']);
  assert.equal(ajedrez.encuadre,'ajedrez');
  assert.equal(viego.lugar,'salon');
  s.seis.agenda=[cafe,ajedrez,viego].map(({k,participantes})=>({k,participantes,dia:s.dia}));
  assert.deepEqual(socialesHoy(s).map(x=>x.k),s.seis.agenda.map(x=>x.k));
  s.completar(cafe.k); s.completar(cafe.k);
  s.completar(ajedrez.k); s.completar(ajedrez.k);
  s.completar(viego.k);
  assert.equal(s.cafe08.disputa,s.dia);
  assert.equal(s.relacion08('switchboy','gabri'),-9);
  assert.equal(s.maxim08.ajedrez,1);
  assert(!socialesHoy(s).length);
});
