import test from 'node:test';
import assert from 'node:assert/strict';
import * as p from './src/persecucion061.mjs';
import * as terror from './src/terror07.mjs';

test('la ronda observa, patrulla y sólo persigue al detectar; el dormitorio permite despistar',()=>{
  const a={id:'gabri',v:7,x:0,z:0,t:0,fase:'observar'};
  const paso=(dt,objetivo,visible)=>p.marcha07(a,dt,objetivo,visible);
  assert.equal(paso(1,[0,3],false).velocidad,0);
  const ronda=paso(3,[0,3],false);
  assert.equal(a.fase,'paseo');
  assert.notDeepEqual(ronda.meta,[0,3]);
  assert.deepEqual(paso(.1,[0,3],true).meta,[0,3]);
  assert.equal(a.fase,'seguir');
  assert(!paso(1,[-3,-3],false).retirar);
  assert(paso(2,[-3,-3],false).retirar);
  const b={id:'isma',v:7,x:0,z:0,t:0,fase:'observar'};
  assert(p.marcha07(b,40,[4,3],false).retirar);
});

import * as T from 'three';
import { registerHooks } from 'node:module';
// Aislar el renderizador: el actor, la cámara, la oclusión y los rayos son de Three real.
const hooks=registerHooks({resolve(spec,ctx,next){
  const mock={
    './taller.js':`import * as T from 'three';export const scene=new T.Scene(), tag=()=>{}, box=()=>{};`,
    './figuras.js':`import * as T from 'three';export function figuraAcecho(){return {root:new T.Mesh(new T.PlaneGeometry(1,1.8)),frente:new T.Vector3(0,.5,0)}}`,
  }[spec];
  if(!mock || !ctx.parentURL?.endsWith('/src/acecho061.js')) return next(spec,ctx);
  return {shortCircuit:true,url:'data:text/javascript,'+encodeURIComponent(mock.replace("'three'",JSON.stringify(import.meta.resolve('three'))))};
}});
const {acecho061}=await import('./src/acecho061.js');
hooks.deregister();
const elem=()=>({style:{},append(){},before(){},querySelector(k){return this[k]??=elem()}});
const ui=new Map();
globalThis.document={body:elem(),createElement:elem,getElementById(id){if(!ui.has(id))ui.set(id,elem());return ui.get(id)}};
function caso(id){
  const s={...p.guardarPersecucion(),...terror.extensionTerror07(),casa:[id],naturaleza:{[id]:'impostor'},dia:7,noche:true,apto:i=>i===id,pabloPuedeAcechar07:()=>true};
  const player={x:0,z:0,keys:new Set(),sync(){}},cam=new T.PerspectiveCamera(69,1,.038,32);
  cam.position.set(0,1.64,0);cam.updateMatrixWorld();
  const root=new T.Group();root.position.set(0,.885,3);new T.Scene().add(root);
  const models={models:{[id]:{root}},place(){},bolsa:new T.Group()};
  const sonidos=[],sound={fx:k=>sonidos.push(k),tema:k=>sonidos.push(k),speak:t=>sonidos.push(t),stopVoice(){}};
  const acecho=acecho061(s,player,cam,models,()=>false,sound,()=>{},()=>{});
  return {state:s,player,cam,models,sound,sonidos,acecho};
}
test('la vista aplica el 25%, no revela la intención de Gabri y deja defenderse',()=>{
  const {state:s,acecho,sonidos}=caso('gabri');
  acecho.paso(5,()=>.24);
  assert.equal(acecho.actual()?.v,7);
  assert.equal(sonidos.length,1);
  acecho.recoger();acecho.cargar();acecho.paso(1.2);
  assert(acecho.actual().lista);
  assert(!document.getElementById('revolver061').hidden);
  assert(!document.getElementById('revolver061').querySelector('span').textContent?.includes('impostor'));
  acecho.actual().z=.2;acecho.actual().x=0;acecho.paso(.01);
  assert(s.terror07.gabri);
  assert(!s.final);
  assert.equal(acecho.actual(),null);
  assert(acecho.sprite?.parent);
  acecho.finGabri07();
  assert(!acecho.sprite);
});

test('la ayuda es opcional, sólo está disponible en casa y persiste al terminar',()=>{
  const {state:s}=caso('isma');
  s.terror07.banoDesde=s.dia;
  assert.equal(terror.opcionBano07(s,'juan'),null);
  const [q,fn,k,meta]=terror.opcionBano07(s,'isma');
  assert(q.includes('baño'));assert.equal(k,'bano07');
  assert.deepEqual(fn(),terror.repararBanoIsma07);
  assert(s.bano07());meta.fin();
  assert(!s.bano07());assert.equal(terror.opcionBano07(s,'isma'),null);
});
test('no se pierde el atasco actual si vuelve a ocurrir y se guarda el punto de contacto',()=>{
  const {state:s}=caso('gabri');
  s.terror07.banoDesde=s.dia;
  s.avisarGabri07(2,3);s.terror07.jugador=[2,2.5];
  const copia=terror.extensionTerror07(JSON.parse(JSON.stringify(s)));
  assert(copia.bano07.call({...copia,dia:s.dia}));
  assert.deepEqual(copia.terror07.jugador,[2,2.5]);
});
test('la intoxicación tiene su desenlace propio y no se repite al recargar la derrota',()=>{
  const {state:s}=caso('isma');s.final='fin';s.capitulo063={muerte:'intoxicacion'};
  assert.equal(terror.prepararMuerte07(s)?.id,'intoxicacion');
  assert(terror.terminarMuerte07(s));
  assert.equal(terror.prepararMuerte07(s),null);
  assert.equal(terror.pantallaMuerte07(s).titulo,'GAME OVER — INTOXICACIÓN');
});

const {terrorVista07}=await import('./src/terrorVista07.js').catch(e=>{if(e.code!=='ERR_MODULE_NOT_FOUND')throw e;return {}});
function vista(c){
  const llamadas=[],avisos=[],escenas=[],voces=[];
  const talk={abierta:false,escena07(...args){escenas.push(args);this.abierta=true}};
  const scene=new T.Scene();
  c.sound.speak=(text,id)=>voces.push({id,text});
  c.sound.ctx={};c.sound.source=(...args)=>llamadas.push(args);
  let fin=0;
  const v=terrorVista07({...c,scene,talk,save(){},acabar(){fin++},notice:text=>avisos.push(text)});
  return {v,talk,scene,llamadas,avisos,escenas,voces,get fin(){return fin}};
}
test('la cámara de las seis variantes reproduce el guion sin entrada y culmina una vez',()=>{
  for(const clave of [...Object.keys(terror.guionesMuerte07),'intoxicacion']){
    const g=terror.guionesMuerte07[clave],c=caso(g?.id??'isma'),s=c.state;
    if(!g){s.final='fin';s.capitulo063={muerte:'intoxicacion'}}
    else if(clave==='astolfo-ultimatum'){s.final='giro';s.decision='pablo'}
    else {c.acecho.paso(5,()=>0);Object.assign(c.acecho.actual(),{x:0,z:.28});c.acecho.paso(.01)}
    const h=vista(c);
    h.talk.abierta=true;assert(!h.v.tick(.1));h.talk.abierta=false;
    assert(h.v.tick(.1));assert(h.v.bloquea());
    const m=c.cam.matrixWorld.clone();
    if(g)assert(h.scene.children.length);
    for(let i=0;i<100;i++)h.v.tick(.1);
    assert(!m.equals(c.cam.matrixWorld));assert(!h.fin);
    for(let i=0;i<230;i++)h.v.tick(.1);
    assert.equal(h.fin,1);assert.equal(s.final,'fin');
    assert.equal(h.v.pantalla().titulo,g?.titulo??'GAME OVER — INTOXICACIÓN');
    assert.deepEqual(h.voces,(g?.lineas??[]).map(({id,text})=>({id,text})));
    assert(h.llamadas.length);assert.equal(h.scene.children.length,0);
  }
});
test('Gabri termina sus trece líneas antes de retirarse; el olor sólo avisa al entrar',()=>{
  const c=caso('gabri'),h=vista(c);
  c.acecho.paso(5,()=>0);Object.assign(c.acecho.actual(),{x:0,z:.28});c.acecho.paso(.01);
  assert(h.v.tick(.01));assert(c.acecho.sprite);assert.deepEqual(h.escenas[0][1],terror.gabriAtasco07);
  h.escenas[0][2]();assert(!c.acecho.sprite);h.talk.abierta=false;
  c.state.dia++;Object.assign(c.player,{x:2,z:0});h.v.actualizar();h.v.actualizar();
  assert.deepEqual(h.avisos,[terror.olorBano07]);assert(h.llamadas.length);
});

test('una visita prioritaria corta la ventana de defensa incluso antes del tick siguiente',()=>{
  const c=caso('gabri'),s=c.state;
  s.muertes=[];s.muerte=id=>s.muertes.push({id});
  c.acecho.paso(5,()=>0);c.acecho.recoger();c.acecho.cargar();c.acecho.paso(1.2);
  c.cam.lookAt(c.acecho.sprite.position);c.cam.updateMatrixWorld();
  assert(c.acecho.enMira());s.visita='gojo';assert(!c.acecho.click());
  s.visita=null;assert(c.acecho.click());assert.equal(s.muertes[0].id,'gabri');
  assert(!s.terror07.gabri);assert(!c.acecho.actual());
});
test('el manifiesto de doblaje contiene las tomas literales de guiones y conversaciones',()=>{
  const esperado=[...Object.values(terror.guionesMuerte07).flatMap(g=>g.lineas),...terror.gabriAtasco07,...terror.repararBanoIsma07,
    ...Object.entries(terror.reaccionesBano07).map(([id,text])=>({id,text}))];
  const claves=rows=>new Set(rows.map(({id,text})=>id+'|'+text));
  assert.deepEqual(claves(terror.vocesTerror07),claves(esperado));
});
