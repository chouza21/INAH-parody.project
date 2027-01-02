import test from 'node:test';
import assert from 'node:assert/strict';
import { partida } from './src/estado.mjs';

const seed = { dia: 5, noche: false, energia: 0, vistos: { boletin: true, vigilia: true } };
const load = extra => partida(JSON.stringify({ ...seed, ...extra }), () => .99);
function encuentro(s) {
  s.anochecer(() => .99);
  assert.ok(s.pendientes.includes('vigia'));
  s.visita = 'vigia'; s.pendientes = [];
  assert.ok(s.resolverVisitante07());
}
function siguiente(s) {
  assert.ok(s.dormir(() => .99));
  s.dia = 8;
  s.anochecer(() => .99);
  s.visita = null; s.pendientes = []; s.atendida = true; s.tiempo = 20;
  assert.equal(s.ofrecerVisitante07(), 'hellmari');
  assert.ok(s.resolverVisitante07());
  assert.ok(s.dormir(() => .99));
  s.anochecer(() => .05);
}

test('la visita fija noche 5 desbloquea Hellmari desde la noche 9; la Vigía antigua no cuenta', () => {
  const legacy = load({ dia: 6, visitantes07: { vigiaConversaciones: 2 } });
  legacy.anochecer(() => 0);
  assert.equal(legacy.hellmari081.fase, 'inactiva');
  const s = load({ visitantes07: { vigiaConversaciones: 2 } });
  encuentro(s);
  assert.equal(s.hellmari081.primerDia, 5);
  assert.equal(s.hellmariAnochecer081(() => 0), false);
  siguiente(s);
  assert.equal(s.hellmari081.fase, 'aparecida');
  assert.equal(s.dia, 9);
});

test('la aparición en ventana impide dormir con energía cero incluso tras recargar', () => {
  const s = load(); encuentro(s); siguiente(s);
  const q = partida(JSON.stringify(s), () => .99);
  q.visita = null; q.pendientes = []; q.atendida = true; q.energia = 0;
  assert.match(q.hellmari081.sitio, /^ventana:/);
  assert.equal(q.dormir(), false);
  assert.equal(q.dia, 9);
  q.hellmariObservar081(.99, true, true);
  assert.equal(q.hellmariObservar081(.01, false, true), false);
  q.hellmariObservar081(1, true, false);
  assert.equal(q.hellmari081.listaParaIrse, false);
  q.hellmariObservar081(1, true, true);
  assert.equal(q.hellmariObservar081(.01, false, true), true);
  assert.ok(q.dormir(() => .99));
});

test('un guardado de la noche 5 sin la visita en cola no puede saltarse a Mari al dormir', () => {
  const s = load({ noche: true, pendientes: [], atendida: true });
  assert.equal(s.dormir(() => .99), false);
  assert.ok(s.pendientes.includes('vigia'));
  assert.equal(s.hellmari081.habilitada, false);
});

test('un desmayo no permite saltarse a Hellmari ni la visita fija de Mari', () => {
  const s = load(); encuentro(s); siguiente(s);
  const ventana = s.hellmari081.sitio;
  s.capitulo063.desmayo = s.dia;
  assert.ok(s.despertarSuelo063(() => .99));
  assert.equal(s.dia, 9);
  assert.equal(s.noche, true);
  assert.equal(s.capitulo063.desmayo, 0);
  assert.equal(s.hellmari081.sitio, ventana);
  assert.ok(s.hellmariBloqueaSueño081());
  for (const noche of [false, true]) {
    const q = load();
    if (noche) q.anochecer(() => .99);
    q.capitulo063.desmayo = 5;
    assert.ok(q.despertarSuelo063(() => .99));
    assert.equal(q.dia, 5);
    if (!noche) q.anochecer(() => .99);
    assert.ok(q.pendientes.includes('vigia'));
  }
});

test('una tirada por noche, 20 % exacto y los cinco lugares posibles', () => {
  for (const [i, lugar] of ['ventana:0','ventana:1','ventana:2','ventana:3','espejo'].entries()) {
    const s = load(); encuentro(s); siguiente(s); s.hellmari081.dia = 0;
    s.noche = true;
    const draw = [.199999, (i + .5) / 5, .5];
    assert.ok(s.hellmariAnochecer081(() => draw.shift()));
    assert.equal(s.hellmari081.sitio, lugar);
    assert.equal(s.hellmari081.restante, 120);
    assert.ok(s.hellmariAnochecer081(() => assert.fail('segunda tirada')));
  }
  const s = load(); encuentro(s); siguiente(s); s.hellmari081.dia = 0; s.noche = true;
  assert.equal(s.hellmariAnochecer081(() => .20), false);
  assert.equal(s.hellmariAnochecer081(() => assert.fail('segunda tirada')), false);
});

test('persecución y susto no letal, revólver conserva posesión solo esa noche', () => {
  const s = load(); encuentro(s); siguiente(s);
  s.hellmariTick081(s.hellmari081.restante);
  assert.equal(s.hellmari081.fase, 'persiguiendo');
  assert.ok(s.hellmariRecoger081());
  assert.ok(s.hellmariCarga081()); s.hellmariTick081(2);
  const municion = s.municion;
  assert.ok(s.hellmariDisparar081());
  assert.equal(s.municion, municion - 1);
  assert.equal(s.hellmari081.fase, 'persiguiendo');
  s.persecucion.activa = { id: 'astolfo' };
  assert.ok(s.hellmariCatch081(.2, true));
  assert.equal(s.persecucion.activa.id, 'astolfo');
  assert.equal(s.final, null);
  s.persecucion.activa = null;
  s.hellmariTick081(4.99);
  assert.ok(s.hellmariBloqueaSueño081());
  s.hellmariTick081(.02);
  assert.equal(s.hellmari081.fase, 'inactiva');
  s.anochecer(); assert.equal(s.revolver, true);
  s.noche = false; s.anochecer(() => .99); assert.equal(s.revolver, false);
});