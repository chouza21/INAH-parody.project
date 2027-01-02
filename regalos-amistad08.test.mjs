import test from 'node:test';
import assert from 'node:assert/strict';
import {extensionRegalos08,objetosRegalos08,opcionesRegalos08,variantesRegalos08} from './src/regalos08.mjs';

function fixture(raw={}) {
  return Object.assign({dia:12,apto(id){return !this.ausentes?.includes(id)},relacion08(){return this.amistad??20},
    objetos:{},vistos:{},maxim08:{cuarto:0}},raw,extensionRegalos08(raw));
}
const reload=s=>fixture(JSON.parse(JSON.stringify(s)));
const grant=(s,id)=>opcionesRegalos08(s,id)[0]?.[3].fin();

test('los cascos se entregan a amistad máxima; el sprite sin cascos dura solo ese día',()=>{
  const s=fixture({amistad:19});
  assert.deepEqual(opcionesRegalos08(s,'switchboy'),[]);
  s.amistad=20;
  grant(s,'switchboy');
  assert.equal(s.objetos.cascos,'yo');
  assert.equal(variantesRegalos08(reload(s)).switchboySinCascos,true);
  assert.equal(opcionesRegalos08(reload(s),'switchboy').length,0);
  s.dia++;
  assert.equal(variantesRegalos08(s).switchboySinCascos,false);
  assert.match(opcionesRegalos08(s,'switchboy')[0][1]().map(x=>x.text).join(' '),/repuesto/);
});

test('la katana consumida no se recupera mediante otra conversación',()=>{
  const s=fixture();
  grant(s,'maxim');
  assert.equal(s.objetos.katana,'yo');
  assert.equal(s.consumirKatana08(),true);
  const copia=reload(s);
  assert.notEqual(copia.objetos.katana,'yo');
  assert.equal(variantesRegalos08(copia).maximSinKatana,true);
  assert.equal(copia.consumirKatana08(),false);
  assert.equal(copia.recibirRegalo08('maxim'),false);
});

test('el regalo de Maxim no menciona vecinos ausentes ni una ruta no tomada',()=>{
  const s=fixture({ausentes:['isma','gabri']});
  const palabras=()=>opcionesRegalos08(s,'maxim')[0][1]().map(x=>x.text).join(' ');
  assert.doesNotMatch(palabras(),/Isma|Gabriel|bodega|cuarto/);
  s.maxim08.cuarto=8;
  assert.match(palabras(),/cuarto/);
});

test('Pablo regala los restos aun sin investigación; los demás no reciben objeto',()=>{
  const s=fixture();
  for(const id of ['juan','gabri','isma','viego','astolfo']) assert.equal(s.recibirRegalo08(id),false);
  grant(s,'pablo');
  assert.equal(s.objetos.restos,'yo');
  assert.equal(reload(s).regalos08.pablo,12);
  assert.deepEqual(Object.keys(objetosRegalos08),['cascos','katana','restos']);
});
