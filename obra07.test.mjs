import assert from 'node:assert/strict';
import { test } from 'node:test';
import * as obra from './src/obra07.mjs';

const base = { dia: 9, dinero: 70, latas: [1, 3], casa: ['isma'], estados: { isma: 'alojado' } };
function partida(raw = base) {
  return { ...structuredClone(raw), ...obra.extensionObra07(raw),
    apto(id) { return this.casa.includes(id) && ['alojado', 'herido'].includes(this.estados[id]); },
  };
}
const recargar = s => partida(JSON.parse(JSON.stringify(s)));
const claves = ['mesa', 'silla', 'nevera', 'sofa', 'cuadro', 'tele'];
const opcion = s => obra.opcionesIsmaObra07(s)[0];

test('cada encargo exige aceptar, confirmar el mueble correcto e informar a Isma en ese orden', () => {
  let s = partida();
  assert.equal(s.moverObra07('mesa'), false);
  assert.equal(s.aceptarObra07('silla'), false);
  assert.equal(s.informarObra07('mesa'), false);
  for (const [i, id] of claves.entries()) {
    assert.equal(s.misionObra07().id, id);
    assert.equal(s.misionObra07().fase, 'oferta');
    const [label, frases, key, meta] = opcion(s);
    assert.equal(typeof label, 'string');
    assert.equal(key, `obra07:aceptar:${id}`);
    assert.ok(frases().every(f => f.id === 'isma'));
    assert.equal(s.misionObra07().fase, 'oferta');
    assert.equal(meta.fin(), true);
    assert.equal(meta.fin(), false);
    assert.equal(s.informarObra07(id), false);
    assert.equal(s.moverObra07(claves[(i + 1) % claves.length]), false);
    s = recargar(s);
    const mover = obra.opcionesMuebleObra07(s, id, () => s.moverObra07(id))[0];
    assert.match(mover[0], /Confirmar/);
    assert.equal(s.misionObra07().fase, 'pendiente');
    assert.equal(mover[3].fin(), true);
    assert.equal(mover[3].fin(), false);
    assert.equal(s.muebleMovidoObra07(id), true);
    s = recargar(s);
    assert.equal(s.misionObra07().fase, 'hecha');
    const informe = opcion(s);
    assert.equal(informe[2], `obra07:informar:${id}`);
    assert.equal(informe[3].fin(), true);
    assert.equal(informe[3].fin(), false);
  }
  assert.equal(s.misionObra07(), null);
  assert.ok(claves.every(id => s.muebleMovidoObra07(id)));
  assert.deepEqual(s.latas, [1, 3]);
});

test('las herramientas solo se desbloquean tras informar de los seis encargos, cuestan $35 y no se entregan hasta el día siguiente', () => {
  let s = partida({ ...base, dinero: 35, obra07: { informadas: 5, aceptada: true, movida: true } });
  assert.equal(s.estadoHerramientasObra07(), 'bloqueadas');
  assert.equal(s.pedirHerramientasObra07(), false);
  assert.equal(s.informarObra07('tele'), true);
  assert.equal(s.estadoHerramientasObra07(), 'disponibles');
  assert.equal(obra.precioHerramientas07, 35);
  assert.equal(s.pedirHerramientasObra07(), true);
  assert.equal(s.dinero, 0);
  assert.equal(s.estadoHerramientasObra07(), 'pedido');
  assert.equal(s.pedirHerramientasObra07(), false);
  assert.equal(s.recibirHerramientasObra07(), false);
  s = recargar(s);
  assert.equal(s.recibirHerramientasObra07(), false);
  s.dia++;
  assert.equal(s.recibirHerramientasObra07(), true);
  assert.equal(s.recibirHerramientasObra07(), false);
  s = recargar(s);
  assert.equal(s.estadoHerramientasObra07(), 'recibidas');
  assert.equal(s.entregarHerramientasObra07(), false);
  const propuesta = opcion(s);
  assert.equal(propuesta[2], 'obra07:ampliacion');
  assert.ok(propuesta[1]().some(({ id, text }) => id === 'isma' && text.includes('segundo piso')));
  assert.equal(propuesta[3].fin(), true);
  assert.equal(s.preparativosObra07(), false);
  const entregar = opcion(s);
  assert.equal(entregar[2], 'obra07:herramientas');
  s.estados.isma = 'inconsciente';
  assert.equal(entregar[3].fin(), false);
  s.estados.isma = 'alojado';
  assert.equal(entregar[3].fin(), true);
  assert.equal(entregar[3].fin(), false);
  s = recargar(s);
  assert.equal(s.preparativosObra07(), true);
  assert.equal(s.estadoHerramientasObra07(), 'entregadas');
  assert.deepEqual(s.latas, [1, 3]);
});

test('un saldo de $34 no compra herramientas ni crea un pedido', () => {
  const s = partida({ ...base, dinero: 34, obra07: { informadas: 6 } });
  assert.equal(s.estadoHerramientasObra07(), 'disponibles');
  assert.equal(s.pedirHerramientasObra07(), false);
  assert.equal(s.dinero, 34);
  assert.equal(s.obra07.pedido, 0);
});

test('una promesa anterior conserva el capítulo; una compra anterior no cobra dos veces', () => {
  const completa = { numero: 2, oferta: 4, entrega: 7, pacto: 8 };
  const s = partida({ ...base, capitulo063: completa });
  assert.equal(s.preparativosObra07(), true);
  assert.equal(s.estadoHerramientasObra07(), 'entregadas');
  assert.equal(s.pedirHerramientasObra07(), false);
  assert.deepEqual(recargar(s).capitulo063, completa);
  assert.equal(s.misionObra07().id, 'mesa');
  let anterior = partida({ ...base, capitulo063: { numero: 1, oferta: 8, herramientas: 10 } });
  assert.equal(anterior.estadoHerramientasObra07(), 'pedido');
  assert.equal(anterior.recibirHerramientasObra07(), false);
  anterior.dia++;
  assert.equal(anterior.recibirHerramientasObra07(), true);
  anterior = recargar(anterior);
  assert.equal(anterior.estadoHerramientasObra07(), 'recibidas');
  assert.equal(anterior.dinero, 70);
  assert.equal(anterior.entregarHerramientasObra07(), false);
  const impaga = partida({ ...base, capitulo063: { numero: 1, oferta: 8 } });
  assert.equal(impaga.estadoHerramientasObra07(), 'bloqueadas');
});

test('Isma recuerda el encargo y solo reaccionan los testigos efectivamente presentes', () => {
  const s = partida({ ...base, casa: ['isma', 'gabri'], estados: { isma: 'alojado', gabri: 'alojado' },
    obra07: { informadas: 1, aceptada: true } });
  const recordar = opcion(s);
  assert.equal(recordar[2], 'obra07:recordar:silla');
  assert.match(recordar[1]()[0].text, /silla/i);
  assert.equal(s.misionObra07().fase, 'pendiente');
  assert.equal(s.moverObra07('silla'), true);
  assert.ok(opcion(s)[1]().some(({ id }) => id === 'gabri'));
  s.seis = { trabajo: s.dia, despido: 0 };
  assert.ok(!opcion(s)[1]().some(({ id }) => id === 'gabri'));
  s.seis.despido = s.dia;
  s.estados.gabri = 'muerto';
  assert.ok(!opcion(s)[1]().some(({ id }) => id === 'gabri'));
});

const cerca = (real, esperado) => assert.ok(Math.abs(real - esperado) < 1e-10, `${real} ≠ ${esperado}`);

test('la silla se acerca 3 cm aun en un guardado antiguo y sus dos poses siguen la silla', () => {
  const s = partida({ ...base, novedades062: { movidos: [2] }, obra07: { informadas: 2 } });
  const [dx, dz] = obra.transformacionMuebleObra07(s, 'silla');
  const original = [2.53 - .14, 5.392 + .13];
  const distancia = (x, z) => Math.hypot(x - 2.62, z - 4.654);
  cerca(distancia(...original) - distancia(2.53 + dx, 5.392 + dz), .03);
  for (const id of ['gabri', 'pablo']) {
    const base = [2.53, .485, 5.32];
    const pose = obra.transformarOcupanteObra07(s, id, 'movil', base, 2.8);
    cerca(pose.base[0], base[0] + dx);
    cerca(pose.base[2], base[2] + dz);
    assert.equal(pose.base[1], base[1]);
    assert.equal(pose.yaw, 2.8);
    assert.deepEqual(obra.transformarOcupanteObra07(s, id, 'mesa', base, 2.8), { base, yaw: 2.8 });
  }
});

test('todas las poses del sofá giran alrededor del mismo centro sin alterar las poses de suelo ni la butaca', () => {
  const s = partida({ ...base, obra07: { informadas: 3, aceptada: true, movida: true } });
  const pivot = [-5.23, 2.41], yaw = Math.PI / 2, basePose = [-5.01, .522, 3.12], giro = -Math.PI / 90;
  for (const [id, pos] of [['juan', 'sofa'], ['juan', 'compartido'], ['maxim', 'calvo'],
    ['switchboy', 'centro'], ['switchboy', 'extremo'], ['isma', 'tercero']]) {
    const { base, yaw: actual } = obra.transformarOcupanteObra07(recargar(s), id, pos, basePose, yaw);
    cerca(actual, yaw + giro);
    cerca(base[0], pivot[0] + (basePose[0] - pivot[0]) * Math.cos(giro) + (basePose[2] - pivot[1]) * Math.sin(giro));
    cerca(base[2], pivot[1] - (basePose[0] - pivot[0]) * Math.sin(giro) + (basePose[2] - pivot[1]) * Math.cos(giro));
    assert.equal(base[1], basePose[1]);
  }
  for (const [id, pos] of [['juan', 'suelo'], ['switchboy', 'secundario'], ['astolfo', 'butaca']])
    assert.deepEqual(obra.transformarOcupanteObra07(s, id, pos, basePose, yaw), { base: basePose, yaw });
});

test('los desplazamientos de cada misión son absolutos, exactos y respetan la tele accidentada de 0.6.2', () => {
  const s = partida({ ...base, obra07: { informadas: 6 }, novedades062: { tele: 7, roturaOida: true } });
  assert.deepEqual(obra.transformacionMuebleObra07(s, 'mesa'), [.02, 0, 0, 0]);
  const [x, z] = obra.transformacionMuebleObra07(s, 'nevera');
  cerca(Math.hypot(x, z), .04);
  assert.ok(x > 0);
  assert.deepEqual(obra.transformacionMuebleObra07(s, 'cuadro'), [0, 0, .01, 0]);
  const [xTele, zTele] = obra.transformacionMuebleObra07(s, 'tele');
  cerca(xTele, .14);
  cerca(zTele, .13);
  assert.deepEqual(obra.transformacionMuebleObra07(partida(), 'mesa'), [0, 0, 0, 0]);
});

test('Pablo aislado no comenta el cuadro y, sin testigos, Isma no contesta a nadie',()=>{
  const s=partida({...base,casa:['isma','pablo'],estados:{isma:'alojado',pablo:'alojado'},obra07:{informadas:4,aceptada:true,movida:true}});
  s.pabloAislado07=()=>true;
  assert.deepEqual(opcion(s)[1]().map(f=>f.id),['isma']);
  assert.doesNotMatch(opcion(s)[1]()[0].text,/aura/);
  s.pabloAislado07=()=>false;
  assert.deepEqual(opcion(s)[1]().map(f=>f.id),['pablo','isma']);
  s.obra07.informadas=3;
  assert.doesNotMatch(opcion(s)[1]()[0].text,/no tienes ojo/);
});
test('el manifiesto de obra cubre encargos, recordatorios, informes y entrega',()=>{
  for(const [informadas,id] of claves.entries()){
    const s=partida({...base,obra07:{informadas}});
    for (const accion of [()=>s.aceptarObra07(id),()=>s.moverObra07(id),()=>s.informarObra07(id)]) {
      for(const f of opcion(s)[1]()) assert.ok(obra.vocesObra07.some(v=>v.id===f.id && v.text===f.text));
      assert.ok(accion());
    }
  }
  for(const f of [...obra.ampliacionObra07,...obra.entregaHerramientas07]) assert.ok(obra.vocesObra07.includes(f));
});
