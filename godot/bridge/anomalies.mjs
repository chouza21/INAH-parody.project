// Native anomaly view rules for La Casa v0.8 (ported from src/anomaliasVista07.js
// and the tables it reads). The live partida owns every state transition; this
// module validates wire arguments and keeps the view-only selectors (labels,
// room choice, TV mode, photo panel) in JS so the native controller cannot drift.
import { ecoJuan07, llamadaAnonima07 } from '../../src/visitantes07.mjs';

// etiquetas from src/anomaliasVista07.js: [prompt label, examination notice].
export const anomalyLabels = {
  AP01: ['Observar el cuadro', 'No recuerdas que este cuadro fuese así.'],
  AP02: ['Revisar la estantería', 'No queda ni un solo libro.'],
  AP03: ['Examinar la televisión invertida', 'Estás bastante seguro de que ayer no estaba así.'],
  AP04: ['Comprobar el reloj', 'Se oye el tictac, pero las agujas no avanzan.'],
  AP05: ['Mirar la fotografía', 'Ha vuelto a mirar al objetivo.'],
  AP06: ['Examinar la silla', '¿Quién se sentaría aquí para mirar la pared?'],
  AP07: ['Observar el reflejo', 'Al volver a mirar, estás solo.'],
  AN02: ['Escuchar los pasos', 'Se han callado. No hay nadie en tu habitación.'],
  AN03: ['Contestar la llamada', ''],
  AN04: ['Examinar las interferencias', 'La señal no viene del canal de noticias.'],
  AN05: ['Abrir la puerta', 'No hay nadie dentro.'],
  AN06: ['Observar la silueta', 'Ni siquiera se mueve.'],
  AN07: ['Seguir la voz', 'La voz de Juan venía de una habitación vacía.'],
  AN01: ['Examinar la ventana', 'Ya no hay nadie al otro lado del cristal.'],
};
// habitaciones from src/anomaliasVista07.js. `inside` mirrors each `dentro(p)`
// predicate so GDScript can evaluate the same region without owning the rule.
export const anomalyRooms = {
  principal: { x: -1.2, z: -2.38, w: 1.24, name: 'tu dormitorio', inside: { x_lt: -1.2, z_lt: -1.1 } },
  secundario: { x: 1.2, z: -3.56, w: 1.24, name: 'el dormitorio de invitados', inside: { x_gt: 1.2, z_lt: -2 } },
  bano: { x: 1.2, z: -0.38, w: 1.08, name: 'el baño', inside: { x_gt: 1.2, z_gt: -2, z_lt: 1 } },
};
const roomKeys = ['principal', 'secundario', 'bano'];
const planarKeys = ['AN02', 'AN05', 'AN07'];
const plano = {
  channel: 'DOCUMENTOS  /  Cabaña',
  title: 'El plano',
  text: 'Mi casa no tiene dos plantas.',
  alt: 'El plano de la cabaña incluye una escalera hacia una segunda planta sin verificar.',
  image: 'res://assets/anomalies/plano.png',
};
export const llamadaAnonima = {
  title: 'LÍNEA EXTERIOR  /  Sin identificar',
  pages: [llamadaAnonima07],
};

// Source: const modoTV = (a) => (a.variante === 'casa' && a.resta < 5 && a.resta > 2 ? 'casa' : 'estatica');
export function modoTV(a) {
  return a?.variante === 'casa' && a.resta < 5 && a.resta > 2 ? 'casa' : 'estatica';
}

// Source room pick inside nocturna(): player must be outside, the room empty,
// and AN05 additionally keeps the silhouette away from the player's doorway.
export function elegirSala(key, px, pz, empty = {}) {
  const posibles = key === 'AN02' ? ['principal'] : roomKeys;
  return posibles.find((k) => {
    const h = anomalyRooms[k];
    if (inside(k, px, pz)) return false;
    if (empty[k] !== true) return false;
    return key !== 'AN05' || Math.abs(px - h.x) > 0.31 || Math.abs(pz - h.z) > 0.9;
  }) ?? null;
}

export function inside(room, x, z) {
  const b = anomalyRooms[room]?.inside;
  if (!b) return false;
  if ('x_lt' in b && !(x < b.x_lt)) return false;
  if ('x_gt' in b && !(x > b.x_gt)) return false;
  if ('z_lt' in b && !(z < b.z_lt)) return false;
  if ('z_gt' in b && !(z > b.z_gt)) return false;
  return true;
}

export function anomaliesActive(state) {
  return state.anomaliasActivas07().map((a) => ({ ...a }));
}

export function anomaliesMeta() {
  return {
    labels: anomalyLabels,
    eco: { ...ecoJuan07 },
    rooms: anomalyRooms,
    room_order: roomKeys,
    llamada: llamadaAnonima,
    plano: { ...plano },
  };
}

// tecla('P') presentation; view-side checks (dialogue open, key repeat) stay in GDScript.
export function anomaliesPlano(state) {
  if (!state.visitantes07?.planoRecibido || state.persecucion?.activa || state.final || state.terror07?.muerte)
    return null;
  return { ...plano };
}

const isKey = (value) => typeof value === 'string' && Object.hasOwn(anomalyLabels, value);
const isRoom = (value) => typeof value === 'string' && roomKeys.includes(value);
const positive = (value) => typeof value === 'number' && Number.isFinite(value) && value > 0;
const nonNegative = (value) => typeof value === 'number' && Number.isFinite(value) && value >= 0;
const finite = (value) => typeof value === 'number' && Number.isFinite(value);
const isPlanoKey = (value) => value === 'AN02' || value === 'AN05' || value === 'AN07';
const isMirrorKey = (value) => value === 'AP07';
const isMirrorMark = (value) => value === 1 || value === 2;
const isRoomMap = (value) => value !== null && typeof value === 'object' && !Array.isArray(value) &&
  Object.keys(value).every((k) => roomKeys.includes(k) && typeof value[k] === 'boolean');

export const validators = { isKey, isRoom, positive, nonNegative, finite, isPlanoKey, isMirrorKey, isMirrorMark, isRoomMap };

// Engine-compatible operation table ([name, [fields, run, optional]]).
// `getState` lets engine.mjs keep one table across `load`/`reset` replacements.
export function anomalyOperations(getState) {
  return [
    ['anomalies_active', [{}, () => anomaliesActive(getState())]],
    ['anomalies_meta', [{}, () => anomaliesMeta()]],
    ['examinar_anomalia', [{ key: isKey }, (args) => getState().examinarAnomalia07(args.key)]],
    ['iniciar_anomalia', [{ key: isKey, segundos: positive }, (args) => getState().iniciarAnomalia07(args.key, args.segundos, args.sala),
      { sala: isRoom }]],
    ['avanzar_anomalia', [{ key: isKey, dt: positive }, (args) => getState().avanzarAnomalia07(args.key, args.dt)]],
    ['agotar_anomalia', [{ key: isKey }, (args) => getState().agotarAnomalia07(args.key)]],
    ['ofrecer_visitante', [{}, () => getState().ofrecerVisitante07()]],
    ['asignar_sala_anomalia', [{ key: (v) => v === 'AN05', sala: isRoom }, (args) => {
      const evento = getState().anomaliaActiva07(args.key);
      if (!evento) return false;
      evento.sala = args.sala;
      return true;
    }]],
    ['marcar_mirada_anomalia', [{ key: isMirrorKey, mirada: isMirrorMark }, (args) => {
      const evento = getState().anomaliaActiva07(args.key);
      if (!evento) return false;
      evento.mirada = args.mirada;
      return true;
    }]],
    ['anomalies_plano', [{}, () => anomaliesPlano(getState())]],
    ['anomalies_tv_mode', [{}, (args) => modoTV({ variante: args.variante ?? null, resta: args.resta }),
      { variante: (v) => v === null || (typeof v === 'string' && v.length <= 16), resta: nonNegative }]],
    ['anomalies_room', [{ key: isPlanoKey, x: finite, z: finite },
      (args) => elegirSala(args.key, args.x, args.z, args.empty ?? {}), { empty: isRoomMap }]],
  ];
}

// Convenience helpers for node tests and direct hosts (mirror the op table).
export function createAnomalyHost(state) {
  const getState = () => state;
  const ops = Object.fromEntries(anomalyOperations(getState).map(([name, [fields, run, optional = {}]]) => [name,
    (args = {}) => {
      const record = args !== null && typeof args === 'object' && !Array.isArray(args);
      const valid = record && Object.keys(fields).every((k) => Object.hasOwn(args, k) && fields[k](args[k], args)) &&
        Object.keys(args).every((k) => Object.hasOwn(fields, k) || (Object.hasOwn(optional, k) && optional[k](args[k])));
      if (!valid) throw Error(`Invalid arguments for ${name}.`);
      return run(args);
    }]));
  return ops;
}
