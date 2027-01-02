import * as T from 'three';
import {guionSilla08} from './silla08.mjs';
import {transformacionMuebleObra07} from './obra07.mjs';

const S='switchboy',P='pablo';
const dePie=(map,base,yaw=0,width=.66)=>({map,base,yaw,width,cabeza:.38});
const sentado=(base,yaw=1.5)=>({map:'cascosCompleto07',base,yaw,width:.59,cabeza:.32});
const enSuelo=(map,base,yaw=0,width=1.35)=>({...dePie(map,base,yaw,width),cabeza:0,tilt:-Math.PI/2,centro:true});
export const poses08={
  switchboy:{
    cafeEntrada:dePie('switchAura',[-.56,.02,4.76],1.18),
    cafePasillo:dePie('switchAura',[.22,.02,-.85],.42),
    cafeTele:dePie('switchAura',[-2.81,.02,1.56],.55),
    cafeSalon:dePie('switchAura',[-5.46,.02,5.29],2.35),
    cafeNevera:dePie('switchAura',[3.67,.02,2.52],-.9),
    cafeCocina:dePie('switchAura',[4.37,.02,4.42],-1.42),
    cafeBodega:dePie('switchAura',[4.00,.02,3.28],-.7),
    cafeSilla:sentado([2.53,.52,5.31],2.75),
    cafeCaida:enSuelo('switchSuelo',[2.93,.035,5.39],1.58,1.4),
    cafeSiesta:enSuelo('switchSuelo',[-4.98,.65,2.45],Math.PI/2,1.12),
    cafeSiestaAstolfo:enSuelo('switchSuelo',[-2.61,.64,-.25],Math.PI/2,1.02),
  },
  pablo:{
    pabloRestos08:dePie('pasillo',[3.77,.02,5.18],-.8,.75),
    pabloEntra08:dePie('pasillo',[1.40,.02,3.00],.6,.75),
    pabloSilla08:{map:'pabloMovil',base:[2.53,.485,5.31],width:.78,yaw:2.86,cabeza:.34},
    pabloSuelo08:enSuelo('pasillo',[2.96,.04,5.38],1.42,1.28),
  },
};
const conSilla=new Set(['cafeSilla','cafeCaida','pabloSilla08','pabloSuelo08']);
export function transformarPose08(s,pos,pose) {
  if (!s.obra07 || !conSilla.has(pos)) return pose;
  const [dx,dz,dy,giro]=transformacionMuebleObra07(s,'silla');
  const [x,y,z]=pose.base, px=2.53,pz=5.392;
  return {base:[px+dx+Math.cos(giro)*(x-px)+Math.sin(giro)*(z-pz),y+dy,pz+dz-Math.sin(giro)*(x-px)+Math.cos(giro)*(z-pz)],yaw:pose.yaw+giro};
}
function restosSilla(chair) {
  const grupo=new T.Group();
  grupo.name='restosSilla08';
  const [x,z]=chair.pivote;
  const madera=new T.MeshLambertMaterial({color:0x885337}), oscuro=new T.MeshLambertMaterial({color:0x492e26});
  for(const [dx,y,dz,w,h,d,ry,rz] of [
    [-.09,.095,-.09,.28,.064,.43,.24,.28], [.14,.055,-.05,.20,.067,.41,-.19,-.32],
    [-.23,.085,.19,.41,.075,.079,.72,.16], [.23,.067,.18,.39,.066,.071,-.31,-.15],
    [-.19,.058,-.26,.34,.06,.065,-.25,.04], [.2,.075,-.24,.39,.075,.06,1.08,-.09],
    [.04,.052,.28,.47,.12,.064,.15,.13], [-.3,.043,-.02,.16,.03,.044,1.32,.08],
  ]) {
    const o=new T.Mesh(new T.BoxGeometry(w,h,d),w<.25?oscuro:madera);
    o.position.set(x+dx,y,z+dz); o.rotation.set(0,ry,rz); o.castShadow=o.receiveShadow=true;
    grupo.add(o);
  }
  return grupo;
}
const reducir=()=>globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches??false;
export function switchVista08({state,scene,cam,models,chair,solids,talk,player,sound,door,save,
  invalidar=()=>{},redibujar=invalidar,rng=Math.random,movimientoReducido=reducir}) {
  const restos=restosSilla(chair);
  const debrisVolume=[...chair.pivote,.33,.31];
  const pivotWorld=new T.Vector3(), destino=new T.Vector3(), foco=new T.PerspectiveCamera();
  let sceneState=null, fase=null, siguiente=null, reloj=0, moverEn=0, ultimaPostura, ultimaIntensidad=0;
  let posicionOriginal, efectoPos, escalaOriginal;
  let sillaRota=null, firmaCafe;
  const estelas=[];
  function sync() {
    const ids=state.capuchinos?.join();
    if (ids!==firmaCafe) { firmaCafe=ids; door?.sync(); invalidar(); }
    const roto=state.silla08.estado==='rota';
    if (roto===sillaRota) return;
    sillaRota=roto;
    if (roto) {
      chair.grupo.add(restos);
      chair.piezas.forEach(o=>o.removeFromParent());
      for(const volume of chair.volumenes) { const i=solids.indexOf(volume); if(i>=0) solids.splice(i,1); }
      solids.push(debrisVolume);
    } else {
      restos.removeFromParent();
      chair.grupo.add(...chair.piezas);
      const i=solids.indexOf(debrisVolume); if(i>=0) solids.splice(i,1);
      for(const volume of chair.volumenes) if(!solids.includes(volume)) solids.push(volume);
    }
    chair.grupo.updateMatrixWorld(true);
    invalidar();
  }
  function actualizarRestos() {
    if (!sillaRota) return;
    chair.grupo.localToWorld(pivotWorld.set(chair.pivote[0],0,chair.pivote[1]));
    [debrisVolume[0],debrisVolume[1]]=[pivotWorld.x,pivotWorld.z];
  }
  const raiz=id=>models.models[id]?.root;
  function encuadrar(id,dt) {
    const modelo=models.models[id];
    if (!modelo?.root?.parent) return;
    if (modelo.head) modelo.head.getWorldPosition(destino);
    else destino.copy(modelo.root.position).y+=.35;
    if (modelo.root.position.y<.2) destino.copy(modelo.root.position).y+=.19;
    foco.position.copy(cam.position);
    foco.lookAt(destino);
    cam.quaternion.slerp(foco.quaternion,Math.min(1,dt*7));
    cam.updateMatrixWorld(true);
    redibujar();
  }
  function fijar(planos) {
    Object.defineProperty(state,'planoSilla08',{value:planos,writable:true,configurable:true,enumerable:false});
    models.place();
    invalidar();
  }
  function tramo(nombre,proximo) {
    fase.lina=true;
    talk.escena07('En casa / La silla de Pablo',guionSilla08[nombre],()=>{siguiente=proximo;});
  }
  function espera(duracion,proximo) {
    Object.assign(fase,{lina:false,duracion,proximo});
  }
  function arrancar(tipo) {
    if (sceneState) return false;
    moverEn=0;
    player.keys?.clear();
    sceneState={tipo,inicio:cam.quaternion.clone()};
    avanzar(tipo==='switch'?'sentado':'seSienta');
    return true;
  }
  function terminar() {
    if(talk.abierta) talk.cerrar();
    limpiarEstelas();
    delete state.planoSilla08;
    // Sale por su cuenta: no hay un segundo actor, sólo cambia su pose canónica.
    if(sceneState.tipo==='switch' && state.cafe08.pos==='cafeSilla') state.cafe08.pos='cafeSalon';
    models.place();
    cam.quaternion.copy(sceneState.inicio);
    cam.updateMatrixWorld(true);
    sceneState=fase=siguiente=null;
    save(); invalidar();
  }
  function avanzar(nombre) {
    if(talk.abierta) talk.cerrar();
    fase={nombre,t:0,mirar:sceneState.tipo==='switch'?S:P};
    switch(nombre) {
      case 'sentado': tramo('sentado','cruje'); break;
      case 'cruje': sound?.fx('arrastre'); tramo('cruje','suelo'); break;
      case 'suelo':
        if(!state.romperSilla08()) return terminar();
        sound?.fx('door'); fijar({[S]:'cafeCaida',[P]:'pabloRestos08'});
        sync(); save(); tramo('suelo','silencio'); break;
      case 'silencio': fijar({[S]:'cafeCaida',[P]:'pabloEntra08'}); fase.mirar=P; espera(.66,'pablo'); break;
      case 'pablo': fase.mirar=P; tramo('pablo','pausa'); break;
      case 'pausa': espera(1,'distorsion'); break;
      case 'distorsion': sound?.fx('arrastre'); espera(.46,'restos'); break;
      case 'restos': {
        limpiarEstelas();
        fijar({[S]:'cafeCaida',[P]:'pabloRestos08'});
        raiz(S)?.removeFromParent();
        fase.mirar=P; espera(.52,'fin'); break;
      }
      case 'seSienta': fijar({[P]:'pabloSilla08'}); tramo('seSienta','rotura'); break;
      case 'rotura':
        if(!state.caerPabloSilla08()) return terminar();
        sound?.fx('door'); fijar({[P]:'pabloSuelo08'});
        sync(); save(); espera(.63,'fracaso'); break;
      case 'fracaso': tramo('fracaso','fin'); break;
      case 'fin': terminar(); break;
    }
  }
  function limpiarEstelas() {
    for (const o of estelas) o.removeFromParent();
    const root=raiz(S);
    if(escalaOriginal && root) {
      root.scale.copy(escalaOriginal);
      root.material.opacity=1;
      escalaOriginal=null;
    }
  }
  function formaEstelas(root,t,cantidad,opacidad,warp=0) {
    for(let i=0;i<5;i++) {
      let o=estelas[i];
      if(i>=cantidad) {o?.removeFromParent();continue;}
      if(!o) {
        const m=new T.MeshBasicMaterial({transparent:true,side:T.DoubleSide,depthWrite:false,alphaTest:.04});
        o=estelas[i]=new T.Mesh(root.geometry,m);
        o.name='estela08'; o.raycast=()=>{}; o.frustumCulled=false;
      }
      o.geometry=root.geometry;
      o.material.map=root.material.map;
      o.material.color.setHex(i%2?0xaabaee:0xe7d3b1);
      o.material.opacity=opacidad*(1-.12*i);
      o.position.copy(root.position);
      o.position.x+=Math.sin(t*23+i*2.7)*(.055+i*.037+warp*.45);
      o.position.z+=Math.cos(t*18+i*2.7)*(.035+i*.011+warp*.2);
      o.rotation.copy(root.rotation);
      o.rotation.z+=warp*Math.sin(t*29+i)*.15;
      o.scale.copy(root.scale).multiply(new T.Vector3(1+warp*i*.28,Math.max(.13,1-warp*.73),1));
      if(!o.parent) scene.add(o);
    }
  }
  function deshacerVibracion(root) {
    if(efectoPos && root?.position.equals(efectoPos)) root.position.copy(posicionOriginal);
    efectoPos=null;
  }
  function tick(dt,{reposicion=true,cinematica=true}={}) {
    sync(); actualizarRestos(); reloj+=dt;
    const root=raiz(S);
    deshacerVibracion(root);
    if(sceneState) {
      if(siguiente) {const paso=siguiente; siguiente=null; avanzar(paso);}
      if(!fase) return true;
      fase.t+=dt;
      encuadrar(fase.mirar,dt);
      if(fase.nombre==='distorsion' && root?.parent) {
        const progreso=Math.min(1,fase.t/fase.duracion);
        if(!movimientoReducido()) {
          escalaOriginal??=root.scale.clone();
          root.scale.copy(escalaOriginal);
          formaEstelas(root,reloj,5,.31*(1-progreso),progreso);
          root.scale.x*=1+progreso*.78;
          root.scale.y*=1-progreso*.86;
          root.material.opacity=1-progreso;
        }
      }
      if(!fase.lina && fase.t>=fase.duracion) avanzar(fase.proximo);
      return true;
    }
    chair.grupo.localToWorld(pivotWorld.set(chair.pivote[0],0,chair.pivote[1]));
    if(cinematica && !talk.abierta && state.puedeCaerPablo08() &&
      Math.hypot(player.x-pivotWorld.x,player.z-pivotWorld.z)<2.65) return arrancar('gabri');
    const intensidad=state.intensidadCafe08();
    const posActual=state.postura(S);
    if((intensidad>=.75)!==(ultimaIntensidad>=.75)) moverEn=0;
    ultimaIntensidad=intensidad;
    if(reposicion && !talk.abierta && root?.parent && state.apto(S) && !state.noche) {
      moverEn-=dt;
      if(intensidad && moverEn<=0 && /^cafe/.test(posActual??'')) {
        moverEn=intensidad>=.75? 10+rng()*10 : 24+rng()*11;
        const anterior=state.cafe08.pos;
        if(state.moverCafe08(rng)) {
          const candidata=poses08[S][state.postura(S)];
          if(candidata && Math.hypot(candidata.base[0]-player.x,candidata.base[2]-player.z)<.7) state.cafe08.pos=anterior;
        }
      }
      const nueva=state.postura(S);
      const posturaVisible=models.models[S]?.ubicacion ?? ultimaPostura ?? posActual;
      if(nueva!==posturaVisible) {models.place();invalidar();}
      ultimaPostura=nueva;
    }
    if(!intensidad || state.noche || !root?.parent || !/^cafe/.test(state.postura(S)??'') || movimientoReducido()) {
      limpiarEstelas();
      return false;
    }
    posicionOriginal=root.position.clone();
    const amplitud=intensidad>=.75?.062*intensidad:.018;
    root.position.x+=Math.sin(reloj*47)*amplitud;
    root.position.z+=Math.cos(reloj*57)*amplitud*.43;
    efectoPos=root.position.clone();
    if(intensidad>=.75) formaEstelas(root,reloj,Math.sin(reloj*8)>.45?3:2,.30*intensidad);
    else limpiarEstelas();
    redibujar();
    return false;
  }
  sync();
  return {
    sync,tick,bloquea:()=>!!sceneState,
    interactuar(id) {
      if(sceneState || !state.puedeRomperSilla08(id)) return false;
      deshacerVibracion(raiz(S)); limpiarEstelas();
      return arrancar('switch');
    },
  };
}
