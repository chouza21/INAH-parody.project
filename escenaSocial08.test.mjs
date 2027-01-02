import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import { cuadroSocial08, escenaSocial08 } from './src/escenaSocial08.js';

test('una conversación usa las mallas reales y una cámara separada; cerrar devuelve la rutina', () => {
  const state={dia:8, apto:()=>true};
  const cam=new T.PerspectiveCamera(60,16/9); cam.position.set(1,2,-3);
  const actores=['maxim','isma','pablo'];
  const roots=Object.fromEntries(actores.map((id,i)=>{
    const root=new T.Mesh(); new T.Scene().add(root); root.position.set(i,1,-2); return [id,{root}];
  }));
  const inicial=Object.fromEntries(actores.map(id=>[id,roots[id].root.position.clone()]));
  const modelos={models:roots, social08(poses) {
    for (const id of actores) roots[id].root.position.copy(poses ? new T.Vector3(...poses[id].base) : inicial[id]);
  }};
  const escena=escenaSocial08(state, modelos, cam);
  assert.equal(escena.iniciar({k:'prueba',lugar:'cocina',participantes:actores}),true);
  assert.equal(escena.lugar,'cocina');
  for(const id of actores) assert(roots[id].root.position.x>1.2 && roots[id].root.position.z>1);
  assert.notEqual(escena.camara,cam);
  assert.deepEqual(cam.position.toArray(),[1,2,-3]);
  for(const id of actores) {
    const v=roots[id].root.position.clone(); v.y+=0.85; v.project(escena.camara);
    assert(Math.abs(v.x)<1 && Math.abs(v.y)<1 && Math.abs(v.z)<1,`${id} fuera de cuadro`);
  }
  escena.cerrar();
  assert.equal(escena.camara,cam);
  for(const id of actores) assert(roots[id].root.position.equals(inicial[id]));
});

test('rechaza toda la escena si falta una malla o uno de los participantes', () => {
  const cam=new T.PerspectiveCamera(60,1);
  const modelos={models:{maxim:{root:new T.Mesh()}},social08(){assert.fail('no se deben mover actores');}};
  const escena=escenaSocial08({apto:id=>id==='maxim'},modelos,cam);
  assert.equal(escena.iniciar({k:'prueba',participantes:['maxim','isma']}),false);
  assert.equal(escena.camara,cam);
});

test('el tablero de ajedrez aparece en la mesa real y no queda en la rutina',()=>{
  const mundo=new T.Scene(), ids=['maxim','pablo','isma'];
  const models=Object.fromEntries(ids.map(id=>{
    const root=new T.Mesh(); mundo.add(root); return [id,{root}];
  }));
  const escena=escenaSocial08({dia:12,apto:()=>true},{models,social08(){}},new T.PerspectiveCamera(60,1.6));
  assert(escena.iniciar({k:'ajedrez08:3',participantes:ids}));
  const tablero=mundo.getObjectByName('Tablero social 08');
  assert(tablero);
  assert(tablero.position.y>=.81 && tablero.position.y<.89);
  const p=tablero.position.clone().project(escena.camara);
  assert(Math.abs(p.x)<1 && Math.abs(p.y)<1);
  escena.cerrar();
  assert.equal(tablero.parent,null);
});

test('solo desaparecen temporalmente los no participantes que estorban en el encuadre',()=>{
  const mundo=new T.Scene();
  const models=Object.fromEntries(['maxim','isma','pablo','juan'].map(id=>{
    const root=new T.Mesh(); mundo.add(root); return [id,{root,estado:'reposo'}];
  }));
  models.pablo.root.position.set(2.53,1,5.32);
  const escena=escenaSocial08({dia:12,apto:()=>true},{models,social08(){}},new T.PerspectiveCamera(60,1.6));
  assert(escena.iniciar({k:'conversacion',lugar:'cocina',participantes:['maxim','isma']}));
  assert.equal(models.pablo.root.visible,false);
  assert.equal(models.juan.root.visible,true);
  escena.cerrar();
  assert.equal(models.pablo.root.visible,true);
});

test('Isma conserva un asiento en cocina aunque se rompa la silla de Pablo',()=>{
  const estado={dia:12,apto:()=>true};
  const charla={k:'albaniles',lugar:'cocina',participantes:['isma','gabri','juan']};
  assert(cuadroSocial08(estado,charla).poses.isma.base[2]>5);
  const averiada=cuadroSocial08({...estado,silla08:{estado:'rota'}},charla);
  assert(averiada.poses.isma.base[2]<4.1);
  assert(averiada.cam[2]>4.7);
});

test('la expresión se aplica a quien habla y la malla anterior vuelve a reposo',()=>{
  const mundo=new T.Scene(), ids=['maxim','isma'];
  const models=Object.fromEntries(ids.map(id=>{
    const root=new T.Mesh(); mundo.add(root); return [id,{root}];
  }));
  const llamadas=[];
  const modelos={models,social08(){},habla:(...args)=>llamadas.push(args)};
  const escena=escenaSocial08({dia:12,apto:()=>true},modelos,new T.PerspectiveCamera(60,1.6));
  escena.iniciar({k:'18.1',participantes:ids});
  escena.hablar('maxim','ceja'); escena.hablar('isma'); escena.hablar('relato');
  assert.deepEqual(llamadas,[['maxim',true,'ceja'],['maxim',false],['isma',true,undefined],['isma',false]]);
});
