import test from 'node:test';
import assert from 'node:assert/strict';

// Import dynamically so RED reports the missing feature rather than stopping test discovery.
const estado = () => import('./src/anomalias07.mjs');
const visitantes = () => import('./src/visitantes07.mjs');
async function conVisitantes(raw = {}, extra = {}) {
  const { extensionVisitantes07 } = await visitantes();
  return Object.assign(await juego(raw, extra), extensionVisitantes07(raw));
}
async function juego(raw = {}, extra = {}) {
  const { extensionAnomalias07 } = await estado();
  return Object.assign({ dia: 4, noche: false, tiempo: 0, visita: null, pendientes: [], siguiente: 4,
    apto: id => ['isma', 'juan', 'pablo', 'gabri'].includes(id), vistos: {}, naturaleza: {} },
    extensionAnomalias07(raw), extra);
}
const rng = (...valores) => () => {
  assert.ok(valores.length, 'tirada no prevista');
  return valores.shift();
};

test('la jornada selecciona uno de los siete AP y persiste un fallo exacto al 50 %', async () => {
  for (let i = 0; i < 7; i++) {
    const s = await juego();
    s.amanecerAnomalias07(rng(0.4999, (i + 0.1) / 7, ...(i === 0 ? [0.8] : [])));
    assert.deepEqual(s.anomaliasActivas07().map(a => a.key), [`AP0${i + 1}`]);
    const copia = await juego(JSON.parse(JSON.stringify(s)));
    copia.amanecerAnomalias07(rng());
    assert.deepEqual(copia.anomaliasActivas07(), s.anomaliasActivas07());
  }
  const s = await juego();
  s.amanecerAnomalias07(rng(0.5));
  s.amanecerAnomalias07(rng());
  assert.deepEqual(s.anomaliasActivas07(), []);
  s.dia++;
  s.amanecerAnomalias07(rng(0, 0.99));
  assert.equal(s.anomaliasActivas07()[0].key, 'AP07');
});

test('la ventana tiene 30 % separado de la jornada y del resto de la noche', async () => {
  for (let i = 0; i < 6; i++) {
    const s = await juego();
    s.amanecerAnomalias07(rng(0.9));
    s.noche = true;
    s.anochecerAnomalias07(rng(0.2999, 0, (i + 0.1) / 6, ...([2,5].includes(i) ? [0.2] : [])));
    assert.deepEqual(s.anomaliasActivas07().map(a => a.key), ['AN01', `AN0${i + 2}`]);
    const copia = await juego(JSON.parse(JSON.stringify(s)), { noche: true });
    copia.anochecerAnomalias07(rng());
    assert.deepEqual(copia.anomaliasActivas07(), s.anomaliasActivas07());
  }
  const s = await juego({}, { noche: true });
  s.anochecerAnomalias07(rng(0.3, 0.8));
  assert.deepEqual(s.anomaliasActivas07(), []);
});

test('las escenas bloqueadas y los pedidos vigentes no disparan una anomalía incompatible', async () => {
  const s = await juego({}, { noche: true, bloqueada: () => true });
  s.anochecerAnomalias07(rng(0.1, 0.9));
  assert.deepEqual(s.anomaliasActivas07(), []);
  s.bloqueada = () => false;
  assert.deepEqual(s.anomaliasActivas07().map(a => a.key), ['AN01']);
  s.dia++;
  s.pedidoMunicion = s.dia + 1;
  s.anochecerAnomalias07(rng(0.3, 0, 0.4));
  assert.equal(s.anomaliasActivas07().some(a => a.key === 'AN03'), false);
});

test('una anomalía viva se puede fotografiar antes de examinar y no se repone después', async () => {
  const s = await juego({}, { noche: true });
  s.anochecerAnomalias07(rng(0.1, 0.9));
  assert.equal(s.anomaliaActiva07('AN01')?.key, 'AN01');
  assert.deepEqual(s.anomalias07.descubiertas, []);
  assert.equal(s.examinarAnomalia07('AN01'), true);
  assert.deepEqual(s.anomalias07.descubiertas, ['AN01']);
  const copia = await juego(JSON.parse(JSON.stringify(s)), { noche: true });
  copia.anochecerAnomalias07(rng());
  assert.equal(copia.anomaliaActiva07('AN01'), null);
  assert.equal(copia.examinarAnomalia07('AN01'), false);
});

test('un episodio con duración se pausa en una escena prioritaria y no vuelve tras expirar', async () => {
  const s = await juego({}, { noche: true });
  s.anochecerAnomalias07(rng(0.8, 0, 0.4, 0.1));
  assert.equal(s.iniciarAnomalia07('AN04', 8), true);
  s.avanzarAnomalia07('AN04', 3);
  s.visita = 'yorick';
  assert.equal(s.avanzarAnomalia07('AN04', 10), false);
  s.visita = null;
  assert.equal(s.anomaliaActiva07('AN04').resta, 5);
  assert.equal(s.avanzarAnomalia07('AN04', 5), true);
  assert.equal(s.anomaliaActiva07('AN04'), null);
  const copia = await juego(JSON.parse(JSON.stringify(s)), { noche: true });
  assert.equal(copia.iniciarAnomalia07('AN04', 8), false);
});

test('una entrega futura no ocupa hoy el teléfono y una obligatoria sí', async () => {
  const s = await juego({}, { noche: true, obra07: { pedido: 0 }, capitulo063: { herramientas: 0 } });
  s.anochecerAnomalias07(rng(0.8, 0, 0.2));
  assert.equal(s.anomaliaActiva07('AN03')?.key, 'AN03');
  s.pedidoMunicion = s.dia + 1;
  assert.equal(s.anomaliaActiva07('AN03'), null);
  s.pedidoMunicion = 0;
  assert.equal(s.anomaliaActiva07('AN03')?.key, 'AN03');
});

test('la Vigía espera una de las dos noches siguientes y no adelanta una visita normal', async () => {
  const s = await conVisitantes({}, { noche: true, tiempo: 20, estados: {}, casa: [] });
  s.anochecerAnomalias07(rng(0, 0.9));
  assert.equal(s.ofrecerVisitante07(), null);
  assert.equal(s.examinarAnomalia07('AN01', rng(0)), true);
  assert.equal(s.ofrecerVisitante07(), null);
  s.dia++;
  s.pendientes.push('yorick');
  assert.equal(s.ofrecerVisitante07(), null);
  s.dia++;
  s.pendientes.length = 0;
  assert.equal(s.ofrecerVisitante07(), 'vigia');
  assert.equal(s.visita, 'vigia');
  const copia = await conVisitantes(JSON.parse(JSON.stringify(s)), { dia: 6, noche: true, tiempo: 20, visita: s.visita, estados: s.estados, casa: [] });
  const { escenaVisitante07 } = await visitantes();
  const plan = escenaVisitante07(copia, 'vigia');
  assert.equal(plan.inicio.at(-1).text, 'Ayer había una más');
  assert.deepEqual(plan.opciones.find(o => o[0] === '¿Quieres entrar?')[1]().map(x => x.text), ['No', 'Todavía no']);
  plan.opciones.at(-1)[3].fin();
  assert.equal(copia.visita, null);
  assert.deepEqual(copia.casa, []);
  assert.deepEqual(copia.visitantes07.vigiaVistas, [6]);
  assert.equal(copia.ofrecerVisitante07(), null);
});

test('el Hombre del Plano requiere tres descubrimientos distintos y entrega una sola pista', async () => {
  const a = { anomalias07: { descubiertas: ['AP02', 'AP02', 'AN01', 'falsa'] } };
  const s = await conVisitantes(a, { noche: true, tiempo: 8, estados: {}, casa: [], objetos: {} });
  assert.equal(s.ofrecerVisitante07(), null);
  s.anomalias07.descubiertas.push('AN05');
  assert.equal(s.ofrecerVisitante07(), 'plano');
  const { escenaVisitante07, reaccionesAnomalia07 } = await visitantes();
  const plan = escenaVisitante07(s, 'plano');
  assert.match(plan.inicio.find(x => x.id === 'relato').text, /escalera.*segunda planta/);
  assert.equal(s.objetos.plano, undefined);
  assert.equal(plan.onInicio(), true);
  assert.equal(s.objetos.plano, 'yo');
  assert.equal(plan.onInicio(), false);
  plan.opciones.at(-1)[3].fin();
  assert.equal(s.ofrecerVisitante07(), null);
  assert.ok(reaccionesAnomalia07(s, 'isma').some(x => x[0] === 'Enseñarle el plano'));
  s.apto = () => false;
  assert.deepEqual(reaccionesAnomalia07(s, 'isma'), []);
});
