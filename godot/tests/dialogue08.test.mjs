import assert from 'node:assert/strict';
import { test } from 'node:test';
import { partida } from '../../src/estado.mjs';
import { catalogoPrecios08 } from '../../src/precios08.mjs';
import { generarSocial, espontanea } from '../../src/relatos.js';
import { bancoViego08 } from '../../src/bancoViego08.mjs';
import { dialogueHost } from '../bridge/dialogue_host.mjs';

// Fixed RNG for the deterministic load and the Switchboy price catalogue.
Math.random = () => 0.99;
const fixed = () => 0.99;
const load = raw => partida(JSON.stringify(raw), fixed);
const advance = (host, view) => {
  for (let n = 0; view.pending && n < 200; n++) view = host.key('Enter');
  assert.equal(view.pending, false);
  return view;
};
const select = (host, view, label) => {
  const index = view.options.findIndex(option => option.label === label);
  assert.notEqual(index, -1, `${label} missing: ${JSON.stringify(view.options.map(o => o.label))}`);
  const selected = view.options.findIndex(option => option.selected);
  assert.notEqual(selected, -1);
  for (let n = selected; n !== index; n = (n + 1) % view.options.length) view = host.key('ArrowDown');
  assert.equal(view.options.find(option => option.selected).label, label);
  return host.key('Enter');
};

test('a multi-speaker social reply exposes speaker changes in view.social and clears on resolution', () => {
  const state = load({ dia: 9, casa: ['isma', 'maxim'],
    estados: { isma: 'alojado', maxim: 'alojado' }, llegada: { isma: 1, maxim: 1 },
    vistos: { boletin: true }, anomalias07: { dia: 9 } });
  generarSocial(state, () => 0);
  assert.ok(espontanea(state));
  const host = dialogueHost(state);
  let view = advance(host, host.open('resident', 'isma'));
  const label = view.options.map(option => option.label).find(text => text.startsWith('Escuchar a '));
  assert.ok(label, JSON.stringify(view.options.map(o => o.label)));
  view = select(host, view, label);
  assert.equal(view.open, true);
  assert.equal(view.mode, 'casa', 'social reply keeps the casa layout');
  assert.ok(view.social, 'view.social active while multi-speaker reply plays');
  assert.equal(typeof view.social.k, 'string');
  assert.ok(view.social.participantes.includes('maxim') && view.social.participantes.includes('isma'));
  assert.deepEqual(view.social.participantes, [...new Set(view.social.participantes)]);
  assert.equal(view.social.speaker, view.speaker);
  assert.equal(view.social.expresion, view.expresion);
  for (const key of ['k', 'participantes', 'lugar', 'encuadre', 'musica', 'speaker', 'expresion']) {
    assert.ok(Object.hasOwn(view.social, key), `social.${key}`);
  }
  const speakers = [view.social.speaker];
  while (view.pending) {
    view = host.key('Enter');
    if (view.social) {
      assert.equal(view.social.speaker, view.speaker);
      speakers.push(view.social.speaker);
    }
  }
  assert.ok(new Set(speakers.filter(Boolean)).size >= 2, `speaker changes: ${JSON.stringify(speakers)}`);
  assert.equal(view.open, true);
  assert.equal(view.social, null, 'social cleared when the reply sequence ends');
  assert.equal(view.musica, null);
  const closed = host.close();
  assert.equal(closed.open, false);
  assert.equal(closed.social, null);
  assert.equal(closed.musica, null);
  assert.equal(closed.expresion, null);
  assert.equal(closed.vozId, null);
});

test('listening to a social scene carries lugar and musica and close clears the social state', () => {
  const state = load({ dia: 8, casa: ['viego', 'pablo'], estados: { viego: 'alojado', pablo: 'alojado' },
    llegada: { viego: 6, pablo: 1 }, vistos: { boletin: true },
    viego08: { primera: 4, entrada: 6 }, anomalias07: { dia: 8 } });
  generarSocial(state, () => 0);
  const scene = espontanea(state);
  assert.equal(scene.k, 'VGPA03');
  const host = dialogueHost(state);
  let view = host.listen();
  assert.equal(view.open, true);
  assert.equal(view.mode, 'casa');
  assert.equal(view.id, scene.participantes[0]);
  assert.equal(view.musica, 'viego');
  assert.ok(view.social);
  assert.equal(view.social.k, 'VGPA03');
  assert.deepEqual(view.social.participantes, ['viego', 'pablo']);
  assert.equal(view.social.lugar, 'salon');
  assert.equal(view.social.encuadre, null);
  assert.equal(view.social.musica, 'viego');
  assert.equal(view.social.speaker, view.speaker);
  // Advance until a different speaker takes the page.
  const first = view.social.speaker;
  for (let n = 0; view.pending && view.social.speaker === first && n < 50; n++) view = host.key('Enter');
  assert.notEqual(view.social.speaker, first, 'social speaker follows the current line');
  assert.equal(view.social.speaker, view.speaker);
  const closed = host.close();
  assert.equal(closed.open, false);
  assert.equal(closed.social, null, 'closing while a social scene is active clears view.social');
  assert.equal(closed.musica, null, 'closing clears view.musica');
});

test('Viego dialogue exposes musica, line vozId and per-page expresion', () => {
  const viewed = Object.fromEntries(Object.keys(bancoViego08)
    .filter(k => /^(VG|VGB)\d\d$/.test(k) && !['VG37', 'VG29'].includes(k))
    .map(k => [k, true]));
  const state = load({ dia: 8, casa: ['viego'], estados: { viego: 'alojado' }, llegada: { viego: 6 },
    vistos: { ...viewed, boletin: true }, viego08: { primera: 4, entrada: 6, retratos: 7 },
    anomalias07: { dia: 8 } });
  const host = dialogueHost(state);
  let view = advance(host, host.open('resident', 'viego'));
  assert.equal(view.open, true);
  assert.equal(view.id, 'viego');
  assert.equal(view.musica, 'viego', 'default viego theme from plan.musica');
  // f.musica on a line overrides the plan theme until the sequence ends.
  view = select(host, view, 'CUÉNTAME ALGO MÁS');
  assert.equal(view.text, 'Echo de menos a Isolde.');
  assert.equal(view.musica, 'viegoRomantico');
  assert.equal(view.vozId, 'VG37.01');
  assert.equal(view.speaker, 'viego');
  view = host.key('Enter');
  assert.equal(view.vozId, 'VG37.02');
  view = advance(host, view);
  assert.equal(view.musica, 'viego', 'theme restores after the line sequence');
  // Per-page expression from bancoViego08 detalle.expresion.
  const jungle = view.options.find(option => option.label === 'Jungle Diff.');
  assert.ok(jungle);
  view = select(host, view, 'Jungle Diff.');
  assert.equal(view.text, 'Jungle Diff.');
  assert.equal(view.speaker, 'protagonista');
  assert.equal(view.vozId, 'VG29.01');
  assert.equal(view.expresion, 'viego5');
  assert.equal(view.musica, 'viego');
  view = host.key('Enter');
  assert.equal(view.speaker, 'viego');
  assert.equal(view.vozId, 'VG29.02');
  assert.equal(view.expresion, 'viego5');
  const closed = host.close();
  assert.equal(closed.musica, null);
  assert.equal(closed.expresion, null);
  assert.equal(closed.vozId, null);
});

test('Viego porch lines carry vozId and the viego theme', () => {
  const state = load({ dia: 5, noche: true, visita: 'viego', vistos: { boletin: true },
    anomalias07: { dia: 5, noche: 5 } });
  const host = dialogueHost(state);
  const view = host.open('door');
  assert.equal(view.open, true);
  assert.equal(view.mode, 'porche');
  assert.equal(view.id, 'viego');
  assert.equal(view.title, 'Viego');
  assert.equal(view.speaker, 'viego');
  assert.equal(view.vozId, 'VGPUERTA01.01');
  assert.equal(view.musica, 'viego');
  assert.equal(view.social, null);
  const closed = host.close();
  assert.equal(closed.open, false);
  assert.equal(closed.musica, null);
  assert.equal(closed.vozId, null);
});

test('arqueologo porch portrait returns the shared schema with key arqueologo', () => {
  const state = load({ dia: 7, noche: true, visita: 'arqueologo', vistos: { boletin: true },
    objetos: { restos: 'yo' }, anomalias07: { dia: 7, noche: 7 } });
  const host = dialogueHost(state);
  const view = host.open('door');
  assert.equal(view.open, true);
  assert.equal(view.mode, 'porche');
  assert.equal(view.id, 'arqueologo');
  assert.equal(view.title, 'Arqueólogo');
  assert.equal(view.text, '¡Buah, huelo el tesoro!');
  assert.deepEqual(view.portrait, { id: 'arqueologo', key: 'arqueologo', special: false });
  assert.equal(view.musica, null);
  const closed = host.close();
  assert.equal(closed.portrait, null);
});

test('Switchboy negotiated offer appends the Oferta suffix to the channel', () => {
  const state = load({ dia: 10, casa: ['switchboy'], estados: { switchboy: 'alojado' }, llegada: { switchboy: 3 },
    dinero: 1000, vistos: { boletin: true },
    cafe08: { financiada: true, diaMax: 10, diaToma: 10, tomas: 6 }, anomalias07: { dia: 10 } });
  assert.equal(state.cafeina08(), 'maxima');
  const expected = catalogoPrecios08[Math.floor(0.99 * 500)].precio;
  const host = dialogueHost(state);
  let view = host.open('resident', 'switchboy');
  assert.equal(view.open, true);
  assert.equal(view.mode, 'casa');
  view = advance(host, view);
  assert.equal(view.channel, 'En casa   /   Día 10', 'ocultarPrecioBase hides the base price');
  view = select(host, view, 'Negociar el precio de la Nintendo Switch');
  assert.equal(view.open, true);
  assert.equal(view.channel, `En casa   /   Día 10   ·   Oferta $${expected}`);
  view = advance(host, view);
  assert.ok(view.options.some(option => option.label === `Comprar Nintendo Switch · $${expected}`));
  const closed = host.close();
  assert.equal(closed.open, false);
  assert.equal(closed.channel, '');
});

test('funded cafe adds the capuchino pack line and phone option', () => {
  const state = load({ dia: 3, dinero: 10, cafe08: { financiada: true },
    vistos: { boletin: true }, anomalias07: { dia: 3 } });
  assert.deepEqual(state.capuchinos, [0, 1]);
  const host = dialogueHost(state);
  let view = host.open('phone');
  assert.equal(view.open, true);
  assert.equal(view.title, 'Reparto a domicilio');
  assert.match(view.text, /Capuchinos: 2 · Pack de 3 por \$5\./);
  assert.ok(view.options.some(option => option.label === 'Pedir 3 capuchinos por $5'));
  view = select(host, view, 'Pedir 3 capuchinos por $5');
  assert.equal(view.save, true);
  assert.equal(view.open, true);
  assert.equal(state.dinero, 5);
  assert.equal(state.cafe08.pedido, 4);
  assert.match(view.text, /Capuchinos: 2 · Pack de 3 por \$5\. Pedido en camino\./);
  assert(!view.options.some(option => option.label === 'Pedir 3 capuchinos por $5'));
  assert.equal(host.close().open, false);

  const unfunded = load({ dia: 3, dinero: 10, cafe08: { financiada: false },
    vistos: { boletin: true }, anomalias07: { dia: 3 } });
  const plain = dialogueHost(unfunded).open('phone');
  assert.doesNotMatch(plain.text, /Capuchinos/);
  assert(!plain.options.some(option => option.label.includes('capuchinos')));
});
