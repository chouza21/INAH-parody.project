import assert from 'node:assert/strict';
import { test } from 'node:test';
import { partida } from '../../src/estado.mjs';
import { investigationHost } from '../bridge/investigation.mjs';

function stateWithCamera() {
  const state = partida();
  state.dia = 4;
  state.investigacion07.camara = 'basica';
  state.casa = ['juan', 'switchboy'];
  Object.assign(state.estados, { juan: 'alojado', switchboy: 'alojado' });
  Object.assign(state.naturaleza, { juan: 'impostor', switchboy: 'humano' });
  return state;
}
const target = (tipo, id, clara = true) => ({ tipo, id, clara });

test('current, detected targets alone can record evidence; duplicates do not advance calibration', () => {
  const state = stateWithCamera();
  state.anomalias07.dia = state.dia;
  state.anomalias07.diurna = { key: 'AP01', variante: 'una' };
  const h = investigationHost(state);
  assert.equal(h.gallery().title, 'Álbum vacío');
  assert.equal(h.capture(target('anomalia', 'AP02')).photo, null);
  assert.equal(h.capture(target('cuadro', 'cuadroYorick')).photo, null);
  assert.equal(h.capture(target('residente', 'no-existe')).photo, null);
  assert.equal(h.capture(target('residente', 'juan', 'yes')).photo, null);
  assert.equal(state.fotos07().length, 0);
  assert.equal(h.capture(target('anomalia', 'AP01', false)).photo.evidencia, null);
  assert.equal(h.capture(target('anomalia', 'AP01')).new_evidence, true);
  const repeated = h.capture(target('anomalia', 'AP01'));
  assert.equal(repeated.new_evidence, false);
  assert.match(repeated.notice, /Evidencia repetida · 1\/3 evidencias/);
  assert.equal(h.gallery().index, 2);
  assert.match(h.gallery({ index: 0 }).text, /Imagen borrosa/);
  assert.equal(h.gallery({ index: 12 }), null);
  state.persecucion.activa = { id: 'juan' };
  assert.equal(h.capture(target('residente', 'juan')).photo, null);
});

test('desk collects Pablo’s notes and analyzes the fang only after the scene acknowledgment', () => {
  const state = partida();
  state.estados.pablo = 'muerto';
  state.objetos.colmillo = 'pablo';
  const h = investigationHost(state);
  assert.equal(h.status().camera, false);
  assert.deepEqual(h.desk().options.map(x => x.id), ['notes']);
  assert.equal(h.confirm({ id: 'notes' }), false);
  assert.match(h.action({ id: 'notes' }).title, /NOTAS DE INVESTIGACIÓN/);
  assert.equal(state.investigacion07.notas, false);
  h.cancel();
  assert.equal(h.confirm({ id: 'notes' }), false);
  assert.ok(h.action({ id: 'notes' }).pages.length);
  assert.equal(h.confirm({ id: 'notes' }), true);
  assert.equal(h.confirm({ id: 'notes' }), false);
  assert.equal(state.objetos.colmillo, 'yo');
  assert.equal(h.status().camera, true);
  assert.deepEqual(h.desk().options.map(x => x.id), ['analyze', 'gallery', 'instructions']);
  assert.ok(h.action({ id: 'analyze' }));
  assert.equal(state.informeConocido07(), false);
  assert.equal(h.confirm({ id: 'analyze' }), true);
  assert.equal(state.informeConocido07(), true);
  assert.equal(h.action({ id: 'calibrate' }), null);
});

test('calibration and Spanish diagnoses use original state; save/load keeps gallery metadata', () => {
  const state = stateWithCamera();
  state.investigacion07.notas = state.investigacion07.informeConocido = true;
  const h = investigationHost(state);
  assert.equal(h.capture(target('residente', 'juan')).photo.resultado, null);
  for (const id of ['AP01', 'AP02', 'AP03']) {
    state.anomalias07.dia = state.dia;
    state.anomalias07.diurna = { key: id, variante: 'una' };
    assert.equal(h.capture(target('anomalia', id)).new_evidence, true);
  }
  assert.ok(h.action({ id: 'calibrate' }));
  assert.equal(state.camaraCalibrada07(), false);
  assert.equal(h.confirm({ id: 'calibrate' }), true);
  const captured = h.capture(target('residente', 'juan'));
  assert.equal(captured.save, true);
  assert.equal(captured.photo.resultado, 'impostor');
  assert.match(captured.notice, /Anomalía compatible con Wendigo: impostor/);
  const loaded = investigationHost(partida(JSON.stringify(state)));
  assert.deepEqual(loaded.gallery(), h.gallery());
  const albumPhoto = h.gallery().photo;
  albumPhoto.id = 'changed';
  assert.equal(h.gallery().photo.id, 'juan');
});

test('Switchboy scene is day-only and acknowledges the real story flag once', () => {
  const state = stateWithCamera();
  const h = investigationHost(state);
  const first = h.capture(target('residente', 'switchboy'));
  assert.equal(first.scene.id, 'switchboy_photo');
  assert.equal(first.scene.pages.every(line => line.literal === true), true);
  assert.equal(state.vistos.SW706, undefined);
  assert.equal(h.confirm({ id: 'switchboy_photo' }), true);
  assert.equal(state.vistos.SW706, true);
  assert.equal(h.capture(target('residente', 'switchboy')).scene, null);
});

test('porch capture requires current portrait payload and rejects the decisive visit', () => {
  const state = stateWithCamera();
  state.noche = true;
  state.visita = 'vigia';
  const h = investigationHost(state);
  assert.equal(h.capture(target('visitante', 'vigia')).photo, null);
  assert.equal(h.capture({ ...target('visitante', 'vigia'), imagen: 'https://example.test/photo.jpg' }).photo, null);
  // Minimal wire signature for dispatch tests; real JPEG decode is exercised by the Godot graphics test.
  const imagen = 'data:image/jpeg;base64,/9j/2Q==';
  assert.equal(h.capture({ ...target('visitante', 'plano'), imagen }).photo, null);
  const visit = h.capture({ ...target('visitante', 'vigia'), imagen });
  assert.equal(visit.photo.evidencia, 'vigia');
  assert.equal(visit.photo.imagen, imagen);
  assert.match(visit.scene.pages[0].text, /La Vigía no parpadea/);
  state.visita = 'gojo';
  state.dia = 7;
  state.casa.push('astolfo');
  assert.equal(state.decisiva(), true);
  assert.equal(h.capture({ ...target('visitante', 'gojo'), imagen }).photo, null);
});
