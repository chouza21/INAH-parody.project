import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { spritePuerta07, auraPersecucion07, posePabloAislado07 } from './src/sprites07.mjs';

test('la vuelta del trabajo no usa el sprite de obra ni cambia a un Gabri normal', () => {
  assert.equal(spritePuerta07('gabri', {seis:{trabajo:6}}), 'gabriVuelta07');
  assert.equal(spritePuerta07('gabri', {seis:{trabajo:6,despido:6}}), undefined);
  assert.equal(spritePuerta07('gabri', {seis:{trabajo:6}}, 'pena'), 'pena');
});
test('Isma sonríe en su réplica de la mirilla sin sustituir el retrato inicial', () => {
  assert.equal(spritePuerta07('isma', {}, undefined, true), 'ismaSonrisa07');
  assert.equal(spritePuerta07('isma', {}), undefined);
  assert.equal(spritePuerta07('switchboy', {}), undefined);
});
test('el aura de Switchboy se reserva al perseguidor activo, no al cadáver', () => {
  assert.equal(auraPersecucion07('switchboy', false)?.[0], 'switchAura');
  assert.equal(auraPersecucion07('switchboy', true), undefined);
  assert.equal(auraPersecucion07('astolfo', false), undefined);
});
test('los recortes nuevos se cargan desde el HTML local y no reemplazan otros retratos', async () => {
  const html = await readFile(new URL('./index.html',import.meta.url), 'utf8');
  globalThis.window = {};
  const bancos = [...html.matchAll(/<script src="(local-media\/(?:sprites|nuevos|pablo|seis|sprites07)\.js)"><\/script>/g)].map(([,s]) => s);
  assert.ok(bancos.includes('local-media/sprites07.js'));
  assert.ok(bancos.indexOf('local-media/seis.js') < bancos.indexOf('local-media/sprites07.js'));
  for(const src of bancos) await import('./'+src);
  const {recortes} = window;
  assert.ok(recortes.pablo && recortes.gabri && recortes.isma && recortes.switchboy);
  for(const key of ['cascosCompleto07','gabriVuelta07','ismaSonrisa07',posePabloAislado07.map]) {
    assert.ok(recortes[key]?.startsWith('data:image/webp;base64,'), key);
    const raw=Buffer.from(recortes[key].split(',')[1],'base64');
    assert.equal(raw.subarray(8,12).toString(),'WEBP',key);
  }
});
