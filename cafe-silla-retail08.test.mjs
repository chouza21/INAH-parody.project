import test from 'node:test';
import assert from 'node:assert/strict';
import { extensionCafe08, planCafe08, opcionesCafe08 } from './src/cafe08.mjs';

function partida8(raw = {}, identidad = 'humano') {
  const s = {dia: 10, dinero: 25, estados: {astolfo:'muerto'}, objetos:{switch:'switchboy'}, precio:250,
    naturaleza: {switchboy: identidad}, llegada: {switchboy:8}, casa:['switchboy','gabri','pablo','isma'],
    eventos:[], apto(id){return this.casa.includes(id);}, debeSalir(){return this.precio===150;},
    cambiarRelacion08(...args){this.eventos.push(args);}, postura(id){return id === 'pablo' ? 'pasillo' : this.posturaCafe08(id);},
    ...raw, ...extensionCafe08(raw),
  };
  return s;
}
const reload = (s) => partida8(JSON.parse(JSON.stringify(s)), s.naturaleza.switchboy);

test('regalo único desbloquea pedido; al alba llegan tres cafés sin tocar cervezas', () => {
  let s = partida8({dia: 9, latas:[3,7]});
  assert.equal(s.capuchinos.length, 2);
  assert.equal(planCafe08(s,'switchboy'), null);
  assert.equal(s.pedirCafe08(), false);
  s.dia++;
  assert.equal(planCafe08(s,'switchboy').inicio[0].text,'Tío, tenemos un problema.');
  assert.equal(s.financiarCafe08(), true);
  s = reload(s);
  assert.equal(s.financiarCafe08(), false);
  assert.equal(s.dinero, 30);
  assert.equal(s.pedirCafe08(), true);
  assert.equal(s.pedirCafe08(), false);
  assert.equal(s.recibirCafe08(), false);
  s.dia++;
  assert.equal(s.recibirCafe08(), true);
  assert.equal(s.recibirCafe08(), false);
  assert.equal(new Set(s.capuchinos).size,5);
  assert.deepEqual(s.latas,[3,7]);
});

test('el humano abre una petición real cuando hay stock, no si falta una unidad',()=>{
  const s = partida8({llegada:{switchboy:7},dia:9});
  const alterna=planCafe08(s,'switchboy');
  assert.equal(alterna.inicio[0].text,'Tío.');
  alterna.onInicio();
  const peticion=planCafe08(s,'switchboy');
  assert.match(peticion.opciones[0][0],/coger uno/);
  peticion.onInicio();
  assert.equal(planCafe08(s,'switchboy'),null);
  s.capuchinos.length=0; s.dia++;
  assert.equal(planCafe08(s,'switchboy'),null);
});

test('el humano necesita permiso por unidad y recupera intensidad durante tres días', () => {
  let s = partida8({capuchinos:[1,2,3,4,5,6,7]});
  assert.equal(s.atardecerCafe08(() => 0.99),false);
  assert.equal(s.cafeina08(),'normal');
  s.financiarCafe08();
  const pedir = opcionesCafe08(s,'switchboy').find(([q])=>q.includes('capuchino'));
  pedir[3].seguir().opciones.find(([q])=>q.startsWith('No,'))[3].fin();
  assert.equal(s.capuchinos.length,7);
  assert.equal(s.darCafe08(),false);
  s.dia++;
  for (let i=0;i<6;i++) {
    assert.equal(s.darCafe08(), true);
    if (i===2) assert.equal(s.cafeina08(),'elevada');
  }
  assert.equal(s.capuchinos.length,1);
  assert.equal(s.cafeina08(),'maxima');
  const intensidades = [s.intensidadCafe08()];
  for (let i=0;i<3;i++) {
    s.dia++;
    s = reload(s);
    intensidades.push(s.intensidadCafe08());
  }
  assert.ok(intensidades.every((v,i)=>!i || v<intensidades[i-1]));
  assert.equal(s.cafeina08(),'normal');
  s.dia++;
  assert.equal(s.cafeina08(),'baja');
});

test('robo impostor de seis exige más de seis; disputa de Gabri cambia relación una sola vez', () => {
  let s = partida8({capuchinos:[0,1,2,3,4,5]}, 'impostor');
  assert.equal(s.atardecerCafe08(() => .99),false);
  assert.equal(s.capuchinos.length,6);
  s.dia++;
  s.capuchinos.push(6);
  assert.equal(s.atardecerCafe08(() => .99),true);
  assert.deepEqual(s.capuchinos,[6]);
  assert.equal(s.cafeina08(),'maxima');
  assert.equal(s.atardecerCafe08(() => 0),false);
  assert.equal(planCafe08(s,'switchboy').inicio[0].text,'Oye, tío.');
  s.financiarCafe08(); s.pedirCafe08(); s.dia++; s.recibirCafe08();
  assert.equal(s.robarCafeGabri08(),true);
  assert.equal(s.robarCafeGabri08(),false);
  s = reload(s);
  const plan = planCafe08(s,'gabri');
  assert.equal(plan.inicio[0].text,'Gabri.');
  plan.onInicio(); plan.onInicio();
  assert.equal(s.eventos.length,1);
  assert.deepEqual(s.eventos[0].slice(0,2),['switchboy','gabri']);
});
