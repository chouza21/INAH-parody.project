import test from 'node:test';
import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';
import { componer } from './src/musica.js';

const hooks = registerHooks({ resolve(spec, ctx, next) {
  if (spec === './arquitectura.js') return { shortCircuit: true, url: 'data:text/javascript,export const tile=()=>true' };
  return next(spec, ctx);
} });
const { AudioCasa } = await import('./src/sonido.js');
hooks.deregister();
const hz = 22050;
const rms = data => Math.sqrt(data.reduce((s, x) => s + x * x, 0) / data.length);

test('la partitura oscura y la señal romántica son distinguibles y no saturan', () => {
  const oscuro = componer('viego');
  const romantico = componer('viegoRomantico');
  assert.ok(oscuro?.length >= 16 * hz);
  assert.ok(romantico?.length >= 3 * hz && romantico.length <= 8 * hz);
  for (const pcm of [oscuro, romantico]) {
    assert.ok(pcm instanceof Float32Array);
    assert.equal(pcm[0], 0);
    assert.equal(pcm.at(-1), 0);
    assert.ok(pcm.every(x => Number.isFinite(x) && Math.abs(x) < .85));
    assert.ok(rms(pcm) > .035);
  }
  assert.notDeepEqual(oscuro.slice(0, hz), romantico.slice(0, hz));
  assert.deepEqual(componer('viegoRomantico'), romantico);
});

function audio() {
  globalThis.window = { temasCasa: ['viego', 'viegoRomantico'], locuciones: {} };
  const a = new AudioCasa();
  const nodo = () => ({ connect(out) { this.out = out; return out; }, disconnect() { this.out = null; } });
  a.ctx = {
    currentTime: 3,
    createBuffer(ch, len, rate) { return { rate, len, copyToChannel() {} }; },
    createGain() {
      return { ...nodo(), gain: {
        value: 1, setValueAtTime(v) { this.value = v; },
        linearRampToValueAtTime(v) { this.value = v; }, cancelAndHoldAtTime() {},
      } };
    },
    createBufferSource() { return { ...nodo(), start(t) { this.inicio = t; }, stop(t) { this.fin = t; } }; },
    decodeAudioData(buf) { return buf; },
  };
  a.bus = nodo();
  a.cache = new Map();
  a.voiceMeter = nodo();
  return a;
}

test('la señal interrumpe el bucle, acaba una vez y no regresa si se cierra la escena', () => {
  const a = audio();
  a.tema('viego');
  const primero = a.loop.src;
  assert.equal(primero.loop, true);
  assert.equal(primero.buffer.rate, hz);
  assert.equal(a.loop.g.out, a.musicGain);
  assert.ok(a.loop.g.gain.value <= .3);
  assert.equal(a.pista, null);
  a.tema('viegoRomantico');
  const corto = a.loop.src;
  assert.equal(corto.loop, false);
  assert.equal(primero.fin, a.ctx.currentTime + .18);
  corto.onended();
  assert.equal(a.loop.src.buffer, primero.buffer);
  assert.equal(a.loop.src.loop, true);
  const segundo = a.loop.src;
  a.tema('viegoRomantico');
  assert.equal(a.loop.src, segundo);
  a.tema('viego');
  a.tema('viegoRomantico');
  const otro = a.loop.src;
  assert.equal(otro.buffer, corto.buffer);
  a.ajustes.musica.silencio = true;
  a.aplicar();
  assert.equal(a.musicGain.gain.value, 0);
  a.tema(null);
  otro.onended();
  assert.equal(a.loop, null);
});

test('identificador de locución estable tiene preferencia, sin mezclar voces por texto', async () => {
  const a = audio();
  const vozId = 'VG37.01';
  window.locuciones = { [vozId]: 'YQ==', 'Echo de menos a Isolde.': 'Yg==' };
  await a.speak('Echo de menos a Isolde.', 'viego', vozId);
  assert.equal(a.speaking?.key, vozId);
  delete window.locuciones[vozId];
  await a.speak('Echo de menos a Isolde.', 'viego', vozId);
  assert.equal(a.speaking, null);
  window.locuciones['viego|Echo de menos a Isolde.'] = 'YQ==';
  await a.speak('Echo de menos a Isolde.', 'viego', vozId);
  assert.equal(a.speaking?.key, 'viego|Echo de menos a Isolde.');
});
