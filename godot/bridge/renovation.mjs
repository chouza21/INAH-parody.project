import { muebles062 } from '../../src/historia062.js';
import { opcionesMuebleObra07, transformacionMuebleObra07 } from '../../src/obra07.mjs';

// Exported movable names are distinct from the identifiers in the rules:
// `mesa` in house.glb is the old living-room table, not the current kitchen job.
const groups = new Map([
  ['mesa', 'mesaCocina'], ['silla', 'silla'], ['nevera', 'nevera'],
  ['sofa', 'sofa'], ['cuadro', 'cuadroPasillo'], ['tele', 'televisor'],
]);
const legacyOffset = (state, index) => {
  const { dx, dz } = muebles062[index];
  return state.novedades062.movidos.includes(index) ? [dx, dz, 0, 0] : [0, 0, 0, 0];
};

export const renovationId = id => groups.has(id);

// A detached presentation snapshot, never a second set of game rules.
export function renovationView(state) {
  const m = state.misionObra07();
  const option = m && opcionesMuebleObra07(state, m.id)[0];
  return {
    transforms: {
      ...Object.fromEntries(Array.from(groups, ([id, group]) => [group, transformacionMuebleObra07(state, id)])),
      mesa: legacyOffset(state, 0), mesita: legacyOffset(state, 1),
    },
    action: option ? {
      id: m.id, group: groups.get(m.id), instruction: m.instruccion,
      confirm: option[0], next: transformacionMuebleObra07(state, m.id, true),
    } : null,
    preparing: state.preparativosObra07(),
    tv_broken: !!state.novedades062.tele,
  };
}

// Called only after the native scene has checked the prospective collision.
// This still rechecks the current original rule, never the projected snapshot.
export function commitRenovation(state, id) {
  return renovationId(id) && state.moverObra07(id);
}

// casa062.js sets roturaOida on its first free scene tick, not on loading or dawn.
// The native view snaps to the deterministic final transform; the caller owns notice/save.
export function tickRenovation(state) {
  const n = state.novedades062;
  if (!n.tele || n.roturaOida || state.persecucion.activa) return false;
  n.roturaOida = true;
  return true;
}
