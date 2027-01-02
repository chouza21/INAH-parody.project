// Real v0.8 rule input for the imported-scene test; no copied transform values.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { partida } from '../../src/estado.mjs';
import { moverCaja07 } from '../../src/geometria07.mjs';
import { misionesObra07 } from '../../src/obra07.mjs';
import { renovationView, commitRenovation, tickRenovation } from '../bridge/renovation.mjs';

const data = JSON.parse(readFileSync(new URL('../assets/house.json', import.meta.url)));
const base = { dia: 9, noche: false, dinero: 70, latas: [1, 3], vistos: { boletin: true },
  casa: ['isma', 'juan', 'pablo'], estados: { isma: 'alojado', juan: 'alojado', pablo: 'alojado' } };
const load = seed => partida(JSON.stringify({ ...base, ...seed }), () => .99);
const snapshot = s => {
  const view = renovationView(s);
  const solids = data.solids.map(b => b.slice());
  for (const [group, [dx, dz, , yaw]] of Object.entries(view.transforms)) {
    const { pivot, solidIndices } = data.movable[group];
    for (const index of solidIndices) solids[index] = moverCaja07(solids[index], pivot, dx, dz, yaw);
  }
  if (view.preparing) solids.push([1.01, -4.92, .35, .81]);
  return { view, solids, state: s };
};
const initial = snapshot(load({}));
let s = load({});
const jobs = [];
for (const job of misionesObra07) {
  assert.equal(s.aceptarObra07(job.id), true);
  // Snapshot both the rule output and normalized save before committing.
  const before = JSON.parse(JSON.stringify(snapshot(s)));
  assert.equal(commitRenovation(s, job.id), true);
  const after = JSON.parse(JSON.stringify(snapshot(s)));
  assert.equal(s.informarObra07(job.id), true);
  jobs.push({ before, after });
}
const legacy = load({ obra07: { informadas: 6 }, novedades062: { tele: 8, movidos: [0, 1, 2] },
  capitulo063: { numero: 2, pacto: 8 } });
assert.equal(tickRenovation(legacy), true);
console.log(JSON.stringify({ initial, jobs, legacy: snapshot(legacy) }));
