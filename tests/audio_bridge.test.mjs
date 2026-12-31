import assert from 'node:assert/strict';
import { readFileSync, writeFileSync } from 'node:fs';
import { registerHooks } from 'node:module';
import test from 'node:test';
import vm from 'node:vm';
import { installAudio, drainAudio } from '../runtime/audio_bridge.mjs';

// As in the original audio tests, isolate only geometry from actual AudioCasa.
const hooks = registerHooks({ resolve(specifier, context, next) {
  if (specifier === './arquitectura.js') return { shortCircuit: true, url: 'data:text/javascript,export const tile=()=>true' };
  return next(specifier, context);
} });
const { AudioCasa } = await import('../runtime/src/sonido.js');
hooks.deregister();

const runtime = new URL('../runtime/', import.meta.url);
const window = {};
const sandbox = vm.createContext({ window });
for (const [, file] of readFileSync(new URL('index.html', runtime), 'utf8').matchAll(/<script src="local-media\/(.*?)">/g)) {
  vm.runInContext(readFileSync(new URL(`local-media/${file}`, runtime), 'utf8'), sandbox);
}
globalThis.window = window;
installAudio(AudioCasa);
installAudio(AudioCasa);

function decode(sound) {
  const snapshot = drainAudio(sound);
  assert.deepEqual(JSON.parse(JSON.stringify(snapshot)), snapshot);
  return snapshot;
}

test('original door scheduling and ambient attenuation cross the bridge', () => {
  const sound = new AudioCasa();
  assert.deepEqual(decode(sound), { track: null, musicGain: .24, voiceGain: 1, running: false, events: [] });
  sound.start();
  sound.update(.01, 3.1, 1.6, false, 0);
  sound.llamar();
  const packet = decode(sound);
  assert.equal(packet.running, true);
  const ambient = packet.events.find(e => e.kind === 'ambient');
  assert.equal(ambient.hum, .072);
  assert.equal(ambient.distance, 1 / (1 + .095 * Math.hypot(3.1, 4.2)));
  const knocks = packet.events.filter(e => e.tag === 'knock');
  assert.deepEqual(knocks.map(e => e.delay), [0, 0, 0, .28, .28, .28, .69, .69, .69]);
  assert.deepEqual(knocks[0], { kind: 'source', hz: 124, gain: .54, filter: 0, delay: 0, length: .33, end: 54, pan: ambient.pan, tag: 'knock' });
  assert.equal(decode(sound).events.length, 0);
});

test('original voice lookup, cancellation and scoped-only speakers use the local pack', async () => {
  const sound = new AudioCasa();
  sound.start();
  const key = '¡Holaaaa!';
  assert.ok(window.locuciones[key]);
  const cancelled = sound.speak(key, 'unknown');
  sound.stopVoice();
  await cancelled;
  assert.equal(decode(sound).events.some(e => e.kind === 'voice'), false);
  await sound.speak(key, 'unknown');
  const voice = decode(sound).events.find(e => e.kind === 'voice');
  assert.equal(voice?.path, 'native-voice/voices.pack');
  const content = readFileSync(new URL(`local-media/${voice.path}`, runtime));
  const bytes = content.subarray(voice.offset, voice.offset + voice.size);
  assert.equal(bytes.toString('ascii', 0, 4), 'OggS');
  assert.ok(bytes.includes(Buffer.from('vorbis')));
  await sound.speak(key, 'pablo');
  assert.deepEqual(decode(sound).events, [{ kind: 'stop_voice' }]);
  const typed = Object.keys(window.locuciones).find(k => k.startsWith('pablo|'));
  assert.ok(typed);
  await sound.speak(typed.split('|').slice(1).join('|'), 'pablo');
  assert.equal(decode(sound).events.some(e => e.kind === 'voice'), true);
});

test('OST, fallback, volume settings and suspend/resume follow AudioCasa', async () => {
  const sound = new AudioCasa();
  sound.start();
  sound.tema('persecucion');
  const ost = decode(sound);
  assert.equal(ost.trackPath, 'musica/persecucion.mp3');
  assert.equal(ost.track, 'persecucion');
  await sound.ctx.suspend();
  assert.equal(decode(sound).running, false);
  sound.start();
  assert.equal(decode(sound).running, true);
  assert.equal(decode(sound).trackEpoch, ost.trackEpoch);
  sound.ajustes.voz.silencio = true;
  sound.ajustes.musica.volumen = 37;
  sound.aplicar();
  const gains = decode(sound);
  assert.equal(gains.voiceGain, 0);
  assert.equal(gains.musicGain, .37);
  sound.tema('maxim');
  const fallback = decode(sound);
  assert.equal(fallback.trackPath, 'native-voice/fallback/maxim.wav');
  assert.equal(readFileSync(new URL(`local-media/${fallback.trackPath}`, runtime)).toString('ascii', 0, 4), 'RIFF');
  sound.tema('calvo');
  const switched = decode(sound);
  assert.ok(switched.trackDelay > 0 && switched.trackDelay <= .18);
  sound.tema('unknown');
  assert.equal(decode(sound).track, null);
});

if (process.env.INAH_AUDIO_FIXTURE) {
  const sound = new AudioCasa();
  const frames = [decode(sound)];
  sound.start();
  sound.tema('persecucion');
  sound.update(.01, 3.1, 1.6, false, 0);
  sound.llamar();
  await sound.speak('¡Holaaaa!', 'unknown');
  frames.push(decode(sound));
  await sound.ctx.suspend();
  sound.ajustes.musica.silencio = true;
  sound.aplicar();
  frames.push(decode(sound));
  sound.start();
  sound.stopVoice();
  sound.tema('maxim');
  frames.push(decode(sound));
  sound.tema(null);
  frames.push(decode(sound));
  writeFileSync(process.env.INAH_AUDIO_FIXTURE, JSON.stringify(frames));
}
