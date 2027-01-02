import { cpSync, mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Run without touching the actual Godot project, local settings, or its import cache.
const project = mkdtempSync(join(tmpdir(), 'inah-bridge-test-'));
try {
  writeFileSync(join(project, 'project.godot'), 'config_version=5\n[application]\nconfig/name="Bridge test"\n');
  mkdirSync(join(project, 'tests'));
  symlinkSync(fileURLToPath(new URL('../bridge', import.meta.url)), join(project, 'bridge'), 'dir');
  cpSync(fileURLToPath(new URL('./bridge_smoke.gd', import.meta.url)), join(project, 'tests/bridge_smoke.gd'));
  const env = { ...process.env };
  for (const kind of ['CACHE', 'CONFIG', 'DATA']) {
    env[`XDG_${kind}_HOME`] = join(project, kind.toLowerCase());
    mkdirSync(env[`XDG_${kind}_HOME`]);
  }
  const result = spawnSync(process.env.GODOT_BIN || 'godot', [
    '--headless', '--path', project, '--script', 'res://tests/bridge_smoke.gd',
  ], { env, encoding: 'utf8', timeout: 20_000 });
  if (result.stdout) process.stdout.write(result.stdout);
  if (result.stderr) process.stderr.write(result.stderr);
  if (result.error) throw result.error;
  if (result.status !== 0 || !result.stdout.includes('GODOT BRIDGE SMOKE:') || /\bERROR\b/.test(result.stderr)) {
    process.exitCode = 1;
  }
} finally {
  rmSync(project, { recursive: true, force: true });
}
