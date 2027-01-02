import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import { poses08, switchVista08 } from './src/switchVista08.js';
import { extensionCafe08 } from './src/cafe08.mjs';
import { extensionSilla08 } from './src/silla08.mjs';

const preparar=()=>{
  const scene=new T.Scene(), cam=new T.PerspectiveCamera();
  const chair={grupo:new T.Group(),piezas:[new T.Object3D()],volumenes:[[2.53,5.392,.3,.3]],pivote:[2.53,5.392]};
  const solids=[...chair.volumenes]; scene.add(chair.grupo); chair.grupo.add(...chair.piezas);
  const models={models:{},place(){for(const id of ['switchboy','pablo','gabri']) {
    const root=this.models[id].root;
    const pose=poses08[id]?.[state.postura(id)];
    root.position.set(...(pose?.base??[1,0,1]));
    scene.add(root);
  }}};
  for(const id of ['switchboy','pablo','gabri']) {
    const root=new T.Mesh(new T.PlaneGeometry(),new T.MeshBasicMaterial());
    const head=new T.Object3D(); head.position.y=.6; root.add(head); models.models[id]={root,head};
  }
  const state={dia:10,casa:[...Object.keys(models.models),'isma'],naturaleza:{switchboy:'humano'},llegada:{switchboy:7},estado:{},
    ...extensionCafe08({cafe08:{diaMax:10,pos:'cafeSilla'}}),...extensionSilla08(),
    apto(id){return this.casa.includes(id);}, postura(id){return this.posturaSilla08(id)??this.posturaCafe08(id)??'pasillo';},cambiarRelacion08(){}};
  const seen=[], fx=[];
  const talk={abierta:false,pendiente:false,cerrar(){this.abierta=false;},escena07(_nombre,lineas,done){
    seen.push(lineas.map(x=>x.text)); this.abierta=this.pendiente=true;
    this.continuar=()=>{this.pendiente=false;done();};
  }};
  const player={x:3,z:4,yaw:0,pitch:0,keys:new Set(),sync(){}};
  models.place();
  const vista=switchVista08({state,scene,cam,models,chair,solids,talk,player,sound:{fx:k=>fx.push(k)},save(){},rng:()=>.1});
  return {state,scene,cam,models,chair,solids,talk,player,vista,seen,fx};
};

test('la cinemática real separa crujido, caída, silencio, reproche y distorsión sin clones interactivos',()=>{
  const {state,scene,cam,models,chair,solids,talk,vista,seen,fx}=preparar();
  assert.equal(vista.interactuar('switchboy'),true);
  assert.equal(vista.bloquea(),true);
  assert.equal(state.silla08.estado,'intacta');
  vista.tick(.3); assert.ok(cam.quaternion.angleTo(new T.Quaternion())>.05);
  talk.continuar(); vista.tick(.05);
  assert.equal(seen.at(-1)[0],'Espera.');
  assert.equal(fx.length,1);
  talk.continuar(); vista.tick(.05);
  assert.equal(state.silla08.estado,'rota');
  assert.equal(chair.piezas[0].parent,null);
  assert.equal(solids.includes(chair.volumenes[0]),false);
  assert.equal(state.postura('switchboy'),'cafeCaida');
  talk.continuar(); vista.tick(.05);
  assert.equal(talk.abierta,false);
  vista.tick(.8);
  assert.equal(seen.at(-1)[0],'Me cago en tu puta madre, Switchboy.');
  talk.continuar(); vista.tick(.05);
  vista.tick(1.05); vista.tick(.17);
  assert.ok(scene.children.some(p=>p.name==='estela08'));
  vista.tick(.65);
  vista.tick(.6);
  assert.equal(vista.bloquea(),false);
  assert.equal(models.models.switchboy.root.parent,scene);
  assert.equal(state.postura('pablo'),'pabloRestos08');
  assert.equal(vista.interactuar('switchboy'),false);
});

test('la falsa reparación restaura las piezas, Pablo cae al día siguiente e Isma las restaura',()=>{
  const {state,chair,solids,talk,vista,player}=preparar();
  assert.equal(state.romperSilla08(),true); vista.tick(0);
  assert.equal(state.repararSilla08('gabri'),true); vista.tick(0);
  assert.equal(chair.piezas[0].parent,chair.grupo);
  state.dia++;
  player.x=3; player.z=4.5;
  vista.tick(.1);
  assert.equal(state.postura('pablo'),'pabloSilla08');
  talk.continuar(); vista.tick(.1);
  assert.equal(state.postura('pablo'),'pabloSuelo08');
  vista.tick(.8); vista.tick(.1);
  talk.continuar(); vista.tick(.1);
  assert.equal(state.silla08.estado,'rota');
  assert.equal(state.repararSilla08('isma'),true); vista.tick(0);
  assert.equal(chair.piezas[0].parent,chair.grupo);
  assert.equal(solids.includes(chair.volumenes[0]),true);
});

test('la nevera muestra cada capuchino, incluso al superar el espacio de las latas',async()=>{
  const gradient=()=>({addColorStop(){}});
  const drawing={getImageData:(x,y,w,h)=>({data:new Uint8ClampedArray(w*h*4)}),createLinearGradient:gradient,createRadialGradient:gradient,
    arc(){},beginPath(){},ellipse(){},fillRect(){},fill(){},strokeRect(){},putImageData(){}};
  const contexto=new Proxy(drawing,{get:(obj,key)=>obj[key]??(()=>{})});
  globalThis.document={createElement:()=>({getContext:()=>contexto})};
  const {fridge}=await import('./src/nevera.js');
  const {actions}=await import('./src/taller.js');
  const state={latas:[0,1],...extensionCafe08()};
  const door=fridge(state,()=>{},()=>{},()=>{});
  assert.equal(door.stock.size,2);
  assert.equal(door.cafes.size,2);
  state.capuchinos.push(...Array.from({length:14},(_,i)=>i+2)); door.sync();
  assert.equal(door.cafes.size,16);
  const cafe=door.cafes.get(0);
  actions.get(cafe.children[0]).act();
  assert.equal(door.cafes.size,16,'puerta cerrada');
  door.toggle(); door.update(1,0,0);
  actions.get(cafe.children[0]).act();
  assert.equal(door.cafes.size,15);
  assert.equal(cafe.parent,null);
  assert.equal(door.stock.size,2);
  assert.deepEqual(state.latas,[0,1]);
});
