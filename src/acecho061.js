import * as T from 'three';
import { box, scene, tag } from './taller.js';
import { figuraAcecho } from './figuras.js';
import { avisoGabri, gabriLlamada063, gabriAtasco063 } from './capitulo063.mjs';
import { grito, turno, ruta, tramo, velocidad, iniciarCarga, avanzarCarga, disparar, tocar } from './persecucion061.mjs';

export function acecho061(s, player, cam, models, blocked, sound, notice, save, acabar, mensaje063) {
  const hud = document.getElementById('revolver061');
  const texto = hud.querySelector('span');
  const barra = hud.querySelector('progress');
  const ray = new T.Raycaster();
  ray.firstHitOnly = true;
  const destino = new T.Vector3(), rumbo = new T.Vector3(), centro = new T.Vector2();
  const frustum = new T.Frustum(), vp = new T.Matrix4(), muestra = new T.Vector3();
  let figura, esperaRuta = 0, esperaVista = 0, camino = [], cai = null;
  const actual = () => s.persecucion.activa;
  const libre = (x,z) => Math.abs(x) > 5.79 || Math.abs(z) > 5.72 || blocked(x,z);
  const escondite = new T.Group();
  escondite.position.set(-3.59,.05,-4.22);
  escondite.rotation.y = -.25;
  const hallazgo = () => actual() && actual().id !== 'gabri' && !s.revolver ? 'Recoger revólver debajo de la cama' : '';
  // Una silueta parcialmente metida en el hueco; también se puede buscar al mirar la cama.
  for (const [x,y,z,w,h,d,c] of [
    [.065,0,0,.24,.055,.086,0x35373a],[-.055,0,0,.12,.064,.091,0x222326],[-.135,-.015,.057,.12,.048,.095,0x3d2923],
  ]) tag(box(x,y,z,w,h,d,c,null,.006,escondite), hallazgo, recoger);

  function refrescar() {
    const a=actual();
    if (hallazgo()) {
      if (!escondite.parent) scene.add(escondite);
    } else escondite.removeFromParent();
    hud.hidden = !a || a.id==='gabri' || !s.revolver;
    if (!a || !s.revolver) return;
    const leyenda = `${s.municion} BALAS · ${a.carga ? 'CARGANDO' : a.lista ? 'Clic sobre el impostor' : s.municion ? '[R] Cargar' : 'SIN MUNICIÓN'}`;
    if (texto.textContent !== leyenda) texto.textContent = leyenda;
    barra.hidden = !a.carga;
    if (a.carga) barra.value = 1 - a.carga.falta / a.carga.total;
  }
  function sprite() {
    const a=actual();
    if (!a) return;
    if (!figura) {
      figura = figuraAcecho(a.id,false,a.id==='gabri');
      scene.add(figura.root);
      models.place();
      esperaRuta = esperaVista = 0;
      camino = [];
    }
    const {root}=figura;
    root.position.set(a.x, .885 + .018 * Math.sin((a.t || 0)*7), a.z);
    root.rotation.y = Math.atan2(player.x-a.x,player.z-a.z);
    root.updateMatrixWorld(true);
  }
  function limpiar() {
    if (!figura) return;
    figura.root.removeFromParent();
    figura.root.material.dispose();
    figura.root.geometry.dispose();
    figura = null;
  }
  function empezar(id) {
    const pos = models.models[id]?.root?.position;
    if (!pos) return false;
    const puntos = [];
    for (let r=.38; r<4; r+=.33)
      for(let i=0;i<16;i++) {
        const x=pos.x+r*Math.cos(i*Math.PI/8), z=pos.z+r*Math.sin(i*Math.PI/8);
        if (Math.hypot(x-player.x,z-player.z)<2.05 || libre(x,z) || enVision(x,1.35,z)) continue;
        puntos.push([x,z]);
      }
    for (const [x,z] of puntos.slice(0,55)) {
      if (!ruta([x,z],[player.x,player.z],libre).length) continue;
      s.persecucion.activa={id,x,z,t:0,visto:false,jugador:[player.x,player.z]};
      s.persecucion.noche=s.dia;
      sprite();
      if (id === 'gabri') {
        sound.speak(gabriLlamada063,'gabri');
        notice(gabriLlamada063);
      } else sound.fx('arrastre');
      refrescar();
      save();
      return true;
    }
    return false;
  }
  function colocarGuardado() {
    const a=actual();
    if (!a) return;
    const p=a.jugador;
    if (p && !libre(...p)) {
      [player.x,player.z]=p;
      player.sync();
    }
    sprite();
    refrescar();
  }
  const mirable = h => h.object.visible && h.object.material?.visible !== false;
  function enVision(x,y,z, ignorar) {
    frustum.setFromProjectionMatrix(vp.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse));
    muestra.set(x,y,z);
    if (!frustum.containsPoint(muestra)) return false;
    destino.copy(muestra).sub(cam.position);
    ray.far = Math.max(0,destino.length()-.05);
    ray.set(cam.position,destino.normalize());
    return !ray.intersectObjects(scene.children,true).some(h => mirable(h) && h.object !== ignorar);
  }
  function veAlResidente(id) {
    const root=models.models[id]?.root;
    if (!root?.parent) return true;
    const {x,y,z}=root.position;
    const h=root.scale.y;
    return [0,.28,-.28].some(f=>enVision(x,y+h*f,z,root)) ||
      [-1,1].some(i=>enVision(x+Math.cos(root.rotation.y)*root.scale.x*.24*i,y,z-Math.sin(root.rotation.y)*root.scale.x*.24*i,root));
  }
  function ve() {
    // La mirada debe apuntar a la cara y ninguna geometría puede ocultarla.
    destino.copy(figura.frente).applyMatrix4(figura.root.matrixWorld).sub(cam.position);
    ray.far = destino.length();
    destino.normalize();
    cam.getWorldDirection(rumbo);
    if (rumbo.dot(destino)<.95) return false;
    ray.set(cam.position,destino);
    return !ray.intersectObjects(scene.children,true).some(h => mirable(h) && h.object!==figura.root);
  }
  function paso(dt, rng = Math.random) {
    if (cai) {
      cai.t += dt;
      const f=Math.min(1,cai.t/.36);
      cai.obj.rotation.x = -Math.PI/2 * f;
      cai.obj.position.y = .035 + .85 * (1-f);
      if (f===1) cai=null;
    }
    if (!actual()) {
      if ((esperaVista-=dt)>0 && s.persecucion.pendiente) return;
      const id=turno(s,dt,rng,veAlResidente);
      if (s.persecucion.pendiente) esperaVista=.09;
      if (id && !empezar(id)) {
        s.persecucion.noche=0;
        s.persecucion.pendiente={id};
        esperaVista=.4;
      }
      return;
    }
    const a=actual();
    if (!figura) sprite();
    a.t = (a.t || 0) + dt;
    const b=[player.x,player.z], d=()=>Math.hypot(a.x-b[0],a.z-b[1]);
    a.jugador=b;
    if ((esperaRuta-=dt)<=0) {
      camino=ruta([a.x,a.z],b,libre);
      esperaRuta=.24;
    }
    let avance=velocidad(a.t)*dt;
    while (camino.length && avance>1e-5) {
      const p=camino[0], dx=p[0]-a.x, dz=p[1]-a.z, len=Math.hypot(dx,dz);
      if (len<=avance) {
        if (libre(...p)) { camino=[]; break; }
        [a.x,a.z]=camino.shift(); avance-=len;
      } else {
        const x=a.x+dx*avance/len,z=a.z+dz*avance/len;
        if (!libre(x,z)) { a.x=x; a.z=z; }
        break;
      }
    }
    sprite();
    const distancia=d(), despejado=distancia<.65 && tramo([a.x,a.z],b,libre);
    if (avisoGabri(s,distancia,despejado)) {
      limpiar();
      models.place();
      refrescar();
      save();
      mensaje063('gabri',gabriAtasco063);
      return;
    }
    if (tocar(s,distancia,despejado)) {
      limpiar();
      refrescar();
      sound.stopVoice();
      sound.fx('atrapado');
      sound.tema(null);
      save();
      acabar();
      return;
    }
    if (a.id!=='gabri' && !a.visto && (esperaVista-=dt)<=0) {
      esperaVista=.08;
      if (ve()) {
        a.visto=true;
        sound.tema('persecucion');
        sound.speak(grito,'protagonista');
        notice('¡Mierda, tengo que ir a por el revólver!');
        save();
      }
    }
    const carga=avanzarCarga(s,dt);
    if (carga) {
      sound.fx(carga==='caida'?'balas':'carga');
      notice(carga==='caida'?'¡Se me han caído las balas! Pulsa R para volver a cargar.':'Listo. Haz clic sobre el impostor.');
      save();
    }
    refrescar();
  }
  function recoger() {
    if (!actual() || actual().id==='gabri' || s.revolver) return;
    s.revolver=true;
    notice('Revólver recogido. Pulsa R para cargar.');
    refrescar();
    save();
  }
  function cargar(rng) {
    if (iniciarCarga(s,rng)) {
      sound.fx('carga');
      refrescar();
      save();
    }
  }
  function click() {
    const a=actual();
    if (!a?.lista || !enMira() || !disparar(s,a.id)) return false;
    limpiar();
    sound.stopVoice();
    sound.tema(s.visita==='monoco'?'monoco':'noche');
    sound.fx('disparo');
    models.place();
    const obj=models.bolsa;
    obj.rotation.set(0, Math.atan2(player.x-a.x,player.z-a.z), 0, "YXZ");
    obj.position.y=.885;
    cai={obj,t:0};
    notice('Ha caído.');
    refrescar();
    save();
    return true;
  }
  function enMira() {
    if (!figura) return false;
    ray.far=cam.far;
    ray.setFromCamera(centro,cam);
    return ray.intersectObjects(scene.children,true).find(mirable)?.object === figura.root;
  }
  return { colocarGuardado, paso, recoger, cargar, click, enMira, empezar, actual, visible: veAlResidente, get sprite(){return figura?.root}, get cayendo(){return !!cai} };
}
