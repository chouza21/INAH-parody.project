import test from 'node:test';
import assert from 'node:assert/strict';
import {extensionArqueologo08,escenaArqueologo08} from './src/arqueologo08.mjs';

function fixture(raw={}) {
  return Object.assign({dia:12,noche:true,tiempo:10,siguiente:4,pendientes:[],estados:{},visita:null,
    regalos08:{pablo:9},objetos:{restos:'yo'},dinero:20},raw,extensionArqueologo08(raw));
}
const reload=s=>fixture(JSON.parse(JSON.stringify(s)));

test('la visita espera tres días y no pisa visitas esperadas',()=>{
  const s=fixture({dia:11});
  assert.equal(s.ofrecerArqueologo08(),null);
  s.dia++;
  s.pendientes.push('gojo');
  assert.equal(s.ofrecerArqueologo08(),null);
  s.pendientes=[];
  assert.equal(s.ofrecerArqueologo08(),'arqueologo');
  assert.equal(s.atendida,false);
  assert.equal(reload(s).visita,'arqueologo');
});

test('las tres ofertas usan límites exactos y la oferta queda fijada al recargar',()=>{
  for(const [peticion,tirada,esperado] of [[2,.999,20],[20,.49999,20],[20,.5,2],[100,.24999,100],[100,.25,2]]) {
    const s=fixture();
    s.ofrecerArqueologo08();
    assert.equal(s.negociarArqueologo08(peticion,()=>tirada),esperado);
    const copia=reload(s);
    assert.equal(copia.negociarArqueologo08(2,()=>assert.fail('se repitió la tirada')),esperado);
    assert.match(escenaArqueologo08(copia,'arqueologo').opciones[0][0],new RegExp(`\\$${esperado}$`));
    assert.equal(copia.resolverArqueologo08(true),true);
    assert.equal(copia.dinero,20+esperado);
    assert.equal(copia.objetos.restos,'arqueologo');
    assert.equal(copia.arqueologo08.resultado,'venta');
    assert.equal(reload(copia).resolverArqueologo08(true),false);
  }
});

test('rechazar la oferta conserva los restos y concluye la visita para siempre',()=>{
  const s=fixture();
  s.ofrecerArqueologo08();
  const plan=escenaArqueologo08(s,'arqueologo');
  assert.ok(plan.exclusivo);
  assert.equal(plan.opciones.length,3);
  plan.opciones[0][3].fin();
  const rechazar=plan.opciones[0][3].seguir().opciones[1];
  rechazar[3].fin();
  const copia=reload(s);
  copia.dia+=10;
  assert.equal(copia.objetos.restos,'yo');
  assert.equal(copia.dinero,20);
  assert.equal(copia.visita,null);
  assert.equal(copia.estados.arqueologo,'ausente');
  assert.equal(copia.ofrecerArqueologo08(),null);
});
