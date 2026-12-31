#!/usr/bin/env node
// Build-only. Input is exclusively the copied original local-media/ and musica.js.
// Godot reads Vorbis slices directly; no FFmpeg/Opus decoder is needed at runtime.
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import { mkdir, readFile, rename, stat, writeFile } from 'node:fs/promises';
import { cpus } from 'node:os';
import vm from 'node:vm';
import { componer } from '../runtime/src/musica.js';

const runtime = new URL('../runtime/', import.meta.url);
const media = new URL('local-media/', runtime);
const out = new URL('native-voice/', media);
const fallback = new URL('fallback/', out);
const voices = new URL('voices.pack', out);
const indexFile = new URL('voices.json', out);
const provenance = new URL('build.json', out);
const check = process.argv[2] === '--check';
const hash = data => createHash('sha256').update(data).digest('hex');

function vorbis(opus) {
  return new Promise((resolve, reject) => {
    const child = spawn('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-f', 'ogg', '-i', 'pipe:0',
      '-map_metadata', '-1', '-vn', '-ac', '1', '-ar', '24000', '-c:a', 'libvorbis', '-q:a', '2',
      '-threads', '1', '-fflags', '+bitexact', '-f', 'ogg', 'pipe:1']);
    const output = [], errors = [];
    child.stdout.on('data', chunk => output.push(chunk));
    child.stderr.on('data', chunk => errors.push(chunk));
    child.stdin.on('error', error => { if (error.code !== 'EPIPE') reject(error); });
    child.on('error', reject);
    child.on('close', code => code === 0 ? resolve(Buffer.concat(output)) : reject(new Error(Buffer.concat(errors).toString())));
    child.stdin.end(opus);
  });
}

function opusSeconds(ogg) {
  assert.equal(ogg.toString('ascii', 0, 4), 'OggS');
  const head = ogg.indexOf('OpusHead');
  assert.ok(head >= 0);
  let pos = 0, last;
  while (pos < ogg.length) {
    assert.equal(ogg.toString('ascii', pos, pos + 4), 'OggS');
    last = ogg.readBigUInt64LE(pos + 6);
    const segments = ogg[pos + 26];
    const pageEnd = pos + 27 + segments;
    let body = 0;
    for (let i = pos + 27; i < pageEnd; i++) body += ogg[i];
    pos = pageEnd + body;
  }
  assert.equal(pos, ogg.length);
  const seconds = (Number(last) - ogg.readUInt16LE(head + 10)) / 48000;
  assert.ok(seconds > 0);
  return seconds;
}

function pcmWav(samples) {
  const bytes = samples.length * 2;
  const wav = Buffer.alloc(44 + bytes);
  wav.write('RIFF', 0); wav.writeUInt32LE(36 + bytes, 4);
  wav.write('WAVEfmt ', 8); wav.writeUInt32LE(16, 16);
  wav.writeUInt16LE(1, 20); wav.writeUInt16LE(1, 22);
  wav.writeUInt32LE(22050, 24); wav.writeUInt32LE(44100, 28);
  wav.writeUInt16LE(2, 32); wav.writeUInt16LE(16, 34);
  wav.write('data', 36); wav.writeUInt32LE(bytes, 40);
  for (let i = 0; i < samples.length; i++) {
    wav.writeInt16LE(Math.round(Math.min(1, Math.max(-1, samples[i])) * 32767), 44 + i * 2);
  }
  return wav;
}

async function writeAtomic(file, buffer) {
  const temp = new URL(`${file.href}.${process.pid}.tmp`);
  await writeFile(temp, buffer);
  await rename(temp, file);
}

const window = {};
const banks = {};
const sandbox = vm.createContext({ window });
for (const [, file] of (await readFile(new URL('index.html', runtime), 'utf8')).matchAll(/<script src="local-media\/(.*?)">/g)) {
  const source = await readFile(new URL(file, media));
  banks[file] = hash(source);
  vm.runInContext(source.toString('utf8'), sandbox, { filename: file });
}
const entries = Object.entries(window.locuciones);
assert.ok(entries.length > 0);
for (const key of window.temasCasa) assert.ok((await stat(new URL(`musica/${key}.mp3`, media))).size > 0);
const musicSource = await readFile(new URL('src/musica.js', runtime), 'utf8');
// These are keys provided in the original local procedural definition, not new compositions.
const musicKeys = Array.from(musicSource.matchAll(/^  (\w+): \[/gm), match => match[1]);
assert.ok(musicKeys.length > 0);
const fallbackWavs = Object.fromEntries(musicKeys.map(key => [key, pcmWav(componer(key))]));
const signature = { banks, fallback: Object.fromEntries(Object.entries(fallbackWavs).map(([k, v]) => [k, hash(v)])) };

if (check) {
  const pack = await readFile(voices);
  const index = JSON.parse(await readFile(indexFile, 'utf8'));
  assert.deepEqual(JSON.parse(await readFile(provenance, 'utf8')), { ...signature, pack: hash(pack) });
  assert.deepEqual(Object.keys(index), entries.map(([key]) => key));
  let consumed = 0;
  const seen = new Set();
  for (const [key, encoded] of entries) {
    const [offset, size, seconds] = index[key];
    assert.equal(seconds, opusSeconds(Buffer.from(encoded, 'base64')), key);
    if (seen.has(offset)) continue;
    seen.add(offset);
    assert.equal(offset, consumed, key);
    assert.ok(size > 0 && offset + size <= pack.length, key);
    assert.equal(pack.toString('ascii', offset, offset + 4), 'OggS', key);
    assert.equal(pack.toString('ascii', offset + 29, offset + 35), 'vorbis', key);
    consumed += size;
  }
  assert.equal(consumed, pack.length);
  for (const [key, wav] of Object.entries(fallbackWavs)) {
    assert.deepEqual(await readFile(new URL(`${key}.wav`, fallback)), wav, key);
  }
  console.log(`Checked ${entries.length} local voice cues (${seen.size} unique), ${musicKeys.length} procedural loops and ${window.temasCasa.length} local OST paths.`);
} else {
  await mkdir(fallback, { recursive: true });
  const clips = new Map();
  for (const [, encoded] of entries) clips.set(encoded, null);
  const queue = [...clips.keys()];
  let job = 0;
  await Promise.all(Array.from({ length: Math.min(8, cpus().length) }, async () => {
    while (job < queue.length) {
      const encoded = queue[job++];
      const opus = Buffer.from(encoded, 'base64');
      clips.set(encoded, { vorbis: await vorbis(opus), seconds: opusSeconds(opus) });
    }
  }));
  const packed = [];
  const index = Object.create(null);
  let offset = 0;
  for (const [key, encoded] of entries) {
    const clip = clips.get(encoded);
    if (!clip.slice) {
      clip.slice = [offset, clip.vorbis.length, clip.seconds];
      packed.push(clip.vorbis);
      offset += clip.vorbis.length;
    }
    index[key] = clip.slice;
  }
  const pack = Buffer.concat(packed, offset);
  await writeAtomic(voices, pack);
  await writeAtomic(indexFile, `${JSON.stringify(index)}\n`);
  await writeAtomic(provenance, `${JSON.stringify({ ...signature, pack: hash(pack) }, null, 2)}\n`);
  await Promise.all(Object.entries(fallbackWavs).map(([key, wav]) => writeAtomic(new URL(`${key}.wav`, fallback), wav)));
  console.log(`Packed ${entries.length} local voice cues (${clips.size} unique, ${pack.length} bytes) and rendered ${musicKeys.length} original fallback loops.`);
}
