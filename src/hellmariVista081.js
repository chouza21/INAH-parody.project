import * as T from 'three';
import { reglasHellmari081 as reglas, sitiosHellmari081 } from './hellmari081.mjs';
import { distanciaHellmari082 as distancia, tramoHellmari082 as tramo, rutaHellmari082 as ruta } from './rutaHellmari082.mjs';

export const avisoSueño081 = 'no puedo dormir, siento una presencia en casa...';
export const diaVisible081 = dia => String(Math.max(1, Math.trunc(Number(dia)) || 1));

export function hellmariVista081({state, scene, cam, player, blocked, sound, notice, save, redraw, overlay, imagen}) {
  const material = new T.MeshBasicMaterial({transparent:true, alphaTest:.06, depthWrite:false, side:T.FrontSide});
  const sprite = new T.Mesh(new T.PlaneGeometry(1, 1), material);
  sprite.renderOrder = 5;
  // No altera el raycast de interacción de muebles ni el disparo a otros actores.
  sprite.raycast = () => {};
  if (imagen) {
    material.map = new T.TextureLoader().load(imagen, redraw);
    material.map.colorSpace = T.SRGBColorSpace;
    overlay.querySelector('img').src = imagen;
  }
  const ray = new T.Raycaster(), cursor = new T.Vector2();
  const matrix = new T.Matrix4(), local = new T.Ray(), hit = new T.Vector3();
  const plano = new T.Plane(new T.Vector3(0,0,1), 0);
  const actual = () => state.hellmari081;
  const fase = () => state.hellmariBloqueaSueño081() ? actual().fase : 'inactiva';
  const persigue = () => fase() === 'persiguiendo';
  const aturde = () => fase() === 'susto';
  const silencio = () => persigue() || aturde();
  const disponible = () => (fase() === 'aparecida' && actual().vista) || persigue();
  const muro = (x,z) => Math.abs(x) > 5.79 || Math.abs(z) > 5.72 || blocked(x,z);
  let modoAnterior = '', recorrido = [], recalcular = 0, atasco = 0, desfasada = false;
  const punto = new T.Vector3(), proyectado = new T.Vector3(), origenCam = new T.Vector3();

  function mostrar(f, h) {
    if (f === 'aparecida') {
      const p = sitiosHellmari081.find(x => x.id === h.sitio);
      if (!p) return;
      const espejo = p.tipo === 'espejo';
      sprite.position.set(p.x + (espejo ? 0 : .17), p.y, p.z + p.inZ * (espejo ? .016 : .14));
      sprite.rotation.y = p.inZ > 0 ? 0 : Math.PI;
      sprite.scale.set(espejo ? .86 : 1.10, espejo ? .92 : 1.16, 1);
    } else if (f === 'persiguiendo' && h.pos) {
      const [x,z] = h.pos;
      sprite.position.set(x, .92 + Math.sin(h.t * 11) * .035, z);
      sprite.rotation.y = Math.atan2(player.x-x, player.z-z);
      sprite.scale.set(1.48, 1.60, 1);
    } else {
      if (sprite.parent) { sprite.removeFromParent(); redraw(); }
      return;
    }
    if (!sprite.parent) { scene.add(sprite); redraw(); }
    sprite.updateMatrixWorld(true);
  }
  function enMira(alcance = Infinity) {
    if (!sprite.parent) return false;
    ray.setFromCamera(cursor,cam);
    local.copy(ray.ray).applyMatrix4(matrix.copy(sprite.matrixWorld).invert());
    if (local.direction.z >= 0 || !local.intersectPlane(plano,hit) || Math.abs(hit.x) > .34 || Math.abs(hit.y) > .46) return false;
    const distancia = hit.applyMatrix4(sprite.matrixWorld).distanceTo(ray.ray.origin);
    if (distancia > alcance) return false;
    ray.far = Math.max(0, distancia - .015);
    ray.firstHitOnly = true;
    return !ray.intersectObjects(scene.children,true).some(({object}) => object.material?.visible !== false && visible(object));
  }
  function visible(obj) {
    for (; obj; obj = obj.parent) if (!obj.visible) return false;
    return true;
  }
  function observada() {
    if (!sprite.parent) return false;
    cam.getWorldPosition(origenCam);
    for (const altura of [.18, .38, -.12]) {
      punto.set(0,altura,0).applyMatrix4(sprite.matrixWorld);
      proyectado.copy(punto).project(cam);
      if (proyectado.z < -1 || proyectado.z > 1 || Math.abs(proyectado.x) > .9 || Math.abs(proyectado.y) > .9) continue;
      punto.sub(origenCam);
      ray.far = Math.max(0, punto.length() - .02);
      ray.set(origenCam,punto.normalize());
      if (!ray.intersectObjects(scene.children,true).some(({object}) => object.material?.visible !== false && visible(object))) return true;
    }
    return false;
  }
  function avanzar(dt, h) {
    const destino = [player.x,player.z];
    let p = h.pos ?? destino;
    const inicio = p;
    if (!h.embestida && observada() && state.hellmariAcelerar082()) save();
    if (desfasada && !muro(...p) && tramo(p,destino,muro)) desfasada = false;
    const directo = tramo(p,destino,muro);
    if (directo) {
      recorrido = [destino];
      recalcular = 0;
    } else if (!desfasada && (recalcular -= dt) <= 0) {
      const nueva = ruta(p,destino,muro);
      if (nueva.length || !recorrido.length || !tramo(p,recorrido[0],muro)) recorrido = nueva;
      recalcular = h.embestida ? .12 : .30;
    }
    const pasos = desfasada ? [destino] : recorrido;
    let presupuesto = dt * (h.embestida ? reglas.velocidadVista : reglas.velocidad);
    while (pasos.length && presupuesto > 0) {
      const q = pasos[0], d = distancia(p,q);
      const f = d ? Math.min(1,presupuesto/d) : 1;
      const siguiente = [p[0]+(q[0]-p[0])*f,p[1]+(q[1]-p[1])*f];
      if (!desfasada && !tramo(p,siguiente,muro)) { recorrido = []; break; }
      p = siguiente;
      presupuesto -= Math.min(presupuesto,d);
      if (f === 1) pasos.shift();
    }
    // Solo si una puerta o un mueble deja la aparición sin salida, atraviesa el bloqueo sin teletransportarse.
    atasco = distancia(inicio,p) < dt*.06 ? atasco+dt : 0;
    if (atasco >= .9) desfasada = true;
    state.hellmariMover081(...p);
    const d = distancia(p,destino);
    if (d <= reglas.captura && state.hellmariCatch081(d, desfasada || tramo(p,destino,muro))) {
      player.keys.clear();
      sound.ambienteHellmari082(false);
      sound.stopVoice(); sound.tema(null); sound.fx('hellmari081');
      save();
    }
  }
  function sincronizar(visible = true) {
    const f = fase(), h = actual();
    mostrar(f,h);
    overlay.hidden = !visible || f !== 'susto';
    if (!overlay.hidden) {
      const t = reglas.susto-h.sustoRestante;
      overlay.classList.toggle('impacto081', t < .85);
      overlay.style.setProperty('--susto-x', `${Math.sin(t*46)*Math.max(1,8-t)}px`);
      overlay.style.setProperty('--susto-y', `${Math.cos(t*38)*Math.max(1,5-t)}px`);
    }
  }
  function paso(dt) {
    const h = actual(), previo = fase();
    const evento = state.hellmariTick081(dt), f = fase();
    if (previo !== f) {
      if (f === 'persiguiendo') { sound.tema(null); recorrido = []; atasco = recalcular = 0; desfasada = false; }
      save();
    }
    if (evento === 'lista') { sound.fx('carga'); notice('Listo. Apunta y haz clic para disparar.'); save(); }
    sincronizar();
    if (f === 'aparecida') {
      const cerca = sprite.position.distanceTo(cam.position) <= reglas.cerca;
      const mirando = cerca && enMira(reglas.cerca);
      const primera = mirando && !h.vista;
      if (state.hellmariObservar081(dt, mirando, cerca) || primera) save();
    } else if (f === 'persiguiendo') avanzar(dt,h);
    if (modoAnterior === 'susto' && !aturde()) notice('¿Qué cojones ha sido eso...?');
    modoAnterior = fase();
    sincronizar();
  }
  function quitar() {
    if (fase() !== 'aparecida' || !enMira(reglas.alcance) || !state.hellmariInteractuar081()) return false;
    sincronizar(); save(); return true;
  }
  function cargar() {
    if (!disponible() || !state.hellmariCarga081()) return false;
    sound.fx('carga'); save(); return true;
  }
  function click() {
    if (!state.hellmariVisible081() || !enMira() || !state.hellmariDisparar081()) return false;
    sound.fx('disparo'); notice('¿Pero qué...? ¡Le he disparado y no le ha pasado nada!'); save(); return true;
  }
  const interaccion = () => fase() === 'aparecida' && enMira(reglas.alcance) ?
    {label:()=> 'Interactuar con Hellmari', act: quitar} : null;
  const foto = () => state.hellmariVisible081() && enMira() ?
    {tipo:'hellmari',id:'vigia',clara:enMira(5)} : null;
  return {fase,persigue,aturde,silencio,disponible,paso,sincronizar,cargar,click,interaccion,foto,enMira,sprite};
}