import assert from 'node:assert/strict';
import { test } from 'node:test';
import { partida } from './src/estado.mjs';

const modulo = () => import('./src/investigacion07.mjs');
async function cargar(raw) {
  return partida(JSON.stringify(raw), () => .9);
}
function avanzar(s, dias = 1) {
  for (let i = 0; i < dias; i++) {
    s.dia++;
    s.amanecerInvestigacion07();
  }
}
async function preparar(rol = 'humano', extra = {}) {
  return cargar({dia: 8, casa: ['pablo'], naturaleza: {pablo: rol}, objetos: {colmillo: 'yo'}, ...extra});
}
function entregar(s) {
  assert(s.entregar('colmillo'));
  assert.equal(s.investigacion07.colmilloDia, s.dia);
  assert.equal(s.registrarColmillo07(), false); // entregar ya registró la muestra
}

test('la entrega inicia dos días de análisis y luego tres días completos de aislamiento para ambos roles', async () => {
  for (const rol of ['humano', 'impostor']) {
    let s = await preparar(rol);
    assert.equal(s.registrarColmillo07(), false);
    assert.equal(s.pabloPuedeAcechar07(), false);
    assert.equal(s.pabloAislado07(), false);
    entregar(s);
    assert.equal(s.investigacion07.colmilloDia, 8);
    avanzar(s);
    assert.equal(s.registrarColmillo07(), false);
    assert.equal(s.investigacion07.analisisDia, 0);
    assert.equal(s.pabloPuedeAcechar07(), false);
    for (let dia = 1; dia <= 3; dia++) {
      avanzar(s);
      s = await cargar(s);
      assert.equal(s.investigacion07.analisisDia, 10);
      assert.equal(s.diaAislamientoPablo07(), dia);
      assert.equal(s.pabloAislado07(), true);
      assert.equal(s.pabloPuedeAcechar07(), false);
    }
    avanzar(s);
    assert.equal(s.pabloAislado07(), false);
    assert.equal(s.pabloPuedeAcechar07(), rol === 'impostor');
    s.estados.pablo = 'inconsciente';
    assert.equal(s.pabloPuedeAcechar07(), false);
    s.estados.pablo = 'alojado';
    s.casa = [];
    assert.equal(s.pabloPuedeAcechar07(), false);
  }
});

test('un guardado 0.6 con colmillo entregado migra sin suponer cuándo se entregó', async () => {
  let s = await preparar('impostor', {objetos: {colmillo: 'pablo'}});
  assert.equal(s.investigacion07.colmilloDia, 8);
  assert.equal(s.pabloPuedeAcechar07(), false);
  avanzar(s);
  s = await cargar(s);
  assert.equal(s.investigacion07.colmilloDia, 8);
  assert.equal(s.investigacion07.analisisDia, 0);
  avanzar(s);
  assert.equal(s.diaAislamientoPablo07(), 1);
});

const base = {inicio: [{id: 'pablo', text: 'Hola'}], opciones: [['Charla habitual', () => [], 'habitual']]};
const buscar = (plan, k) => plan.opciones.find((opcion) => opcion[2] === k);
function escoger(plan, k) {
  const [, contestar, , meta] = buscar(plan, k);
  const lineas = contestar();
  meta?.fin?.();
  return lineas;
}
test('el plan no delata el rol antes del análisis y solo la rama humana comparte y presta la cámara', async () => {
  const {planInvestigacionPablo07: plan} = await modulo();
  const humano = await preparar();
  const impostor = await preparar('impostor');
  for (const s of [humano, impostor]) {
    assert.equal(plan(s, 'pablo', false, base), base);
    assert.equal(s.recibirCamaraPablo07(), false);
    entregar(s);
    avanzar(s);
  }
  const pregunta = 'pablo07:colmillo';
  const respuesta = (s) => escoger(plan(s, 'pablo', false, base), pregunta);
  assert.deepEqual(respuesta(humano), respuesta(impostor));
  assert.equal(plan(humano, 'pablo', true, base), base);
  for (const s of [humano, impostor]) avanzar(s);
  const informe = respuesta(humano);
  assert.equal(informe.length, 16);
  assert.equal(informe[6].text, 'Creo que estamos ante entidades conocidas como Wendigos');
  assert.deepEqual(informe.at(-2), {id: 'protagonista', text: '¿No podías haber empezado por eso?'});
  assert.equal(humano.conclusionesPablo07(), true);
  assert.equal(impostor.conclusionesPablo07(), false);
  assert.equal(respuesta(impostor)[0].text, 'Todavía no he obtenido resultados concluyentes');
  assert.equal(humano.recibirCamaraPablo07(), false);
  avanzar(humano, 3);
  avanzar(impostor, 3);
  assert.equal(buscar(plan(impostor, 'pablo', false, base), 'pablo07:camara'), undefined);
  assert.equal(impostor.recibirCamaraPablo07(), false);
  assert.equal(escoger(plan(humano, 'pablo', false, base), 'pablo07:camara').length, 6);
  assert.equal(humano.tieneCamara07(), true);
  assert.equal((await cargar(humano)).tieneCamara07(), true);
  assert.equal(buscar(plan(humano, 'pablo', false, base), 'pablo07:camara'), undefined);
});

test('las tres jornadas del dormitorio y los cinco vecinos tienen intervenciones propias', async () => {
  const {planInvestigacionPablo07: plan} = await modulo();
  let s = await preparar('impostor', {casa: ['pablo', 'juan', 'maxim', 'gabri', 'isma', 'switchboy']});
  entregar(s);
  avanzar(s, 2);
  const dias = ['Necesito algo de privacidad', '¿Has escuchado algo durante la noche?', 'Creo que finalmente estoy preparado para continuar'];
  for (let i = 0; i < dias.length; i++) {
    const p = plan(s, 'pablo', false, base);
    assert.equal(p.inicio[0].text, dias[i]);
    p.onInicio();
    s = await cargar(s);
    assert.equal(plan(s, 'pablo', false, base).inicio[0].text, 'Hola');
    avanzar(s);
  }
  assert.equal(plan(s, 'pablo', false, base).inicio[0].text, 'Hola');
  s.dia -= 2;
  for (const [id, texto] of Object.entries({juan: 'Pablo se ha encerrado en una habitación', maxim: 'Finalmente se ha callado', gabri: 'Buah, el historiador está en su arco de personaje', switchboy: 'Igual está intentando completar algún juego', isma: 'Buah, rey, igual deberíamos dejarle tranquilo unos días'})) {
    assert.deepEqual(escoger(plan(s, id, false, base), 'pablo07:vecino:' + id)[0], {id, text: texto});
  }
  s.estados.juan = 'muerto';
  assert.equal(plan(s, 'juan', false, base), base);
});

test('el impostor guarda su informe hasta su muerte; las notas sobreviven incluso si Yorick se lleva el cuerpo', async () => {
  const {accionNotasPablo07} = await modulo();
  let s = await preparar('impostor');
  entregar(s);
  avanzar(s, 5);
  assert.equal(accionNotasPablo07(s), null);
  assert.equal(s.informeConocido07(), false);
  s.muerte('pablo', 'jugador');
  s.seis.entregados.push('pablo');
  s = await cargar(s);
  const accion = accionNotasPablo07(s);
  assert.equal(s.tieneCamara07(), false);
  assert.equal(accion.titulo, 'INFORME SOBRE EL COLMILLO');
  assert.equal(accion.lineas[0].text, 'Conclusión: las criaturas son Wendigos.');
  assert.deepEqual(accion.lineas.at(-1), {id: 'protagonista', text: 'El cabrón podía resumir'});
  assert.equal(accion.confirmar(), true);
  assert.equal(accion.confirmar(), false);
  s = await cargar(s);
  assert.equal(s.informeConocido07(), true);
  assert.equal(s.tieneCamara07(), true);
  assert.equal(accionNotasPablo07(s), null);
});

test('si Pablo muere o es secuestrado antes de recibir el colmillo, el escritorio acepta la muestra de Juan más tarde', async () => {
  const {accionNotasPablo07, accionInformeEscritorio07} = await modulo();
  for (const estado of ['muerto', 'secuestrado', 'ausente']) {
    let s = await preparar('humano', {objetos: {colmillo: 'juan'}});
    s.retirar('pablo', estado);
    s = await cargar(s);
    const notas = accionNotasPablo07(s);
    assert.equal(notas.titulo, 'NOTAS DE INVESTIGACIÓN');
    assert.equal(notas.lineas.some(l => l.text.includes('Wendigos')), false);
    notas.confirmar();
    assert.equal(s.tieneCamara07(), true);
    assert.equal(s.informeConocido07(), false);
    assert.equal(accionInformeEscritorio07(s), null);
    s.visita = 'juan';
    s.salida = s.dia - 1;
    assert.equal(s.resolver(true), true);
    const analizar = accionInformeEscritorio07(s);
    assert.equal(analizar.titulo, 'INFORME SOBRE EL COLMILLO');
    assert.equal(analizar.confirmar(), true);
    s = await cargar(s);
    assert.equal(s.informeConocido07(), true);
    assert.equal(accionInformeEscritorio07(s), null);
    assert.equal(s.objetos.colmillo, 'yo');
    assert.equal(s.pabloPuedeAcechar07(), false);
  }
});

test('las notas recuperan el colmillo entregado cuando Pablo no acabó su análisis', async () => {
  const {accionNotasPablo07, accionInformeEscritorio07} = await modulo();
  let s = await preparar();
  entregar(s);
  s.estados.pablo = 'inconsciente';
  avanzar(s, 2);
  assert.equal(accionNotasPablo07(s), null);
  s.muerte('pablo', 'alcohol');
  s = await cargar(s);
  assert.equal(accionNotasPablo07(s).confirmar(), true);
  assert.equal(s.objetos.colmillo, 'yo');
  assert.equal(accionInformeEscritorio07(s).confirmar(), true);
  assert.equal(s.investigacion07.analisisDia, 0);
});

const residente = (id, clara = true) => ({tipo: 'residente', id, clara});
const visitante = (id) => ({tipo: 'visitante', id, clara: true});
const anomalia = (id, clara = true) => ({tipo: 'anomalia', id, clara});
async function prepararCamara(rolGabri = 'impostor') {
  const s = await preparar('humano', {
    casa: ['pablo', 'gabri', 'juan', 'maxim', 'switchboy', 'isma'],
    naturaleza: {pablo: 'humano', gabri: rolGabri},
  });
  entregar(s);
  avanzar(s, 5);
  assert(s.recibirCamaraPablo07());
  return s;
}

test('la cámara exige fenómenos reales y distintos, guarda la galería y no revela roles sin calibrar', async () => {
  let s = await prepararCamara();
  s.anomaliasActivas07 = () => [{key: 'AP01'}];
  assert.equal(s.fotografiar07(anomalia('AP99')), null);
  assert.equal(s.fotografiar07(anomalia('AN07')), null);
  assert.equal(s.fotografiar07(residente('gabri')).foto.resultado, null);
  assert.equal(s.fotografiar07(residente('juan')).foto.evidencia, null);
  assert.equal(s.fotografiar07(anomalia('AP01', false)).foto.evidencia, null);
  assert.equal(s.fotografiar07(anomalia('AP01')).nueva, true);
  avanzar(s);
  assert.equal(s.fotografiar07(anomalia('AP01')).nueva, false);
  s.visita = 'repartidor';
  assert.equal(s.fotografiar07(visitante('repartidor')).foto.evidencia, null);
  s = await cargar(s);
  assert.deepEqual(s.evidenciasFoto07(), ['AP01']);
  assert.equal(s.fotos07().length, 6);
  assert.equal(s.calibrarCamara07('pablo'), false);
});

test('las 14 anomalías, el cuadro rojo y los visitantes espectrales dan categorías válidas únicas', async () => {
  const s = await prepararCamara();
  const codigos = ['AP', 'AN'].flatMap(prefijo => Array.from({length: 7}, (_, i) => `${prefijo}0${i + 1}`));
  const categorias = [];
  for (const id of codigos) {
    s.anomaliasActivas07 = () => [{key: id}];
    categorias.push(s.fotografiar07(anomalia(id)).foto.evidencia);
  }
  s.noche = true;
  const cuadro = {tipo: 'cuadro', id: 'cuadroYorick', clara: true};
  assert.equal(s.fotografiar07(cuadro), null);
  s.estados.astolfo = 'muerto';
  categorias.push(s.fotografiar07(cuadro).foto.evidencia);
  for (const id of ['vigia', 'hombrePlano', 'yorick']) {
    s.visita = id;
    categorias.push(s.fotografiar07(visitante(id)).foto.evidencia);
  }
  assert.deepEqual(categorias.slice(0, 14), codigos);
  assert.equal(new Set(categorias).size, 18);
  assert.deepEqual(s.evidenciasFoto07(), categorias);
});

test('ambas rutas calibran con tres pruebas; solo una fotografía nueva y nítida devuelve un diagnóstico', async () => {
  const {accionCalibrarEscritorio07, planInvestigacionPablo07: plan} = await modulo();
  for (const escritorio of [false, true]) {
    let s = await prepararCamara();
    if (escritorio) {
      s.muerte('pablo', 'alcohol');
      assert(s.recogerNotasPablo07());
    }
    const vieja = s.fotografiar07(residente('gabri')).foto;
    const pruebas = ['AP02', 'AN01', 'AN06'];
    s.anomaliasActivas07 = () => pruebas.map(key => ({key}));
    pruebas.slice(0, -1).forEach(id => s.fotografiar07(anomalia(id)));
    assert.equal(s.calibrarCamara07(escritorio ? 'escritorio' : 'pablo'), false);
    s.fotografiar07(anomalia(pruebas.at(-1)));
    s = await cargar(s);
    assert.equal(s.calibrarCamara07(escritorio ? 'pablo' : 'escritorio'), false);
    if (escritorio) assert(accionCalibrarEscritorio07(s).confirmar());
    else assert.equal(escoger(plan(s, 'pablo', false, base), 'pablo07:calibrar').length, 5);
    s = await cargar(s);
    assert(s.camaraCalibrada07());
    assert.equal(vieja.resultado, null);
    assert.equal(s.fotos07()[0].resultado, null);
    assert.equal(s.fotografiar07(residente('gabri', false)).foto.resultado, null);
    assert.equal(s.fotografiar07(residente('gabri')).foto.resultado, 'impostor');
    assert.equal(s.fotografiar07(residente('juan')).foto.resultado, 'humano');
    s.visita = 'vigia';
    assert.equal(s.fotografiar07(visitante('vigia')).foto.resultado, 'especial');
    assert.equal(s.calibrarCamara07(escritorio ? 'escritorio' : 'pablo'), false);
  }
});

test('reacciones de Pablo: cada retrato nítido conserva su variante y no revela un diagnóstico', async () => {
  const {planInvestigacionPablo07: plan} = await modulo();
  for (const rol of ['humano', 'impostor']) {
    const s = await prepararCamara(rol);
    for (const id of ['gabri', 'isma', 'switchboy']) s.naturaleza[id] = rol;
    s.fotografiar07(residente('juan', false));
    const opciones = () => plan(s, 'pablo', false, base);
    assert(!buscar(opciones(), 'pablo07:foto:juan'));
    for (const id of ['juan', 'maxim', 'gabri', 'isma', 'switchboy']) {
      s.fotografiar07(residente(id));
      const reaccion = escoger(opciones(), 'pablo07:foto:' + id);
      assert(reaccion.every(l => l.id === 'pablo'));
      if (['gabri', 'isma', 'switchboy'].includes(id)) assert.equal(/extraño|irregularidades en la fotografía|coherentes/.test(reaccion[1].text), rol === 'impostor');
    }
    s.visita = 'vigia';
    s.fotografiar07(visitante('vigia'));
    assert.match(escoger(opciones(), 'pablo07:foto:vigia').at(-1).text, /entidad diferente/);
    assert(s.fotos07().every(f => !f.resultado));
  }
});

test('PC01–15: solo tras el informe humano y con los antecedentes de cada conversación', async () => {
  const {planInvestigacionPablo07: plan} = await modulo();
  let s = await prepararCamara();
  const menu = () => plan(s, 'pablo', false, base);
  assert(!buscar(menu(), 'PC01'));
  escoger(menu(), 'pablo07:colmillo');
  s.seis.ritual = 6;
  s.seis.doble = 'confrontado';
  s.visita = 'vigia';
  s.fotografiar07(visitante('vigia'));
  s.visita = null;
  for (let i=1; i<=15; i++) {
    const k = 'PC' + String(i).padStart(2, '0');
    const respuesta = escoger(menu(), k);
    assert(respuesta.length && respuesta.every(l => l.id === 'pablo'));
    s.completar(k);
    s = await cargar(s);
    assert(!buscar(menu(), k));
  }
  s.dia = s.investigacion07.analisisDia;
  assert.equal(plan(s, 'pablo', false, {...base, inicio: 'Hola'}).inicio.at(-1), 'Hola');
});

test('visor, mirilla y escritorio: F solo fuera de charla, evidencia visible, partida persistida y notas junto al cuerpo', async () => {
  const { investigacionVista07 } = await import('./src/investigacionVista07.js');
  const T = await import('three');
  const state = await prepararCamara();
  const scene = new T.Scene(), cam = new T.PerspectiveCamera();
  const root = new T.Mesh(new T.BoxGeometry(), new T.MeshBasicMaterial());
  root.position.z = -3;
  scene.add(root);
  scene.updateMatrixWorld(true);
  const models = {models:{juan:{root}}};
  let puerta, panel, leida, aviso, guardado, blanco = null, accion;
  const talk = {fotoPuerta07(fn){ puerta = fn; }, panel07(...args){ panel = args; }, escena07(...args){ leida = args; }};
  const visor = investigacionVista07({state, scene, cam, models, talk, player:{keys:new Set()},
    objetivoFoto:()=>blanco, aim:()=>accion, notice:t=>{aviso=t;}, save:()=>{guardado=JSON.stringify(state);},
    tag:(obj,label,act)=>{obj.userData.accion={label,act};}, miniatura:()=> 'data:image/jpeg;base64,YQ=='});
  const f = () => visor.tecla({code:'KeyF'});
  talk.abierta=true;
  f();
  assert.equal(state.fotos07().length,0);
  talk.abierta=false;
  assert(f());
  assert.equal(JSON.parse(guardado).investigacion07.fotos[0].id,'juan');
  assert.match(aviso,/0\/3/);
  blanco = anomalia('AN01');
  state.anomaliasActivas07 = () => [{key:'AN01'}];
  f(); f();
  assert.match(aviso,/1\/3/);
  state.visita = 'vigia';
  assert.match(puerta('vigia').aviso,/2\/3/);
  state.visita = 'repartidor';
  assert.match(puerta('repartidor').lineas[0].text,/molest|desconcert/);
  state.visita = null;
  visor.tecla({code:'KeyG'});
  assert.match(panel[0],/EVIDENCIAS/);
  state.muerte('pablo','jugador');
  const cuerpo = new T.Group();
  cuerpo.userData.difunto = 'pablo';
  cuerpo.position.set(1, 0, 3);
  scene.add(cuerpo);
  visor.actualizar();
  const papeles = scene.children.find(obj => obj.name === 'Material de Pablo');
  assert(papeles && papeles.position.distanceTo(cuerpo.position) < 1);
  accion = {label:()=> 'Examinar a Pablo'};
  assert(visor.tecla({code:'KeyE'}));
  assert(leida[0].includes('INFORME'));
  assert(!state.investigacion07.notas);
  leida[2]();
  assert(state.investigacion07.notas);
  visor.actualizar();
  assert(!papeles.parent);
  assert(scene.children.some(obj=>obj.userData.accion?.label()?.includes('Escritorio')));
});

test('el aislamiento usa la pose del dormitorio y no desplaza una escena prioritaria', async () => {
  const {planInvestigacionPablo07: plan} = await modulo();
  const s = await preparar();
  entregar(s);
  avanzar(s,2);
  assert.equal(s.postura('pablo'),'aislado');
  const obligatorio = {...base, evento:'carta'};
  const p = plan(s, 'pablo', false, obligatorio);
  assert.equal(p.inicio[0].text,'Hola');
  assert.equal(plan(s, 'pablo', false, base).inicio[0].text,'Necesito algo de privacidad');
});
