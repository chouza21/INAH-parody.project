import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const cwd = fileURLToPath(new URL('../runtime/', import.meta.url));
const modules = [
  ['--test', 'sprites07.test.mjs'], ['parche063.test.mjs'], ['parche062.test.mjs'], ['desconfianza.test.mjs'],
  ['persecucion061.test.mjs'], ['eventos06.test.mjs'], ['ciclo06.test.mjs'], ['social06.test.mjs'],
  ['planes06.test.mjs'], ['cambios.test.mjs'], ['narrativa.test.mjs'], ['estado.test.mjs'],
  ['historia.test.mjs'], ['voces.test.mjs'], ['banco06.test.mjs', '--voces'], ['auditar062.mjs', '--verificar'],
];
for (const args of modules) {
  const result = spawnSync(process.execPath, args, {cwd, stdio:'inherit'});
  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status ?? 1);
}
console.log(`PASS all ${modules.length} upstream offline test commands`);
