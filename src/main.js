import { television } from "./tele.js";
import { residentes, ready } from "./figuras.js";
import { charla } from "./charla.js";
import * as T from "three";
import { scene, batch, actions, tag, block } from "./taller.js";
import { house } from "./arquitectura.js";
import { living, bedrooms, kitchen, bath } from "./muebles.js";
import { contacts, daylight } from "./luces.js";
import { partida, reglas } from "./estado.mjs";
import { fridge } from "./nevera.js";
import { Player } from "./jugador.js";
import { AudioCasa } from "./sonido.js";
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
const key = "lacasa.v02",
  state = partida(
    localStorage.getItem(key) ?? localStorage.getItem("lacasa.v01"),
  );
let revision = 0,
  checkpoint = 0,
  repicar = state.visita ? 1 : 0;
let active = false,
  fade = 0,
  timer = 0,
  mode = "wake";
function notice(text) {
  $("notice").textContent = text;
  timer = 2.3;
}
function refresh() {
  revision++;
  tv.update(state.dia);
  daylight(!state.noche);
  $("energy").style.width = (100 * state.energia) / reglas.max + "%";
  $("day").textContent = (state.noche ? "NOCHE " : "DÍA ") + state.dia;
  $("reset").hidden = !localStorage.getItem(key);
}
function save() {
  localStorage.setItem(key, JSON.stringify(state));
  refresh();
}
function sleep() {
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
for (let obj of bedrooms()) tag(obj, () => "Dormir", sleep);
const models = residentes(state, (id) => {
    talk.visita(id);
    let m = models.models[id];
    cam.lookAt(
      m.head.getWorldPosition(new T.Vector3()).lerp(m.root.position, 0.22),
    );
    cam.updateMatrixWorld();
  }),
  talk = charla(state, renderer, save, models, sound);
$("start").disabled = true;
ready.then(() => {
  models.place();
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
  () => talk.visita(state.visita, true),
);
zona(
  -2.163,
  0.976,
  1.68,
  0.024,
  0.848,
  1.213,
  () => "Ver las noticias",
  talk.noticiasTV,
);
const door = fridge(state, save, (s) => sound.fx(s), notice),
  blocked = (x, z) => models.hits(x, z) || block(x, z) || door.hits(x, z),
  player = new Player(cam, blocked, sound);
batch();
contacts();
refresh();
scene.updateMatrixWorld(true);
function aim() {
  ray.firstHitOnly = true;
  ray.far = 2.14;
  ray.setFromCamera({ x: 0, y: 0 }, cam);
  let first = ray.intersectObjects(scene.children, true)[0];
  let action = actions.get(first?.object);
  return action?.label() ? action : null;
}
function capture() {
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
    localStorage.setItem(key, JSON.stringify(partida()));
    location.reload();
  }
};
window.onblur = () => {
  if (active) document.exitPointerLock();
};
document.onmousemove = (e) => {
  if (active && !mode && !talk.abierta) player.look(e.movementX, e.movementY);
};
window.onkeydown = (e) => {
  if (!active) return;
  if (e.code === "Escape") return document.exitPointerLock();
  if (mode || e.repeat) return;
  if (talk.abierta) {
    talk.key(e.code);
    revision++;
    if (!talk.abierta) {
      player.sync();
      if (cam.view?.enabled) cam.clearViewOffset();
    }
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
function step(dt) {
  if (talk.abierta) {
    talk.tick(dt);
    return;
  }
  if (mode) {
    fade += dt;
    if (mode === "sleep" && fade >= 2.12) {
      if (!state.dormir()) throw Error("Descanso pendiente");
      door.sync();
      models.place();
      repicar = 0;
      player.reset();
      save();
      dispatchEvent(new Event("amanecer"));
      mode = "wake";
      fade = 0;
      notice("Día " + state.dia);
    }
    $("black").style.opacity =
      mode === "sleep"
        ? Math.min(1, fade / 0.98)
        : Math.max(0, 1 - fade / 0.88);
    if (mode === "wake" && fade >= 0.88) mode = "";
    return;
  }
  player.update(dt);
  door.update(dt, player.x, player.z);
  let antes = state.noche,
    v = state.visita;
  state.tick(dt);
  sound.update(dt, player.x, player.z, state.noche, player.yaw);
  if (!antes && state.noche) notice("Ha caído la noche.");
  if (state.visita && (!v || (repicar -= dt) <= 0)) {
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
      $("stock").textContent =
        `CERVEZAS   ${state.latas.length} / ${reglas.reserva}`;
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
  if (last !== pose) {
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
frame(0);
