import test from 'node:test';
import assert from 'node:assert/strict';
import {
  extensionViego08, visitasViego08, escenaViego08, poseViego08, amanecerViego08,
  opcionesViego08, socialesViego08, completarSocialViego08,
} from './src/viego08.mjs';
import { bancoViego08, vocesViego08 } from './src/bancoViego08.mjs';
import { extensionRelaciones08 } from './src/relaciones08.mjs';

function estado(data = {}) {
  const s = {
    dia: 5, tiempo: 8, noche: true, visita: null, casa: [], pendientes: [], estados: {},
    llegada: {}, vistos: {}, seis: {}, objetos: {}, ...data, ...extensionViego08(data), ...extensionRelaciones08(data),
    apto(id) { return this.casa.includes(id) && this.estados[id] === 'alojado'; },
    postura(id) { return this.poses?.[id]; },
  };
  return s;
}
function atender(s, etiqueta) {
  const plan = escenaViego08(s, 'viego');
  plan.onInicio?.();
  const opcion = plan.opciones.find(([q]) => q === etiqueta);
  assert.ok(opcion, etiqueta);
  const lineas = opcion[1]();
  opcion[3]?.fin?.();
  return lineas;
}

test('la primera visita es aleatoria desde la noche cinco y no desplaza a Goyo', () => {
  const s = estado({ dia: 4 });
  assert.deepEqual(visitasViego08(s, ['gojo'], () => 0), ['gojo']);
  s.dia++;
  assert.deepEqual(visitasViego08(s, ['gojo'], () => 0.25), ['gojo']);
  assert.deepEqual(visitasViego08(estado(JSON.parse(JSON.stringify(s))), ['gojo'], () => 0), ['gojo']);
  s.dia++;
  assert.deepEqual(visitasViego08(s, ['gojo'], () => 0.249), ['gojo', 'viego']);
});

test('regreso dos noches después, conservado tras saltar la noche y recargar', () => {
  const s = estado({ visita: 'viego', pendientes: ['gojo'] });
  atender(s, 'No he visto a Isolde.');
  assert.equal(s.viego08.primera, 5);
  assert.equal(s.viego08.regreso, 7);
  assert.equal(s.visita, null);
  assert.equal(s.atendida, false);
  assert.equal(s.estados.viego, 'ausente');
  assert.deepEqual(visitasViego08({ ...s, dia: 6 }, [], () => 0), []);
  assert.deepEqual(visitasViego08({ ...s, dia: 7 }, ['gojo'], () => 1), ['gojo', 'viego']);
  const despues = estado({ ...JSON.parse(JSON.stringify(s)), dia: 8 });
  assert.deepEqual(visitasViego08(despues, ['viego', 'gojo'], () => 1), ['gojo', 'viego']);
  for (const etiqueta of ['Puedes entrar.', 'Pareces bastante raro. No quiero dejarte entrar.', 'No voy a dejarte entrar.']) {
    const t = estado({ ...JSON.parse(JSON.stringify(despues)), visita: 'viego' });
    const lineas = atender(t, etiqueta);
    if (etiqueta !== 'Puedes entrar.') {
      assert.equal(lineas[0].expresion, 'viego1B');
      assert.equal(lineas[0].text, 'Ah, ¿que crees que tienes opción?');
    }
    assert.deepEqual(t.casa, ['viego']);
    assert.equal(t.llegada.viego, 8);
    assert.equal(t.final, undefined);
    assert.deepEqual(visitasViego08(t, [], () => 0), []);
  }
});

test('retratos al amanecer siguiente e inspección requerida para confrontarlo', () => {
  const s = estado({ dia: 7, visita: 'viego', casa: ['juan', 'maxim'], estados: { juan: 'alojado', maxim: 'alojado' }, poses: { juan: 'sofa', maxim: 'muro' }, viego08: { primera: 5, regreso: 7 } });
  atender(s, 'Puedes entrar.');
  assert.equal(amanecerViego08(s), false);
  assert.equal(s.viego08.retratos, 0);
  s.noche = false;
  s.dia++;
  assert.equal(amanecerViego08(s), true);
  assert.equal(s.viego08.retratos, 8);
  assert.equal(s.viego08.testigo, 'juan');
  assert.equal(poseViego08(s, 'viego'), 'estanteria');
  assert.equal(opcionesViego08(s, 'viego').some(o => o[2] === 'VGRETRATOS'), false);
  assert.ok(opcionesViego08(s, 'juan').some(o => o[2] === 'VGAVISO:juan'));
  assert.equal(s.inspeccionarRetratosViego08(), true);
  const recarga = estado(JSON.parse(JSON.stringify(s)));
  assert.ok(opcionesViego08(recarga, 'viego').some(o => o[2] === 'VGRETRATOS'));
  assert.equal(amanecerViego08(recarga), false);
  recarga.dia++;
  assert.equal(poseViego08(recarga, 'viego'), 'pasillo');
  recarga.dia += 4;
  assert.equal(poseViego08(recarga, 'viego'), 'pasilloAlt');
});

test('banco íntegro, líneas estables y reacciones con participantes aptos', () => {
  const ids = Array.from({ length: 38 }, (_, i) => `VG${String(i + 1).padStart(2, '0')}`);
  assert.ok(ids.every(id => bancoViego08[id].lineas.length));
  const voz = vocesViego08();
  assert.equal(voz.length, new Set(voz.map(l => l.vozId)).size);
  assert.ok(voz.every(l => l.literal && l.text && l.vozId && l.id));
  assert.equal(bancoViego08.VG37.lineas[0].musica, 'viegoRomantico');
  assert.equal(bancoViego08.VG29.lineas[0].expresion, 'viego5');
  const s = estado({ dia: 8, noche: false, casa: ['juan', 'isma', 'viego'], estados: { juan: 'alojado', isma: 'alojado', viego: 'alojado' }, viego08: { primera: 5, regreso: 7, entrada: 7 } });
  assert.equal(socialesViego08(s).some(g => g.k === 'VGJU01'), false);
  s.seis = { yorick: 5, gotica: true };
  const g = socialesViego08(s).find(g => g.k === 'VGJU01');
  assert.deepEqual(g.participantes, ['viego', 'juan']);
  assert.ok(g.relaciones.some(([de, a, n]) => de === 'viego' && a === 'juan' && n < 0));
  assert.ok(g.lineas.some(l => l.id === 'juan' && l.expresion === 'viego5' && l.expresionId === 'viego'));
  assert.equal(g.musica, 'viego');
  s.estados.juan = 'muerto';
  assert.ok(socialesViego08(s).every(g => !g.participantes.includes('juan')));
});

test('escuchar, provocar e intentar quitar los retratos afecta a Viego sin borrar los retratos', () => {
  const s = estado({ dia: 8, noche: false, casa: ['viego'], estados: { viego: 'alojado' },
    vistos: { VGRETRATOS: true }, viego08: { primera: 5, entrada: 7, retratos: 8, inspeccion: 8 } });
  const elegir = k => {
    const o = opcionesViego08(s, 'viego').find(x => x[2] === k);
    assert.ok(o, k);
    o[3]?.fin();
    s.vistos[k] = true;
  };
  elegir('VG01');
  elegir('VG02');
  assert.equal(s.relacion08('viego', 'yo'), 1);
  elegir('VGRESPETO');
  assert.equal(s.relacion08('viego', 'yo'), 4);
  elegir('VG29');
  elegir('VG29');
  assert.equal(s.relacion08('viego', 'yo'), 0);
  elegir('VGQUITAR');
  assert.equal(s.relacion08('viego', 'yo'), -2);
  assert.equal(s.viego08.retratos, 8);
  completarSocialViego08(s, 'VGPA04');
  completarSocialViego08(s, 'VGPA04');
  const recarga = estado(JSON.parse(JSON.stringify(s)));
  completarSocialViego08(recarga, 'VGPA04');
  assert.equal(recarga.relacion08('viego', 'pablo'), 4);
  assert.equal(recarga.relacion08('pablo', 'viego'), 2);
});
