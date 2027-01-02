import test from 'node:test';
import assert from 'node:assert/strict';
import {extensionRegalos08} from './src/regalos08.mjs';
import {extensionTerror07,registrarMuerteNocturna07} from './src/terror07.mjs';
import {terrorVista07} from './src/terrorVista07.js';

const el = () => ({style:{},hidden:false,append(){},before(){},setAttribute(){}});
function fixture(raw={}) {
  const state = Object.assign({dia:12,objetos:{katana:'yo'},noche:true,estados:{astolfo:'alojado'},persecucion:{noche:12},
    retirar(id,status){this.estados[id]=status},apto(){return true}},raw,extensionRegalos08(raw),extensionTerror07(raw));
  const ids = {menu:el(),black:el(),hud:el()};
  globalThis.document = {createElement:el,getElementById:id=>ids[id]};
  const cam = {position:{set(){}},lookAt(){},rotateY(){},rotateZ(){},updateMatrixWorld(){}};
  const player = {keys:new Set(),sync(){runtime.synced++}};
  const actor = {position:{set(x,y,z){Object.assign(this,{x,y,z})}},rotation:{},removeFromParent(){},
    geometry:{dispose(){}},material:{dispose(){}}};
  const sound = {stopVoice(){},tema(){},speak(){}};
  const runtime = {state,cam,actor,mensajes:[],saves:[],fin:0,synced:0,placed:0};
  runtime.vista = terrorVista07({state,player,cam,talk:{},sound,acecho:{figuraAcecho:()=>({root:actor})},
    models:{models:{},place(){runtime.placed++}},scene:{add(){}},notice:m=>runtime.mensajes.push(m),
    save:()=>runtime.saves.push(JSON.stringify(state)),acabar:()=>runtime.fin++});
  return runtime;
}
const avanza=(x,t=36)=>{for(let i=0;i<t*20;i++)x.vista.tick(.05)};

test('la cinemática física espera elección y guarda el rescate antes del efecto',()=>{
  const r=fixture();
  registrarMuerteNocturna07(r.state,'switchboy');
  avanza(r);
  assert.equal(r.fin,0);
  assert.equal(r.vista.tecla({code:'KeyK',repeat:true}),false);
  assert.equal(r.vista.tecla({code:'KeyK'}),true);
  assert.equal(r.vista.tecla({code:'KeyK'}),false);
  const guardado=r.saves.at(-1);
  assert.notEqual(JSON.parse(guardado).objetos.katana,'yo');
  const copia=fixture(JSON.parse(guardado));
  avanza(copia,5);
  assert.equal(copia.state.final,null);
  assert.equal(copia.state.terror07.muerte,null);
  assert.equal(copia.state.finPersecucion,false);
  assert.equal(copia.fin,0);
  assert.equal(copia.synced,1);
  assert.equal(copia.placed,1);
  assert.match(copia.mensajes.at(-1),/katana.*perdida/i);
  assert.equal(copia.state.recibirRegalo08('maxim'),false);
  registrarMuerteNocturna07(copia.state,'isma');
  avanza(copia);
  assert.equal(copia.fin,1);
});

test('Pablo y la intoxicación conservan sus derrotas sin gastar la katana',()=>{
  for(const id of ['pablo','intoxicacion']) {
    const r=fixture();
    if(id==='pablo') registrarMuerteNocturna07(r.state,id);
    else Object.assign(r.state,{final:'fin',capitulo063:{muerte:id}});
    avanza(r,4);
    assert.equal(r.vista.tecla({code:'KeyK'}),false);
    avanza(r);
    assert.equal(r.fin,1);
    assert.equal(r.state.objetos.katana,'yo');
  }
});

test('se puede dejar pasar la elección sin consumir el objeto',()=>{
  const r=fixture();
  registrarMuerteNocturna07(r.state,'astolfo');
  avanza(r);
  assert.equal(r.vista.tecla({code:'Enter'}),true);
  avanza(r);
  assert.equal(r.fin,1);
  assert.equal(r.state.objetos.katana,'yo');
});

test('Astolfo abandona la casa tras el rescate de su ultimátum',()=>{
  const r=fixture({final:'giro',decision:'juan'});
  avanza(r);
  assert.equal(r.vista.tecla({code:'KeyK'}),true);
  avanza(r,5);
  assert.equal(r.state.estados.astolfo,'expulsado');
  assert.equal(r.state.final,null);
});
