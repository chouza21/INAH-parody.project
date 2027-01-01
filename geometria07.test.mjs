import assert from 'node:assert/strict';
import {test} from 'node:test';
import { moverCaja07, moverPunto07 } from './src/geometria07.mjs';

test('la transformación del sofá conserva distancias y gira a los ocupantes desde el pivote',()=>{
  const real=moverPunto07(1,2,1,1,0,0,Math.PI/2);
  assert.deepEqual(real.map(x=>Math.round(x)),[2,1]);
  assert.deepEqual(moverPunto07(1,1,1,1,.03,-.02,0),[1.03,.98]);
});
test('la caja rota intercambia semiejes y el margen de paso no se duplica',()=>{
  const r=moverCaja07([1,2,2.24,1.24],[1,1],0,0,Math.PI/2);
  assert.deepEqual(r.map(x=>Math.round(x*100)/100),[2,1,1.24,2.24]);
});
