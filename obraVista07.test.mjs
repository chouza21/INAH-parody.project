import assert from 'node:assert/strict';
import { test } from 'node:test';
import * as T from 'three';
import { extensionObra07 } from './src/obra07.mjs';

// Solo se omite el pintado de texturas; mallas, jerarquías, colisiones y rayos son reales.
const noop = () => {};
const ctx = new Proxy(
  {
    createLinearGradient: () => ({ addColorStop: noop }),
    getImageData: (x, y, w, h) => ({ data: new Uint8ClampedArray(w * h * 4) }),
  },
  { get: (t, k) => t[k] ?? noop },
);
globalThis.document = { createElement: () => ({ getContext: () => ctx }) };
const { scene, tag, actions, mueblesMovibles: mm, block, batch } = await import('./src/taller.js');
const { house } = await import('./src/arquitectura.js');
const { living, kitchen, bedrooms, bath } = await import('./src/muebles.js');
const { television } = await import('./src/tele.js');
const { obraVista07, fridge } = await import('./src/obraVista07.js');
const player = { x: 0, z: 0 },
  state = {
    ...extensionObra07(),
    novedades062: { movidos: [] },
    latas: [0, 3],
    dia: 7,
    apto: (id) => id === 'isma',
  };
let menu,
  mensaje,
  noticias = 0,
  colocaciones = 0;
const talk = {
  panel07: (canal, nombre, texto, items) => {
    menu = items;
  },
  cerrar() {
    menu = null;
  },
};
const models = {
  place() {
    colocaciones++;
  },
  hits: () => false,
};
const renderer = { shadowMap: {} };
house();
living();
kitchen();
bath();
bedrooms();
const tv = television();
tag(
  tv.mesh,
  () => 'Noticias',
  () => noticias++,
);
const door = fridge(state, noop, noop, noop);
const obra = obraVista07({
  state,
  player,
  door,
  talk,
  models,
  renderer,
  sound: { fx: noop },
  notice: (m) => (mensaje = m),
  save: noop,
});
batch();
scene.updateMatrixWorld(true);
const mundo = (m) => m.getWorldPosition(new T.Vector3());
const cerca = (a, b) => assert.ok(Math.abs(a - b) < 1e-8, `${a} ≠ ${b}`);
const abrir = (m) => actions.get(m).act();
const confirmar = () => menu[0][1]();

test('el primer impacto del rayo desde una posición libre a menos de 2,14 m permite cada encargo', () => {
  const ray = new T.Raycaster();
  ray.far = 2.14;
  ray.firstHitOnly = true;
  for (const [i, [x, z, mueble]] of [
    [3.9, 4.6, mm.mesaCocina],
    [3.5, 5.4, mm.silla],
    [3.1, 2.7, mm.nevera],
    [-4.45, 2.4, mm.sofa],
    [0, -0.65, mm.cuadroPasillo],
    [-2.8, 1.65, mm.televisor],
  ].entries()) {
    const origen = new T.Vector3(x, 1.58, z);
    assert.ok(!block(x, z) && !door.hits(x, z), `origen ${i}`);
    state.obra07.informadas = i;
    state.obra07.aceptada = true;
    const instr = state.misionObra07().instruccion;
    assert.ok(
      mueble.piezas.some((m) => {
        ray.set(origen, mundo(m).sub(origen).normalize());
        const hit = ray.intersectObjects(scene.children, true)[0];
        return actions.get(hit?.object)?.label() === instr;
      }),
      instr,
    );
  }
  state.obra07.informadas = 0;
  state.obra07.aceptada = false;
});

test('la escena confirma con menú, rechaza choques, conserva latas y respeta las acciones anteriores', () => {
  const mesa = mm.mesaCocina.piezas[0];
  assert.ok(!actions.get(mesa)?.label());
  state.aceptarObra07('mesa');
  abrir(mesa);
  assert.match(menu[0][0], /2 cm/);
  assert.equal(state.obra07.movida, false);
  Object.assign(player, { x: 3.58, z: 4.65 });
  assert.equal(block(player.x, player.z), false);
  confirmar();
  assert.equal(state.obra07.movida, false);
  assert.match(mensaje, /poco/);
  player.x = 4;
  abrir(mesa);
  confirmar();
  assert.equal(block(3.58, 4.65), true);
  cerca(mundo(mesa).x, 2.62);
  assert.equal(state.informarObra07('mesa'), true);
  const lata = door.stock.get(3)[0],
    inicio = mundo(lata);
  for (const [id, pieza] of [
    ['silla', mm.silla],
    ['nevera', mm.nevera],
    ['sofa', mm.sofa],
    ['cuadro', mm.cuadroPasillo],
    ['tele', mm.televisor],
  ]) {
    assert.equal(state.aceptarObra07(id), true);
    const m = id === 'tele' ? tv.mesh : pieza.piezas[0];
    abrir(m);
    assert.match(menu[0][0], /Confirmar/);
    confirmar();
    assert.equal(state.informarObra07(id), true);
    obra.actualizar();
  }
  cerca(mundo(lata).x, inicio.x + 0.04);
  assert.deepEqual(state.latas, [0, 3]);
  state.latas.push(4);
  door.sync();
  cerca(mundo(door.stock.get(4)[0]).x, 2.79 + 4 * 0.136 + 0.04);
  assert.equal(door.hits(3.97, 1.885), true);
  assert.equal(door.hits(2.33, 1.885), false);
  abrir(mm.nevera.piezas[0]);
  door.update(1, 0, 0);
  cerca(door.angle, 1.64);
  cerca(mm.sofa.grupo.rotation.y, -Math.PI / 90);
  cerca(mm.cuadroPasillo.grupo.position.y, 0.01);
  cerca(mundo(tv.mesh).x, -2.181);
  abrir(tv.mesh);
  assert.equal(noticias, 1);
  Object.assign(state.novedades062, { tele: 11, roturaOida: true });
  mm.televisor.mover(0.17, 0.13);
  obra.tick(0.1);
  cerca(mundo(tv.mesh).x, -2.011);
  assert.ok(colocaciones >= 2);
  assert.equal(obra.preparativos.parent, null);
  assert.equal(block(0.78, -4.97), false);
  state.obra07.entregadas = 7;
  obra.actualizar();
  assert.equal(obra.preparativos.parent, scene);
  assert.equal(block(0.78, -4.97), true);
  abrir(obra.preparativos.children[0]);
  assert.ok(menu);
});

test('la obra no abre salidas ni crea zonas inaccesibles en la retícula de 10 cm', () => {
  if (door.angle) {
    abrir(mm.nevera.piezas[0]);
    door.update(1, 0, 0);
  }
  const vistos = new Set(),
    cola = [[-25, -35]];
  const ocupado = (x, z) => block(x / 10, z / 10) || door.hits(x / 10, z / 10);
  for (const [x, z] of cola) {
    const k = x + ',' + z;
    if (vistos.has(k) || ocupado(x, z)) continue;
    assert.ok(Math.max(Math.abs(x), Math.abs(z)) < 60);
    vistos.add(k);
    cola.push([x + 1, z], [x - 1, z], [x, z + 1], [x, z - 1]);
  }
  const perdidos = [];
  for (let i = -60; i <= 60; i++)
    for (let j = -60; j <= 60; j++)
      if (!ocupado(i, j) && !vistos.has(i + ',' + j)) perdidos.push([i, j]);
  assert.deepEqual(perdidos, []);
});

test('la transformación de cada pose de la ficha coincide con la matriz real del asiento', async () => {
  globalThis.window = { recortes: {} };
  const { fichas } = await import('./src/figuras.js');
  const { transformarOcupanteObra07, transformacionMuebleObra07 } = await import('./src/obra07.mjs');
  for (const antiguas of [[], [2]]) {
    const s = { ...extensionObra07({ obra07: { informadas: 6 } }), novedades062: { movidos: antiguas } };
    for (const [id, pos] of [
      ['juan', 'sofa'],
      ['juan', 'compartido'],
      ['maxim', 'calvo'],
      ['switchboy', 'extremo'],
      ['switchboy', 'centro'],
      ['isma', 'tercero'],
      ['pablo', 'movil'],
      ['gabri', 'movil'],
    ]) {
      const nombre = pos === 'movil' ? 'silla' : 'sofa';
      const asiento = mm[nombre];
      asiento.mover(...transformacionMuebleObra07(s, nombre));
      const cfg = fichas[id].poses[pos];
      const actual = transformarOcupanteObra07(s, id, pos, cfg.base, cfg.yaw);
      const esperado = new T.Vector3(...cfg.base).applyMatrix4(asiento.grupo.matrixWorld);
      cerca(esperado.distanceTo(new T.Vector3(...actual.base)), 0);
      cerca(actual.yaw, cfg.yaw + asiento.grupo.rotation.y);
    }
  }
});