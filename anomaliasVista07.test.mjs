import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import { extensionAnomalias07 } from './src/anomalias07.mjs';
import { extensionVisitantes07 } from './src/visitantes07.mjs';
import { puerta06 } from './src/puerta06.js';
function fixture(raw = {}) {
  return Object.assign(
    { dia: 8, noche: true, tiempo: 19, pendientes: [], estados: {}, objetos: {}, seis: {} },
    extensionAnomalias07(raw),
    extensionVisitantes07(raw),
  );
}
test('la mirilla usa el plan exclusivo; la negativa de la Vigía cierra su visita', () => {
  const s = fixture();
  s.visita = 'vigia';
  const p = puerta06(s, 'vigia');
  assert.ok(p?.exclusivo);
  const fin = p.opciones.find((o) => o[0] === '¿Quieres entrar?')[3];
  assert.ok(fin.salir);
  fin.fin();
  assert.equal(s.visita, null);
  s.visita = 'plano';
  assert.ok(puerta06(s, 'plano').onInicio());
});
// Geometría y rayos reales; sin navegador, WebGL ni partida. Contexto 2D sin rasterizar.
const noop = () => {};
const g = new Proxy(
  {
    createImageData: (w, h) => ({ data: new Uint8ClampedArray(w * h * 4) }),
    getImageData: (x, y, w, h) => ({ data: new Uint8ClampedArray(w * h * 4) }),
    createLinearGradient: () => ({ addColorStop: noop }),
    createRadialGradient: () => ({ addColorStop: noop }),
  },
  { get: (o, k) => o[k] ?? noop },
);
globalThis.document = {
  createElement: () => ({ getContext: () => g, toDataURL: () => 'data:image/png;base64,', style: {} }),
};
const taller = await import('./src/taller.js');
const { house } = await import('./src/arquitectura.js');
const { living, bedrooms, bath, kitchen } = await import('./src/muebles.js');
const { television } = await import('./src/tele.js');
const { telefono } = await import('./src/telefono.js');
const { cuadro06 } = await import('./src/cuadro06.js');
const state = fixture(),
  cam = new T.PerspectiveCamera(69, 1, 0.038, 32),
  player = { yaw: 0, keys: new Set() },
  models = { models: {} };
const avisos = [],
  audio = [],
  dialogos = [];
const talk = {
  llamada07(fn) {
    this.llamar = fn;
  },
  escena07: (...a) => dialogos.push(a),
};
const sound = {
  ctx: { createStereoPanner: () => ({ pan: {}, connect: noop }) },
  source: (...a) => audio.push(a),
  speak: (...a) => audio.push(a),
  fx: (k) => audio.push(k),
};
let vista, tv;
function apuntar(x, z, tx, y, tz) {
  Object.assign(player, { x, z });
  cam.position.set(x, 1.64, z);
  cam.lookAt(tx, y, tz);
  cam.updateMatrixWorld();
}
function activar(key, variante) {
  state.noche = key.startsWith('AN');
  state.visita = null;
  state.tiempo = 20;
  const a = state.anomalias07;
  a.noche = a.dia = state.dia;
  a.diurna = a.ventana = a.nocturna = null;
  a[state.noche ? (key === 'AN01' ? 'ventana' : 'nocturna') : 'diurna'] = { key, variante };
  vista.actualizar();
  vista.tick(0.01);
}
function accion() {
  const ray = new T.Raycaster();
  ray.setFromCamera({ x: 0, y: 0 }, cam);
  ray.far = 2.14;
  const first = ray.intersectObjects(taller.scene.children, true)[0];
  return taller.actions.get(first?.object);
}
function evidencia(id) {
  assert.deepEqual(vista.objetivoFoto(), { tipo: 'anomalia', id, clara: true }, id);
}
test('la Vigía solo se fotografía ante el cristal, desaparece con E y programa su visita', async () => {
  const { anomaliasVista07 } = await import('./src/anomaliasVista07.js');
  house();
  living();
  tv = television();
  kitchen();
  const mirror = bath();
  bedrooms();
  telefono(noop);
  const actualizarCuadro = cuadro06(state, noop, noop);
  vista = anomaliasVista07({
    state,
    player,
    cam,
    tv,
    mirror,
    models,
    sound,
    talk,
    actualizarCuadro,
    save: noop,
    notice: (s) => avisos.push(s),
    invalidar: noop,
  });
  taller.batch();
  taller.scene.updateMatrixWorld(true);
  apuntar(0, 0, -3.35, 1.65, 5.78);
  activar('AN01');
  assert.equal(vista.objetivoFoto(), null);
  apuntar(-3.35, 4.4, -3.35, 1.65, 5.78);
  evidencia('AN01');
  accion().act();
  assert.equal(vista.objetivoFoto(), null);
  assert.ok(state.visitantes07.vigiaDesde > state.dia);
  state.estados.astolfo = 'muerto';
  apuntar(-5.24, -2.62, -5.24, 1.31, -1.75);
  assert.deepEqual(vista.objetivoFoto(), { tipo: 'cuadro', id: 'cuadroYorick', clara: true });
});
test('AP01–AP06: E, encuadre y restauración en la geometría fusionada', () => {
  const d = taller.decoracion07,
    cuadro = d.cuadro.material.map,
    foto = d.foto.material.map;
  apuntar(0.25, -0.65, -1.03, 1.52, -0.65);
  const mapas = new Set();
  for (const v of ['dos', 'una', 'ninguna', 'cuatro', 'vigila']) {
    activar('AP01', v);
    evidencia('AP01');
    mapas.add(d.cuadro.material.map);
    accion().act();
    assert.match(avisos.at(-1), /No recuerdas/);
    vista.tick(8);
    assert.equal(d.cuadro.material.map, cuadro);
  }
  assert.equal(mapas.size, 5);
  apuntar(-4.2, 1, -4.2, 1.53, -0.35);
  activar('AP02');
  evidencia('AP02');
  assert.ok(d.libros.every((m) => !m.parent));
  accion().act();
  vista.tick(8);
  assert.ok(d.libros.every((m) => m.parent));
  apuntar(-3.04, 1.7, -2.16, 1, 1.7);
  activar('AP03');
  evidencia('AP03');
  assert.equal(tv.mesh.material.map.rotation, Math.PI);
  accion().act();
  vista.tick(8);
  assert.equal(tv.mesh.material.map.rotation, 0);
  apuntar(-2.87, 1.7, -1.45, 1.92, 1.7);
  activar('AP04');
  evidencia('AP04');
  const giro = d.reloj[0].rotation.x;
  state.tiempo += 2;
  vista.tick(2);
  assert.equal(d.reloj[0].rotation.x, giro);
  accion().act();
  vista.tick(8);
  state.tiempo += 1;
  vista.tick(1);
  assert.notEqual(d.reloj[0].rotation.x, giro);
  apuntar(-4.85, 0.61, -5.06, 1.55, -0.36);
  activar('AP05');
  evidencia('AP05');
  assert.notEqual(d.foto.material.map, foto);
  accion().act();
  assert.equal(d.foto.material.map, foto);
  apuntar(4.4, 4, 4.46, 0.7, 5.5);
  activar('AP06');
  evidencia('AP06');
  assert.ok(taller.block(4.46, 5.5));
  accion().act();
  vista.tick(8);
  assert.ok(!taller.block(4.46, 5.5));
  assert.ok(taller.block(2.336, 3.976));
});
test('AP07 se ve una vez y desaparece al volver la mirada, aun tras recargar', () => {
  apuntar(3, 0, 3.04, 1.7, -1.76);
  activar('AP07');
  evidencia('AP07');
  apuntar(3, 0, 3, 1.7, 1);
  vista.tick(0.25);
  Object.assign(state, extensionAnomalias07(JSON.parse(JSON.stringify(state))));
  apuntar(3, 0, 3.04, 1.7, -1.76);
  vista.tick(0.02);
  assert.equal(vista.objetivoFoto(), null);
  assert.ok(state.anomalias07.descubiertas.includes('AP07'));
});
test('AN02: los pasos tienen procedencia, se detienen al entrar y no suenan en escenas', () => {
  apuntar(0, -2.38, -1.2, 1.3, -2.38);
  const n = audio.length;
  activar('AN02');
  evidencia('AN02');
  assert.ok(audio.length > n);
  const t = state.anomalias07.nocturna.resta;
  state.visita = 'juan';
  vista.tick(2);
  assert.equal(state.anomalias07.nocturna.resta, t);
  assert.equal(vista.objetivoFoto(), null);
  state.visita = null;
  apuntar(-2, -2.38, -3, 1, -2);
  vista.tick(0.01);
  assert.ok(state.anomalias07.descubiertas.includes('AN02'));
  assert.equal(state.anomaliaActiva07('AN02'), null);
});
test('AN03: llamada, voz y devolución del teléfono a la tienda', () => {
  apuntar(-0.55, 5.19, 1, 1.43, 5.19);
  const n = audio.length;
  activar('AN03');
  evidencia('AN03');
  assert.ok(audio.length > n);
  state.pedido = 9;
  assert.equal(talk.llamar(), false);
  state.pedido = 0;
  assert.equal(talk.llamar(), true);
  assert.equal(dialogos.at(-1)[1][0].text, '¿Hay alguien más contigo?');
  assert.equal(talk.llamar(), false);
  assert.equal(vista.objetivoFoto(), null);
});
test('AN04: interferencias, plano imposible y vuelta a la emisión', () => {
  apuntar(-3.04, 1.7, -2.16, 1, 1.7);
  const normal = tv.mesh.material.map;
  activar('AN04', 'casa');
  evidencia('AN04');
  assert.notEqual(tv.mesh.material.map, normal);
  vista.tick(2.5);
  assert.equal(tv.anomalia, 'casa');
  vista.tick(8);
  assert.equal(tv.mesh.material.map, normal);
});
test('AN05: la puerta se cierra sólo ante una habitación vacía y no deja colisión', () => {
  apuntar(0, -2.38, -1.2, 1.3, -2.38);
  activar('AN05');
  evidencia('AN05');
  assert.ok(taller.block(-1.2, -2.38));
  accion().act();
  assert.ok(!taller.block(-1.2, -2.38));
  assert.equal(vista.objetivoFoto(), null);
  models.models.juan = { root: { parent: {}, position: { x: -2, z: -2.3 } } };
  activar('AN05');
  assert.ok(!taller.block(-1.2, -2.38));
  delete models.models.juan;
});
test('AN06: apagón y figura sólo hasta que vuelve la luz', () => {
  apuntar(0, -0.8, 0, 1.3, -5.3);
  const luces = taller.decoracion07.luzPasillo,
    antes = luces.map((m) => m.intensity);
  activar('AN06');
  evidencia('AN06');
  assert.ok(luces.every((l) => l.intensity === 0));
  vista.tick(8);
  assert.deepEqual(
    luces.map((m) => m.intensity),
    antes,
  );
  assert.equal(vista.objetivoFoto(), null);
});
test('AN07: el doble habla desde una sala vacía sin desplazar a Juan', () => {
  models.models.juan = { root: { parent: {}, position: { x: 3, z: -3 } } };
  apuntar(0, -2.38, -1.2, 1.3, -2.38);
  for (const [v, t] of [
    ['saludo', "What's up?"],
    ['perdido', 'Mierda, tío, no sé dónde estoy'],
  ]) {
    activar('AN07', v);
    evidencia('AN07');
    assert.ok(audio.some(([text, id]) => text === t && id === 'juan'));
    accion().act();
    assert.equal(vista.objetivoFoto(), null);
    assert.deepEqual(models.models.juan.root.position, { x: 3, z: -3 });
  }
});
test('ventana simultánea no multiplica timbrazos ni adelanta los eventos narrativos', () => {
  state.tiempo = 20;
  state.visita = null;
  state.anomalias07.ventana = { key: 'AN01' };
  state.anomalias07.nocturna = { key: 'AN03' };
  vista.tick(0.01);
  const n = audio.length;
  vista.tick(0.02);
  assert.equal(audio.length, n);
  state.terror07 = { muerte: {} };
  vista.tick(5);
  assert.equal(audio.length, n);
  state.terror07 = {};
});
test('la pista del plano es consultable después de recibirla, nunca durante el peligro', () => {
  const line = { append: (img) => (line.img = img) };
  document.getElementById = () => line;
  talk.panel07 = (...a) => dialogos.push(a);
  const P = { code: 'KeyP' };
  assert.equal(vista.tecla(P), false);
  state.visita = 'plano';
  puerta06(state, 'plano').onInicio();
  state.resolverVisitante07();
  state.persecucion = { activa: {} };
  assert.equal(vista.tecla(P), false);
  state.persecucion.activa = null;
  assert.equal(vista.tecla(P), true);
  assert.match(line.img.alt, /escalera/);
});
test('el manifiesto recoge las dos voces imitadas, todas las advertencias y reacciones', async () => {
  const { vocesParanormales07 } = await import('./src/visitantes07.mjs');
  const voces = vocesParanormales07();
  assert.equal(voces.filter((l) => l.id === 'juan').length, 3);
  assert.ok(voces.some((l) => l.id === 'vigia' && l.text === 'No construyas demasiado rápido'));
  assert.ok(voces.some((l) => l.id === 'isma' && l.text.includes('escaleras')));
});
test('el estado paranormal incluye la agenda, persiste y ofrece la visita desde el reloj libre', () => {
  const a = extensionAnomalias07({ visitantes07: { vigiaDesde: 8, vigiaHasta: 9 } });
  assert.equal(a.visitantes07?.vigiaDesde, 8);
  Object.assign(state, a);
  state.visita = null;
  state.tiempo = 30;
  state.pendientes = ['juan'];
  vista.tick(0.01);
  assert.equal(state.visita, null);
  state.pendientes = [];
  vista.tick(0.01);
  assert.equal(state.visita, 'vigia');
  state.resolverVisitante07();
  assert.equal(state.visitantes07.vigiaConversaciones, 1);
});
test('la anomalía examinada sigue siendo evidencia mientras permanece visible', () => {
  apuntar(0.25, -0.65, -1.03, 1.52, -0.65);
  activar('AP01', 'una');
  accion().act();
  evidencia('AP01');
  vista.tick(8);
  assert.equal(vista.objetivoFoto(), null);
});
test('el eco sin doblaje disponible conserva una señal direccional y los subtítulos', () => {
  apuntar(0, -2.38, -1.2, 1.3, -2.38);
  const n = audio.length;
  activar('AN07', 'saludo');
  assert.ok(audio.slice(n).some((a) => a[0] === 0 && a[6]?.pan.value < 0));
  assert.match(avisos.at(-1), /tu dormitorio: «What's up\?»/);
});
test('la agenda no se consume con una secuencia pendiente y el plano sigue disponible', () => {
  const s = fixture({ anomalias07: { descubiertas: ['AP06', 'AP01', 'AN07'] } });
  s.terror07 = { muerte: {} };
  assert.equal(s.ofrecerVisitante07(), null);
  s.terror07 = null;
  s.escena = true;
  assert.equal(s.ofrecerVisitante07(), null);
  s.escena = false;
  assert.equal(s.ofrecerVisitante07(), 'plano');
  assert.ok(s.recibirPlano07());
  assert.ok(s.resolverVisitante07());
  const copia = fixture(JSON.parse(JSON.stringify(s)));
  copia.dia++;
  assert.equal(copia.ofrecerVisitante07(), null);
});
