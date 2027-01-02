// Runs res://tests/audio.gd against a throwaway project whose worker copy registers the audio op.
// The shared godot/bridge/engine.mjs is never modified; the temporary copy only adds the exact
// registration line reported for the parent. Also used to verify the op wiring before it lands.
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const godotDir = fileURLToPath(new URL('..', import.meta.url));
const root = fileURLToPath(new URL('../..', import.meta.url));
const project = mkdtempSync(join(tmpdir(), 'inah-audio-test-'));
try {
  mkdirSync(join(project, 'godot'));
  // src/ is imported by the real worker modules; keep package.json beside it so src/*.js stay ESM.
  cpSync(join(root, 'src'), join(project, 'src'), { recursive: true });
  cpSync(join(root, 'package.json'), join(project, 'package.json'));
  // audio_casa.gd loads local mp3 scores from res://../local-media/musica; link the read-only
  // media tree instead of copying ~100 MB into the throwaway project.
  symlinkSync(join(root, 'local-media'), join(project, 'local-media'), 'dir');
  cpSync(join(godotDir, 'bridge'), join(project, 'godot/bridge'), { recursive: true });
  mkdirSync(join(project, 'godot/scripts'));
  mkdirSync(join(project, 'godot/tests'));
  cpSync(join(godotDir, 'scripts/audio_casa.gd'), join(project, 'godot/scripts/audio_casa.gd'));
  cpSync(join(godotDir, 'tests/audio.gd'), join(project, 'godot/tests/audio.gd'));
  cpSync(join(godotDir, 'tests/audio_fixture.mjs'), join(project, 'godot/tests/audio_fixture.mjs'));
  writeFileSync(join(project, 'godot/project.godot'),
    'config_version=5\n[application]\nconfig/name="La Casa audio test"\n');

  const enginePath = join(project, 'godot/bridge/engine.mjs');
  let engine = readFileSync(enginePath, 'utf8');
  const importLine = "import { voice } from './voice.mjs';";
  const replyLine = 'const reply = (ok, result) => ({ ok, state, result });';
  if (!engine.includes(importLine) || !engine.includes(replyLine)) {
    throw new Error('engine.mjs layout changed; update the audio test harness registration');
  }
  // Only inject the registration when the shared engine does not carry it yet;
  // once engine.mjs registers audio_theme, the copied worker is used as is.
  if (!engine.includes("import { theme as audioTheme } from './audio.mjs';")) {
    engine = engine.replace(importLine, `${importLine}\nimport { theme as audioTheme } from './audio.mjs';`);
    engine = engine.replace(replyLine,
      "operations.set('audio_theme', [{ id: id => typeof id === 'string' && id.length <= 64 }, args => audioTheme(args.id)]);\n" +
      replyLine);
  }
  writeFileSync(enginePath, engine);

  const env = { ...process.env };
  for (const kind of ['CACHE', 'CONFIG', 'DATA']) {
    env[`XDG_${kind}_HOME`] = join(project, kind.toLowerCase());
    mkdirSync(env[`XDG_${kind}_HOME`]);
  }
  const result = spawnSync(process.env.GODOT_BIN || 'godot', [
    '--headless', '--path', join(project, 'godot'), '--script', 'res://tests/audio.gd',
  ], { env, encoding: 'utf8', timeout: 90_000 });
  if (result.stdout) process.stdout.write(result.stdout);
  if (result.stderr) process.stderr.write(result.stderr);
  if (result.error) throw result.error;
  const ok = result.status === 0 && result.stdout.includes('LA_CASA_AUDIO_OK') &&
    result.stdout.includes('real bridge worker') && !result.stdout.includes('BRIDGE_PENDING') &&
    !/Audio failures/.test(result.stderr);
  if (!ok) {
    process.stderr.write(`audio bridge harness failed (status ${result.status})\n`);
    process.exitCode = 1;
  }
} finally {
  rmSync(project, { recursive: true, force: true });
}
