import { telefono } from "./telefono.js";
import { television } from "./tele.js";
import { residentes, ready } from "./figuras.js";
import { charla } from "./charla.js";
import * as T from "three";
import { NativeRenderer } from "../platform.mjs";
import { cuadro06 } from "./cuadro06.js";
import { scene, batch, actions, tag, block } from "./taller.js";
import { house } from "./arquitectura.js";
import { living, bedrooms, kitchen, bath } from "./muebles.js";
import { contacts, daylight } from "./luces.js";
import { partida, reglas } from "./estado.mjs";
import { fridge } from "./nevera.js";
import { Player } from "./jugador.js";
import { AudioCasa } from "./sonido.js";
import { acecho061 } from "./acecho061.js";
import { capturaDia063, reintento063 } from "./capitulo063.mjs";
import { hedor063 } from "./hedor063.js";
import { casa062 } from "./casa062.js";
import { esperaPeligro, muebles062 } from "./historia062.js";
const $ = (id) => document.getElementById(id),
  renderer = new NativeRenderer(),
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
  mode = state.capitulo063.suelo === state.dia && !state.noche ? "levantarse" : state.escena ? "vigilia" : "wake";
let sombra, capituloMostrado = state.capitulo063.numero;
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
  $("lastnight").textContent = (state.noche ? "NOCHE " : "DÍA ") + state.dia;
  const alcohol = state.capitulo063.muerte === 'intoxicacion';
  $("endTitle").textContent = alcohol ? "GAME OVER — INTOXICACIÓN" : state.finPersecucion
    ? "GAME OVER — EL IMPOSTOR TE ALCANZÓ"
    : "GAME OVER — ELEGISTE A LA PERSONA EQUIVOCADA";
  $("endDetail").textContent = alcohol ? "El cuerpo no resistió dos días seguidos bebiendo hasta perder el conocimiento." : state.finPersecucion
    ? "El estruendo se detuvo. La casa volvió a quedarse en silencio."
    : "Mientras intentabas descubrir qué se escondía entre tus invitados, olvidaste quién estaba detrás de ti.";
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
  $("encargo062").textContent = state.novedades062.pedido && !state.persecucion.activa
    ? 'Encargo de Isma · ' + muebles062[state.novedades062.pedido.i].nombre
    : '';
  daylight(!state.noche);
  $("energy").style.width = (100 * state.energia) / reglas.max + "%";
  $("day").textContent = (state.noche ? "NOCHE " : "DÍA ") + state.dia;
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
  if (state.persecucion.activa) return;
  if (state.bloqueada()) return notice("Antes de dormir tengo que ver el boletín de Canal 6.");
  if (!state.noche)
    return notice("Aún es de día. Pulsa N para esperar a la noche.");
  if (state.visita) return notice("Hay alguien esperando en la puerta.");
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
  () => state.persecucion.activa ? (!state.revolver && state.persecucion.activa.id !== 'gabri' ? "Recoger revólver debajo de la cama" : "") : "Dormir",
  () => state.persecucion.activa ? acecho.recoger() : sleep());
const models = residentes(
    state,
    (id) => {
      talk.visita(id);
      let m = models.models[id];
      cam.lookAt(
        m.head.getWorldPosition(new T.Vector3()).lerp(m.root.position, 0.22),
      );
      cam.updateMatrixWorld();
    },
    notice,
  ),
  talk = charla(state, renderer, save, models, sound);
$("start").disabled = true;
ready.then(() => {
  models.place();
  acecho.colocarGuardado();
  revision++;
  $("start").disabled = false;
});
function zona(x, y, z, w, h, d, label, fn) {
  let m = new T.Mesh(
    new T.BoxGeometry(w, h, d),
    new T.MeshBasicMaterial({ visible: false }),
  );
  m.position.set(x, y, z);
  scene.add(m);
  tag(m, label, fn);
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
    state.persecucion.activa ? notice(esperaPeligro) : state.bloqueada()
      ? notice("Parece que hay algo importante en las noticias")
      : talk.visita(state.visita, true),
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
);
const door = fridge(state, save, (s) => sound.fx(s), notice),
  blocked = (x, z) => models.hits(x, z) || block(x, z) || door.hits(x, z),
  player = new Player(cam, blocked, sound);
function posicionSuelo() {
  Object.assign(player,{x:0,z:2.55,yaw:-Math.PI/2,pitch:-.05});
  player.sync();
}
if (mode === "levantarse") posicionSuelo();
const acecho = acecho061(state, player, cam, models, blocked, sound, notice, save, acabar, talk.mensaje063);
const humoBano = hedor063();
const casaNueva = casa062(state, player, tv, notice, sound, save, () => { revision++; renderer.shadowMap.needsUpdate = true; });
telefono(talk.telefono);
const actualizarCuadro = cuadro06(state, save, notice);
batch();
contacts();
refresh();
scene.updateMatrixWorld(true);
let cerca = 0;
function aim() {
  ray.firstHitOnly = true;
  ray.far = 2.14;
  ray.setFromCamera({ x: 0, y: 0 }, cam);
  let first = ray.intersectObjects(scene.children, true)[0];
  let action = actions.get(first?.object);
  if (state.persecucion.activa && !["Mirar por la mirilla", "Recoger revólver debajo de la cama"].includes(action?.label())) return null;
  return action?.label() ? action : null;
}
function capture() {
  if (state.final === "fin") return acabar();
  active = !!document.pointerLockElement;
  $("hud").hidden = !active || talk.abierta;
  $("menu").hidden = active;
  player.keys.clear();
  if (!active) {
    sound.ctx?.suspend();
    $("version").textContent = "Pausa   /   Día " + state.dia;
    $("start").textContent = "Continuar";
  } else sound.start();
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
  if (active && mode === "giro") {
    player.look(e.movementX, 0);
    player.sync();
    return;
  }
  if (active && !mode && !talk.abierta) player.look(e.movementX, e.movementY);
};
window.onkeydown = (e) => {
  if (!active) return;
  if (e.code === "Escape") return document.exitPointerLock();
  if (mode || e.repeat) return;
  if (e.code === "KeyR" && state.persecucion.activa) return acecho.cargar();
  if (talk.abierta) {
    if (e.code === "KeyE") return;
    talk.key(e.code);
    revision++;
    if (!talk.abierta) {
      player.sync();
      if (cam.view?.enabled) cam.clearViewOffset();
    }
    return;
  }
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
  if (active && !mode && !talk.abierta && e.button === 0) acecho.click();
});
function step(dt) {
  if (state.final === "fin") { if (mode !== "fin") acabar(); return; }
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
  if (state.final === "giro" && !["giro", "sombra"].includes(mode)) {
    mode = "giro";
    fade = 0;
    player.keys.clear();
    Object.assign(player, { x: 0, z: 4.48, yaw: Math.PI, pitch: 0 });
    player.sync();
    models.models.astolfo.root.removeFromParent();
    sombra = models.vigilia(true);
    sombra.position.set(0, 1.05, 3.04);
    sombra.rotation.y = 0;
    sombra.scale.multiplyScalar(1.22);
    $("black").style.opacity = 0;
    $("notice").textContent = "";
    revision++;
  }
  if (mode === "giro") {
    fade += dt;
    if (fade > 2.2) {
      player.yaw -=
        Math.atan2(Math.sin(player.yaw), Math.cos(player.yaw)) *
        Math.min(1, dt * 2);
      player.sync();
    }
    if (Math.cos(player.yaw) > 0.87) {
      mode = "sombra";
      fade = 0;
      $("hud").hidden = true;
    }
    return;
  }
  if (mode === "sombra") {
    fade += dt;
    if (fade < 0.55) {
      player.yaw *= Math.exp(-dt * 9);
      player.pitch = -0.12 * (1 - Math.exp(-dt * 8));
    } else {
      player.yaw = 0;
      player.pitch = -0.12;
    }
    player.sync();
    if (fade > 1.55 && sombra.material.color.getHex() !== 0xdeb799) {
      sombra.material.color.setHex(0xdeb799);
      revision++;
    }
    $("black").style.opacity = Math.min(1, Math.max(0, (fade - 1.85) * 2));
    if (fade > 3) {
      state.final = "fin";
      save();
      acabar();
    }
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
      if (!(suelo ? state.despertarSuelo063() : state.dormir())) throw Error("Descanso pendiente");
      door.sync();
      models.place();
      repicar = 0;
      player.reset();
      if (suelo) posicionSuelo();
      inicioDia();
      save();
      dispatchEvent(new Event("amanecer"));
      mode = suelo ? "levantarse" : state.escena ? "vigilia" : "wake";
      fade = 0;
      notice(
        (suelo ? "Has despertado en el suelo. Día " : "Día ") +
          state.dia +
          (state.recibido === state.dia
            ? " · Pedido recibido: +6 cervezas"
            : "") +
          (state.alcohol?.dia === state.dia - 1
            ? " · Alguien vació la nevera."
            : ""),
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
  player.terminalRoll = state.mareado063() ? Math.sin(state.tiempo*3.1)*.047 : 0;
  if (!casaNueva.cambiando) player.update(dt);
  door.update(dt, player.x, player.z);
  let antes = state.noche,
    v = state.visita;
  state.tick(dt);
  acecho.paso(dt);
  if (state.final === "fin") return;
  sound.update(dt, player.x, player.z, state.noche, player.yaw);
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
      : state.final === "fin" || mode === "sombra"
      ? "final"
      : !active || mode || (talk.abierta && !talk.voz) || state.final
        ? null
        : talk.voz
          ? talk.voz === "maxim" && state.vino
            ? "calvo"
            : talk.voz
          : state.persecucion.activa?.visto && state.persecucion.activa.id !== 'gabri'
            ? "persecucion"
          : state.noche
            ? state.visita === "monoco"
              ? "monoco"
              : "noche"
            : "dia";
  sound.tema?.(track);
  renderer.domElement.classList.toggle("mareo063", state.mareado063() && mode !== "desmayo");
  if (active) {
    while (dt > 0) {
      let sub = Math.min(dt, 1 / 90);
      step(sub);
      dt -= sub;
    }
    $("stock").hidden =
      door.angle < 1.53 ||
      Math.hypot(player.x - 3.13, player.z - 1.885) > 2.35 ||
      !!mode;
    if (!$("stock").hidden)
      $("stock").textContent = `CERVEZAS   ${state.latas.length}`;
    let text = mode || talk.abierta ? "" : aim()?.label();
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
  const hedor = state.banoAtascado();
  humoBano(t/1000,hedor);
  if (last !== pose || (active && (acecho.actual() || acecho.cayendo || hedor))) {
    mirror.visible = player.x > 1 && player.z > -2.1 && player.z < 1.1;
    if (
      talk.abierta &&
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
    renderer.render(scene, cam);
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
if (state.final === "fin") acabar();
else {
  if (leerInicio()?.dia !== state.dia) inicioDia();
  save();
}
frame(0);
