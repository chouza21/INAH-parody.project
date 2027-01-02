// Rule tests for the native anomaly bridge module against the real v0.8 partida.
import assert from 'node:assert/strict';
import { partida } from '../../src/estado.mjs';
import {
  anomalyLabels, anomalyRooms, anomalyOperations, anomaliesActive, anomaliesMeta, anomaliesPlano,
  createAnomalyHost, elegirSala, inside, llamadaAnonima, modoTV, validators,
} from '../bridge/anomalies.mjs';

const DAY = 2;
const base = {
  dia: DAY, noche: false, dinero: 70, vistos: { boletin: true }, casa: [], estados: {},
  pendientes: [], visita: null, atendida: true, tiempo: 0,
};
const load = (seed = {}) => partida(JSON.stringify({ ...base, ...seed }), () => 0.99);
const daySave = (anomaly, extra = {}) => load({ anomalias07: { dia: DAY, diurna: anomaly }, ...extra });
const nightSave = (anomalias07, extra = {}) => load({
  noche: true, ...extra,
  anomalias07: { noche: DAY, ...anomalias07 },
});

// etiquetas / habitaciones tables stay byte-identical to src/anomaliasVista07.js.
assert.equal(Object.keys(anomalyLabels).length, 14);
assert.deepEqual(anomalyLabels.AP01, ['Observar el cuadro', 'No recuerdas que este cuadro fuese así.']);
assert.deepEqual(anomalyLabels.AN03, ['Contestar la llamada', '']);
assert.deepEqual(anomalyLabels.AN07, ['Seguir la voz', 'La voz de Juan venía de una habitación vacía.']);
assert.deepEqual(Object.keys(anomalyRooms), ['principal', 'secundario', 'bano']);
assert.equal(anomalyRooms.bano.name, 'el baño');
assert.equal(inside('principal', -1.3, -1.2), true);
assert.equal(inside('principal', -1.3, -1.0), false);
assert.equal(inside('secundario', 1.3, -2.1), true);
assert.equal(inside('secundario', 1.1, -2.1), false);
assert.equal(inside('bano', 1.3, 0.5), true);
assert.equal(inside('bano', 1.3, 1.5), false);
assert.deepEqual(llamadaAnonima, {
  title: 'LÍNEA EXTERIOR  /  Sin identificar',
  pages: [{ id: 'Voz desconocida', text: '¿Hay alguien más contigo?', literal: true }],
});
const meta = anomaliesMeta();
assert.equal(meta.eco.saludo, "What's up?");
assert.equal(meta.eco.perdido, 'Mierda, tío, no sé dónde estoy');
assert.equal(meta.plano.channel, 'DOCUMENTOS  /  Cabaña');
assert.equal(meta.plano.title, 'El plano');
assert.equal(meta.plano.text, 'Mi casa no tiene dos plantas.');
assert.equal(meta.plano.image, 'res://assets/anomalies/plano.png');
assert.deepEqual(meta.room_order, ['principal', 'secundario', 'bano']);

// OP TABLE contract (parent registers these verbatim in engine.mjs).
const names = anomalyOperations(() => null).map(([name]) => name);
assert.deepEqual(names, ['anomalies_active', 'anomalies_meta', 'examinar_anomalia', 'iniciar_anomalia',
  'avanzar_anomalia', 'agotar_anomalia', 'ofrecer_visitante', 'asignar_sala_anomalia', 'marcar_mirada_anomalia',
  'anomalies_plano', 'anomalies_tv_mode', 'anomalies_room']);

// AP01: variant load validation, examinar -> transitoria 7 s, avanzar -> fin, discovered.
let s = daySave({ key: 'AP01', variante: 'vigila' });
assert.deepEqual(anomaliesActive(s), [{ key: 'AP01', variante: 'vigila' }]);
const copy = anomaliesActive(s);
copy[0].variante = 'mutado';
assert.equal(anomaliesActive(s)[0].variante, 'vigila');
let ops = createAnomalyHost(s);
assert.equal(ops.examinar_anomalia({ key: 'AP01' }), true);
assert.equal(ops.examinar_anomalia({ key: 'AP01' }), false, 'double examination refused');
assert.equal(s.anomalias07.descubiertas.includes('AP01'), true);
let active = anomaliesActive(s);
assert.equal(active[0].examinada, true);
assert.equal(active[0].resta, 7);
assert.equal(ops.avanzar_anomalia({ key: 'AP01', dt: 3 }), false);
assert.equal(anomaliesActive(s)[0].resta, 4);
assert.equal(ops.avanzar_anomalia({ key: 'AP01', dt: 4 }), true);
assert.deepEqual(anomaliesActive(s), [], 'fin removes the anomaly');
assert.equal(ops.agotar_anomalia({ key: 'AP01' }), false, 'finished anomaly cannot be exhausted');

// Invalid AP01 variant is normalized to null by cargar().
assert.deepEqual(anomaliesActive(daySave({ key: 'AP01', variante: 'inventada' })), [{ key: 'AP01', variante: null }]);

// AP07: mirada round-trips through load; op marks 1 and 2 only.
s = daySave({ key: 'AP07', mirada: 2 });
assert.equal(anomaliesActive(s)[0].mirada, 2);
assert.equal(anomaliesActive(daySave({ key: 'AP07', mirada: 3 }))[0].mirada, undefined);
ops = createAnomalyHost(s);
assert.equal(ops.marcar_mirada_anomalia({ key: 'AP07', mirada: 1 }), true);
assert.equal(anomaliesActive(s)[0].mirada, 1);
assert.equal(ops.agotar_anomalia({ key: 'AP07' }), true);
assert.equal(ops.marcar_mirada_anomalia({ key: 'AP07', mirada: 1 }), false, 'no active AP07');

// AN03 compatibility: a pending order suppresses it.
assert.deepEqual(anomaliesActive(nightSave({ nocturna: { key: 'AN03' } })), [{ key: 'AN03' }]);
assert.deepEqual(anomaliesActive(nightSave({ nocturna: { key: 'AN03' } }, { pedido: DAY + 1 })), []);

// Night: AN01 window + AN04; TV mode selector exact boundaries.
s = nightSave({ ventana: { key: 'AN01' }, nocturna: { key: 'AN04', variante: 'casa' } });
assert.deepEqual(anomaliesActive(s).map((a) => a.key), ['AN01', 'AN04']);
assert.equal(modoTV({ variante: 'casa', resta: 5 }), 'estatica');
assert.equal(modoTV({ variante: 'casa', resta: 4.999 }), 'casa');
assert.equal(modoTV({ variante: 'casa', resta: 2.001 }), 'casa');
assert.equal(modoTV({ variante: 'casa', resta: 2 }), 'estatica');
assert.equal(modoTV({ variante: 'estatica', resta: 4 }), 'estatica');
assert.equal(modoTV({ variante: null, resta: 4 }), 'estatica');
assert.equal(modoTV({ variante: 'casa' }), 'estatica');
assert.equal(modoTV(null), 'estatica');
ops = createAnomalyHost(s);
assert.equal(ops.anomalies_tv_mode({ variante: 'casa', resta: 4 }), 'casa');
assert.equal(ops.anomalies_tv_mode({ variante: 'casa', resta: 5 }), 'estatica');
assert.equal(ops.anomalies_tv_mode({ resta: 3 }), 'estatica');
assert.throws(() => ops.anomalies_tv_mode({ variante: 'casa', resta: -1 }), /Invalid arguments/);
assert.throws(() => ops.anomalies_tv_mode({ variante: 3, resta: 3 }), /Invalid arguments/);

// AN04: examination keeps it active (until resta runs out); iniciar then examinar then avanzar.
assert.equal(ops.iniciar_anomalia({ key: 'AN04', segundos: 7 }), true);
assert.equal(ops.iniciar_anomalia({ key: 'AN04', segundos: 7 }), false, 'already running');
assert.equal(anomaliesActive(s)[1].resta, 7);
assert.equal(ops.examinar_anomalia({ key: 'AN04' }), true);
active = anomaliesActive(s)[1];
assert.equal(active.examinada, true);
assert.equal(active.resta, 7, 'AN04 keeps its timer after examination');
assert.equal(ops.avanzar_anomalia({ key: 'AN04', dt: 2.5 }), false);
assert.equal(anomaliesActive(s)[1].resta, 4.5);
assert.equal(ops.avanzar_anomalia({ key: 'AN04', dt: 4.5 }), true);
assert.deepEqual(anomaliesActive(s).map((a) => a.key), ['AN01']);

// AN01: examining schedules the Vigia visit and finishes immediately.
s = nightSave({ ventana: { key: 'AN01' } });
ops = createAnomalyHost(s);
assert.equal(ops.examinar_anomalia({ key: 'AN01' }), true);
assert.deepEqual(anomaliesActive(s), []);
assert.equal(s.visitantes07.vigiaDesde >= s.dia + 1, true);

// AN06 / AN02 are "a distancia": examination is refused until iniciar sets resta.
for (const key of ['AN06', 'AN02']) {
  s = nightSave({ nocturna: { key } });
  ops = createAnomalyHost(s);
  assert.equal(ops.examinar_anomalia({ key }), false, key + ' refused without resta');
  assert.equal(ops.iniciar_anomalia({ key, segundos: key === 'AN02' ? 18 : 6, sala: 'principal' }), true);
  assert.equal(anomaliesActive(s)[0].sala, 'principal');
  assert.equal(ops.examinar_anomalia({ key }), true, key + ' examined while active');
  if (key === 'AN06') {
    // AN04 and AN06 keep counting down after examination until the TV/room settles.
    active = anomaliesActive(s)[0];
    assert.equal(active.examinada, true);
    assert.equal(active.resta, 6);
    assert.equal(ops.agotar_anomalia({ key }), true);
  } else {
    // AN02 (like the other distance anomalies) ends the night event on examination.
    assert.deepEqual(anomaliesActive(s), []);
  }
  assert.deepEqual(anomaliesActive(s), []);
}
// AN02 only ever appears in the main bedroom.
assert.equal(elegirSala('AN02', 0, 0, { principal: false, secundario: true, bano: true }), null);
assert.equal(elegirSala('AN02', 0, 0, { principal: true, secundario: true, bano: true }), 'principal');
assert.equal(elegirSala('AN02', -1.3, -2.3, { principal: true, secundario: true, bano: true }), null);

// AN07 uses 15 seconds; AN05 gets sala without a timer and finishes when examined.
s = nightSave({ nocturna: { key: 'AN07' } });
ops = createAnomalyHost(s);
assert.equal(ops.iniciar_anomalia({ key: 'AN07', segundos: 15, sala: 'bano' }), true);
assert.equal(anomaliesActive(s)[0].sala, 'bano');
s = nightSave({ nocturna: { key: 'AN05' } });
ops = createAnomalyHost(s);
assert.equal(ops.asignar_sala_anomalia({ key: 'AN05', sala: 'secundario' }), true);
assert.equal(anomaliesActive(s)[0].sala, 'secundario');
assert.equal(anomaliesActive(s)[0].resta, undefined, 'AN05 has no timer');
assert.equal(ops.examinar_anomalia({ key: 'AN05' }), true);
assert.deepEqual(anomaliesActive(s), []);

// Room choice: source order + AN05 doorway clearance + player exclusivity.
assert.equal(elegirSala('AN07', 0, 0, { bano: true }), 'bano');
assert.equal(elegirSala('AN07', 0, 0, {}), null);
assert.equal(elegirSala('AN07', 1.5, 0.5, { principal: true, secundario: true, bano: true }), 'principal');
assert.equal(elegirSala('AN07', 0, 0, { principal: true }), 'principal');
assert.equal(elegirSala('AN07', 0, 0, { principal: true, secundario: true, bano: true }), 'principal');
assert.equal(elegirSala('AN05', 0, 0, { principal: true }), 'principal');
assert.equal(elegirSala('AN05', -1.0, -2.38, { principal: true, secundario: true, bano: true }), 'secundario');
assert.equal(elegirSala('AN05', 1.3, -3.5, { principal: true, secundario: true, bano: true }), 'principal', 'player inside guest room');
assert.equal(elegirSala('AN05', 1.5, -3.56, { principal: true, secundario: true, bano: true }), 'principal');
ops = createAnomalyHost(nightSave({ nocturna: { key: 'AN05' } }));
assert.equal(ops.anomalies_room({ key: 'AN05', x: 0, z: 0, empty: { principal: true } }), 'principal');
assert.throws(() => ops.anomalies_room({ key: 'AP01', x: 0, z: 0 }), /Invalid arguments/);
assert.throws(() => ops.anomalies_room({ key: 'AN05', x: 0, z: 0, empty: { cocina: true } }), /Invalid arguments/);

// ofrecer_visitante: none when daytime; Vigia and plano selection at night.
s = daySave({ key: 'AP03' });
ops = createAnomalyHost(s);
assert.equal(ops.ofrecer_visitante({}), null);
s = nightSave({ nocturna: null }, {
  tiempo: 10, visitantes07: { vigiaDesde: DAY, vigiaHasta: DAY + 1, vigiaVistas: [], vigiaConversaciones: 0 },
});
ops = createAnomalyHost(s);
assert.equal(ops.ofrecer_visitante({}), 'vigia');
assert.equal(s.visita, 'vigia');
assert.equal(ops.ofrecer_visitante({}), null);
assert.deepEqual(anomaliesActive(s), [], 'a visitor still pending disables paranormal anomalies');
assert.equal(s.visita, 'vigia');
s = nightSave({ nocturna: null, descubiertas: ['AP01', 'AP02', 'AP03'] }, {
  tiempo: 10, visitantes07: { planoDia: 0, planoCerrado: 0 },
});
ops = createAnomalyHost(s);
assert.equal(ops.ofrecer_visitante({}), 'plano');

// 'P' plano panel gating.
assert.equal(anomaliesPlano(s), null, 'without plan');
s.visitantes07.planoRecibido = DAY;
assert.deepEqual(anomaliesPlano(s), meta.plano);
s.persecucion.activa = true;
assert.equal(anomaliesPlano(s), null);
s.persecucion.activa = false;
s.final = 'fin';
assert.equal(anomaliesPlano(s), null);
s.final = null;
s.terror07.muerte = true;
assert.equal(anomaliesPlano(s), null);
s.terror07.muerte = false;
assert.deepEqual(createAnomalyHost(s).anomalies_plano({}), meta.plano);

// Validation surface.
assert.equal(validators.isKey('AP01'), true);
assert.equal(validators.isKey('AP99'), false);
assert.equal(validators.isKey('constructor'), false);
assert.throws(() => createAnomalyHost(s).examinar_anomalia({ key: 'nope' }), /Invalid arguments/);
assert.throws(() => createAnomalyHost(s).iniciar_anomalia({ key: 'AN04', segundos: 0 }), /Invalid arguments/);
assert.throws(() => createAnomalyHost(s).iniciar_anomalia({ key: 'AN04', segundos: 2, sala: 'cocina' }), /Invalid arguments/);
assert.throws(() => createAnomalyHost(s).examinar_anomalia({ key: 'AP01', extra: 1 }), /Invalid arguments/);
assert.throws(() => createAnomalyHost(s).asignar_sala_anomalia({ key: 'AN02', sala: 'bano' }), /Invalid arguments/);
assert.throws(() => createAnomalyHost(s).marcar_mirada_anomalia({ key: 'AP07', mirada: 3 }), /Invalid arguments/);

console.log('ANOMALIES_BRIDGE_OK: labels, room choice, TV modes, plano, examination transitions and visitante offers');
