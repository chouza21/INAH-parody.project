import test from 'node:test';
import assert from 'node:assert/strict';
import * as p from './src/persecucion061.mjs';

const terror = await import('./src/terror07.mjs').catch(e => {
  if (e.code === 'ERR_MODULE_NOT_FOUND' && e.url?.endsWith('/src/terror07.mjs')) return {};
  throw e;
});

const base = {noche:true, dia:5, casa:['astolfo'], naturaleza:{astolfo:'impostor'}, estados:{astolfo:'alojado'}};
const estado = raw => ({...base, ...raw, ...p.guardarPersecucion(raw), apto(id){return this.casa.includes(id) && this.estados[id] === 'alojado';}});

test('cada ronda de cinco segundos conserva el 25% y el progreso al cargar', () => {
  assert.equal(typeof p.turno07, 'function');
  let llamadas=0;
  const tirar = () => { llamadas++; return .25; };
  const s = estado({dia:4});
  assert.equal(p.turno07(s, 100, tirar), null);
  assert.equal(llamadas,0);
  s.dia=5;
  assert.equal(p.turno07(s, 7, tirar), null);
  assert.equal(llamadas,1);
  const carga=estado(JSON.parse(JSON.stringify(s)));
  assert.equal(p.turno07(carga, 2, () => assert.fail('ronda sin completar')), null);
  assert.equal(p.turno07(carga, 1, () => .249999), 'astolfo');
  assert.equal(p.turno07(carga, 100, () => assert.fail('noche consumida')), null);
});

test('una tirada favorable espera fuera de cámara sin volver a tirar', () => {
  assert.equal(typeof p.turno07, 'function');
  const s=estado({});
  assert.equal(p.turno07(s, 100, () => 0, () => true), null);
  const carga=estado(JSON.parse(JSON.stringify(s)));
  assert.equal(p.turno07(carga, .1, () => assert.fail('tirada guardada')), 'astolfo');
  assert.equal(p.turno07(carga, 100, () => assert.fail('noche consumida')), null);
});

test('la agenda obligatoria tiene prioridad y Pablo sólo sale tras el desbloqueo', () => {
  const s = estado({dia:7,casa:['juan','pablo','maxim','isma','astolfo','monoco','yorick'],
    naturaleza:{juan:'impostor',pablo:'impostor',maxim:'impostor',isma:'humano',astolfo:'impostor',monoco:'impostor',yorick:'impostor'},
    estados:{juan:'alojado',pablo:'alojado',maxim:'alojado',isma:'alojado',astolfo:'inconsciente',monoco:'alojado',yorick:'alojado'},
    pendientes:['gojo']});
  const no = () => assert.fail('no debe tirar sin candidato o con visita');
  assert.equal(p.turno07(s, 30, no),null);
  s.pendientes=[];
  assert.equal(p.turno07(s, 30, no),null);
  s.pabloPuedeAcechar07=()=>true;
  s.bloqueoAcecho07=()=>true;
  assert.equal(p.turno07(s, 30, no),null);
  s.bloqueoAcecho07=()=>false;
  assert.equal(p.turno07(s, 30, ()=>0),'pablo');
});

const conTerror = raw => Object.assign(estado(raw), terror.extensionTerror07(raw));
const gabri = {casa:['gabri'],estados:{gabri:'alojado'},naturaleza:{gabri:'impostor'},revolver:true};
test('el contacto de Gabri guarda el aviso completo y un atasco no letal para mañana', () => {
  const s=conTerror(gabri);
  s.persecucion.activa={id:'gabri',v:7,fase:'seguir',x:1,z:2};
  assert.equal(p.contacto07(s,.3,false), null);
  assert.equal(p.contacto07(s,.3).id,'gabri');
  assert.equal(s.final,undefined);
  assert.equal(s.bano07(),false);
  assert.equal(terror.gabriAtasco07.length,13);
  assert.deepEqual(terror.gabriAtasco07.at(-1),{id:'gabri',text:'Era bastante urgente'});
  const carga=conTerror(JSON.parse(JSON.stringify(s)));
  assert.deepEqual(carga.terror07.gabri,{dia:5,x:1,z:2});
  assert(carga.finGabri07());
  assert.equal(carga.terror07.gabri,null);
  assert.equal(carga.finGabri07(),false);
  carga.dia=6;
  assert(carga.bano07());
  assert.equal(carga.repararBano07(),false);
  carga.dia=7;
  assert(carga.bano07());
  carga.dia=8;
  assert.equal(carga.bano07(),false);
});

test('Isma alojado puede reparar el baño y una partida vieja conserva el atasco', () => {
  const s=conTerror({capitulo063:{atasco:5},casa:['isma'],estados:{isma:'alojado'}});
  assert(s.bano07());
  assert(s.repararBano07());
  assert.equal(s.bano07(),false);
  assert.equal(conTerror(JSON.parse(JSON.stringify(s))).bano07(),false);
});

test('el revólver elimina permanentemente a Gabri antes de que pueda explicar el atasco', () => {
  const s=conTerror(gabri);
  s.persecucion.activa={id:'gabri',v:7,fase:'paseo',x:1,z:2};
  s.muertes=[];
  s.muerte=id=>{s.estados[id]='muerto';s.muertes.push({id});};
  assert.equal(p.disparar(s,'gabri'),false);
  assert(p.iniciarCarga(s,()=>0));
  assert.equal(p.avanzarCarga(s,6),'lista');
  assert(p.disparar(s,'gabri'));
  assert.equal(s.estados.gabri,'muerto');
  assert.deepEqual(s.muertes.at(-1).suelo,[1,2]);
  s.dia++;
  assert.equal(s.bano07(),false);
});

test('sólo los impostores aptos alcanzan al jugador; la muerte se guarda antes de completar la cinemática', () => {
  for (const [id,clave] of Object.entries({astolfo:'astolfo-noche',pablo:'pablo',switchboy:'switchboy',isma:'isma'})) {
    const s=conTerror({dia:12,casa:[id],naturaleza:{[id]:'impostor'},estados:{[id]:'alojado'},revolver:true});
    s.pabloPuedeAcechar07=()=>false;
    s.persecucion.activa={id,v:7,fase:'seguir',x:0,z:0,lista:true};
    if (id==='pablo') assert.equal(p.contacto07(s,.3),null);
    s.pabloPuedeAcechar07=()=>true;
    assert.equal(p.contacto07(s,.8),null);
    assert.equal(p.contacto07(s,.3,false),null);
    s.visita='gojo';
    assert.equal(p.contacto07(s,.3),null);
    s.visita=null;
    assert.equal(p.contacto07(s,.3).id,id);
    assert.equal(s.persecucion.activa,null);
    assert.equal(s.final,'cinematica07');
    assert.equal(s.terror07.muerte.clave,clave);
    assert.equal(p.disparar(s,id),false);
    assert.equal(p.contacto07(s,.3),null);
    const carga=conTerror(JSON.parse(JSON.stringify(s)));
    assert.equal(terror.prepararMuerte07(carga).id,id);
    assert(terror.terminarMuerte07(carga));
    assert.equal(carga.final,'fin');
    assert.equal(terror.terminarMuerte07(carga),false);
    assert.equal(terror.pantallaMuerte07(carga).titulo,terror.guionesMuerte07[clave].titulo);
  }
});

test('el fallo del ultimátum conserva la variante de Astolfo incluso si se recarga al girarse', () => {
  const s=conTerror({final:'giro',dia:7,decision:'gabri'});
  assert.equal(terror.prepararMuerte07(s).id,'astolfo');
  assert.equal(s.final,'cinematica07');
  assert.equal(s.terror07.muerte.clave,'astolfo-ultimatum');
  assert.equal(terror.prepararMuerte07(conTerror(JSON.parse(JSON.stringify(s)))).titulo,'GAME OVER — ELEGISTE A LA PERSONA EQUIVOCADA');
  const correcta=conTerror({dia:7,decision:'astolfo',casa:[]});
  assert.equal(terror.prepararMuerte07(correcta),null);
});

test('las cinco muertes reproducen todas sus voces, pistas y efectos antes del fundido final', () => {
  const titulos={
    'astolfo-ultimatum':'GAME OVER — ELEGISTE A LA PERSONA EQUIVOCADA',
    'astolfo-noche':'GAME OVER — NO DEBERÍAS HABER SALIDO DE TU HABITACIÓN',
    pablo:'GAME OVER — MUERTO DE ABURRIMIENTO',
    switchboy:'GAME OVER — NO TIENES MÁS VIDAS',
    isma:'GAME OVER — REFORMA INTEGRAL',
  };
  for (const [clave,titulo] of Object.entries(titulos)) {
    const g=terror.guionesMuerte07[clave];
    assert.equal(g?.titulo,titulo);
    assert(g.duracion>=15 && g.duracion<=30);
    const voces=[], pistas=[], efectos=[], fotogramas=[];
    let terminadas=0;
    const r=terror.reproducirMuerte07(g,{
      voz:(l,segundos)=>{ assert(segundos>0); voces.push(l); },
      pista:k=>pistas.push(k), fx:k=>efectos.push(k),
      fotograma:t=>fotogramas.push(t), terminar:()=>terminadas++,
    });
    for (let t=0;t<g.duracion-.15;t+=.1) r.paso(.1);
    assert.equal(terminadas,0);
    r.paso(.5);
    r.paso(30);
    assert.equal(terminadas,1);
    assert.equal(fotogramas.at(-1),g.duracion);
    assert.deepEqual(voces,g.lineas.map(({id,text})=>({id,text})));
    assert(voces.some(x=>x.id===g.id) && voces.some(x=>x.id==='protagonista'));
    assert(pistas.includes(`muerte07-${g.id}`));
    assert(efectos.length>0);
  }
  assert.deepEqual(terror.guionesMuerte07.pablo.lineas.map(x=>x.id),[
    'pablo','protagonista','pablo','pablo','protagonista','pablo','pablo','protagonista','pablo','pablo','protagonista','pablo','pablo',
  ]);
});