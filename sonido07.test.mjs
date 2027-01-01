import test from 'node:test';
import assert from 'node:assert/strict';
import { componer } from './src/musica.js';
import { registerHooks } from 'node:module';

const hooks=registerHooks({resolve(spec,ctx,next){
  if (spec==='./arquitectura.js') return {shortCircuit:true,url:'data:text/javascript,export const tile=()=>true'};
  return next(spec,ctx);
}});
const {AudioCasa}=await import('./src/sonido.js');
hooks.deregister();
globalThis.window=globalThis;

const temas = ['persecucion07','muerte07-astolfo','muerte07-pablo','muerte07-switchboy','muerte07-isma'];
const hz=22050;
const rms = data => Math.sqrt(data.reduce((s,x)=>s+x*x,0)/data.length);

test('la persecución y cada Game Over tienen PCM original reproducible, distinto y sin cortes de bucle', () => {
  const huellas=[];
  for (const id of temas) {
    const pcm = componer(id);
    assert(pcm instanceof Float32Array, id);
    assert(pcm.length > 10*hz && pcm.length < 45*hz, id);
    assert(pcm.every(x=>Number.isFinite(x) && Math.abs(x)<.95), id);
    assert(rms(pcm)>.035, id);
    assert(Math.abs(pcm[0]-pcm.at(-1))<.002, id);
    assert(rms(pcm.subarray(0, hz))>.018, id);
    const firma = [];
    for (let t=0; t<8; t++) firma.push(rms(pcm.subarray(t*hz,(t+1)*hz)).toFixed(4));
    huellas.push(firma.join('|'));
    assert.deepEqual(componer(id), pcm);
  }
  assert.equal(new Set(huellas).size,temas.length);
});

function audio() {
  const param = (value=1) => ({value, setValueAtTime(v){this.value=v;}, setTargetAtTime(v){this.value=v;},
    linearRampToValueAtTime(v){this.value=v;}, exponentialRampToValueAtTime(v){this.value=v;}, cancelAndHoldAtTime(){}});
  const nodo = () => ({ connect(out){this.out=out;return out;},disconnect(){this.out=null;} });
  const fuente=() => ({...nodo(), starts:[], frequency:param(), start(t){this.starts.push(t);},
    stop(t){this.final=t;}});
  globalThis.AudioContext = class {
    state='running'; sampleRate=hz; currentTime=10; destination=nodo(); sources=[];
    createBuffer(ch,len,rate){const datos=new Float32Array(len);return {rate,datos,
      copyToChannel(a){datos.set(a);},getChannelData:()=>datos};}
    createGain(){return {...nodo(),gain:param()};}
    createBufferSource(){const src=fuente();this.sources.push(src);return src;}
    createOscillator(){return fuente();}
    createAnalyser(){return nodo();}
    createStereoPanner(){return {...nodo(),pan:param(0)};}
    createBiquadFilter(){return {...nodo(),frequency:param()};}
    decodeAudioData(buf){return buf;}
  };
  globalThis.Audio=class {constructor(url){this.url=url;} async play(){} pause(){}};
  const a=new AudioCasa();
  a.start();
  return a;
}

test('la persecución y las variantes van por el deslizador, y ceden espacio a la voz existente',async()=>{
  window.temasCasa=['dia','persecucion07']; // Ni una lista local incorrecta debe sustituir la partitura.
  window.locuciones={'pablo|Sí.':'YQ=='};
  const a=audio();
  a.tema(temas[0]);
  const chase=a.loop.src;
  assert.equal(a.pista,null);
  assert(chase.loop);
  assert.equal(chase.buffer.rate,hz);
  assert.equal(a.musicGain.gain.value,.24);
  assert.equal(chase.out.out,a.musicGain);
  assert.equal(a.musicGain.out,a.musicDuck);
  assert.equal(a.musicDuck.out,a.bus);
  a.tema(temas[0]);
  assert.equal(a.loop.src,chase);
  await a.speak('Sí.','pablo');
  assert.equal(a.speaking.key,'pablo|Sí.');
  assert.equal(a.speaking.node.out,a.voiceMeter);
  assert(a.musicDuck.gain.value<.6);
  const voz=a.speaking.node;
  a.tema(temas[1]);
  assert.equal(chase.final,a.ctx.currentTime+.18);
  assert(a.musicDuck.gain.value<.6);
  voz.onended();
  assert.equal(a.musicDuck.gain.value,1);
  a.tema('dia');
  assert(a.pista.url.endsWith('/dia.mp3'));
  await a.speak('Sí.','pablo');
  assert(a.pista.volume<.24);
  a.ajustes.musica.silencio=true;
  a.aplicar();
  assert.equal(a.pista.volume,0);
  a.stopVoice();
  assert.equal(a.pista.volume,0);
  assert.equal(a.musicGain.gain.value,0);
  a.tema(temas[0]);
  assert.equal(a.loop.src.buffer,chase.buffer);
  assert.equal(a.musicGain.gain.value,0);
  assert.equal(a.volVoz.gain.value,1);
});
