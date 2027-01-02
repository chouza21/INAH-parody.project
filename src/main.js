import { telefono } from "./telefono.js";
import { television } from "./tele.js";
import { residentes, ready } from "./figuras.js";
import { charla } from "./charla.js";
import { personas } from "./dialogos.js";
import * as T from "three";
import { cuadro06 } from "./cuadro06.js";
import { scene, batch, actions, tag, block, mueblesMovibles, solids, decoracion07 } from "./taller.js";
import { escenaSocial08 } from './escenaSocial08.js';
import { switchVista08 } from './switchVista08.js';
import { retratosSalon08 } from './decoracion.js';
import { inspeccionViego08 } from './viego08.mjs';
import { house } from "./arquitectura.js";
import { living, bedrooms, kitchen, bath } from "./muebles.js";
import { contacts, daylight } from "./luces.js";
import { partida, reglas } from "./estado.mjs";
import { fridge, obraVista07 } from "./obraVista07.js";
import { anomaliasVista07 } from "./anomaliasVista07.js";
import { investigacionVista07 } from "./investigacionVista07.js";
import { terrorVista07 } from "./terrorVista07.js";
import { Player } from "./jugador.js";
import { AudioCasa } from "./sonido.js";
import { acecho061 } from "./acecho061.js";
import { hellmariVista081, avisoSueño081, diaVisible081 } from "./hellmariVista081.js";
const DEBUG_IMPOSTORES = true;
import { capturaDia063, reintento063 } from "./capitulo063.mjs";
import { levyJuego09 } from "./levyJuego09.js";
import { levyVista09 } from "./levyVista09.js";
import { abrirTableroLevy09 } from "./tableroLevy09.js";
import { levyPuerta09, levyDentro09, levyAmbiente09 } from "./bancoLevy09.mjs";
import { hedor063 } from "./hedor063.js";
import { casa062 } from "./casa062.js";
import { esperaPeligro } from "./historia062.js";
const $ = (id) => document.getElementById(id),
  renderer = new T.WebGLRenderer({ antialias: false }),
  cam = new T.PerspectiveCamera(69, 1, 0.038, 32),
  ray = new T.Raycaster(),
  sound = new AudioCasa();
document.body.prepend(renderer.domElement);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = T.PCFShadowMap;
renderer.shadowMap.autoUpdate = false;
renderer.shadowMap.needsUpdate = true;
function resize() {
  let s = Math.min(1, 1440 / innerWidth, 900 / innerHeight);
  renderer.setSize(
    Math.floor(innerWidth * s),
    Math.floor(innerHeight * s),
    false,
  );
  cam.aspect = innerWidth / innerHeight;
  cam.updateProjectionMatrix();
}
resize();
window.onresize = resize;
const key = "lacasa.v02", diaKey = key + ".inicioDia",
  state = partida(
    localStorage.getItem(key) ?? localStorage.getItem("lacasa.v01"),
  );
let revision = 0,
  checkpoint = 0,
  repicar = state.visita ? 1 : 0;
let active = false,
  fade = 0,
  timer = 0,
  mode = state.capitulo063.suelo === state.dia ? "levantarse" : state.escena ? "vigilia" : "wake";
let capituloMostrado = state.capitulo063.numero;
function inicioDia() {
  const snap = capturaDia063(state);
  if (snap) localStorage.setItem(diaKey,JSON.stringify(snap));
}
function leerInicio() {
  try { return JSON.parse(localStorage.getItem(diaKey)); } catch { return null; }
}
function acabar() {
  mode = "fin";
  active = false;
  if (document.pointerLockElement) document.exitPointerLock();
  $("hud").hidden = $("menu").hidden = true;
  $("lastnight").textContent = (state.noche ? "NOCHE " : "DÍA ") + diaVisible081(state.dia);
  const pantalla = terror.pantalla();
  $("endTitle").textContent = pantalla?.titulo ?? (state.finPersecucion
    ? "GAME OVER — EL IMPOSTOR TE ALCANZÓ"
    : "GAME OVER — ELEGISTE A LA PERSONA EQUIVOCADA");
  $("endDetail").textContent = pantalla?.detalle ?? (state.finPersecucion
    ? "El estruendo se detuvo. La casa volvió a quedarse en silencio."
    : "Mientras intentabas descubrir qué se escondía entre tus invitados, olvidaste quién estaba detrás de ti.");
  $("hellmari081").hidden = true;
  $("end").hidden = false;
}
$("retryDay").onclick = () => {
  localStorage.setItem(key,JSON.stringify(reintento063(state,leerInicio())));
  location.reload();
};
$("again").onclick = () => {
  localStorage.removeItem(diaKey);
  localStorage.setItem(key, JSON.stringify(partida()));
  location.reload();
};
function notice(text) {
  $("notice").textContent = text;
  timer = 2.3;
}
function refresh() {
  revision++;
  $("saldo").textContent = "$" + state.dinero;
  tv.update(state.emision(),!!state.novedades062.tele);
  const mision = state.misionObra07();
  $("encargo062").textContent = !mision || mision.fase === "oferta" || state.persecucion.activa
    ? "" : mision.fase === "hecha" ? "Encargo terminado · Habla con Isma"
    : "Encargo de Isma · " + mision.instruccion;
  daylight(!state.noche);
  paranormal.actualizar();
  obra.actualizar();
  if (levy.sincronizarVentana()) revision++;
  $("energy").style.width = (100 * state.energia) / reglas.max + "%";
  $("day").textContent = (state.noche ? "NOCHE " : "DÍA ") + diaVisible081(state.dia);
  $("chapter063").textContent = state.capitulo063.numero === 2 ? "CAPÍTULO 2 · LA REFORMA" : "";
  $("reset").hidden = !localStorage.getItem(key);
}
function save() {
  door.sync();
  localStorage.setItem(key, JSON.stringify(state));
  refresh();
  if (capituloMostrado !== state.capitulo063.numero) {
    capituloMostrado = state.capitulo063.numero;
    notice("Capítulo 2: La reforma. Isma se queda a vivir contigo.");
  }
}
function sleep() {
  if (state.hellmariBloqueaSueño081()) return notice(avisoSueño081);
  if (state.persecucion.activa) return;
  if (!state.soloDescanso082() && state.bloqueada()) return notice("Antes de dormir tengo que ver el boletín de Canal 6.");
  if (!state.noche)
    return notice("Aún es de día. Pulsa N para esperar a la noche.");
  if (state.prepararMari07()) save();
  if (state.visita) return notice("Hay alguien esperando en la puerta.");
  if (state.pendientePuerta082()) return notice("Voy a esperar un momento.");
  if (!state.atendida) return notice("Voy a esperar un momento.");
  if (state.energia > reglas.umbral) return notice("Todavía no tengo sueño.");
  mode = "sleep";
  fade = 0;
  player.keys.clear();
}
house();
living();
const tv = television();
kitchen();
const mirror = bath();
for (let obj of bedrooms()) tag(obj,
  () => state.hellmariBloqueaSueño081() || !state.persecucion.activa ? "Dormir" : (!state.revolver ? "Recoger revólver debajo de la cama" : ""),
  () => state.persecucion.activa && !state.hellmariBloqueaSueño081() ? acecho.recoger() : sleep());
const models = residentes(
    state,
    (id) => {
      if (switchVista.interactuar(id)) return;
      if (id === "levy") levy.residente();
      else talk.visita(id);
      let m = models.models[id];
      cam.lookAt(
        m.head.getWorldPosition(new T.Vector3()).lerp(m.root.position, 0.22),
      );
      cam.updateMatrixWorld();
    },
    notice,
  ),
  talk = charla(state, renderer, save, models, sound, notice);
$("start").disabled = true;
ready.then(() => {
  models.place();
  acecho.colocarGuardado();
  revision++;
  $("start").disabled = false;
});
function zona(x, y, z, w, h, d, label, fn, parent = scene) {
  let m = new T.Mesh(
    new T.BoxGeometry(w, h, d),
    new T.MeshBasicMaterial({ visible: false }),
  );
  m.position.set(x, y, z);
  parent.add(m);
  tag(m, label, fn);
  return m;
}
zona(
  0,
  1.21,
  5.585,
  1.31,
  2.32,
  0.045,
  () => (state.visita ? "Mirar por la mirilla" : ""),
  () =>
    state.persecucion.activa ? notice(esperaPeligro) : state.visita !== "hellmari" && state.bloqueada()
      ? notice("Parece que hay algo importante en las noticias")
      : state.visita === "levy" ? levy.puerta() : talk.visita(state.visita, true),
);
zona(
  -2.163,
  0.976,
  1.68,
  0.024,
  0.848,
  1.213,
  () => state.novedades062.tele && state.vistos.boletin ? "Examinar la tele rota" : "Ver las noticias",
  talk.noticiasTV,
  mueblesMovibles.televisor.grupo,
);
const door = fridge(state, save, (s) => sound.fx(s), notice),
  blocked = (x, z) => models.hits(x, z) || block(x, z) || door.hits(x, z),
  player = new Player(cam, blocked, sound);
function posicionSuelo() {
  Object.assign(player,{x:0,z:2.55,yaw:-Math.PI/2,pitch:-.05});
  player.sync();
}
if (mode === "levantarse") posicionSuelo();
const hellmari = hellmariVista081({state, scene, cam, player, blocked: (x,z) => block(x,z) || door.hits(x,z), sound, notice, save,
  redraw: () => revision++, overlay: $("hellmari081"), imagen: window.recortes.hellmari081});
const acecho = acecho061(state, player, cam, models, blocked, sound, notice, save, hellmari);
const levyVista = levyVista09({ state, scene, cam, player, sound, notice, ventanas: decoracion07.ventanas });
const levy = levyJuego09({
  state, talk, models, player, sound, notice, save, acecho, vista: levyVista,
  tablero: abrirTableroLevy09,
  banco: { puerta: levyPuerta09, dentro: levyDentro09, ambiente: levyAmbiente09 },
});
const terror = terrorVista07({ state, player, cam, models, scene, acecho, sound, talk, notice, save, acabar });
const humoBano = hedor063();
function invalidar() {
  revision++;
  renderer.shadowMap.needsUpdate = true;
}
const casaNueva = casa062(state, player, tv, notice, sound, save, invalidar);
const obra = obraVista07({ state, player, door, talk, models, renderer, sound, notice, save });
const socialVista=escenaSocial08(state,models,cam);
talk.social08(socialVista);
const switchVista=switchVista08({state,scene,cam,models,chair:mueblesMovibles.silla,solids,talk,player,sound,door,save,invalidar,redibujar:()=>revision++});
const isolde8=new T.TextureLoader().load(window.recortes.isolde08,()=>invalidar());
isolde8.colorSpace=T.SRGBColorSpace;
for (const cuadro of retratosSalon08) tag(cuadro,()=>state.viego08.retratos?'Examinar el retrato de Isolde':'',()=>{
  if (!state.viego08.retratos) return;
  talk.escena07('Salón / Retratos',inspeccionViego08,()=>state.inspeccionarRetratosViego08());
});
telefono(talk.telefono);
const actualizarCuadro = cuadro06(state, save, notice);
const paranormal = anomaliasVista07({
  state, player, cam, tv, mirror, models, sound, talk, actualizarCuadro, save, notice, invalidar,
});
const investigacion = investigacionVista07({
  state, scene, cam, renderer, talk, models, player, tag, aim, notice, save,
  objetivoFoto: () => hellmari.foto() ?? paranormal.objetivoFoto(),
});
talk.galeria07(investigacion.galeria);
batch();
contacts();
refresh();
scene.updateMatrixWorld(true);
hellmari.sincronizar(false);
let cerca = 0;
function aim() {
  const presencia = hellmari.interaccion();
  if (presencia) return presencia;
  ray.firstHitOnly = true;
  ray.far = 2.14;
  ray.setFromCamera({ x: 0, y: 0 }, cam);
  let first = ray.intersectObjects(scene.children, true)[0];
  let action = actions.get(first?.object);
  if (state.soloDescanso082() && action?.label() !== "Dormir") return null;
  if (state.persecucion.activa && !(action?.label() === "Hablar con Levy Rozman" && levy.disponibleAyuda()) && !(action?.label() === "Dormir" && state.hellmariBloqueaSueño081()) &&
      !["Mirar por la mirilla", "Recoger revólver debajo de la cama"].includes(action?.label())) return null;
  return action?.label() ? action : null;
}
function menuImpostores082() {
  if (talk.abierta || state.soloDescanso082() || terror.bloquea()) return;
  player.keys.clear();
  const residentes = [...new Set(state.casa)].map(id => {
    const nombre = personas[id]?.nombre ?? id;
    const impostor = state.naturaleza[id] === "impostor";
    const apto = impostor && acecho.debugDisponible(id);
    const rotulo = `${nombre} — ${impostor ? "IMPOSTOR" : "HUMANO"}${impostor && !apto ? " · no disponible" : ""}`;
    return [rotulo, () => {
      if (!acecho.debugDisponible(id)) return;
      talk.cerrar();
      if (acecho.debug(id)) notice(`DEBUG: Comportamiento nocturno de ${nombre} activado.`);
      else notice("DEBUG: No hay un punto libre para iniciar la persecución.");
    }, apto];
  });
  talk.panel07("DEBUG / RESIDENTES", "Impostores", "Elige un impostor disponible con ↑ ↓ y Enter.", residentes);
  revision++;
}
function capture() {
  if (state.final === "fin" && !terror.bloquea() && !talk.abierta) return acabar();
  active = !!document.pointerLockElement;
  $("hud").hidden = !active || levy.bloquea() || talk.abierta || terror.bloquea();
  $("menu").hidden = active;
  hellmari.sincronizar(active);
  player.keys.clear();
  if (!active) {
    sound.ctx?.suspend();
    sound.cue082?.pause();
    $("version").textContent = "Pausa   /   " + (state.noche ? "Noche " : "Día ") + diaVisible081(state.dia);
    $("start").textContent = "Continuar";
  } else {
    sound.start();
    sound.ambienteHellmari082((talk.abierta && state.visita === "hellmari") || hellmari.persigue());
  }
}
document.onpointerlockchange = capture;
$("start").onclick = () =>
  renderer.domElement.requestPointerLock()?.catch(() => {
    $("version").textContent = "Vuelve a pulsar para continuar";
  });
$("reset").onclick = () => {
  if (confirm("¿Borrar la partida y volver al primer día?")) {
    localStorage.removeItem(diaKey);
    localStorage.setItem(key, JSON.stringify(partida()));
    location.reload();
  }
};
window.onblur = () => {
  if (active) document.exitPointerLock();
};
document.onmousemove = (e) => {
  if (active && !mode && !levy.bloquea() && !talk.abierta && !terror.bloquea() && !hellmari.aturde()) player.look(e.movementX, e.movementY);
};
window.onkeydown = (e) => {
  if (levy.bloquea() || !active || terror.tecla(e) || terror.bloquea()) return;
  if (e.code === "Escape") return document.exitPointerLock();
  if (e.repeat || hellmari.aturde()) return;
  if (talk.abierta) {
    if ((mode || state.final) && e.code !== "Enter" && e.code !== "NumpadEnter") return;
    if (e.code === "KeyE") return;
    talk.key(e.code);
    revision++;
    if (!talk.abierta) {
      player.sync();
      if (cam.view?.enabled) cam.clearViewOffset();
    }
    return;
  }
  if (mode || state.final || switchVista.bloquea()) return;
  if (state.soloDescanso082() && e.code !== "KeyE") {
    if (["KeyW","KeyA","KeyS","KeyD","ShiftLeft","ShiftRight"].includes(e.code)) player.keys.add(e.code);
    return;
  }
  if (e.code === "KeyK" && DEBUG_IMPOSTORES) return menuImpostores082();
  if (paranormal.tecla(e) || investigacion.tecla(e)) {
    revision++;
    return;
  }
  if (e.code === "KeyR") return state.persecucion.activa ? acecho.cargar() : hellmari.cargar();
  if (e.code === "KeyI" && !state.persecucion.activa) {
    player.keys.clear();
    talk.inventario();
    revision++;
    return;
  }
  if (e.code === "KeyN" && !state.noche) {
    state.anochecer();
    models.place();
    save();
    notice("Ha caído la noche.");
    return;
  }
  player.keys.add(e.code);
  if (e.code === "KeyE") {
    let a = aim();
    if (a?.label()) {
      a.act();
      if (talk.abierta) {
        player.keys.clear();
        revision++;
      }
    }
  }
};
window.onkeyup = (e) => player.keys.delete(e.code);
renderer.domElement.addEventListener("mousedown", e => {
  if (active && !mode && !levy.bloquea() && !talk.abierta && !terror.bloquea() && !hellmari.aturde() && !state.soloDescanso082() && e.button === 0) {
    if (!hellmari.click()) acecho.click();
  }
});
function step(dt) {
  if (levy.bloquea()) { levy.tick(dt); return; }
  if (terror.tick(dt)) { $("hellmari081").hidden = true; return; }
  if (!mode && !talk.abierta && !switchVista.bloquea() && !state.final) {
    hellmari.paso(dt);
    if (hellmari.aturde()) { acecho.paso(dt); return; }
  }
  if (switchVista.tick(dt,{reposicion:!mode&&!socialVista.activa&&!!models.models.switchboy?.root?.material.map,cinematica:!mode&&!state.visita&&!state.persecucion.activa&&!socialVista.activa})) return;
  if (state.final === "fin" && !talk.abierta) {
    if (mode !== "fin" && !terror.bloquea()) acabar();
    return;
  }
  if (state.capitulo063.desmayo === state.dia && mode !== "desmayo") {
    mode="desmayo";
    fade=0;
    player.keys.clear();
    player.sync();
  }
  if (talk.abierta) {
    talk.tick(dt);
    return;
  }

  if (mode) {
    fade += dt;
    if (mode === "desmayo") {
      cam.position.y = Math.max(.22, 1.64 - fade * 1.65);
      cam.updateMatrixWorld();
      $("black").style.opacity = Math.min(1,fade/.65);
    }
    if ((mode === "sleep" || mode === "desmayo") && fade >= 2.12) {
      const suelo = mode === "desmayo";
      const diaAnterior = state.dia;
      if (!(suelo ? state.despertarSuelo063() : state.dormir())) {
        mode = ""; fade = 0; $("black").style.opacity = 0;
        notice(state.hellmariBloqueaSueño081() ? avisoSueño081 : "Descanso pendiente");
        return;
      }
      door.sync();
      models.place();
      repicar = 0;
      player.reset();
      if (suelo) posicionSuelo();
      if (state.dia !== diaAnterior) inicioDia();
      save();
      if (state.dia !== diaAnterior) dispatchEvent(new Event("amanecer"));
      mode = suelo ? "levantarse" : state.escena ? "vigilia" : "wake";
      fade = 0;
      notice(
        (suelo ? "Has despertado en el suelo. " : "") +
          (state.noche ? "Noche " : "Día ") + diaVisible081(state.dia) +
          (state.recibido === state.dia
            ? " · Pedido recibido: +6 cervezas"
            : "") +
          (state.avisoNevera09() ? " · " + state.avisoNevera09() : ""),
      );
    }
    if (mode === "desmayo") return;
    if (mode === "levantarse") {
      cam.position.y = .22 + 1.42 * Math.min(1,fade/1.5);
      cam.updateMatrixWorld();
      $("black").style.opacity = Math.max(0,1-fade/.75);
      if (fade >= 1.5) {
        state.capitulo063.suelo=0;
        mode=state.escena?"vigilia":"";
        fade=0;
        save();
      }
      return;
    }
    if (mode === "vigilia") {
      $("hud").hidden = true;
      if (!models.observando) {
        cam.position.set(-4.42, 1.01, -4.21);
        cam.lookAt(-3.18, 1.38, -4.21);
        cam.updateMatrixWorld();
        models.vigilia(true);
        revision++;
      }
      let fin = matchMedia("(prefers-reduced-motion: reduce)").matches
        ? 1.15
        : 0.22;
      $("black").style.opacity = Math.max(
        0,
        1 - (fade - 1.6) / 1.65,
        Math.min(1, (fade - 5.8) / fin),
      );
      if (fade >= 5.87 + fin) {
        state.escena = false;
        state.vistos.vigilia = true;
        models.vigilia(false);
        player.reset();
        mode = "wake";
        fade = 0;
        save();
        $("hud").hidden = false;
      }
      return;
    }
    $("black").style.opacity =
      mode === "sleep"
        ? Math.min(1, fade / 0.98)
        : Math.max(0, 1 - fade / 0.88);
    if (mode === "wake" && fade >= 0.88) mode = "";
    return;
  }
  if (!state.persecucion.activa && state.debeSalir()) {
    talk.visita("switchboy");
    player.keys.clear();
    revision++;
    return;
  }
  const social = state.social;
  if (!state.noche && social?.k === "18.1" && talk.escuchar()) {
    player.keys.clear();
    revision++;
    return;
  }
  if (
    !state.noche &&
    social &&
    !social.escuchada &&
    social.participantes.every((i) => state.apto(i)) &&
    social.participantes.some((i) => {
      const m = models.models[i]?.root;
      return (
        m?.parent &&
        Math.hypot(m.position.x - player.x, m.position.z - player.z) < 1.9
      );
    })
  ) {
    cerca += dt;
    if (cerca >= 5) {
      cerca = 0;
      if (talk.escuchar()) {
        player.keys.clear();
        revision++;
        return;
      }
    }
  } else cerca = 0;
  casaNueva.paso(dt);
  obra.tick(dt);
  player.terminalRoll = state.mareado063() ? Math.sin(state.tiempo*3.1)*.047 : 0;
  if (!casaNueva.cambiando) player.update(dt);
  terror.actualizar();
  door.update(dt, player.x, player.z);
  let antes = state.noche,
    v = state.visita;
  state.tick(dt);
  paranormal.tick(dt);
  acecho.paso(dt);
  if (state.final || state.terror07.gabri) return;
  sound.update(dt, player.x, player.z, state.noche, player.yaw);
  levy.ambiente(dt);
  if (!antes && state.noche) notice("Ha caído la noche.");
  if (!state.persecucion.activa && state.visita && (!v || (repicar -= dt) <= 0)) {
    sound.llamar();
    notice("Llaman a la puerta.");
    repicar = 36;
  }
  if (antes !== state.noche) models.place();
  if (antes !== state.noche || v !== state.visita) save();
  if ((checkpoint += dt) > 1) {
    checkpoint = 0;
    localStorage.setItem(key, JSON.stringify(state));
    $("energy").style.width = (100 * state.energia) / reglas.max + "%";
  }
  if ((timer -= dt) <= 0) $("notice").textContent = "";
}
let prev = 0,
  last = "",
  frames = 0;
renderer.domElement.addEventListener("webglcontextrestored", () => {
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  renderer.shadowMap.needsUpdate = true;
  last = "";
});
function frame(t) {
  let dt = Math.min(0.1, (t - prev) / 1000);
  prev = t;
  const track =
    state.finPersecucion
      ? null
      : state.final === "fin"
      ? "final"
      : !active || mode || (talk.abierta && !talk.voz) || state.final
        ? null
        : talk.voz
          ? talk.voz === "maxim" && state.vino
            ? "calvo"
            : talk.voz
          : state.persecucion.activa?.visto
            ? "persecucion07"
          : state.noche
            ? state.visita === "monoco"
              ? "monoco"
              : "noche"
            : "dia";
  const encuentroOscuro = talk.abierta && state.visita === "hellmari";
  sound.ambienteHellmari082(encuentroOscuro || hellmari.persigue(), !active || !!state.final || terror.bloquea());
  if (levy.bloquea() || state.soloDescanso082() || encuentroOscuro || hellmari.silencio()) sound.tema?.(null);
  else if (!terror.bloquea()) sound.tema?.(talk.musica08 ?? track);
  renderer.domElement.classList.toggle("mareo063", state.mareado063() && mode !== "desmayo");
  if (active) {
    while (dt > 0) {
      let sub = Math.min(dt, 1 / 90);
      step(sub);
      dt -= sub;
    }
    acecho.refrescar();
    const bloqueado = terror.bloquea();
    if (bloqueado || levy.bloquea()) $("hud").hidden = true;
    const nevera = mueblesMovibles.nevera.grupo.position;
    $("stock").hidden = bloqueado ||
      door.angle < 1.53 ||
      Math.hypot(player.x - nevera.x - 3.13, player.z - nevera.z - 1.885) > 2.35 ||
      !!mode;
    if (!$("stock").hidden)
      $("stock").textContent = `CAPUCHINOS ${state.capuchinos.length} · CERVEZAS ${state.latas.length}`;
    let text = bloqueado || levy.bloquea() || mode || talk.abierta || hellmari.aturde() ? "" : aim()?.label();
    $("caption").style.top = text === "Ver las noticias" ? "79%" : "56%";
    $("caption").textContent = text ? "[E] " + text : "";
  }
  let pose =
    cam.matrixWorld.elements.join() +
    door.angle +
    revision +
    innerWidth +
    "," +
    innerHeight;
  const hedor = state.bano07();
  humoBano(t/1000,hedor);
  if (last !== pose || levy.bloquea() || (active && (acecho.actual() || acecho.cayendo || hellmari.persigue() || hedor))) {
    mirror.visible = player.x > 1 && player.z > -2.1 && player.z < 1.1;
    if (
      talk.abierta && !socialVista.activa &&
      $("talk").classList.contains("casa") &&
      innerWidth > 620
    )
      cam.setViewOffset(
        innerWidth,
        innerHeight,
        innerWidth * 0.22,
        0,
        innerWidth,
        innerHeight,
      );
    else if (cam.view?.enabled) cam.clearViewOffset();
    actualizarCuadro();
    investigacion.actualizar();
    for (const cuadro of retratosSalon08) {
      const mapa=state.viego08.retratos?isolde8:cuadro.userData.original08;
      if (mapa!==cuadro.material.map) { cuadro.material.map=mapa; cuadro.material.needsUpdate=true; }
    }
    renderer.render(scene, socialVista.camara);
    last = pose;
    frames++;
  }
  requestAnimationFrame(frame);
}
if (location.search === "?qa")
  window.qa = {
    player,
    tv,
    block: blocked,
    door,
    state,
    sound,
    acecho,
    menuImpostores082,
    hellmari,
    levy,
    levyVista,
    casaNueva,
    models,
    talk,
    aim,
    renderer,
    get frames() {
      return frames;
    },
    get mode() {
      return mode;
    },
  };
if (state.final === "fin" && !terror.bloquea()) acabar();
else {
  if (leerInicio()?.dia !== state.dia) inicioDia();
  save();
}
frame(0);
