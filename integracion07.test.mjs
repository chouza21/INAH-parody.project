import test from 'node:test';
import assert from 'node:assert/strict';
import {partida} from './src/estado.mjs';
import {objetos} from './src/economia.js';
import {personas} from './src/dialogos.js';
const cargar=s=>partida(JSON.stringify(s),()=>.99);
test('Los visitantes paranormales no se alojan, ni vuelven como visitas aplazadas',()=>{
 for(const id of ['plano','vigia']){
  const s=cargar({dia:12,noche:true,visita:id,pendientes:[],vistos:{boletin:true}});
  assert(s.resolver(true));assert(!s.casa.includes(id));assert.equal(s.visita,null);
  assert(personas[id].nombre);
  const f=cargar({dia:12,noche:true,visita:id,pendientes:['juan'],vistos:{boletin:true}});
  f.capitulo063.desmayo=12;assert(f.despertarSuelo063(()=>.99));assert.deepEqual(f.capitulo063.visitasAplazadas,['juan']);
 }
 assert(objetos.plano[1]);
});
test('La carga conserva el baño y los muebles, elimina el pedido 062 y entrega las herramientas al amanecer',()=>{
 const s=cargar({dia:12,noche:true,vistos:{boletin:true},terror07:{banoDesde:12,banoHasta:14},obra07:{pedido:13},novedades062:{pedido:{i:0,dia:10},movidos:[1]}});
 assert(s.bano07());assert.equal(s.novedades062.pedido,null);assert.deepEqual(s.novedades062.movidos,[1]);
 s.amanecer063(()=>.99,true);assert.equal(cargar(s).estadoHerramientasObra07(),'recibidas');
});
