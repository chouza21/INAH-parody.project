import test from 'node:test';
import assert from 'node:assert/strict';
import { extensionSilla08, opcionesSilla08 } from './src/silla08.mjs';

const partida = (data={})=>({dia:12, casa:['pablo','switchboy','isma','gabri'], obra07:{aceptada:true},
  apto(id){return this.casa.includes(id);}, cafeina08(){return this.cafe??'maxima';}, postura(id){return id==='switchboy'?'cafeSilla':this.pablo??'pasillo';},
  cambios:[], cambiarRelacion08(...args){this.cambios.push(args);}, ...data,...extensionSilla08(data)});
const reload = s=>partida(JSON.parse(JSON.stringify(s)));

test('la silla sólo se rompe una vez con Switchboy en el asiento libre y Pablo vivo en casa',()=>{
  const s=partida({pablo:'mesa'});
  assert.equal(s.puedeRomperSilla08('switchboy'),false);
  s.pablo='pasillo'; s.cafe='elevada';
  assert.equal(s.puedeRomperSilla08('switchboy'),false);
  s.cafe='maxima';
  assert.equal(s.puedeRomperSilla08('pablo'),false);
  assert.equal(s.puedeRomperSilla08('switchboy'),true);
  assert.equal(s.romperSilla08(),true);
  assert.equal(s.romperSilla08(),false);
  assert.equal(s.silla08.estado,'rota');
  assert.equal(s.posturaSilla08('pablo'),'pabloRestos08');
  assert.deepEqual(s.cambios, [['pablo','switchboy',-24,'silla08:rotura']]);
  assert.equal(reload(s).silla08.estado,'rota');
});

test('Gabri fracasa una vez; Isma repara sin interferir con la obra',()=>{
  let s=partida();
  s.romperSilla08();
  opcionesSilla08(s,'gabri')[0][3].fin();
  assert.equal(s.silla08.estado,'apanada');
  assert.equal(s.puedeCaerPablo08(),false);
  s.dia++; s=reload(s);
  assert.equal(s.puedeCaerPablo08(),true);
  assert.equal(s.caerPabloSilla08(),true);
  assert.equal(s.caerPabloSilla08(),false);
  assert.equal(s.repararSilla08('gabri'),false);
  assert.equal(s.silla08.estado,'rota');
  assert.deepEqual(s.cambios.at(-1),['pablo','gabri',-12,'silla08:fracaso']);
  opcionesSilla08(s,'isma')[0][3].fin();
  assert.equal(s.silla08.estado,'reparada');
  assert.equal(s.repararSilla08('isma'),false);
  assert.equal(s.posturaSilla08('pablo'),undefined);
  assert.deepEqual(s.cambios.at(-1),['pablo','isma',14,'silla08:reparacion']);
  assert.deepEqual(s.obra07,{aceptada:true});
});
