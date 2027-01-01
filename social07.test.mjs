import test from 'node:test';
import assert from 'node:assert/strict';
import { datosSocial07, escogerDespido07, opcionesSocial07, despidos07, switchFoto07, vocesSocial07 } from './src/social07.mjs';
import { partida } from './src/estado.mjs';
import { plan06 } from './src/seis.js';

test('la variante laboral se elige una vez y no cambia al guardar o si Gabri es impostor',()=>{
  const s={seis:{}, naturaleza:{gabri:'impostor'}, ...datosSocial07()};
  assert.equal(escogerDespido07(s,()=>.99),2);
  assert.equal(escogerDespido07(s,()=>{assert.fail('no debe tirar dos veces');}),2);
  const raw=JSON.parse(JSON.stringify(s));
  assert.equal(escogerDespido07({...raw,...datosSocial07(raw)},()=>0),2);
});
test('las reacciones al trabajo corresponden a su fase y solo incluyen residentes presentes',()=>{
  const s={dia:6,seis:{obra:6,trabajo:0,despido:0},vistos:{},apto:id=>id==='maxim'};
  assert.deepEqual(opcionesSocial07(s,'maxim'),[]);
  s.seis.trabajo=6;
  assert.deepEqual(opcionesSocial07(s,'maxim').map(o=>o[2]),['obra07:prev:maxim']);
  s.seis.despido=6;
  assert.deepEqual(opcionesSocial07(s,'maxim'),[]);
  s.apto=id=>['maxim','gabri'].includes(id);
  assert.deepEqual(opcionesSocial07(s,'maxim').map(o=>o[2]),['obra07:post:maxim']);
});
test('Switchboy solo habla del ritual ampliado si volvió y la conclusión es conocida',()=>{
  const s={dia:8,seis:{ritual:7},vistos:{},informeConocido07:()=>false,apto:id=>id==='switchboy'};
  assert(!opcionesSocial07(s,'switchboy').some(o=>o[2]==='ritual07'));
  s.informeConocido07=()=>true;
  assert(opcionesSocial07(s,'switchboy').find(o=>o[2]==='ritual07')[1]().some(l=>l.text==='Pero sobreviví.'));
  s.seis.ritual=0;
  assert(!opcionesSocial07(s,'switchboy').some(o=>o[2]==='ritual07'));
});

const cargar = fixture => partida(JSON.stringify(fixture), () => .99);

test('Gabri sale y vuelve la misma noche en ambos roles, con la misma variante tras guardar', () => {
  for (const rol of ['humano', 'impostor']) {
    let s = cargar({ dia:6, casa:['gabri','maxim'], naturaleza:{gabri:rol}, llegada:{gabri:3,maxim:5} });
    s.seis.obra = s.dia;
    const salida = plan06(s,'gabri',false,null);
    assert.equal(salida.inicio.at(-1).text, 'Nos vemos esta noche.');
    escogerDespido07(s, () => .6);
    salida.opciones[0][3].fin();
    assert.equal(s.apto('gabri'), false);
    assert.equal(opcionesSocial07(s,'maxim')[0][2], 'obra07:prev:maxim');
    s = cargar(s);
    s.anochecer(() => .99);
    s.tick(6);
    assert.equal(s.visita, 'gabri');
    const regreso = plan06(s,'gabri',true,null);
    assert.equal(regreso.inicio.at(-1).text, 'Estoy desempleado otra vez.');
    assert.deepEqual(regreso.opciones[0][1](), despidos07[1]);
    regreso.opciones[1][3].fin();
    assert.equal(s.seis.despido, 6);
    assert.equal(s.naturaleza.gabri, rol);
    // Si no preguntó en el porche, puede oír la misma versión al día siguiente.
    for (let i=0; i<10 && !s.atendida; i++) {
      s.tick(60);
      if (s.visita) s.resolver(false);
    }
    s.energia=0;
    assert(s.dormir(() => .99));
    s = cargar(s);
    assert.deepEqual(opcionesSocial07(s,'gabri').find(o=>o[2]==='despedido')?.[1](), despidos07[1]);
    s.completar('despedido');
    assert(!opcionesSocial07(cargar(s),'gabri').some(o=>o[2]==='despedido'));
  }
});

test('una partida antigua ofrece después del regreso la misma historia que en el porche', () => {
  const s = cargar({dia:7,casa:['gabri'],llegada:{gabri:3}});
  s.seis.trabajo=6;
  const porche = plan06(s,'gabri',true,null);
  s.seis.despido=6;
  assert.deepEqual(opcionesSocial07(s,'gabri').find(o=>o[2]==='despedido')?.[1](), porche.opciones[0][1]());
});

test('Switchboy mantiene el diálogo de cámara separado de las conclusiones y la reacción al retrato', () => {
  const s = {dia:8,seis:{ritual:7},vistos:{},apto:()=>true,tieneCamara07:()=>true,informeConocido07:()=>false};
  const ids = () => opcionesSocial07(s,'switchboy').map(o=>o[2]);
  assert.deepEqual(ids(), ['SW705']);
  s.vistos.SW705=true;
  s.informeConocido07=()=>true;
  for (const k of ['SW701','SW702','SW703','SW704','SW707','SW708']) {
    assert.deepEqual(ids(), ['ritual07',k]);
    s.vistos[k]=true;
  }
  s.vistos.ritual07=true;
  assert.deepEqual(ids(), []);
  assert(switchFoto07.every(l=>l.literal && vocesSocial07.includes(l)));
});
