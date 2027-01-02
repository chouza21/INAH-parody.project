import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { createInterface } from 'node:readline';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { personas } from '../../src/dialogos.js';
import { partida, reglas } from '../../src/estado.mjs';
import { frases } from '../../src/frases.mjs';
import { encuentro } from '../../src/encuentros.js';
import { plan06 } from '../../src/seis.js';
import { banco } from '../../src/archivo.js';
import { noticias062 } from '../../src/historia062.js';
import { espontanea, generarSocial } from '../../src/relatos.js';
import { reintento063 } from '../../src/capitulo063.mjs';
import { misionesObra07 } from '../../src/obra07.mjs';
import { banco06 } from '../../src/banco06.js';
import { puerta06 } from '../../src/puerta06.js';

const worker = fileURLToPath(new URL('../bridge/engine.mjs', import.meta.url));
const fixedRandom = 'data:text/javascript,Math.random%20%3D%20()%20%3D%3E%200.99';
const snapshot = s => JSON.parse(JSON.stringify(s));
Math.random = () => 0.99;

async function run(check) {
  const child = spawn(process.execPath, ['--import', fixedRandom, worker], { stdio: ['pipe', 'pipe', 'pipe'] });
  let errors = '';
  child.stderr.setEncoding('utf8').on('data', chunk => errors += chunk);
  const closed = once(child, 'close');
  const lines = createInterface({ input: child.stdout })[Symbol.asyncIterator]();
  async function send(op, args = {}) {
    child.stdin.write(`${JSON.stringify({ op, args })}\n`);
    const reply = await lines.next();
    assert.equal(reply.done, false, `Worker closed without a reply: ${errors}`);
    const value = JSON.parse(reply.value);
    assert.deepEqual(Object.keys(value).sort(), ['ok', 'result', 'state']);
    return value;
  }
  async function call(op, args) {
    const value = await send(op, args);
    assert.equal(value.ok, true, `${op}: ${JSON.stringify(value.result)}`);
    return value;
  }
  const key = code => call('dialogue_key', { code });
  async function read(current) {
    const pages = [];
    for (; current.result.pending && pages.length < 200; current = await key('Enter')) {
      assert.deepEqual(current.result.options, []);
      pages.push(current);
    }
    assert.equal(current.result.pending, false);
    return { current, pages };
  }
  async function select(current, label) {
    const i = current.result.options.findIndex(o => o.label === label);
    assert.notEqual(i, -1, `${label} missing: ${JSON.stringify(current.result.options)}`);
    const selected = current.result.options.findIndex(o => o.selected);
    assert.notEqual(selected, -1);
    for (let n = selected; n !== i; n = (n + 1) % current.result.options.length) {
      current = await key('ArrowDown');
    }
    assert.equal(current.result.options.find(o => o.selected)?.label, label);
    return key('Enter');
  }
  try {
    await check({ send, call, key, read, select, open: (channel, id) => call('dialogue_open', { channel, id }) });
  } finally {
    child.stdin.end();
    assert.deepEqual(await closed, [0, null], errors);
    assert.equal(errors, '');
  }
}

const cases = { timeout: 5000 };
test('Juan’s porch intro, original questions, navigation and acceptance drive partida', cases, () => run(async ({ call, key, read, select, open }) => {
  await call('night');
  const { state } = await call('tick', { dt: reglas.espera });
  assert.equal(state.visita, 'juan');
  const game = partida(JSON.stringify(state));
  const plan = plan06(game, 'juan', true, null) ?? plan06(game, 'juan', true, encuentro(game, 'juan', true));
  const intro = await open('door');
  assert.equal(intro.result.open, true);
  assert.equal(intro.result.mode, 'porche');
  assert.equal(intro.result.id, 'juan');
  assert.equal(intro.result.title, personas.juan.nombre);
  assert.equal(intro.result.channel, 'Mirilla   /   Noche 1');
  assert.deepEqual(await key('ArrowDown'), intro);
  assert.deepEqual(await key('Digit1'), intro);
  const { current: menu, pages } = await read(intro);
  assert.deepEqual(pages.map(({ result }) => [result.speaker, result.text]), frases('juan', plan.inicio).map(l => [l.id, l.text]));
  assert.deepEqual(menu.result.options.map(o => o.label), [...Object.keys(personas.juan.puerta), 'Dejar entrar', 'Negar la entrada', 'Irse']);
  assert.equal(menu.state.visita, 'juan');
  assert.deepEqual(menu.state.casa, []);
  assert.equal(menu.result.options.find(o => o.selected).label, '¿Quién eres?');
  assert.equal((await key('ArrowUp')).result.options.find(o => o.selected).label, 'Irse');
  assert.equal((await key('Digit2')).result.options.find(o => o.selected).label, '¿De dónde vienes?');
  const question = await key('NumpadEnter');
  const topic = 'tema:juan:puerta:¿De dónde vienes?';
  const expectedAnswer = frases('juan', personas.juan.puerta['¿De dónde vienes?']);
  assert.equal(question.result.text, expectedAnswer[0].text);
  assert.equal(question.state.vistos[topic], undefined);
  const { current: after, pages: answerPages } = await read(question);
  assert.deepEqual(answerPages.map(p => p.result.text), expectedAnswer.map(l => l.text));
  assert.equal(after.state.vistos[topic], true);
  assert.equal(after.result.save, true);
  assert.equal(after.result.options.find(o => o.label === '¿De dónde vienes?').color, 'gris');
  game.completar(topic);
  assert.equal(game.resolver(true), true);
  const resolved = await select(after, 'Dejar entrar');
  assert.equal(resolved.result.open, false);
  assert.equal(resolved.result.save, true);
  assert.deepEqual(resolved.state, snapshot(game));
}));

test('day 3 and the deferred archive require acknowledgment of every bulletin page', cases, () => run(async ({ call, key, read, open }) => {
  for (const dia of [3, 4]) {
    const seed = { dia, noche: true, visita: 'gojo', capitulo063: { boletinAplazado: dia === 4 } };
    const { state } = await call('load', { state: seed });
    const start = await open('bulletin', null);
    assert.equal(start.result.mode, 'tv');
    assert.match(start.result.channel, dia === 3 ? /LOCAL/ : /ARCHIVO/);
    const dismissed = await call('dialogue_close');
    assert.equal(dismissed.result.open, false);
    assert.deepEqual(dismissed.state, state);
    assert.equal((await key('Enter')).result.open, false);
    assert.equal((await open('door')).result.open, false);
    const reopened = await open('bulletin');
    assert.deepEqual(reopened, start);
    const { current, pages } = await read(reopened);
    const expected = [...banco.boletin, ...noticias062];
    assert.deepEqual(pages.map(p => [p.result.speaker, p.result.text]), expected.map(l => [l.id, l.text]));
    for (const [i, page] of pages.entries()) {
      assert.equal(page.state.vistos.boletin, undefined);
      assert.equal(page.result.save, false);
      assert.equal(page.result.hint, `${i + 1} / ${expected.length}    ·    Enter   Continuar`);
    }
    assert.equal(current.state.vistos.boletin, true);
    assert.equal(current.result.save, true);
    assert.deepEqual(current.result.options.map(o => o.label), ['Irse']);
    assert.equal((await key('Enter')).result.open, false);
    assert.equal((await open('door')).result.open, true);
  }
}));

test('listening consumes the original next queued social only after confirmation', cases, () => run(async ({ call, key, read }) => {
  const listen = () => call('dialogue_listen');
  assert.equal((await listen()).result.open, false);
  const casa = ['juan', 'pablo', 'maxim', 'isma', 'gabri', 'astolfo'];
  const game = partida(JSON.stringify({ dia: 9, casa, vistos: { boletin: true },
    estados: Object.fromEntries(casa.map(id => [id, 'alojado'])), llegada: Object.fromEntries(casa.map(id => [id, 1])) }));
  generarSocial(game, () => 0);
  const scene = espontanea(game);
  assert.ok(scene);
  await call('load', { state: snapshot(game) });
  const entry = await listen();
  assert.equal(entry.result.id, scene.participantes[0]);
  assert.equal(entry.result.mode, 'casa');
  assert.deepEqual(await listen(), entry);
  const { current, pages } = await read(entry);
  assert.deepEqual(pages.map(p => p.result.text), frases(scene.participantes[0], scene.lineas).map(l => l.text));
  assert(pages.every(p => !p.state.vistos[scene.k]));
  game.completar(scene.k);
  assert.deepEqual(current.state, snapshot(game));
  assert.equal(current.result.save, true);
  assert.equal((await key('Enter')).result.open, false);
  assert.equal((await call('snapshot')).state.social?.k, espontanea(game)?.k);
}));

test('resident menus preserve the card handoff, discounted purchase and inventory', cases, () => run(async ({ call, key, open, read, select }) => {
  const { state } = await call('load', { state: { dia: 4, casa: ['switchboy'], estados: { switchboy: 'alojado' },
    llegada: { switchboy: 3 }, objetos: { carta: 'yo' }, dinero: 250, vistos: { boletin: true } } });
  const greeting = await open('resident', 'switchboy');
  assert.equal(greeting.result.mode, 'casa');
  assert.equal(greeting.state.veces.switchboy, 1);
  const { current: offer, pages: intro } = await read(greeting);
  assert.deepEqual(intro.map(page => page.result.text), banco06['7'].map(l => l.text));
  assert.equal(offer.result.save, true);
  assert.deepEqual(offer.result.options.map(o => o.label), ['Entregar la carta', 'Conservar la carta', 'Irse']);
  const exchange = await select(offer, 'Entregar la carta');
  const { current: discount, pages: exchangePages } = await read(exchange);
  assert(exchangePages.length > 0);
  assert(exchangePages.every(page => page.state.objetos.carta === 'yo' && page.state.precio === 250));
  assert.equal(discount.result.save, true);
  assert.equal(discount.state.objetos.carta, 'switchboy');
  assert.equal(discount.state.precio, 200);
  const purchaseOption = discount.result.options.find(o => o.label === 'Comprar Nintendo Switch · $200');
  assert.equal(purchaseOption.important, true);
  assert.equal(purchaseOption.color, 'amarillo');
  assert.equal(purchaseOption.number, 1);
  assert(discount.result.options.some(o => o.more && o.number === null));
  const purchase = await select(discount, purchaseOption.label);
  const { current: sold, pages: purchasePages } = await read(purchase);
  assert(purchasePages.length > 0);
  assert(purchasePages.every(page => page.state.dinero === 250 && page.state.objetos.switch === 'switchboy'));
  assert.equal(sold.result.save, true);
  assert(!sold.result.options.some(o => o.label.startsWith('Comprar')));
  assert.equal(sold.state.veces.switchboy, 1);
  const game = partida(JSON.stringify(state));
  assert(game.entregar('carta'));
  assert(game.comprar());
  assert.deepEqual(sold.state.objetos, snapshot(game.objetos));
  assert.equal(sold.state.dinero, game.dinero);
  assert.equal((await select(sold, 'Irse')).result.open, false);
  const inventory = await open('inventory');
  assert.match(inventory.result.text, /Nintendo Switch\nLa consola de Switchboy/);
  assert.doesNotMatch(inventory.result.text, /Leafeon/);
  assert.equal((await key('Enter')).result.open, false);
}));

test('phone choices save each order and original overnight rules deliver them', cases, () => run(async ({ call, open, key, read, select }) => {
  const { state } = await call('load', { state: { dinero: 60, obra07: { informadas: misionesObra07.length, propuesta: true } } });
  const game = partida(JSON.stringify(state));
  let current = await open('phone');
  assert.equal(current.result.title, 'Reparto a domicilio');
  for (const [label, order, message] of [
    ['Pedir 6 cervezas por $2', () => game.pedir(), /Cerveza en camino/],
    ['Pedir 2 balas por $12', () => game.pedirMunicion(), /Munición en camino/],
    ['Herramientas de construcción por $35', () => game.pedirHerramientasObra07(), /Herramientas en camino/],
  ]) {
    current = await select(current, label);
    assert(order());
    assert.equal(current.result.open, true);
    assert.equal(current.result.save, true);
    assert.match(current.result.text, message);
    assert(!current.result.options.some(o => o.label === label));
    assert.deepEqual(current.state, snapshot(game));
  }
  assert.deepEqual(current.result.options.map(o => o.label), ['Irse']);
  assert.equal((await key('Enter')).result.open, false);
  await call('night');
  game.anochecer();
  await call('tick', { dt: reglas.espera });
  game.tick(reglas.espera);
  const { current: menu } = await read(await open('door'));
  const refused = await select(menu, 'Negar la entrada');
  assert(game.resolver(false));
  assert.equal(refused.result.open, false);
  assert.deepEqual(refused.state, snapshot(game));
  await call('tick', { dt: reglas.cansancio });
  game.tick(reglas.cansancio);
  const slept = await call('sleep');
  assert.equal(game.dormir(), true);
  assert.equal(slept.result, true);
  assert.deepEqual(slept.state, snapshot(game));
  assert.equal(slept.state.latas.length, state.latas.length + 6);
  assert.equal(slept.state.municion, state.municion + 2);
  assert.match((await open('phone')).result.text, /Herramientas recibidas/);
}));

test('exclusive Plano intro runs the original onInicio callback after the last page', cases, () => run(async ({ call, open, read, key }) => {
  const { state } = await call('load', { state: { dia: 9, noche: true, visita: 'plano', vistos: { boletin: true } } });
  const game = partida(JSON.stringify(state));
  const plan = puerta06(game, 'plano');
  const { current, pages } = await read(await open('door'));
  assert.deepEqual(pages.map(p => [p.result.speaker, p.result.text]), plan.inicio.map(l => [l.id, l.text]));
  assert(pages.every(p => p.state.objetos.plano !== 'yo' && !p.result.save));
  assert.deepEqual(current.result.options.map(o => o.label), ['Irse']);
  assert.equal(current.state.objetos.plano, 'yo');
  assert.equal(current.result.save, true);
  const left = await key('Enter');
  assert.equal(left.result.open, false);
  assert.equal(left.state.visita, null);
}));

test('later Doppelgänger branch switches to resident dialogue and unlocks the accusation', cases, () => run(async ({ call, open, read, select, key }) => {
  await call('load', { state: { dia: 10, noche: true, visita: 'doble', casa: ['juan'], estados: { juan: 'alojado' },
    llegada: { juan: 1 }, vistos: { boletin: true } } });
  const { current: porch } = await read(await open('door'));
  assert.deepEqual(porch.result.options.map(o => o.label), ['¿Quién eres?', 'Ya tengo a un Juan dentro de mi casa.', 'Dejar entrar', 'Negar la entrada e irse']);
  const entered = await select(porch, 'Dejar entrar');
  assert.equal(entered.result.mode, 'casa');
  assert.equal(entered.result.id, 'juan');
  assert.equal(entered.state.seis.doble, 'dentro');
  assert.equal(entered.result.save, true);
  const accusation = 'Tus respuestas no cuadran. Tú no eres Juan.';
  let { current } = await read(entered);
  const questions = ['¿De dónde eres?', '¿Qué ocurrió cuando saliste al bosque?', '¿Qué ocurrió con el colmillo?'];
  assert.deepEqual(current.result.options.map(o => o.label), questions);
  for (const [i, label] of questions.entries()) {
    assert(!current.result.options.some(o => o.label === accusation));
    const answer = await read(await select(current, label));
    assert(answer.pages.some(p => p.result.title === personas.doble.nombre && p.result.speaker === 'juan'));
    assert.equal(answer.current.state.vistos[['origenDoble', 'bosqueDoble', 'colmilloDoble'][i]], true);
    current = answer.current;
  }
  const { current: dismissal } = await read(await select(current, accusation));
  assert.equal(dismissal.state.seis.doble, 'despedido');
  const left = await key('Enter');
  assert.equal(left.result.open, false);
  assert.equal(left.state.visita, null);
  assert.equal(left.state.seis.doble, 'confrontado');
}));

test('strict dialogue arguments reject malformed requests without changing the open sequence', cases, () => run(async ({ send, call, open, key }) => {
  const { state } = await call('load', { state: { dia: 5, casa: ['juan'], estados: { juan: 'inconsciente' } } });
  const unavailable = await open('resident', 'juan');
  assert.equal(unavailable.result.open, false);
  assert.deepEqual(unavailable.state, state);
  const bulletin = await open('bulletin');
  for (const [op, args] of [
    ['dialogue_open', {}], ['dialogue_open', { channel: 'unknown' }], ['dialogue_open', { channel: 'door', id: 'juan' }],
    ['dialogue_open', { channel: 'resident' }], ['dialogue_open', { channel: 'resident', id: null }],
    ['dialogue_open', { channel: 'resident', id: '__proto__' }], ['dialogue_open', { channel: 'inventory', x: 1 }],
    ['dialogue_key', {}], ['dialogue_key', { code: 1 }], ['dialogue_close', { code: 'Enter' }],
  ]) {
    const rejection = await send(op, args);
    assert.equal(rejection.ok, false);
    assert.equal(rejection.result.code, 'invalid_args');
    assert.deepEqual(rejection.state, bulletin.state);
  }
  assert.deepEqual(await open('phone'), bulletin);
  assert.deepEqual(await key('KeyE'), bulletin);
  await call('reset');
  assert.equal((await key('Enter')).result.open, false);
  assert.equal((await open('phone')).result.title, 'Reparto a domicilio');
}));

test('headless inventory preserves the original investigation camera text', cases, () => run(async ({ call, open }) => {
  await call('load', { state: { dia: 13, investigacion07: { camara: 'modificada', notas: true } } });
  const { result } = await open('inventory');
  assert.match(result.text, /Cámara modificada · F para fotografiar · G para ver fotos · 0\/3 evidencias/);
  assert.match(result.text, /Notas de Pablo · Escritorio del dormitorio principal/);
}));

test('clear_floor finishes the original floor wake without other state changes', cases, () => run(async ({ call }) => {
  await call('load', { state: { dia: 2, noche: true, capitulo063: { desmayo: 2 } } });
  const woke = await call('recover');
  assert.equal(woke.result, true);
  assert.equal(woke.state.capitulo063.suelo, woke.state.dia);
  const expected = structuredClone(woke.state);
  expected.capitulo063.suelo = 0;
  assert.deepEqual((await call('clear_floor')).state, expected);
  assert.deepEqual((await call('clear_floor')).state, expected);
}));

test('retry_day restores a matching checkpoint or applies the original retry fallback', cases, () => run(async ({ call, key, open }) => {
  for (const kind of ['matching', 'different-day', 'no-checkpoint']) {
    const checkpoint = kind === 'no-checkpoint' ? null : snapshot(partida(JSON.stringify({ dia: kind === 'matching' ? 8 : 7, dinero: 30 })));
    const { state } = await call('load', { state: { dia: 8, noche: true, final: 'fin', dinero: 13, visita: 'gojo',
      vistos: { boletin: true }, capitulo063: { suelo: 8, desmayo: 8, muerte: 'intoxicacion', bebidas: 6 } } });
    assert.equal((await open('bulletin')).result.open, true);
    const expected = partida(JSON.stringify(reintento063(state, checkpoint)));
    const retried = await call('retry_day', { checkpoint });
    assert.deepEqual(retried.state, snapshot(expected));
    assert.equal(retried.state.final, null);
    assert.equal((await key('Enter')).result.open, false);
  }
}));
