import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { createInterface } from 'node:readline';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { partida, reglas } from '../../src/estado.mjs';
import { banco } from '../../src/archivo.js';
import { noticias062 } from '../../src/historia062.js';
import { objetos } from '../../src/economia.js';
import { frases } from '../../src/frases.mjs';
import { guion } from '../../src/guion.js';
import { elegir, personas } from '../../src/dialogos.js';
import { puerta06 } from '../../src/puerta06.js';
import { misionesObra07 } from '../../src/obra07.mjs';

const worker = fileURLToPath(new URL('../bridge/engine.mjs', import.meta.url));
// Fix only the test RNG, including original modules that call Math.random directly.
Math.random = () => 0.99;
const fixedRandom = 'data:text/javascript,Math.random%20%3D%20()%20%3D%3E%200.99';
const snapshot = s => JSON.parse(JSON.stringify(s));

async function run(check) {
  const child = spawn(process.execPath, ['--import', fixedRandom, worker], { stdio: ['pipe', 'pipe', 'pipe'] });
  let errors = '';
  child.stderr.setEncoding('utf8').on('data', chunk => errors += chunk);
  const closed = once(child, 'close');
  const lines = createInterface({ input: child.stdout })[Symbol.asyncIterator]();
  const raw = async line => {
    child.stdin.write(`${line}\n`);
    const reply = await lines.next();
    assert.equal(reply.done, false, `Worker closed without a reply: ${errors}`);
    const value = JSON.parse(reply.value);
    assert.deepEqual(Object.keys(value).sort(), ['ok', 'result', 'state']);
    assert.equal(typeof value.ok, 'boolean');
    assert.equal(Object.getPrototypeOf(value.state), Object.prototype);
    return value;
  };
  try {
    await check((op, args = {}) => raw(JSON.stringify({ op, args })), raw);
  } finally {
    child.stdin.end();
    const [exit] = await closed;
    if (exit !== 0 && !errors) assert.fail(`Worker exited with ${exit}`);
  }
}

const expect = (reply, s, result) => assert.deepEqual(reply, { ok: true, state: snapshot(s), result });

test('one worker matches direct partida across a complete first night and delivery', { timeout: 5000 }, () => run(async call => {
  const reset = await call('reset');
  assert.equal(reset.ok, true);
  const s = partida(JSON.stringify({ naturaleza: reset.state.naturaleza }));
  expect(reset, s, null);
  expect(await call('snapshot'), s, null);
  expect(await call('sleep'), s, s.dormir());
  expect(await call('order'), s, s.pedir());
  expect(await call('order'), s, s.pedir());
  expect(await call('order_ammo'), s, s.pedirMunicion());
  expect(await call('drink', { id: 0 }), s, s.beber(0));
  expect(await call('drink', { id: 0 }), s, s.beber(0));
  s.anochecer();
  expect(await call('night'), s, null);
  s.tick(reglas.espera);
  expect(await call('tick', { dt: reglas.espera }), s, null);
  const visitor = await call('visitor');
  assert.equal(visitor.result.id, 'juan');
  assert.deepEqual(visitor.result.pages, frases('juan', guion.juan ?? elegir(personas.juan.entrada)));
  assert.deepEqual(visitor.state, snapshot(s));
  expect(await call('visit', { accept: false }), s, s.resolver(false));
  s.tick(reglas.cansancio);
  expect(await call('tick', { dt: reglas.cansancio }), s, null);
  expect(await call('sleep'), s, s.dormir());
  assert.equal(s.dia, 2);
  assert.equal(s.pedido, 0);
  assert.equal(s.pedidoMunicion, 0);
  assert.equal(s.latas.length, 11);
  assert.equal(s.municion, 4);
}));

test('bulletin only unlocks the original gate on acknowledgment, including the archive', { timeout: 5000 }, () => run(async call => {
  for (const dia of [3, 4]) {
    const save = snapshot(partida());
    Object.assign(save, { dia, noche: true, visita: 'gojo' });
    save.capitulo063.boletinAplazado = dia === 4;
    const s = partida(JSON.stringify(save));
    expect(await call('load', { state: save }), s, null);
    expect(await call('read_bulletin'), s, false);
    expect(await call('visit', { accept: false }), s, s.resolver(false));
    const opened = await call('bulletin');
    assert.equal(opened.result.requires_read, true);
    assert.equal(opened.result.emission, 3);
    assert.equal(opened.result.archive, dia === 4);
    assert.deepEqual(opened.result.pages, [...banco.boletin, ...noticias062]);
    assert.deepEqual(opened.state, snapshot(s));
    s.completar('boletin');
    expect(await call('read_bulletin'), s, true);
    expect(await call('read_bulletin'), s, false);
    expect(await call('visit', { accept: false }), s, s.resolver(false));
  }
}));

test('recover, tool orders, phone and inventory use original state and metadata', { timeout: 5000 }, () => run(async call => {
  const load = await call('load', { state: { dia: 2, dinero: 60, noche: true, pendientes: ['juan'],
    objetos: { colmillo: 'yo', carta: 'yo' }, capitulo063: { desmayo: 2 },
    obra07: { informadas: misionesObra07.length, propuesta: true } } });
  assert.equal(load.ok, true);
  const s = partida(JSON.stringify(load.state));
  assert.deepEqual((await call('inventory')).result.items.map(({ id, icon, name, description, recipient }) =>
    [id, [icon, name, description, recipient]]), [['carta', objetos.carta], ['colmillo', objetos.colmillo]]);
  assert.equal((await call('phone')).result.tools.status, s.estadoHerramientasObra07());
  expect(await call('order_tools'), s, s.pedirHerramientasObra07());
  // Recovered night/day is deterministic in this seed: no eligible alcohol target.
  expect(await call('recover'), s, s.despertarSuelo063());
  expect(await call('recover'), s, s.despertarSuelo063());
  expect(await call('order_tools'), s, s.pedirHerramientasObra07());
}));

test('special-door introduction comes from puerta06 without invoking onInicio on inspection', { timeout: 5000 }, () => run(async call => {
  const save = snapshot(partida());
  Object.assign(save, { noche: true, visita: 'plano' });
  const s = partida(JSON.stringify(save));
  expect(await call('load', { state: save }), s, null);
  const expected = puerta06(s, 'plano');
  const opened = await call('visitor');
  assert.equal(opened.result.exclusive, true);
  assert.deepEqual(opened.result.pages, expected.inicio);
  assert.deepEqual(opened.state, snapshot(s));
  expect(await call('visit', { accept: false }), s, s.resolver(false));
  assert.notEqual(s.objetos.plano, 'yo'); // The browser's separate intro callback is outside this API.
}));

test('malformed lines and arguments leave the running state unchanged', { timeout: 5000 }, () => run(async (call, raw) => {
  assert.equal((await call('order')).ok, true);
  const initial = (await call('snapshot')).state;
  for (const line of ['{', 'null', '[]', '{}', '{"op":"tick","args":{"dt":1e999}}']) {
    const reply = await raw(line);
    assert.equal(reply.ok, false);
    assert.deepEqual(reply.state, initial);
  }
  for (const [op, args] of [['__proto__', {}], ['muerte', {}], ['tick', { dt: -1 }],
    ['tick', { dt: '1' }], ['tick', { dt: 1, typo: true }], ['drink', { id: 0.5 }],
    ['visit', { accept: 1 }], ['order', []], ['load', { state: [] }],
    ['load', { state: { pendientes: 'x' } }], ['load', { state: { seis: { hechos: [] } } }],
    ['load', { state: { novedades062: { movidos: {} } } }]]) {
    const reply = await call(op, args);
    assert.equal(reply.ok, false, op);
    assert.deepEqual(reply.state, initial, op);
  }
  assert.deepEqual((await call('snapshot')).state, initial);
  const saved = await call('load', { state: { ...initial, vistos: Object.fromEntries(
    Array.from({ length: 10_000 }, (_, i) => [`test${i}`, true])) } });
  assert.equal(saved.ok, true);
  assert.equal(Object.keys(saved.state.vistos).length, 10_000);
  assert.deepEqual((await call('snapshot')).state, saved.state);
}));
