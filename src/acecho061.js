import * as T from 'three';
import { box, scene, tag } from './taller.js';
import { figuraAcecho } from './figuras.js';
import { turno07, ruta, tramo, marcha07, iniciarCarga, avanzarCarga, disparar, contacto07, prioridadAcecho07, puedeAcechar07 } from './persecucion061.mjs';

export function acecho061(s, player, cam, models, blocked, sound, notice, save, hellmari) {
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
  const hallazgo = () => (actual() || hellmari?.disponible()) && !s.revolver ? 'Recoger revólver debajo de la cama' : '';
  // Una silueta parcialmente metida en el hueco; también se puede buscar al mirar la cama.
  for (const [x,y,z,w,h,d,c] of [
    [.065,0,0,.24,.055,.086,0x35373a],[-.055,0,0,.12,.064,.091,0x222326],[-.135,-.015,.057,.12,.048,.095,0x3d2923],
  ]) tag(box(x,y,z,w,h,d,c,null,.006,escondite), hallazgo, recoger);

  function refrescar() {
    const a=actual() ?? (hellmari?.disponible() ? s.hellmari081 : null);
    if (hallazgo()) {
      if (!escondite.parent) scene.add(escondite);
    } else escondite.removeFromParent();
    hud.hidden = !a || !s.revolver;
    if (!a || !s.revolver) return;
    const leyenda = `${s.municion} BALAS · ${a.carga ? 'CARGANDO' : a.lista ? 'Clic para disparar' : s.municion ? '[R] Cargar' : 'SIN MUNICIÓN'}`;
    if (texto.textContent !== leyenda) texto.textContent = leyenda;
    barra.hidden = !a.carga;
    if (a.carga) barra.value = 1 - a.carga.falta / a.carga.total;
  }
  function sprite() {
    const a=actual() || (s.terror07?.gabri && {...s.terror07.gabri,id:'gabri'});
    if (!a) return;
    if (!figura) {
      figura = figuraAcecho(a.id,false,true);
      scene.add(figura.root);
      if (actual()) models.place();
      else models.models.gabri.root.removeFromParent();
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
  const validoDebug = id => ['astolfo','gabri','pablo','switchboy','isma'].includes(id) &&
    s.casa.includes(id) && s.apto(id) && s.naturaleza[id] === 'impostor';
  const valido = a => a.debug ? validoDebug(a.id) : s.dia >= 5 && puedeAcechar07(s,a.id);
  const debugDisponible = id => !!(s.noche && !s.final && !actual() && !prioridadAcecho07(s) && validoDebug(id) && models.models[id]?.root);
  function debug(id) {
    return debugDisponible(id) && empezar(id, true);
  }
  function empezar(id, debug = false) {
    if (actual() || s.final || !s.noche || prioridadAcecho07(s) || !valido({id,debug})) return false;
    const pos = models.models[id]?.root?.position;
    if (!pos) return false;
    const puntos = [[0,-2.36],[0,3.54],[0,-.42],[2,-3.56],[-2,3.5],[1.94,-.38]]
      .filter(([x,z])=>!libre(x,z) && Math.hypot(player.x-x,player.z-z)>2.6 && !enVision(x,1.35,z));
    for (let r=.38; r<4; r+=.33)
      for(let i=0;i<16;i++) {
        const x=pos.x+r*Math.cos(i*Math.PI/8), z=pos.z+r*Math.sin(i*Math.PI/8);
        if (Math.hypot(x-player.x,z-player.z)<2.05 || libre(x,z) || enVision(x,1.35,z)) continue;
        puntos.push([x,z]);
      }
    for (const [x,z] of puntos.slice(0,55)) {
      if (!ruta([x,z],[player.x,player.z],libre).length) continue;
      s.persecucion.activa={id,v:7,fase:"observar",x,z,t:0,visto:false,jugador:[player.x,player.z]};
      if (debug) Object.assign(s.persecucion.activa,{debug:true,fase:'seguir',t:2.1,alerta:0});
      else s.persecucion.noche=s.dia;
      sprite();
      sound.fx('door');
      refrescar();
      save();
      return true;
    }
    return false;
  }
  function retirar() {
    s.persecucion.activa=null;
    limpiar();
    models.place();
    refrescar();
    save();
  }
  function finGabri07() {
    if (!s.finGabri07()) return;
    retirar();
  }
  function colocarGuardado() {
    if (s.terror07?.gabri && s.apto('gabri')) {
      const pos=s.terror07.jugador;
      if (pos && !libre(...pos)) { [player.x,player.z]=pos; player.sync(); }
      return sprite();
    }
    const a=actual();
    if (a) {
      if (!s.noche || prioridadAcecho07(s) || !valido(a)) return retirar();
      if (a.v!==7) Object.assign(a,{v:7,fase:'seguir',alerta:a.t});
    }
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
    if (s.final || s.terror07?.gabri) return;
    if (!actual()) {
      if ((esperaVista-=dt)>0 && s.persecucion.pendiente) return;
      const p=s.persecucion, antes=p.noche, pendiente=p.pendiente;
      const id=turno07(s,dt,rng,veAlResidente);
      if (s.persecucion.pendiente) esperaVista=.09;
      if (id && !empezar(id)) {
        p.noche=antes; // todavía no se ha iniciado ninguna persecución
        p.pendiente={id};
        esperaVista=.4;
      }
      if (!actual() && (p.noche!==antes || pendiente!==p.pendiente)) save();
      return;
    }
    const a=actual();
    if (!s.noche || prioridadAcecho07(s) || !valido(a)) return retirar();
    if (!figura) sprite();
    const b=[player.x,player.z], d=()=>Math.hypot(a.x-b[0],a.z-b[1]);
    a.jugador=b;
    const fase=a.fase;
    const mirar = fase!=='seguir' || (b[0]<-1.65 && b[1]<-1.45);
    const plan=marcha07(a,dt,b,mirar && d()<5.5 && tramo([a.x,a.z],b,libre));
    if (plan.retirar) {
      // Una persecución en fase de seguimiento solo acaba así al perderte a cubierto.
      if (fase === 'seguir') s.registrarHuida09?.(a);
      notice('Los pasos se alejan.');
      return retirar();
    }
    if (plan.meta && (fase!==a.fase || (esperaRuta-=dt)<=0)) {
      camino=ruta([a.x,a.z],plan.meta,libre);
      if (!camino.length && a.fase==='paseo') a.punto=0;
      esperaRuta=.24;
    }
    let avance=plan.velocidad*dt;
    const x0=a.x,z0=a.z;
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
    if (contacto07(s,distancia,despejado)) {
      if (s.terror07.gabri) s.terror07.jugador=b;
      else limpiar();
      refrescar();
      sound.stopVoice();
      sound.tema(null);
      save();
      return;
    }
    a.pasos=(a.pasos||0)+Math.hypot(a.x-x0,a.z-z0);
    if (a.pasos>.79) { a.pasos=0; sound.fx(false); }
    if (!a.visto && (esperaVista-=dt)<=0) {
      esperaVista=.09;
      if (ve()) {
        a.visto=true;
        if (!hellmari?.silencio()) sound.tema('persecucion07');
        notice(s.revolver ? 'Pulsa R para cargar. Clic para disparar.' : 'El revólver está bajo la cama. También puedes esconderte.');
        save();
      }
    }
    const carga=avanzarCarga(s,dt);
    if (carga) {
      sound.fx(carga==='caida'?'balas':'carga');
      notice(carga==='caida'?'¡Se me han caído las balas! Pulsa R para volver a cargar.':'Listo. Apunta y haz clic para disparar.');
      save();
    }
    refrescar();
  }
  function recoger() {
    if (s.revolver) return;
    if (actual()) s.revolver=true;
    else if (!hellmari?.disponible() || !s.hellmariRecoger081()) return;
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
    if (s.hellmari081) { s.hellmari081.lista = false; s.hellmari081.carga = null; }
    if (!hellmari?.silencio()) sound.tema(s.visita==='monoco'?'monoco':'noche');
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
  return { figuraAcecho, finGabri07, colocarGuardado, paso, recoger, cargar, click, enMira, empezar, retirar, debug, debugDisponible, refrescar, actual, visible: veAlResidente, get sprite(){return figura?.root}, get cayendo(){return !!cai} };
}