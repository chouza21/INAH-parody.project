import test from 'node:test';
import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';
import { partida } from './src/estado.mjs';
import { extensionTerror07 } from './src/terror07.mjs';
import { misionesObra07 } from './src/obra07.mjs';
import { personas } from './src/dialogos.js';

// Solo se sustituye la mirilla 3D: los planes y retratos 07 son reales.
const hooks = registerHooks({load(url, context, next) {
  if (url.endsWith('/src/figuras.js')) return { shortCircuit:true, format:'module', source:`export const exterior = () => (_, id) => 'actor:' + id;` };
  return next(url, context);
}});
const { charla } = await import('./src/charla.js');
hooks.deregister();
const noop = () => {};
function elemento() {
  return { children:[], parentElement:{}, classList:{add:noop}, before:noop, setAttribute:noop,
    toggleAttribute:noop, removeAttribute:noop, scrollIntoView:noop,
    replaceChildren(...items){this.children=items;}, append(item){this.children.push(item);},
    getContext:()=>new Proxy({}, {get:()=>()=>({addColorStop:noop})}), toDataURL:()=> 'data:image/png;retrato' };
}
function entorno(t, casa=['isma'], datos={}) {
  const ui = {}, voces=[], guardados=[], puertas=[];
  globalThis.document={createElement:elemento,getElementById:id=>ui[id]??=elemento()};
  t.after(()=>delete globalThis.document);
  const s=partida(JSON.stringify({dia:9,casa,llegada:Object.fromEntries(casa.map(id=>[id,2])),...datos}),()=>.99);
  Object.assign(s,extensionTerror07({terror07:{banoDesde:9}}));
  const talk=charla(s,null,()=>guardados.push(s.dinero),{puerta:id=>{
    assert(!['vigia','plano'].includes(id),'un visitante paranormal no tiene ficha de residente');
    puertas.push(id);
  },place:noop,habla:noop,salida:noop},
    {speak:text=>voces.push(text),stopVoice:noop});
  const menu=()=>ui.options.children.map(o=>o.textContent);
  function terminar(){for(let i=0;talk.pendiente && i<100;i++) talk.key('Enter'); assert(!talk.pendiente);}
  function elegir(texto){const i=menu().findIndex(q=>q.includes(texto));assert(i>=0,menu().join('; '));
    for(let n=0;n<i;n++) talk.key('ArrowDown'); talk.key('Enter');}
  return {talk,s,menu,terminar,elegir,ui,voces,guardados,puertas};
}

test('Isma ofrece la misión actual en lugar de la reforma y responde sin rimas',t=>{
  const {talk,s,menu,terminar,elegir,voces}=entorno(t);
  s.seis.eventos.push('reforma');
  talk.visita('isma'); terminar();
  assert(!menu().some(q=>/cambiarías en la casa|Aceptar petición/.test(q)));
  voces.length=0; elegir('Aceptar encargo'); terminar();
  assert.deepEqual(voces,misionesObra07[0].encargo.map(l=>l.text));
  assert(s.obra07.aceptada);
});

test('el teléfono vende herramientas por $35 tras los seis encargos, y conserva el pedido',t=>{
  const {talk,s,menu,elegir,ui,guardados}=entorno(t);
  s.dinero=35;
  talk.telefono();
  assert(!menu().some(q=>q.includes('herramientas')));
  for (const {id} of misionesObra07) {
    assert(s.aceptarObra07(id)); assert(s.moverObra07(id)); assert(s.informarObra07(id));
  }
  talk.telefono(); elegir('Herramientas de construcción por $35');
  assert.equal(guardados.at(-1),0);
  assert.match(ui.line.textContent,/Herramientas en camino/);
  assert.equal(s.obra07.pedido,s.dia+1);
  assert(!menu().some(q=>q.includes('por $35')));
});

for (const id of ['vigia','plano']) test(`la mirilla abre a ${id} y permite terminar su visita`,t=>{
  const {s,talk,ui,terminar,elegir}=entorno(t,[],{noche:true,visita:id,pendientes:[]});
  talk.visita(id,true);
  assert.match(ui.portrait.src,/^data:image\/png/);
  terminar();
  elegir('Irse');
  assert.equal(s.visita,null);
  assert(!talk.abierta);
  if (id==='plano') assert.equal(s.objetos.plano,'yo');
});

test('el diálogo jugable de Pablo entrega la cámara y la modifica tras tres evidencias',t=>{
  const {talk,s,ui,terminar,elegir,menu}=entorno(t,['pablo'],{
    dia:13,naturaleza:{pablo:'humano'},objetos:{colmillo:'pablo'},
    investigacion07:{colmilloDia:8,analisisDia:10},
  });
  talk.visita('pablo'); terminar();
  elegir('Qué has descubierto sobre el colmillo'); terminar();
  assert(s.informeConocido07());
  elegir('Cómo conseguimos más evidencias'); terminar();
  assert(s.tieneCamara07());
  assert(!menu().some(q=>q.includes('Entregar tres evidencias')));
  let abierto=false;
  talk.galeria07(()=>{abierto=true;});
  talk.cerrar(); talk.inventario();
  assert.match(ui.line.textContent,/Cámara fotográfica.*0\/3 evidencias/);
  elegir('Revisar fotografías'); assert(abierto);
  talk.cerrar();
  for (const key of ['AP01','AP02','AP03']) {
    s.anomalias07.dia=s.dia;
    s.anomalias07.diurna={key};
    assert(s.fotografiar07({tipo:'anomalia',id:key,clara:true}).nueva);
  }
  talk.visita('pablo'); terminar();
  elegir('Entregar tres evidencias'); terminar();
  assert(s.camaraCalibrada07());
  assert(partida(JSON.stringify(s),()=>.99).camaraCalibrada07());
});

test('la charla muestra reacciones al atasco y permite que Isma lo repare',t=>{
  const {talk,s,menu,terminar,elegir}=entorno(t,['isma','juan']);
  talk.visita('juan'); terminar();
  assert(menu().some(q=>q.includes('Has entrado en el baño')));
  talk.cerrar(); talk.visita('isma'); terminar();
  elegir('Puedes desatascar el baño'); terminar();
  assert(!s.bano07());
});
