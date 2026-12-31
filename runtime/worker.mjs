import { readFileSync } from 'node:fs';
import { isAbsolute } from 'node:path';
import { createInterface } from 'node:readline';
import { setImmediate } from 'node:timers/promises';
import { runInThisContext } from 'node:vm';
import { isMainThread, parentPort, Worker, workerData } from 'node:worker_threads';
import { fileURLToPath } from 'node:url';

const htmlURL = new URL('./index.html', import.meta.url);
const errorPacket = error => ({ type: 'error', message: error?.message ?? String(error), stack: error?.stack ?? '' });

function loadMedia(html) {
  // Match the exact bank order of the browser markup. Skip juego.js: the
  // patched source modules below are the game, not a second bundled copy.
  for (const [, url] of html.matchAll(/<script\b[^>]*\bsrc\s*=\s*["'](local-media\/[\w-]+\.js)["'][^>]*>/gi)) {
    const path = fileURLToPath(new URL(url, htmlURL));
    runInThisContext(readFileSync(path, 'utf8'), { filename: path });
  }
  if (!Object.keys(window.recortes ?? {}).length || !Object.keys(window.locuciones ?? {}).length) {
    throw new Error('Missing original sprite or voice banks in runtime/index.html');
  }
}

function seedForTests(seed) {
  if (seed === undefined) return;
  if (!/^\d+$/.test(seed) || Number(seed) > 0xffffffff) throw new Error('Invalid LA_CASA_TEST_SEED');
  // Mulberry32. No test hooks or replacement random source in a normal launch.
  let value = Number(seed) >>> 0;
  Math.random = () => {
    let t = value = (value + 0x6d2b79f5) >>> 0;
    t = Math.imul(t ^ t >>> 15, t | 1);
    t ^= t + Math.imul(t ^ t >>> 7, t | 61);
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

function validateTick(request) {
  if (request?.type !== 'tick') throw new Error('Expected request of type tick');
  if (!Number.isFinite(request.delta * 1000) || typeof request.delta !== 'number' || request.delta < 0) {
    throw new Error('tick.delta must be a nonnegative finite number of seconds');
  }
  for (const field of ['width', 'height']) {
    if (!Number.isSafeInteger(request[field]) || request[field] <= 0) throw new Error(`tick.${field} must be a positive integer`);
  }
  if (!Array.isArray(request.input)) throw new Error('tick.input must be an array');
  for (const event of request.input) {
    if (!event || typeof event !== 'object') throw new Error('Invalid input event');
    if (event.kind === 'mouse' && (!Number.isFinite(event.dx) || !Number.isFinite(event.dy))) throw new Error('Invalid mouse movement');
    if (event.kind === 'key' && (typeof event.code !== 'string' || typeof event.down !== 'boolean')) throw new Error('Invalid key event');
    if (event.kind === 'audio' && !Number.isFinite(event.volume)) throw new Error('Invalid audio volume');
  }
}

async function runDocument() {
  const [{ setupPlatform }, { captureView }, { installAudio, drainAudio }] = await Promise.all([
    import('./platform.mjs'), import('./view_export.mjs'), import('./audio_bridge.mjs'),
  ]);
  seedForTests(process.env.LA_CASA_TEST_SEED);
  const html = readFileSync(htmlURL, 'utf8');
  const platform = setupPlatform({ html, saveDirectory: workerData.saveDirectory, href: htmlURL.href, captureView });
  loadMedia(html);
  const { AudioCasa } = await import('./src/sonido.js');
  installAudio(AudioCasa);
  await import('./src/main.js');
  const { ready } = await import('./src/figuras.js');
  await ready;
  const game = window.qa;
  if (!game) throw new Error('No gameplay state from runtime/src/main.js (?qa)');

  // Let AudioCasa's original promise-based voice decode complete before
  // draining events; never skip or await the duration of a clip.
  let freshReload = workerData.reloaded;
  parentPort.on('message', async request => {
    try {
      platform.resize(request.width, request.height);
      for (const event of request.input) {
        platform.input(event);
        if (platform.reloadRequested) {
          parentPort.postMessage({ reload: true });
          return;
        }
      }
      platform.advance(request.delta);
      await setImmediate();
      const { state, player, sound, mode } = game;
      const ui = platform.readUI(sound.ajustes);
      const audio = drainAudio(sound);
      if (freshReload) {
        audio.events.unshift({ kind: 'stop_voice' });
        freshReload = false;
      }
      const model = {
        day: state.dia, night: state.noche, mode, x: player.x, z: player.z, energy: state.energia,
        visit: state.visita, guests: state.casa, final: state.final, active: ui.locked,
      };
      parentPort.postMessage({ line: JSON.stringify({ type: 'frame', view: platform.takeView(), ui, audio, model }) });
    } catch (error) {
      parentPort.postMessage({ line: JSON.stringify(errorPacket(error)) });
    }
  });
  parentPort.on('close', () => platform.close());
  parentPort.postMessage({ ready: true });
}

function spawnDocument(saveDirectory, reloaded = false) {
  // A location.reload() requires a completely fresh ESM graph, global DOM,
  // timing and Three scene. Cache-busting main.js alone retains its dependencies.
  const thread = new Worker(new URL(import.meta.url), { workerData: { saveDirectory, reloaded }, stdout: true, stderr: true });
  thread.stdout.pipe(process.stderr, { end: false });
  thread.stderr.pipe(process.stderr, { end: false });
  let pending, stopped, failure;
  const receive = (request) => new Promise((resolve, reject) => {
    if (failure) { reject(failure); return; }
    pending = { resolve, reject };
    if (request) thread.postMessage(request);
  });
  const fail = err => {
    failure = err;
    pending?.reject(err);
    pending = undefined;
  };
  thread.on('message', packet => {
    const next = pending;
    pending = undefined;
    next?.resolve(packet);
  });
  thread.on('error', fail);
  thread.on('exit', code => fail(failure ?? new Error(`Gameplay document exited (${code})`)));
  return {
    ready: receive(),
    tick: receive,
    close() { return stopped ??= thread.terminate(); },
  };
}

const output = line => new Promise((resolve, reject) => {
  process.stdout.write(`${line}\n`, error => error ? reject(error) : resolve());
});
async function serve() {
  const directory = process.argv[2];
  if (!directory || !isAbsolute(directory)) throw new Error('Usage: node absolute-worker.mjs absolute-save-directory');
  let document = spawnDocument(directory);
  try {
    await document.ready;
    await output('{"type":"ready"}');
    const stdin = createInterface({ input: process.stdin, crlfDelay: Infinity });
    for await (const line of stdin) {
      if (!line.trim()) continue;
      let reply;
      try {
        const request = JSON.parse(line);
        validateTick(request);
        reply = await document.tick(request);
        if (reply.reload) {
          await document.close();
          document = spawnDocument(directory, true);
          await document.ready;
          reply = await document.tick({ ...request, input: [], delta: 0 });
        }
      } catch (error) {
        reply = { line: JSON.stringify(errorPacket(error)) };
      }
      await output(reply.line);
    }
  } finally {
    await document.close();
  }
}

if (isMainThread) {
  process.stdout.on('error', error => { if (error.code !== 'EPIPE') console.error(error); });
  try { await serve(); }
  catch (error) {
    if (error.code !== 'EPIPE') {
      try { await output(JSON.stringify(errorPacket(error))); } catch { console.error(error); }
      process.exitCode = 1;
    }
  }
} else {
  await runDocument();
}
