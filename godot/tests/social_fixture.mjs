// Real La Casa 0.8 social-scene outputs for the native gate (godot/tests/social_vista.gd).
// Every expected cuadro comes from the real src/escenaSocial08.js (which calls
// src/social08.mjs enmarcarSocial08) run on a real partida save or on crafted
// state facts. No transform, pose or framing value is copied by hand.
import assert from 'node:assert/strict';
import { partida } from '../../src/estado.mjs';
import { cuadroSocial08 } from '../../src/escenaSocial08.js';
import { enmarcarSocial08 } from '../../src/social08.mjs';
import { renovationView } from '../bridge/renovation.mjs';
import { transformacionMuebleObra07 } from '../../src/obra07.mjs';

const casa = ['juan', 'isma', 'maxim', 'switchboy', 'gabri', 'pablo', 'astolfo'];
// ciclo06.js `especiales`, mirrored by social_vista.gd's TEMPORALES.
const temporales = ['doble', 'yorick', 'inspector', 'repartidor', 'vendedor', 'persona'];

const seed = (overrides = {}) => {
	const estados = Object.fromEntries(casa.map(id => [id, 'alojado']));
	const dia = overrides.dia ?? 12;
	return {
		dia, casa: casa.slice(), estados,
		llegada: Object.fromEntries(casa.map(id => [id, 10])),
		vistos: {},
		// Pin the anomaly roll and use the same determinism as the browser tests.
		anomalias07: { dia, diurna: null },
		...overrides,
	};
};

function factsOf(s) {
	const ids = new Set([...casa, ...Object.keys(s.estados ?? {})]);
	const apto = Object.fromEntries([...ids].map(id => [id, !!s.apto(id)]));
	return {
		dia: s.dia,
		apto,
		persecucion: s.persecucion?.activa?.id ?? '',
		pablo_aislado: !!s.pabloAislado07?.(),
		silla08: s.silla08?.estado ?? '',
		silla_obra07: transformacionMuebleObra07(s, 'silla').slice(0, 2),
		maxim_cuarto: !!s.maxim08?.cuarto,
	};
}

function factsState(facts) {
	const delta = facts.silla_obra07 ?? [0, 0];
	const moved = delta[0] !== 0 || delta[1] !== 0;
	const legacy = delta[0] === -0.14;
	return {
		dia: facts.dia,
		apto: id => !!facts.apto[id],
		temporal: id => temporales.includes(id),
		persecucion: { activa: facts.persecucion ? { id: facts.persecucion } : null },
		pabloAislado07: () => !!facts.pablo_aislado,
		silla08: { estado: facts.silla08 ?? 'intacta' },
		maxim08: { cuarto: facts.maxim_cuarto ? 1 : 0 },
		// Rebuild the same silla offset through the real source rule.
		muebleMovidoObra07: id => id === 'silla' && moved && !legacy,
		novedades062: { movidos: legacy ? [2] : [] },
		obra07: { informadas: 0 },
	};
}

const cases = [];
const addReal = (name, overrides, evento) => {
	const save = seed(overrides);
	const s = partida(JSON.stringify(save), () => 0.92);
	const facts = factsOf(s);
	const enmarcado = enmarcarSocial08(s, evento);
	const cuadro = cuadroSocial08(s, evento);
	assert.deepEqual(cuadro, cuadroSocial08(factsState(facts), evento));
	cases.push({ name, save, facts, evento, enmarcado: enmarcado && {
		lugar: enmarcado.lugar ?? null, encuadre: enmarcado.encuadre ?? null,
		participantes: enmarcado.participantes,
	}, expected: cuadro });
};
const addFacts = (name, facts, evento) => {
	const s = factsState(facts);
	const enmarcado = enmarcarSocial08(s, evento);
	const cuadro = cuadroSocial08(s, evento);
	cases.push({ name, save: null, facts, evento, enmarcado: enmarcado && {
		lugar: enmarcado.lugar ?? null, encuadre: enmarcado.encuadre ?? null,
		participantes: enmarcado.participantes,
	}, expected: cuadro });
};

// --- Salón: base, sin Isma, con Astolfo, sofá con y sin Maxim ---------------
addReal('salon_isma', {}, { k: 'JI01', participantes: ['juan', 'isma'] });
addReal('salon_sin_isma', {}, { k: 'JI01', participantes: ['juan', 'maxim'] });
addReal('salon_astolfo', {}, { k: 'JI02', participantes: ['astolfo', 'juan'] });
addReal('salon_astolfo_con_isma', {}, { k: 'JI02', participantes: ['isma', 'astolfo'] });
addReal('salon_sofa_maxim', {}, { k: 'social08:sofa', lugar: 'salon', encuadre: 'sofa', participantes: ['maxim', 'juan'] });
addReal('salon_sofa_sin_maxim', {}, { lugar: 'salon', encuadre: 'sofa', participantes: ['juan', 'isma'] });
addReal('salon_sofa_maxim_sin_isma', {}, { lugar: 'salon', encuadre: 'sofa', participantes: ['maxim', 'gabri'] });
addReal('salon_sofa_maxim_con_isma', {}, { lugar: 'salon', encuadre: 'sofa', participantes: ['maxim', 'isma'] });

// --- Cocina: ajedrez, silla rota/apanada, silla de obra movida y legado ----
addReal('cocina_ajedrez', {}, { k: 'ajedrez08:3', participantes: ['maxim', 'pablo', 'isma'] });
addReal('cocina_ajedrez_sin_isma', {}, { k: 'social08:tablero', lugar: 'cocina', encuadre: 'ajedrez', participantes: ['maxim', 'pablo'] });
addReal('cocina_isma_rota', { silla08: { estado: 'rota' } }, { k: 'MI05', participantes: ['isma', 'gabri', 'juan'] });
addReal('cocina_isma_apanada', { silla08: { estado: 'apanada' } }, { k: 'MI05', participantes: ['isma', 'gabri', 'juan'] });
addReal('cocina_isma_ajedrez_rota', { silla08: { estado: 'rota' } }, { k: 'ajedrez08:1', participantes: ['isma', 'maxim', 'pablo'] });
addReal('cocina_isma_obra07_movida', { obra07: { informadas: 2 } }, { k: 'MI05', participantes: ['isma', 'juan'] });
addReal('cocina_isma_ajedrez_movida', { obra07: { informadas: 2 } }, { k: 'ajedrez08:2', participantes: ['isma', 'maxim', 'pablo'] });
addReal('cocina_isma_legacy_silla', { novedades062: { movidos: [2] } }, { k: 'MI05', participantes: ['isma', 'juan'] });
addReal('cocina_bebida_con_isma', {}, { k: 'JM03', participantes: ['isma', 'maxim'] });
addReal('cocina_sin_isma', {}, { k: 'MI05', participantes: ['maxim', 'juan'] });

// --- Pablo aislado (investigacion07.analisisDia + dia + apto) ---------------
const aislado = { dia: 10, investigacion07: { analisisDia: 9 }, anomalias07: { dia: 10, diurna: null } };
addReal('pablo_aislado_investigacion', aislado, { k: 'GP13', participantes: ['pablo', 'gabri'] });
addReal('pablo_aislado_fuera', aislado, { k: 'MI05', lugar: 'cocina', participantes: ['pablo', 'maxim'] });
addReal('pablo_aislado_gp99', aislado, { k: 'GP99', participantes: ['gabri', 'maxim'] });
addReal('pablo_no_aislado_fuera_dia', { dia: 13, investigacion07: { analisisDia: 9 }, anomalias07: { dia: 13, diurna: null } },
	{ k: 'MI05', participantes: ['pablo', 'maxim'] });
addReal('pablo_no_aislado_gp99', { dia: 13, investigacion07: { analisisDia: 9 }, anomalias07: { dia: 13, diurna: null } },
	{ k: 'GP99', participantes: ['gabri', 'maxim'] });
addReal('gp13_con_cuarto_sin_aislado', { maxim08: { cuarto: 11 } }, { k: 'GP13', participantes: ['maxim', 'gabri'] });
addReal('gp13_con_cuarto_y_aislado', { ...aislado, maxim08: { cuarto: 9 } }, { k: 'GP13', participantes: ['gabri', 'maxim'] });

// --- Otras estancias y enmarcados automáticos -------------------------------
addReal('pasillo_pm02', {}, { k: 'PM02', participantes: ['juan', 'maxim'] });
addReal('pasillo_p08', {}, { k: 'P08', participantes: ['gabri', 'switchboy'] });
addReal('despensa_bebida_sin_isma', {}, { k: 'JM03', participantes: ['maxim', 'juan'] });
addReal('despensa_bebida_mf05', {}, { k: 'MF05', participantes: ['maxim', 'gabri'] });
addReal('investigacion_astolfo', {}, { k: 'GP14', lugar: 'investigacion', participantes: ['astolfo', 'maxim'] });
addReal('gp01_astolfo_salon', {}, { k: 'GP01', participantes: ['astolfo', 'juan'] });
addReal('gp10_sin_astolfo_cocina', {}, { k: 'GP10', participantes: ['gabri', 'maxim'] });
addReal('gagtv_salon', {}, { k: 'gagTV062:chiste', participantes: ['juan', 'maxim'] });
addReal('vg_salon', {}, { k: 'VG01', participantes: ['juan', 'maxim'] });
addReal('tele_salon', {}, { k: 'tele', participantes: ['juan', 'maxim'] });

// --- Semilla determinista (día + puntos de código de k) ---------------------
addReal('seed_zz', {}, { k: 'ZZ', participantes: ['juan', 'maxim'] });
addReal('seed_emoji', {}, { k: '😀x', participantes: ['juan', 'maxim'] });
addReal('seed_sin_k', {}, { participantes: ['juan', 'maxim'] });
addReal('seed_dia_uno', { dia: 1 }, { k: 'ZZ', participantes: ['juan', 'maxim'] });
addReal('seed_dia_7_gp99', { dia: 7 }, { k: 'GP99', participantes: ['gabri', 'maxim'] });
addReal('seed_dia_8_gp99', { dia: 8 }, { k: 'GP99', participantes: ['gabri', 'maxim'] });
addReal('seed_dia_9_gp99', { dia: 9 }, { k: 'GP99', participantes: ['gabri', 'maxim'] });
addReal('seed_dia_10_gp99', { dia: 10 }, { k: 'GP99', participantes: ['gabri', 'maxim'] });

// --- Participantes: dedupe, ignorados y líneas sin lista explícita ---------
addReal('dedupe_e_ignorados', {}, { k: 'MI05', participantes: ['maxim', 'juan', 'maxim', 'yo', 'protagonista', 'relato'] });
addReal('lineas_sin_participantes', {}, { k: 'MI05', lineas: [
	{ id: 'maxim', text: 'a' }, { id: 'relato', text: 'b' }, { id: 'maxim', text: 'c' }, { id: 'juan', text: 'd' },
] });

// --- Rechazos ---------------------------------------------------------------
addReal('un_solo_participante', {}, { k: 'MI05', participantes: ['maxim'] });
addReal('sin_participantes', {}, { k: 'MI05' });
addReal('investigacion_pablo_no_aislado_plaza', {}, { k: 'GP14', lugar: 'investigacion', participantes: ['pablo', 'gabri'] });
addReal('despensa_demasiada_gente', {}, { lugar: 'despensa', participantes: ['maxim', 'juan', 'gabri'] });

const baseFacts = {
	dia: 12, apto: { maxim: true, juan: true, isma: true, gabri: true, pablo: true, astolfo: true, doble: true },
	persecucion: '', pablo_aislado: false, silla08: 'intacta', maxim_cuarto: false,
};
const craftedFacts = input => {
	const s = factsState({ ...baseFacts, ...input });
	return {
		dia: s.dia,
		apto: Object.fromEntries(Object.keys(input.apto ?? baseFacts.apto).map(id => [id, s.apto(id)])),
		persecucion: s.persecucion.activa?.id ?? '',
		pablo_aislado: s.pabloAislado07(),
		silla08: s.silla08.estado,
		silla_obra07: transformacionMuebleObra07(s, 'silla').slice(0, 2),
		maxim_cuarto: !!s.maxim08.cuarto,
	};
};
addFacts('temporal_rechazado', craftedFacts({}), { k: 'MI05', participantes: ['maxim', 'juan', 'doble'] });
addFacts('persecucion_rechazada', craftedFacts({ persecucion: 'juan' }), { k: 'MI05', participantes: ['maxim', 'juan'] });
addFacts('persecucion_otro_no_afecta', craftedFacts({ persecucion: 'gabri' }), { k: 'MI05', participantes: ['maxim', 'juan'] });
addFacts('lugar_vacio_no_elige', craftedFacts({}), { k: 'ZZ', lugar: '', participantes: ['juan', 'maxim'] });

console.log(JSON.stringify({ cases }));
