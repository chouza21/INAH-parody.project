import test from 'node:test';
import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';
import * as T from 'three';
import { partida } from './src/estado.mjs';
import * as confrontacion from './src/confrontacion09.mjs';
import { disparar } from './src/persecucion061.mjs';

// Aislar el renderizador; acecho, detección, retirada y guardado son los reales.
const hooks = registerHooks({ resolve(spec, ctx, next) {
  const mock = {
    './taller.js': 'export const scene = new T.Scene(), tag = () => {}, box = () => {};',
    './figuras.js': 'export const figuraAcecho = () => ({ root: new T.Mesh(new T.PlaneGeometry()), frente: new T.Vector3() });',
  }[spec];
  if (!mock || !ctx.parentURL?.endsWith('/src/acecho061.js')) return next(spec, ctx);
  return { shortCircuit: true, url: 'data:text/javascript,' + encodeURIComponent(`import * as T from ${JSON.stringify(import.meta.resolve('three'))}; ${mock}`) };
}});
const { acecho061 } = await import('./src/acecho061.js');
hooks.deregister();

const alta = () => .99;
const cargar = datos => partida(JSON.stringify(datos), alta);
const base = {
  dia: 9, noche: true, energia: 30, atendida: true, pendientes: [],
  vistos: { boletin: true, vigilia: true }, hellmari081: { primerDia: 5, puertaDia: 8 },
};

test('la nevera vaciada se anuncia al despertar esa misma mañana, incluso tras cargar', () => {
  const s = cargar({ ...base, casa: ['juan'], llegada: { juan: 4 } });
  assert.ok(s.dormir(() => 0.1));
  assert.deepEqual(s.latas, []);
  assert.equal(s.alcohol.dia, s.dia);
  assert.equal(cargar(s).avisoNevera09?.(), 'Alguien vació la nevera.');
  s.amanecer063(alta);
  assert.equal(s.avisoNevera09(), '');
});

function persecucion(t, { fase = 'paseo', refugio = true, debug = false, bloqueado = () => true } = {}) {
  const s = cargar({ ...base, casa: ['isma', 'switchboy'], naturaleza: { isma: 'impostor', switchboy: 'impostor' },
    llegada: { isma: 4, switchboy: 4 }, persecucion: { noche: base.dia,
      activa: { id: 'isma', x: 0, z: 0, t: 34, v: 7, fase, debug } } });
  const player = refugio ? { x: -3, z: -3 } : { x: 3, z: 3 };
  const cam = new T.PerspectiveCamera();
  const hud = { querySelector: () => ({}) };
  const original = globalThis.document;
  globalThis.document = { getElementById: () => hud };
  t.after(() => { globalThis.document = original; });
  const sound = { fx() {}, tema() {}, stopVoice() {} };
  const models = { place() {} };
  let guardado;
  const acecho = acecho061(s, player, cam, models, bloqueado, sound, () => {}, () => { guardado = cargar(s); });
  return { s, player, acecho, leer: () => guardado };
}

test('esconderse tras ser detectado registra al atacante exacto antes del guardado de retirada', t => {
  const { acecho, leer } = persecucion(t, { fase: 'seguir' });
  acecho.paso(2.49);
  assert.ok(acecho.actual());
  acecho.paso(0.02);
  const noche = leer();
  assert.equal(noche.persecucion.activa, null);
  assert.deepEqual(noche.confrontacion09, { isma: base.dia });
  assert.equal(noche.confrontacionPendiente09('isma'), 0);
  assert.ok(noche.dormir(alta));
  assert.equal(cargar(noche).confrontacionPendiente09('isma'), base.dia);
  assert.equal(noche.confrontacionPendiente09('switchboy'), 0);
});

test('si no se habla al día siguiente, la confrontación sigue disponible con la fecha correcta', () => {
  const s = cargar({ ...base, dia: 12, noche: false, energia: 100, casa: ['isma'],
    naturaleza: { isma: 'impostor' }, llegada: { isma: 4 }, confrontacion09: { isma: 9 } });
  const plan = confrontacion.planConfrontacion09(s, 'isma');
  assert.match(plan.inicio[0].text, /^La otra noche/);
});

for (const [nombre, opciones] of [
  ['una patrulla no llegó a detectar al jugador', {}],
  ['terminó una ronda sin persecución', { refugio: false }],
  ['se ejecutó una persecución de depuración', { fase: 'seguir', debug: true }],
]) test(`no hay confrontación si ${nombre}`, t => {
  const { acecho, leer } = persecucion(t, opciones);
  acecho.paso(2.6);
  assert.equal(acecho.actual(), null);
  assert.deepEqual(leer().confrontacion09, {});
});

test('no hay confrontación si el impostor alcanzó al jugador', t => {
  const { acecho, player, leer } = persecucion(t, { fase: 'seguir', bloqueado: () => false });
  player.x = 0;
  player.z = 0.1;
  acecho.paso(.01);
  assert.equal(leer().final, 'cinematica07');
  assert.deepEqual(leer().confrontacion09, {});
});

test('no hay confrontación si el jugador mató al impostor durante la persecución', t => {
  const { acecho, s } = persecucion(t, { fase: 'seguir' });
  s.revolver = true;
  s.persecucion.activa.lista = true;
  assert.ok(disparar(s, 'isma'));
  acecho.paso(3, alta);
  assert.deepEqual(cargar(s).confrontacion09, {});
});

test('una cinemática puede retirar al perseguidor caído sin registrar huida', t => {
  const { acecho, leer, s } = persecucion(t, { fase: 'seguir' });
  s.muerte('isma', 'levy09');
  assert.equal(typeof acecho.retirar, 'function');
  acecho.retirar();
  assert.equal(acecho.actual(), null);
  assert.equal(leer().estados.isma, 'muerto');
  assert.deepEqual(leer().confrontacion09, {});
});

for (const [etiqueta, estado] of [
  ['Ignorar y confiar', 'alojado'], ['Matar', 'muerto'], ['Expulsar', 'expulsado'],
]) test(`la decisión «${etiqueta}» solo se aplica al atacante y persiste`, () => {
  const s = cargar({ ...base, dia: 10, noche: false, energia: 100, casa: ['isma', 'switchboy'],
    naturaleza: { isma: 'impostor', switchboy: 'impostor' }, llegada: { isma: 4, switchboy: 4 },
    confrontacion09: { isma: 9 } });
  const plan = confrontacion.planConfrontacion09?.(s, 'isma');
  assert.ok(plan?.exclusivo);
  assert.equal(confrontacion.planConfrontacion09(s, 'switchboy'), null);
  assert.equal(confrontacion.planConfrontacion09(s, 'isma', true), null);
  assert.ok(plan.inicio.some(l => l.id === 'isma' && l.text.includes('?')));
  assert.ok(plan.inicio.some(l => l.id === 'relato'));
  assert.deepEqual(plan.opciones.map(([q]) => q), ['Ignorar y confiar', 'Matar', 'Expulsar']);
  const [, , , m] = plan.opciones.find(([q]) => q === etiqueta);
  assert.equal(m.fin(), true);
  assert.equal(m.fin(), false);
  const copia = cargar(s);
  assert.equal(copia.estados.isma, estado);
  assert.equal(copia.estados.switchboy, 'alojado');
  assert.equal(confrontacion.planConfrontacion09(copia, 'isma'), null);
  assert.equal(copia.muertes.length, estado === 'muerto' ? 1 : 0);
});
