// Writes the bridge's synthesized theme reply as JSON so the headless Godot test can decode the
// exact payload without registering ops in the shared engine.mjs.
import { writeFileSync } from 'node:fs';
import { effectRecipe, theme } from '../bridge/audio.mjs';

const out = process.argv[2];
if (!out) {
  process.stderr.write('usage: node audio_fixture.mjs <output.json>\n');
  process.exit(2);
}
const payload = { theme: theme('persecucion07'), effect: effectRecipe('puerta07') };
writeFileSync(out, JSON.stringify(payload));
