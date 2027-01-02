import assert from 'node:assert/strict';
import { test } from 'node:test';
import * as T from 'three';

class Elemento extends EventTarget {
  style = {};
  children = [];
  currentTime = 0;
  append(...nodes) { for (const n of nodes) { n.parentNode = this; this.children.push(n); } }
  remove() { if (this.parentNode) this.parentNode.children.splice(this.parentNode.children.indexOf(this), 1); }
  setAttribute() {}
  removeAttribute(key) { delete this[key]; }
  focus() {}
  play() { this.paused = false; return Promise.resolve(); }
  pause() { this.paused = true; }
  load() {}
}
function montar(media = { edit: 'edit.webm' }) {
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(64, 1, .05, 50);
  cam.position.set(1, 1.64, 2);
  const win = Object.assign(new EventTarget(), {
    levyMedia09: media,
    document: { body: new Elemento(), createElement: () => new Elemento() },
    setTimeout, clearTimeout,
  });
  const player = { keys: new Set(['KeyW']) }, avisos = [], llamadas = [];
  const view = levyVista09({ scene, cam, player, win, sound: { stopVoice: () => llamadas.push('voz'), tema: (t) => llamadas.push(t) }, notice: (s) => avisos.push(s) });
  return { view, scene, cam, player, win, avisos, llamadas };
}
const { levyVista09, ventanaSalonLevy09 } = await import('./src/levyVista09.js');

test('la rotura y reparación solo cambian la luna real del salón, sin repetir el golpe al cargar', async () => {
  const noop = () => {};
  const ctx = new Proxy({ createLinearGradient: () => ({ addColorStop: noop }), getImageData: (x, y, w, h) => ({ data: new Uint8ClampedArray(w * h * 4) }) }, { get: (o, k) => o[k] ?? noop });
  globalThis.document = { createElement: () => ({ getContext: () => ctx }) };
  const { scene, batch, decoracion07: { ventanas }, block } = await import('./src/taller.js');
  const { house } = await import('./src/arquitectura.js');
  try { house(); batch(); }
  finally { delete globalThis.document; }
  assert.equal(ventanas.length, 4);
  const win = montar().win, estado = { levy09: { ventana: true } };
  win.levyMedia09.break = 'glass.ogg';
  const audio = [];
  win.Audio = class extends Elemento { constructor(src) { super(); audio.push(src); } };
  const view = levyVista09({ scene, state: estado, ventanas, win });
  const salon = ventanaSalonLevy09(ventanas);
  assert.equal(salon, ventanas[1]);
  assert.ok(block(salon.x, 5.79), 'la pared conserva su volumen de colisión');
  const rotura = scene.getObjectByName('levy-ventana09:lounge');
  assert.ok(rotura.visible);
  assert.equal(salon.cristal.visible, false);
  assert.ok(rotura.children.some((m) => m.isMesh));
  assert.deepEqual(audio, []);
  estado.levy09.ventana = false;
  assert.ok(view.sincronizarVentana());
  assert.ok(salon.cristal.visible);
  assert.ok(!rotura.visible);
  estado.levy09.ventana = true;
  assert.ok(view.sincronizarVentana(true));
  assert.ok(!view.sincronizarVentana(true));
  assert.deepEqual(audio, ['glass.ogg']);
  assert.ok(ventanas.filter((w) => w !== salon).every((w) => w.cristal.visible));
});

test('la derrota abre el edit directamente y se libera una sola vez si el decodificador falla', () => {
  const { view, scene, win, avisos } = montar();
  const eventos = [];
  view.edit((s) => eventos.push(s));
  assert.ok(view.bloquea());
  assert.equal(scene.getObjectByName('levy-ajedrez09'), undefined);
  const entrada = new Event('keydown', { cancelable: true });
  win.dispatchEvent(entrada);
  assert.ok(entrada.defaultPrevented);
  const [[video]] = win.document.body.children.map((panel) => panel.children);
  video.dispatchEvent(new Event('error'));
  video.dispatchEvent(new Event('error'));
  assert.ok(!view.bloquea());
  assert.equal(win.document.body.children.length, 0);
  assert.deepEqual(eventos, ['fallback']);
  assert.equal(avisos.length, 1);
});

test('la órbita acelera alrededor del impostor real, colapsa antes de impactar y bloquea hasta el final del edit', () => {
  const { view, scene, cam, player, win } = montar();
  const padre = new T.Group(), objetivo = new T.Object3D();
  padre.position.set(4, 0, -3);
  objetivo.position.set(.5, .88, .2);
  padre.add(objetivo);
  scene.add(padre);
  const centro = objetivo.getWorldPosition(new T.Vector3()), pose = cam.quaternion.clone();
  const eventos = [];
  assert.ok(view.rescate({ target: objetivo, impact() { eventos.push('golpe'); assert.ok(view.bloquea()); }, done: (status) => eventos.push(status) }));
  assert.equal(player.keys.size, 0);
  assert.ok(!view.edit());
  const piezas = scene.getObjectByName('levy-ajedrez09');
  assert.ok(piezas.children.length >= 5);
  assert.ok(piezas.children.every((p) => p.children.some((m) => m.isMesh)));
  assert.ok(piezas.position.distanceTo(centro) < 1e-8);
  const pieza = piezas.children[0];
  const angulo = () => Math.atan2(pieza.position.z, pieza.position.x);
  const delta = (a, b) => Math.abs(Math.atan2(Math.sin(b - a), Math.cos(b - a)));
  const a = angulo(); view.tick(.15); const temprano = delta(a, angulo());
  view.tick(1.35); const b = angulo(); view.tick(.15);
  assert.ok(delta(b, angulo()) > 1.4 * temprano);
  const lejos = pieza.position.length(); view.tick(1.2);
  assert.ok(pieza.position.length() < lejos * .5);
  assert.deepEqual(eventos, []);
  assert.ok(view.camara?.isCamera);
  assert.ok(cam.quaternion.equals(pose));
  view.tick(1);
  assert.deepEqual(eventos, ['golpe']);
  assert.equal(piezas.parent, null);
  const [overlay] = win.document.body.children;
  const [video] = overlay.children;
  assert.equal(video.src, 'edit.webm');
  assert.equal(video.controls, false);
  video.dispatchEvent(new Event('ended'));
  assert.ok(view.bloquea(), 'un evento sin un fin real no desbloquea');
  video.ended = true;
  video.dispatchEvent(new Event('ended'));
  assert.deepEqual(eventos, ['golpe', 'ended']);
  assert.equal(win.document.body.children.length, 0);
  assert.ok(!view.bloquea());
  assert.equal(view.camara, null);
});
