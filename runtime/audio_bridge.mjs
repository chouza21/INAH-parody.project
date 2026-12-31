import { readFileSync } from 'node:fs';
import { performance } from 'node:perf_hooks';

const installed = new WeakSet();
const states = new WeakMap();
const bankPath = 'native-voice/voices.pack';
let voiceIndex;

function voiceBuffer(key) {
  if (voiceIndex === undefined) {
    try {
      voiceIndex = JSON.parse(readFileSync(new URL('./local-media/native-voice/voices.json', import.meta.url), 'utf8'));
    } catch (error) {
      if (error.code !== 'ENOENT') throw error;
      console.error('[audio] native voice pack is missing; run tools/build_audio.mjs');
      voiceIndex = {};
    }
  }
  if (!Object.hasOwn(voiceIndex, key)) return null;
  const [offset, size, seconds] = voiceIndex[key];
  return { kind: 'voice', path: bankPath, offset, size, seconds };
}

function stateFor(sound) {
  if (!states.has(sound)) states.set(sound, { events: [], ambient: null, dirty: false, epoch: 0 });
  return states.get(sound);
}

function node(params = {}) {
  return { ...params, connect(next) { return next; }, disconnect() {} };
}

// A narrow Web Audio control graph. AudioCasa remains responsible for every
// decision (including the original async voice token and soundtrack transitions).
// Godot owns playback; this clock only tracks the browser's suspended state and
// the lifetime of original AudioCasa voice tokens.
class ControlContext {
  constructor(sound) {
    this.sound = sound;
    this.sampleRate = 22050;
    this.state = 'running';
    this.destination = node();
    this.elapsed = 0;
    this.resumedAt = performance.now();
    this.voices = new Set();
  }

  get currentTime() {
    return this.elapsed + (this.state === 'running' ? (performance.now() - this.resumedAt) / 1000 : 0);
  }

  suspend() {
    if (this.state === 'running') {
      this.elapsed = this.currentTime;
      this.state = 'suspended';
      this.onstatechange?.();
    }
    return Promise.resolve();
  }

  resume() {
    if (this.state === 'suspended') {
      this.resumedAt = performance.now();
      this.state = 'running';
      this.onstatechange?.();
    }
    return Promise.resolve();
  }

  createAnalyser() { return node(); }
  createStereoPanner() { return node({ pan: { value: 0 } }); }
  createGain() {
    return node({ gain: {
      value: 1,
      setValueAtTime(value) { this.value = value; },
      cancelAndHoldAtTime() {},
      linearRampToValueAtTime(value) { this.value = value; },
    } });
  }

  createBuffer(_channels, length) {
    return { getChannelData: () => new Float32Array(length), copyToChannel() {} };
  }

  async decodeAudioData() { return voiceBuffer(this.sound.speaking?.key); }

  createBufferSource() {
    const ctx = this;
    return node({
      start(at = ctx.currentTime) {
        this.startAt = at;
        if (this.buffer?.kind !== 'voice') return;
        const { path, offset, size, seconds } = this.buffer;
        stateFor(ctx.sound).events.push({ kind: 'voice', path, offset, size });
        this.endAt = at + seconds;
        ctx.voices.add(this);
      },
      stop() {
        if (ctx.voices.delete(this)) this.onended?.();
      },
    });
  }

  finishVoices() {
    const now = this.currentTime;
    for (const voice of this.voices) if (now >= voice.endAt) voice.stop();
  }
}

class ControlAudio {
  constructor(src) { this.src = src; }
  play() { return Promise.resolve(); }
  pause() {}
}

// The original start/tema access these browser constructors as globals. Scope
// them to the synchronous calls so the worker's other DOM facilities stay intact.
function withAudioGlobals(sound, action) {
  const saved = new Map();
  try {
    for (const [name, value] of Object.entries({
      Audio: ControlAudio,
      AudioContext: class extends ControlContext { constructor() { super(sound); } },
    })) {
      saved.set(name, Object.getOwnPropertyDescriptor(globalThis, name));
      Object.defineProperty(globalThis, name, { value, writable: true, configurable: true });
    }
    return action();
  } finally {
    for (const [name, desc] of saved) {
      if (desc) Object.defineProperty(globalThis, name, desc);
      else delete globalThis[name];
    }
  }
}

function recordAmbient(sound) {
  const state = stateFor(sound);
  state.ambient = {
    kind: 'ambient', hum: sound.hum.value, wind: sound.wind.value,
    pan: sound.pan.pan.value, distance: sound.distancia.gain.value,
  };
  state.dirty = true;
}

export function installAudio(AudioCasa) {
  if (installed.has(AudioCasa)) return;
  installed.add(AudioCasa);
  const proto = AudioCasa.prototype;
  const { start, tema, update, stopVoice } = proto;
  proto.start = function (...args) {
    const hadContext = Boolean(this.ctx);
    const result = withAudioGlobals(this, () => start.apply(this, args));
    if (!hadContext && this.ctx) recordAmbient(this);
    return result;
  };
  proto.tema = function (...args) {
    const previous = this.escena;
    const result = withAudioGlobals(this, () => tema.apply(this, args));
    if (this.escena !== previous) stateFor(this).epoch++;
    return result;
  };
  proto.update = function (...args) {
    const result = update.apply(this, args);
    if (this.ctx) recordAmbient(this);
    return result;
  };
  proto.stopVoice = function (...args) {
    // Always relay an explicit stop. The native player can trail the control
    // clock by a frame, and the original token still cancels pending decodes.
    if (this.ctx) stateFor(this).events.push({ kind: 'stop_voice' });
    return stopVoice.apply(this, args);
  };
  proto.source = function (hz, gain, filter = 0, delay = 0, length = 0, end = 0, out = this.bus) {
    // The two unbounded sources are driven through the original mutable AudioParams.
    if (length > 0) {
      const event = { kind: 'source', hz, gain, filter, delay, length, end };
      if (out === this.pan && this.pan) Object.assign(event, { tag: 'knock', pan: this.pan.pan.value });
      stateFor(this).events.push(event);
    }
    return { value: gain };
  };
}

function settingsGain(channel) { return channel?.silencio ? 0 : (channel?.volumen ?? 0) / 100; }

export function drainAudio(sound) {
  if (!sound) return { track: null, musicGain: .24, voiceGain: 1, running: false, events: [] };
  const state = stateFor(sound);
  sound.ctx?.finishVoices();
  const events = state.events.splice(0);
  if (state.dirty) {
    events.unshift(state.ambient);
    state.dirty = false;
  }
  const local = /^local-media\/(musica\/[\w-]+\.mp3)$/.exec(sound.pista?.src ?? '');
  const fallback = sound.loop && /^[\w-]+$/.test(sound.escena);
  const track = local || fallback ? sound.escena : null;
  return {
    track,
    musicGain: sound.pista?.volume ?? sound.musicGain?.gain.value ?? settingsGain(sound.ajustes.musica),
    voiceGain: sound.volVoz?.gain.value ?? settingsGain(sound.ajustes.voz),
    running: sound.ctx?.state === 'running',
    events,
    ...(track ? {
      trackPath: local ? local[1] : `native-voice/fallback/${track}.wav`,
      trackEpoch: state.epoch,
      ...(fallback ? { trackDelay: Math.max(0, sound.loop.src.startAt - sound.ctx.currentTime) } : {}),
    } : {}),
  };
}
