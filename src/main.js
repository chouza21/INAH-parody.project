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
const key = "lacasa.v01",
  state = partida(localStorage.getItem(key));
let active = false,
  fade = 0,
  timer = 0,
  mode = "wake";
function notice(text) {
  $("notice").textContent = text;
  timer = 2.3;
}
function refresh() {
  daylight(state.energia > reglas.umbral);
  $("energy").style.width = (100 * state.energia) / reglas.max + "%";
  $("day").textContent = "DÍA " + state.dia;
  $("reset").hidden = !localStorage.getItem(key);
}
function save() {
  localStorage.setItem(key, JSON.stringify(state));
  refresh();
}
function sleep() {
  if (state.energia > reglas.umbral) return notice("Todavía no tengo sueño.");
  mode = "sleep";
  fade = 0;
  player.keys.clear();
  dispatchEvent(new Event("anochecer"));
}
house();
living();
kitchen();
const mirror = bath();
for (let obj of bedrooms()) tag(obj, () => "Dormir", sleep);
const door = fridge(state, save, (s) => sound.fx(s), notice),
  blocked = (x, z) => block(x, z) || door.hits(x, z),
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
  return actions.get(first?.object);
}
function capture() {
  active = !!document.pointerLockElement;
  $("hud").hidden = !active;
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
    localStorage.removeItem(key);
    location.reload();
  }
};
window.onblur = () => {
  if (active) document.exitPointerLock();
};
document.onmousemove = (e) => {
  if (active && !mode) player.look(e.movementX, e.movementY);
};
window.onkeydown = (e) => {
  if (!active) return;
  if (e.code === "Escape") return document.exitPointerLock();
  if (mode || e.repeat) return;
  player.keys.add(e.code);
  if (e.code === "KeyE") {
    let a = aim();
    if (a?.label()) a.act();
  }
};
window.onkeyup = (e) => player.keys.delete(e.code);
function step(dt) {
  if (mode) {
    fade += dt;
    if (mode === "sleep" && fade >= 2.12) {
      state.dormir();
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
  sound.update(dt, player.x, player.z);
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
    let text = mode ? "" : aim()?.label();
    $("caption").textContent = text ? "[E] " + text : "";
  }
  let pose =
    cam.matrixWorld.elements.join() +
    door.angle +
    state.energia +
    innerWidth +
    "," +
    innerHeight;
  if (last !== pose) {
    mirror.visible = player.x > 1 && player.z > -2.1 && player.z < 1.1;
    renderer.render(scene, cam);
    last = pose;
    frames++;
  }
  requestAnimationFrame(frame);
}
if (location.search === "?qa")
  window.qa = {
    player,
    block: blocked,
    door,
    state,
    sound,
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
