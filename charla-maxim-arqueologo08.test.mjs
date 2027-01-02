import test from 'node:test';
import assert from 'node:assert/strict';
import {registerHooks} from 'node:module';
import {partida} from './src/estado.mjs';

// Keep real plans, dialogue, portraits and state; the 3D resident/root drawing is separate.
const hooks=registerHooks({load(url,context,next){
  if (url.endsWith('/src/figuras.js')) return {shortCircuit:true,format:'module',source:`export const exterior = () => (_, id) => 'actor:' + id;`};
  return next(url,context);
}});
const {charla}=await import('./src/charla.js');
hooks.deregister();
const noop=()=>{};
function element(){
  return {children:[],parentElement:{},classList:{add:noop},before:noop,setAttribute:noop,toggleAttribute:noop,removeAttribute:noop,
    scrollIntoView:noop,replaceChildren(...items){this.children=items},append(item){this.children.push(item)},
    getContext:()=>new Proxy({}, {get:()=>()=>({addColorStop:noop})}),toDataURL:()=> 'data:image/png;retrato'};
}
const reload=s=>partida(JSON.stringify(s),()=>.99);
function fixture(t,raw){
  const ui={};
  globalThis.document={createElement:element,getElementById:id=>ui[id]??=element()};
  t.after(()=>delete globalThis.document);
  const s=reload({pendientes:[],estados:{astolfo:'muerto'},vistos:{boletin:true},...raw});
  const saved=[];
  const talk=charla(s,null,()=>saved.push(JSON.stringify(s)),{place:noop,habla:noop,salida:noop,puerta:id=>{
    assert.notEqual(id,'arqueologo','un visitante puntual no usa un modelo residente');
  }},{speak:noop,stopVoice:noop});
  const menu=()=>ui.options.children.map(o=>o.textContent);
  function terminar(){for(let i=0;talk.pendiente && i<100;i++)talk.key('Enter');assert(!talk.pendiente)}
  function elegir(texto){const i=menu().findIndex(q=>q.includes(texto));assert(i>=0,menu().join('; '));
    for(let n=0;n<i;n++)talk.key('ArrowDown');talk.key('Enter');terminar();}
  return {s,talk,ui,saved,menu,elegir,terminar};
}

test('la charla normal alcanza suministros y regalo sin sumar dos veces un diálogo',t=>{
  const {s,talk,menu,terminar,elegir}=fixture(t,{dia:7,casa:['maxim'],llegada:{maxim:5}});
  talk.visita('maxim');terminar();
  elegir('Puedes utilizar la habitación libre');
  assert.equal(s.relacion08('maxim','yo'),5);
  assert.equal(s.maxim08.cuarto,7);
  elegir('¿De dónde vienes?');
  const primerPunto=s.relacion08('maxim','yo');
  assert.equal(primerPunto,6);
  elegir('¿De dónde vienes?');
  assert.equal(s.relacion08('maxim','yo'),primerPunto);
  const primerTotal=s.capuchinos.length;
  let i=0;
  while (s.relacion08('maxim','yo')<20 && i++<30) {
    assert.ok(menu().some(q=>q.includes('¿QUÉ TAL?')));
    elegir('¿QUÉ TAL?');
    if (menu().some(q=>q.includes('¿Qué hay en la nevera?'))) elegir('¿Qué hay en la nevera?');
  }
  assert.equal(s.relacion08('maxim','yo'),20);
  assert.equal(s.capuchinos.length,primerTotal+3);
  elegir('Escuchar a Maxim');
  assert.equal(s.objetos.katana,'yo');
  assert.equal(reload(s).objetos.katana,'yo');
  assert.ok(!menu().some(q=>q.includes('Escuchar a Maxim')));
  s.dia=10;s.actualizar();
  assert.equal(s.vino,0);
});

test('la mirilla negocia y guarda la oferta antes de aceptar la venta',t=>{
  const {s,talk,ui,saved,terminar,elegir}=fixture(t,{dia:12,noche:true,tiempo:9,regalos08:{pablo:9},objetos:{restos:'yo'}});
  assert.equal(s.ofrecerArqueologo08(),'arqueologo');
  talk.visita('arqueologo',true);terminar();
  assert.match(ui.portrait.src,/^data:image\/png/);
  elegir('Pedir $2');
  assert.equal(JSON.parse(saved.at(-1)).arqueologo08.oferta,20);
  elegir('Aceptar la oferta de $20');
  assert.equal(talk.abierta,false);
  assert.equal(s.visita,null);
  const copia=reload(s);
  assert.equal(copia.arqueologo08.resultado,'venta');
  assert.equal(copia.objetos.restos,'arqueologo');
  assert.equal(copia.dinero,40);
});
