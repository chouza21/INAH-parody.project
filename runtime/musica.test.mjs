import assert from "node:assert/strict";
import { componer } from "./src/musica.js";
const temas = "juan astolfo gabri pablo switchboy maxim calvo isma gojo"
  .split(" ")
  .map((k) => componer(k));
for (const t of temas)
  assert(t.some((x) => x > 0.1) && t.every((x) => Math.abs(x) < 1));
assert.equal(new Set(temas.map((t) => t.slice(0, 200).join())).size, 9);
