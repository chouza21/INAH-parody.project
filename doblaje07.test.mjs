import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import {runInNewContext} from 'node:vm';
import {claves07} from './manifestar07.mjs';

test('Los diálogos 07 se cargan sin red y se decodifican sin silencios completos',()=>{
  const html=readFileSync('index.html','utf8');
  const banco='local-media/voz07.js';
  const pos=html.indexOf(`src="${banco}"`);
  assert(pos>html.indexOf('src="local-media/voz063.js"') && pos<html.indexOf('src="juego.js"'),'falta el banco de voces 07');
  const window={locuciones:{}};
  runInNewContext(readFileSync(banco,'utf8'),{window});
  const clips=new Set(Object.values(window.locuciones));
  assert(clips.size>=134);
  window.recortes={};
  for(const [,ruta] of html.matchAll(/<script src="(local-media\/[^\"]+\.js)"/g)) runInNewContext(readFileSync(ruta,'utf8'),{window});
  const sinVoz = new Set(['astolfo','Voz desconocida','vigia','plano']);
  let cobertura=0;
  for (const [k,{id}] of claves07) {
    if (sinVoz.has(id)) continue;
    assert(window.locuciones[k],k);
    cobertura++;
  }
  for(const b64 of clips){
    const {status,stdout}=spawnSync('ffmpeg',['-v','error','-xerror','-i','pipe:0','-ar','16000','-ac','1','-f','s16le','pipe:1'],{input:Buffer.from(b64,'base64'),maxBuffer:8000000});
    assert.equal(status,0);
    assert(stdout.length>0&&new Int16Array(stdout.buffer,stdout.byteOffset,stdout.length/2).some(x=>Math.abs(x)>100));
  }
  console.log(clips.size,'clips de voz 07 con señal para',cobertura,'claves asignadas');
});
