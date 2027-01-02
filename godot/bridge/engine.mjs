import { once } from 'node:events';
import { createInterface } from 'node:readline';
import { banco } from '../../src/archivo.js';
import { entradaIsma063, reintento063 } from '../../src/capitulo063.mjs';
import { noticias, personas } from '../../src/dialogos.js';
import { objetos } from '../../src/economia.js';
import { encuentro } from '../../src/encuentros.js';
import { partida } from '../../src/estado.mjs';
import { textos } from '../../src/extra.js';
import { frases } from '../../src/frases.mjs';
import { noticias062 } from '../../src/historia062.js';
import { precioHerramientas07 } from '../../src/obra07.mjs';
import { reglas061 } from '../../src/persecucion061.mjs';
import { plan06 } from '../../src/seis.js';
import { dialogueHost } from './dialogue_host.mjs';
import { voice } from './voice.mjs';
import { investigationHost, validInvestigationImage, validInvestigationType, validInvestigationId,
  validInvestigationAction, validInvestigationIndex } from './investigation.mjs';
import { renovationView, commitRenovation, tickRenovation, renovationId } from './renovation.mjs';
import { anomalyOperations } from './anomalies.mjs';
import { pursuitOperations } from './pursuit.mjs';
import { theme as audioTheme } from './audio.mjs';
import { v08Operations } from './v08.mjs';
import { packCafe08 } from '../../src/cafe08.mjs';

let state = partida();
let investigation = investigationHost(state);
let portraitPhoto = { id: '', imagen: '' };
let galleryRequested = false;
let hookSave = false;
let dialogue = dialogueHost(state, dialogueHooks());
let bulletinOpen = false;

// Shared talk.*07 callbacks for charla.js: the native peephole captures the
// exported portrait PNG (pushed from Godot) and the gallery opens natively.
function dialogueHooks() {
  return {
    fotoPuerta07(id) {
      if (!state.tieneCamara07() || id !== state.visita || state.decisiva()) return null;
      const imagen = portraitPhoto.id === id ? portraitPhoto.imagen : '';
      const result = investigation.capture({ tipo: 'visitante', id, clara: true, imagen });
      if (!result.photo) return null;
      if (result.save) hookSave = true;
      return { aviso: result.notice, lineas: result.scene ? result.scene.pages : undefined };
    },
    galeria07() { galleryRequested = true; },
  };
}

function dialogueStep(run) {
  galleryRequested = false;
  hookSave = false;
  const view = run();
  if (galleryRequested) view.gallery = true;
  if (hookSave) view.save = true;
  return view;
}

// A JSON line decodes to plain data, never caller-supplied JavaScript objects.
const record = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const text = value => typeof value === 'string';
const bool = value => typeof value === 'boolean';
const list = predicate => value => Array.isArray(value) && value.every(predicate);
const visitorId = id => text(id) && Object.hasOwn(personas, id);
const dialogueChannel = (channel, args) => ['door', 'resident', 'bulletin', 'phone', 'inventory'].includes(channel) &&
  (channel === 'resident' ? visitorId(args.id) : args.id == null);
const nonNegative = n => Number.isFinite(n) && n >= 0;
const canId = id => Number.isSafeInteger(id) && id >= 0;
const matches = (object, fields, nullable = true) => Object.entries(fields).every(
  ([key, valid]) => !Object.hasOwn(object, key) || (nullable && object[key] === null) || valid(object[key]),
);

function finiteJSON(value) {
  // Walk iteratively so deeply nested input doesn't overflow a validation recursion.
  const stack = [value];
  while (stack.length) {
    const next = stack.pop();
    if (typeof next === 'number' && !Number.isFinite(next)) return false;
    if (next !== null && typeof next === 'object') {
      for (const child of Object.values(next)) stack.push(child);
    }
  }
  return true;
}

function validSave(save) {
  // Only guard wire types needed by code that assumes them. Let partida handle
  // defaults, version upgrades, and normalization (e.g. filtered beer can IDs).
  return record(save) && finiteJSON(save) && matches(save, {
    pendientes: list(visitorId), presentados: list(text), casa: list(text), premios: list(text),
    muertes: list(record), vistos: record, veces: record, llegada: record, naturaleza: record,
    estados: record, aportaciones: record, objetos: record, bolsa: record, visita: id => id === 'monoko' || visitorId(id),
    noche: bool, atendida: bool, tiempo: nonNegative, siguiente: nonNegative, final: text,
    seis: value => record(value) && matches(value, {
      agenda: list(entry => record(entry) && text(entry.k) && list(text)(entry.participantes)),
      eventos: list(text), cubiertos: list(text), entregados: list(text), ofrecidos: list(text),
      hechos: record, pedidos: canId,
    }, false),
    capitulo063: value => record(value) && matches(value, {
      visitasAplazadas: list(visitorId), bebidas: canId, desmayo: canId,
    }),
    novedades062: value => record(value) && matches(value, { movidos: Array.isArray }),
  });
}

function replaceState(save) {
  // Do not discard the active partida if converting a malformed save throws.
  const next = partida(save === undefined ? undefined : JSON.stringify(save));
  investigation = investigationHost(next);
  state = next;
  portraitPhoto = { id: '', imagen: '' };
  dialogue = dialogueHost(state, dialogueHooks());
  bulletinOpen = false;
  return null;
}

// Presentation data follows charla.js without loading its DOM/renderer graph.
function pages(id, source) {
  return frases(id, source).map(line => {
    if (line.literal === true) return line;
    if (state.objetos.switch === 'yo' && line.id === 'switchboy' &&
      /vender|interesa una Switch|comprarme|te interesa la Switch|te puedo guardar/i.test(line.text)) {
      return { id: line.id, text: textos.vendida[1] };
    }
    return line.text.startsWith('Inicialmente') ? line :
      { ...line, text: line.text.replace(/250(?= dólares)/g, String(state.precio)) };
  });
}

function bulletin() {
  if (state.novedades062.tele && state.vistos.boletin) {
    bulletinOpen = false;
    return { emission: null, archive: false, requires_read: false, channel: 'CANAL 6 / SIN SEÑAL',
      title: 'La tele está rota', pages: [{ id: 'presentador', text: 'Una grieta atraviesa el cristal. El mando no responde.' }] };
  }
  const emission = state.emision();
  const archive = emission !== state.dia;
  const [title, body] = noticias[Math.min(emission - 1, noticias.length - 1)];
  bulletinOpen = emission === 3 && !state.vistos.boletin;
  return { emission, archive, requires_read: bulletinOpen, title,
    channel: archive ? '● CANAL 6   /   ARCHIVO   ·   DÍA 3' : `● CANAL 6   /   LOCAL   ·   DÍA ${state.dia}`,
    pages: pages('presentador', emission === 3 ? [...banco.boletin, ...noticias062] : body) };
}

function readBulletin() {
  if (!bulletinOpen || state.emision() !== 3 || state.vistos.boletin) return false;
  state.completar('boletin');
  bulletinOpen = false;
  return true;
}

function visitor() {
  const current = state.visita;
  if (!current) return null;
  const plan = plan06(state, current, true, null) ??
    plan06(state, current, true, encuentro(state, current, true));
  const id = plan.id ?? current;
  const intro = id === 'isma' && !state.vistos.perfilIsma063
    ? [{ id, text: entradaIsma063 }, ...frases(id, plan.inicio ?? [])] : (plan.inicio ?? []);
  return { id, name: personas[id]?.nombre ?? id, channel: `Mirilla   /   Noche ${state.dia}`,
    pages: pages(id, intro), exclusive: !!plan.exclusivo, brief: !!personas[id]?.breve,
    blocked: state.bloqueada(), decisive: state.decisiva() };
}

function inventory() {
  return { money: state.dinero, ammo: state.municion, revolver: state.revolver,
    beer_pending: !!state.pedido, ammo_pending: !!state.pedidoMunicion,
    tools_status: state.estadoHerramientasObra07(), construction_preparing: state.preparativosObra07(),
    camera: state.tieneCamara07(),
    items: Object.entries(objetos).filter(([id]) => state.objetos[id] === 'yo')
      .map(([id, [icon, name, description, recipient]]) => ({
        id, icon, name, description, recipient, recipient_name: personas[recipient]?.nombre ?? null,
      })) };
}

function phone() {
  const status = state.estadoHerramientasObra07();
  const cafe = state.cafe08;
  return { money: state.dinero, cans: state.latas.length, ammo: state.municion,
    cafe: { count: (state.capuchinos ?? []).length, units: packCafe08.unidades, price: packCafe08.precio,
      financed: !!cafe?.financiada, pending: !!cafe?.pedido,
      can_order: !!cafe?.financiada && !cafe?.pedido && state.dinero >= packCafe08.precio },
    beer: { count: 6, price: 2, pending: !!state.pedido, can_order: !state.pedido && state.dinero >= 2 },
    ammunition: { count: reglas061.pack, price: reglas061.precio,
      pending: !!state.pedidoMunicion, can_order: !state.pedidoMunicion && state.dinero >= reglas061.precio },
    tools: { status, price: precioHerramientas07, can_order: status === 'disponibles' &&
      !state.final && !state.persecucion.activa && state.dinero >= precioHerramientas07 } };
}

const operations = new Map([
  ['reset', [{}, () => replaceState()]],
  ['load', [{ state: validSave }, args => replaceState(args.state)]],
  ['snapshot', [{}, () => null]],
  ['world', [{}, () => ({
    poses: Object.fromEntries(state.casa.map(id => [id, state.postura(id) ?? null])),
    forced_resident: !state.persecucion.activa && state.debeSalir() ? 'switchboy' : null,
  })]],
  ['tick', [{ dt: dt => nonNegative(dt) && Number.isFinite(state.tiempo + dt) }, args => { state.tick(args.dt); return null; }]],
  ['night', [{}, () => { state.anochecer(); return null; }]],
  ['visit', [{ accept: bool }, args => state.resolver(args.accept)]],
  ['drink', [{ id: canId }, args => state.beber(args.id)]],
  ['sleep', [{}, () => state.dormir()]],
  ['recover', [{}, () => state.despertarSuelo063()]],
  // Godot calls this once the visual floor-wake transition is finished.
  ['clear_floor', [{}, () => { state.capitulo063.suelo = 0; return null; }]],
  ['retry_day', [{ checkpoint: copy => copy === null || validSave(copy) }, args => replaceState(reintento063(state, args.checkpoint))]],
  ['order', [{}, () => state.pedir()]],
  ['order_tools', [{}, () => state.pedirHerramientasObra07()]],
  ['order_ammo', [{}, () => state.pedirMunicion()]],
  ['bulletin', [{}, bulletin]],
  ['read_bulletin', [{}, readBulletin]],
  ['phone', [{}, phone]],
  ['inventory', [{}, inventory]],
  ['visitor', [{}, visitor]],
  ['dialogue_open', [{ channel: dialogueChannel }, args => dialogueStep(() => dialogue.open(args.channel, args.id)), { id: id => id === null || text(id) }]],
  ['dialogue_key', [{ code: text }, args => dialogueStep(() => dialogue.key(args.code))]],
  ['dialogue_close', [{}, () => dialogueStep(() => {
    const closed = dialogue.close();
    // cerrar() doesn't discard an unacknowledged queue. It must not outlive a
    // programmatic dismissal, since the originating panel is gone.
    if (closed.save) dialogue = dialogueHost(state, dialogueHooks());
    return closed;
  })]],
  ['dialogue_listen', [{}, () => dialogueStep(() => dialogue.listen())]],
  ['dialogue_portrait_photo', [{ id: text, imagen: value => value === '' || validInvestigationImage(value) },
    args => { portraitPhoto = { id: args.id, imagen: args.imagen }; return null; }]],
  ['voice', [
    { id: id => text(id) && id.length <= 64, text: line => text(line) && line.length <= 6000 },
    args => voice(args.id, args.text, args.vozId),
    { vozId: value => value === undefined || (typeof value === 'string' && value.length <= 64) },
  ]],
  ['investigation_status', [{}, () => investigation.status()]],
  ['investigation_capture', [
    { tipo: validInvestigationType, id: validInvestigationId, clara: bool },
    args => investigation.capture({ ...args, imagen: args.imagen ?? '' }),
    { imagen: value => value === '' || validInvestigationImage(value) },
  ]],
  ['investigation_gallery', [{}, () => investigation.gallery({})]],
  ['investigation_gallery_at', [{ index: validInvestigationIndex }, args => investigation.gallery({ index: args.index })]],
  ['investigation_desk', [{}, () => investigation.desk()]],
  ['investigation_action', [{ id: validInvestigationAction }, args => investigation.action({ id: args.id })]],
  ['investigation_confirm', [{ id: validInvestigationAction }, args => investigation.confirm({ id: args.id })]],
  ['investigation_cancel', [{}, () => investigation.cancel()]],
  ['renovation_view', [{}, () => renovationView(state)]],
  ['renovation_commit', [{ id: renovationId }, args => commitRenovation(state, args.id)]],
  ['renovation_tick', [{}, () => tickRenovation(state)]],
  ['invoke', [{}, () => state.invocar()]],
  // casa062.paso(): the ritual echo is heard once on the first eligible night.
  ['casa_eco', [{}, () => {
    const n = state.novedades062;
    if (!n.eco || n.eco.observado || state.dia < n.eco.primeraNoche || !state.noche || state.persecucion.activa) return false;
    n.eco.observado = state.dia;
    return true;
  }]],
  // The vigilia cutscene (main.js mode "vigilia") runs natively and then
  // acknowledges the original story flag once.
  ['finish_vigilia', [{}, () => {
    if (!state.escena || state.vistos.vigilia) return false;
    state.escena = false;
    state.vistos.vigilia = true;
    return true;
  }]],
]);
// Anomaly, pursuit/terror and audio ops read the live state through getters,
// so load/reset/replaceState need no host recreation.
for (const [name, entry] of anomalyOperations(() => state)) operations.set(name, entry);
for (const [name, fields, run, optional] of pursuitOperations(() => state)) operations.set(name, [fields, run, optional]);
operations.set('audio_theme', [{ id: id => typeof id === 'string' && id.length <= 64 }, args => audioTheme(args.id)]);
for (const [name, fields, run, optional] of v08Operations(() => state)) operations.set(name, [fields, run, optional]);

const reply = (ok, result) => ({ ok, state, result });
const fail = (code, message) => reply(false, { code, message });

function handle(line) {
  let request;
  try { request = JSON.parse(line); }
  catch { return fail('invalid_json', 'Expected one JSON request per line.'); }
  if (!record(request) || !text(request.op) || Object.keys(request).some(k => k !== 'op' && k !== 'args')) {
    return fail('invalid_request', 'Expected an object with op and optional args.');
  }
  const entry = operations.get(request.op);
  if (!entry) return fail('unknown_op', 'Operation is not supported.');
  const args = Object.hasOwn(request, 'args') ? request.args : {};
  const [fields, run, optional = {}] = entry;
  if (!record(args) ||
    !Object.keys(fields).every(key => Object.hasOwn(args, key) && fields[key](args[key], args)) ||
    !Object.keys(args).every(key => Object.hasOwn(fields, key) || (Object.hasOwn(optional, key) && optional[key](args[key])))) {
    return fail('invalid_args', `Invalid arguments for ${request.op}.`);
  }
  try { return reply(true, run(args)); }
  catch (error) { return fail('rule_error', error.message); }
}

const input = createInterface({ input: process.stdin, crlfDelay: Infinity });
for await (const line of input) {
  let output;
  try { output = JSON.stringify(handle(line)); }
  catch { output = JSON.stringify({ ok: false, state: {}, result: {
    code: 'serialization_error', message: 'Could not serialize the response.',
  } }); }
  if (!process.stdout.write(`${output}\n`)) await once(process.stdout, 'drain');
}
