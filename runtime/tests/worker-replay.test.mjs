import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createInterface } from 'node:readline';
import { fileURLToPath } from 'node:url';

const worker = fileURLToPath(new URL('../worker.mjs', import.meta.url));
const key = (code, down = true) => ({ kind: 'key', code, down, repeat: false });
const button = id => ({ kind: 'button', id });
const tap = code => [key(code), key(code, false)];
const storeName = 'localStorage.json';
const load = directory => JSON.parse(readFileSync(join(directory, storeName), 'utf8'));
const freshSave = t => {
  const directory = mkdtempSync(join(tmpdir(), 'lacasa-replay-'));
  t.after(() => rmSync(directory, { recursive: true, force: true }));
  return directory;
};

function launch(t, directory) {
  const child = spawn(process.execPath, [worker, directory], { env: { ...process.env, LA_CASA_TEST_SEED: '57' } });
  let diagnostics = '';
  child.stderr.setEncoding('utf8');
  child.stderr.on('data', chunk => diagnostics += chunk);
  const closed = once(child, 'close');
  const messages = createInterface({ input: child.stdout })[Symbol.asyncIterator]();
  t.after(async () => { child.kill(); await closed; });
  const read = async () => {
    const line = await messages.next();
    if (line.done) { await closed; assert.fail(`worker terminated: ${diagnostics}`); }
    return JSON.parse(line.value);
  };
  const send = async request => {
    child.stdin.write((typeof request === 'string' ? request : JSON.stringify(request)) + '\n');
    return read();
  };
  return { read, send, async tick(input = [], delta = 0.1) {
    const frame = await send({ type: 'tick', delta, width: 800, height: 450, input });
    assert.equal(frame.type, 'frame', frame.stack);
    return frame;
  }, async close() {
    child.stdin.end();
    assert.deepEqual(await closed, [0, null], diagnostics);
  } };
}

async function wake(session) {
  let frame = await session.tick([button('start')]);
  assert.equal(frame.ui.locked, true);
  for (let i = 0; frame.model.mode === 'wake' && i < 10; i++) frame = await session.tick();
  assert.equal(frame.model.mode, '');
  return frame;
}

test('original worker opens the menu, walks with W, enters night with N and reloads a disk save', { timeout: 45_000 }, async t => {
  const save = freshSave(t);
  const session = launch(t, save);
  assert.deepEqual(await session.read(), { type: 'ready' });
  const menu = await session.tick();
  assert.equal(menu.ui.locked, false);
  assert.equal(menu.ui.nodes.start.text, 'Despertar');
  assert.equal(menu.ui.nodes.start.disabled, false);
  assert.equal(menu.ui.nodes.menu.hidden, false);
  assert.equal(menu.model.day, 1);
  assert.equal(menu.model.night, false);
  assert.equal(menu.view.camera.matrix.length, 16);
  assert.ok(menu.view.meshes.length > 10);
  assert.ok(Object.keys(menu.view.geometries).length > 10);
  assert.ok(menu.view.lights.length > 0);
  assert.ok(Object.values(menu.view.textures).some(texture => texture.png.startsWith('iVBORw0KGgo')));
  assert.ok(menu.view.meshes.every(m => menu.view.geometries[m.geometry] && menu.view.materials[m.material]));
  assert.equal((await session.tick()).view, null);
  const daylight = await wake(session);
  assert.equal(daylight.ui.nodes.menu.hidden, true);
  const walking = await session.tick([key('KeyW')]);
  assert.ok(Math.hypot(walking.model.x - daylight.model.x, walking.model.z - daylight.model.z) > 0.05);
  const stopped = await session.tick([key('KeyW', false)]);
  assert.equal(stopped.model.x, walking.model.x);
  assert.equal(stopped.model.z, walking.model.z);
  const night = await session.tick(tap('KeyN'));
  assert.equal(night.model.night, true);
  assert.match(night.ui.nodes.day.text, /^NOCHE 1$/);
  assert.equal(night.audio.track, 'noche');
  const paused = await session.tick([{ kind: 'focus_lost' }]);
  assert.equal(paused.model.active, false);
  assert.equal(paused.ui.nodes.start.text, 'Continuar');
  assert.equal(paused.audio.running, false);
  await session.close();
  const persisted = JSON.parse(load(save)['lacasa.v02']);
  assert.equal(persisted.noche, true);
  assert.equal(JSON.parse(load(save)['lacasa.v02.inicioDia']).dia, 1);
  const reopened = launch(t, save);
  assert.deepEqual(await reopened.read(), { type: 'ready' });
  const resumed = await reopened.tick();
  assert.equal(resumed.model.night, true);
  const reset = await reopened.tick([button('reset')]);
  assert.equal(reset.model.night, false);
  assert.equal(reset.ui.nodes.start.text, 'Despertar');
  assert.equal(reset.ui.nodes.portrait.src, '');
  assert.ok(reset.view.meshes.every(m => reset.view.geometries[m.geometry] && reset.view.materials[m.material]));
  assert.equal(JSON.parse(load(save)['lacasa.v02']).noche, false);
  await reopened.close();
  t.diagnostic(JSON.stringify({ menuBytes: Buffer.byteLength(JSON.stringify(menu)), menuMeshes: menu.view.meshes.length, menuTextures: Object.keys(menu.view.textures).length, menuLights: menu.view.lights.length, from: [daylight.model.x, daylight.model.z], to: [walking.model.x, walking.model.z], night: night.model.night, nightTrack: night.audio.track, persistedNight: persisted.noche, resumedNight: resumed.model.night, resetNight: reset.model.night }));
});

test('real mouse input aims at the bedroom and E invokes the stock action', { timeout: 45_000 }, async t => {
  const session = launch(t, freshSave(t));
  assert.deepEqual(await session.read(), { type: 'ready' });
  await wake(session);
  await session.tick([{ kind: 'mouse', dx: 1.003 / .002, dy: 0 }, key('KeyW')]);
  for (let i = 0; i < 9; i++) await session.tick();
  await session.tick([key('KeyW', false), key('KeyA')]);
  await session.tick();
  const position = await session.tick([key('KeyA', false)]);
  const { x, z } = position.model;
  const targetYaw = Math.atan2(x - (-4), z - (-4.21));
  const targetPitch = Math.atan2(.56 - 1.64, Math.hypot(-4 - x, -4.21 - z));
  const aimed = await session.tick([{ kind: 'mouse', dx: -targetYaw / .002, dy: (-.276 - targetPitch) / .002 }]);
  assert.equal(aimed.ui.nodes.caption.text, '[E] Dormir', `pose ${x}, ${z}`);
  const used = await session.tick(tap('KeyE'));
  assert.equal(used.ui.nodes.notice.text, 'Aún es de día. Pulsa N para esperar a la noche.');
  assert.equal(used.model.day, 1);
  await session.close();
  t.diagnostic(JSON.stringify({ aimPose: [x, z], caption: aimed.ui.nodes.caption.text, onInteract: used.ui.nodes.notice.text }));
});

test('a legacy save migrates and the door raycast produces original portrait and voice data', { timeout: 45_000 }, async t => {
  const save = freshSave(t);
  writeFileSync(join(save, storeName), JSON.stringify({ 'lacasa.v01': JSON.stringify({ dia: 1, noche: true, energia: 20, visita: 'juan' }) }));
  const session = launch(t, save);
  assert.deepEqual(await session.read(), { type: 'ready' });
  const first = await session.tick();
  assert.equal(first.model.visit, 'juan');
  assert.equal(JSON.parse(load(save)['lacasa.v02']).version, 6);
  await wake(session);

  await session.tick([{ kind: 'mouse', dx: 1.003 / .002, dy: 0 }, key('ShiftLeft'), key('KeyD')]);
  for (let i = 0; i < 8; i++) await session.tick();
  await session.tick([key('KeyD', false), key('KeyS')]);
  for (let i = 0; i < 24; i++) await session.tick();
  const { model: { x, z } } = await session.tick([key('KeyS', false), key('ShiftLeft', false)]);
  const yaw = Math.atan2(x, z - 5.585);
  const pitch = Math.atan2(1.3 - 1.64, Math.hypot(x, z - 5.585));
  const aim = await session.tick([{ kind: 'mouse', dx: -yaw / .002, dy: (-.276 - pitch) / .002 }]);
  assert.equal(aim.ui.nodes.caption.text, '[E] Mirar por la mirilla', `pose ${x}, ${z}`);
  const dialogue = await session.tick(tap('KeyE'));
  assert.equal(dialogue.ui.nodes.talk.hidden, false);
  assert.deepEqual(dialogue.ui.nodes.talk.classes, ['porche']);
  const portrait = dialogue.ui.nodes.portrait.src;
  assert.match(portrait, /^data:image\/png;base64,/);
  const png = Buffer.from(portrait.split(',')[1], 'base64');
  assert.equal(png.readUInt32BE(16), 720);
  assert.equal(png.readUInt32BE(20), 720);
  const voice = dialogue.audio.events.find(event => event.kind === 'voice');
  assert.ok(voice?.path && voice.size > 0);
  const down = await session.tick(tap('PageDown'));
  assert.equal(Object.hasOwn(down.ui.nodes.portrait, 'src'), false);
  assert.ok(down.ui.nodes.line.scrollTop > 0);
  const up = await session.tick(tap('PageUp'));
  assert.equal(up.ui.nodes.line.scrollTop, 0);
  const set = await session.tick([{ kind: 'audio', channel: 'voz', volume: 39, muted: true }]);
  assert.deepEqual(set.ui.audioSettings.voz, { volumen: 39, silencio: true });
  assert.equal(set.audio.voiceGain, 0);
  assert.deepEqual(JSON.parse(load(save)['lacasa.audio']).voz, { volumen: 39, silencio: true });

  const malformed = await session.send('{not json');
  assert.equal(malformed.type, 'error');
  assert.ok(malformed.message && malformed.stack);
  assert.equal((await session.tick()).ui.locked, true);
  await session.close();
  t.diagnostic(JSON.stringify({ porchPose: [x, z], caption: aim.ui.nodes.caption.text, portraitBytes: png.length, voiceBytes: voice.size, scrollTop: down.ui.nodes.line.scrollTop, mutedOriginalVoice: set.audio.voiceGain === 0 }));
});

test('ending buttons retry the saved dawn or start a fresh first day', { timeout: 45_000 }, async t => {
  const save = freshSave(t);
  const seedEnding = () => writeFileSync(join(save, storeName), JSON.stringify({
    'lacasa.v02': JSON.stringify({ dia: 4, noche: true, energia: 9, final: 'fin' }),
    'lacasa.v02.inicioDia': JSON.stringify({ dia: 4, noche: false, energia: 71 }),
  }));
  seedEnding();
  const retry = launch(t, save);
  assert.deepEqual(await retry.read(), { type: 'ready' });
  const ended = await retry.tick();
  assert.equal(ended.model.mode, 'fin');
  assert.equal(ended.ui.nodes.end.hidden, false);
  let continued = await retry.tick([button('retryDay')]);
  assert.equal(continued.model.day, 4);
  assert.equal(continued.model.energy, 71);
  assert.equal(continued.ui.nodes.end.hidden, true);
  await retry.close();

  seedEnding();
  const again = launch(t, save);
  assert.deepEqual(await again.read(), { type: 'ready' });
  await again.tick();
  continued = await again.tick([button('again')]);
  assert.equal(continued.model.day, 1);
  assert.equal(continued.model.final, null);
  assert.equal(JSON.parse(load(save)['lacasa.v02.inicioDia']).dia, 1);
  await again.close();
  t.diagnostic(JSON.stringify({ endingDay: ended.model.day, retryDay: 4, retryEnergy: 71, againDay: continued.model.day }));
});
