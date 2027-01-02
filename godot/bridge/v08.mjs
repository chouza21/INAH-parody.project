// Bridge ops for the 0.8 systems (café Switchboy, silla rota, Viego, katana).
// Same shape as engine.mjs `operations` entries: [name, fields, run, optional].
// Every op reads the live state through `getState()` so load/reset work.
import { variantesRegalos08 } from '../../src/regalos08.mjs';
import { inspeccionViego08 } from '../../src/viego08.mjs';

const record = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const text = value => typeof value === 'string';
const finite = value => typeof value === 'number' && Number.isFinite(value);
const probability = value => finite(value) && value >= 0 && value < 1;
const rngList = value => Array.isArray(value) && value.every(probability);
const canId = id => Number.isSafeInteger(id) && id >= 0;
const planos = value => value === null || (record(value) && Object.keys(value).length <= 8 &&
  Object.entries(value).every(([key, pose]) => text(key) && key.length <= 32 && text(pose) && pose.length <= 48));

function rngFrom(values) {
  if (values === undefined) return Math.random;
  let index = 0;
  return () => {
    if (index >= values.length) throw Error('Deterministic rng sequence exhausted');
    return values[index++];
  };
}

export function v08Operations(getState) {
  const add = (name, fields, run, optional) => [name, fields, run, optional];
  return [
    add('postura', { id: text }, args => getState().postura(args.id) ?? null),
    add('apto', { id: text }, args => !!getState().apto(args.id)),
    add('drink_cafe', { id: canId }, args => getState().beberCafe08(args.id)),
    add('order_cafe', {}, () => getState().pedirCafe08()),
    add('puede_romper_silla', { id: text }, args => !!getState().puedeRomperSilla08(args.id)),
    add('romper_silla', {}, () => getState().romperSilla08()),
    add('puede_caer_pablo', {}, () => !!getState().puedeCaerPablo08()),
    add('caer_pablo_silla', {}, () => getState().caerPabloSilla08()),
    add('mover_cafe', {}, args => getState().moverCafe08(rngFrom(args.rng)), { rng: rngList }),
    add('intensidad_cafe', {}, () => getState().intensidadCafe08()),
    add('cafeina', {}, () => getState().cafeina08()),
    add('silla_planos', { planos }, args => {
      const state = getState();
      if (args.planos === null) delete state.planoSilla08;
      else Object.defineProperty(state, 'planoSilla08', {
        value: args.planos, writable: true, configurable: true, enumerable: false });
      return null;
    }),
    add('inspeccionar_retratos_viego', {}, () => getState().inspeccionarRetratosViego08()),
    add('tiene_katana', {}, () => !!getState().tieneKatana08()),
    add('consumir_katana', {}, () => getState().consumirKatana08()),
    add('variantes_regalos', {}, () => variantesRegalos08(getState())),
    add('viego_inspeccion', {}, () => inspeccionViego08),
    add('retirar', { id: text, motivo: text }, args => {
      if (!text(args.id) || args.id.length > 32 || !text(args.motivo) || args.motivo.length > 24) return false;
      getState().retirar(args.id, args.motivo);
      return true;
    }),
  ];
}
