// Preloaded with NODE_OPTIONS=--import=... by the pursuit/terror Godot tests so the *unmodified*
// engine.mjs worker also exports this branch's ops. It injects the exact registration lines that
// engine.mjs needs (documented in the handoff) into the in-memory module source before the stdin
// loop starts; no file is modified. If engine.mjs already registers `pursuit_turno`, the injected
// table is an idempotent duplicate (operations.set overwrites with the same functions).
import { readFileSync } from 'node:fs';
import { registerHooks } from 'node:module';

const target = new URL('../bridge/engine.mjs', import.meta.url).href;
const anchor = 'const input = createInterface({ input: process.stdin, crlfDelay: Infinity });';
const injection = `import { pursuitOperations as __pursuitOperations } from './pursuit.mjs';
for (const __entry of __pursuitOperations(() => state)) operations.set(__entry[0], [__entry[1], __entry[2], __entry[3]]);
`;
registerHooks({
  load(url, context, next) {
    if (url === target) {
      const original = readFileSync(new URL(url), 'utf8');
      if (!original.includes(anchor)) throw Error('engine.mjs registration anchor moved');
      return { shortCircuit: true, format: 'module', source: original.replace(anchor, injection + anchor) };
    }
    return next(url, context);
  },
});
