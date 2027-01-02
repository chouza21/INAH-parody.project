import test from 'node:test';
import assert from 'node:assert/strict';
import {extensionMaxim08, opcionesMaxim08, posturaMaxim08, opcionAjedrez08} from './src/maxim08.mjs';

function fixture(raw={}) {
  return Object.assign({dia:7,llegada:{maxim:5},estados:{astolfo:'muerto'},vino:0,vistos:{},
    presentes:['maxim','pablo'],PabloAislado:false,amistad:{},claves:[],latas:[0,2],capuchinos:[1],cafe08:{secuencia:8},
    apto(id){return this.presentes.includes(id)},pabloAislado07(){return this.PabloAislado},
    relacion08(de,a){return this.amistad[`${de}:${a}`]??0},
    cambiarRelacion08(de,a,delta,k){if(this.claves.includes(k))return;this.claves.push(k);this.amistad[`${de}:${a}`]=this.relacion08(de,a)+delta},
  },raw,extensionMaxim08(raw));
}
const option=(s,key,id='maxim')=>opcionesMaxim08(s,id).find(x=>x[2]===key);

test('la habitación queda asignada una sola vez; alterna descanso con cocina',()=>{
  const s=fixture();
  const ofrecer=option(s,'maxim08:cuarto');
  assert.ok(ofrecer);
  ofrecer[3].fin(); ofrecer[3].fin();
  assert.equal(s.relacion08('maxim','yo'),5);
  const copia=fixture(JSON.parse(JSON.stringify(s)));
  assert.equal(copia.maxim08.cuarto,7);
  assert.equal(posturaMaxim08(copia),'cuartoMaxim08');
  copia.dia++;
  assert.equal(posturaMaxim08(copia),'muro');
  assert.equal(option(copia,'maxim08:cuarto'),undefined);
});

test('la bodega antigua y las ocupaciones del cuarto impiden reasignarlo',()=>{
  for(const raw of [{vino:7},{PabloAislado:true},{presentes:['maxim','pablo','astolfo']},{dia:9}]) {
    const s=fixture(raw);
    assert.equal(option(s,'maxim08:cuarto'),undefined);
    assert.equal(s.asignarCuartoMaxim08(),false);
    assert.equal(posturaMaxim08(s),undefined);
  }
  assert.equal(fixture({vino:7,maxim08:{cuarto:5}}).maxim08.cuarto,0);
});

test('los suministros pasan a las existencias jugables sin duplicarse ni solapar días',()=>{
  const s=fixture({amistad:{'maxim:yo':9}});
  assert.equal(option(s,'maxim08:amistad:0'),undefined);
  s.amistad['maxim:yo']=10;
  assert.ok(option(s,'maxim08:amistad:0'));
  assert.equal(option(s,'maxim08:cafe'),undefined);
  s.amistad['maxim:yo']=12;
  option(s,'maxim08:cafe')[3].fin();
  assert.deepEqual(s.capuchinos,[1,8,9,10]);
  assert.equal(s.cafe08.secuencia,11);
  const copia=fixture(JSON.parse(JSON.stringify(s)));
  copia.amistad['maxim:yo']=15;
  assert.equal(option(copia,'maxim08:cafe'),undefined);
  assert.equal(option(copia,'maxim08:cerveza'),undefined);
  copia.dia++;
  option(copia,'maxim08:cerveza')[3].fin();
  assert.equal(new Set(copia.latas).size,8);
  assert.equal(copia.latas.length,8);
});

test('los cuatro encuentros de ajedrez progresan en días distintos y respetan a los participantes',()=>{
  let s=fixture({dia:7,llegada:{maxim:5,pablo:5},PabloAislado:true,investigacion07:{colmilloDia:5,analisisDia:7}});
  assert.equal(opcionAjedrez08(s,'maxim'),null);
  s=fixture({...s,dia:10,PabloAislado:false});
  for(let i=0;i<3;i++) {
    const partida=opcionAjedrez08(s,'pablo');
    assert.equal(partida[2],`ajedrez08:${i}`);
    partida[3].fin();
    assert.equal(opcionAjedrez08(s,'pablo'),null);
    s.dia++;
    s=fixture(JSON.parse(JSON.stringify(s)));
  }
  assert.equal(s.relacion08('pablo','maxim'),3);
  assert.equal(s.relacion08('maxim','pablo'),3);
  assert.equal(opcionAjedrez08(s,'pablo'),null);
  s.presentes.push('isma');
  const interrupcion=opcionAjedrez08(s,'maxim');
  assert.ok(interrupcion[1]().some(x=>x.id==='isma'));
  interrupcion[3].fin();
  assert.equal(s.relacion08('maxim','isma'),-1);
  s.dia++;
  assert.equal(opcionAjedrez08(s,'pablo'),null);
});
