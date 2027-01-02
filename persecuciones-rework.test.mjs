import test from 'node:test';
import assert from 'node:assert/strict';
import { turno07, guardarPersecucion } from './src/persecucion061.mjs';
import { partida } from './src/estado.mjs';
import { rutaHellmari082 } from './src/rutaHellmari082.mjs';
const base = {noche:true,dia:8,energia:0,atendida:true,pendientes:[],tiempo:23,vistos:{boletin:true,vigilia:true},hellmari081:{primerDia:5}};
const load = extra => partida(JSON.stringify({...base,...extra}),()=>.99);

test('la mirilla oscura queda en noche 8; el 20% se sortea desde la noche 9',()=>{
  const previo=load({dia:7,hellmari081:{primerDia:5,puertaDia:6,dia:7,fase:'aparecida',sitio:'espejo'}});
  assert.equal(previo.hellmariVisible081(),false);
  const s=load(); assert.equal(s.ofrecerVisitante07(),'hellmari'); assert.ok(s.resolverVisitante07());
  assert.equal(s.hellmari081.puertaDia,8); assert.ok(s.soloDescanso082());
  assert.ok(s.dormir(()=>.99)); s.noche=true;
  const f=load(s); assert.equal(f.hellmariAnochecer081(()=>.20),false);
  const rolls=[.199999,.99,.6];
  assert.equal(s.hellmariAnochecer081(()=>rolls.shift()),true);
  assert.equal(s.hellmari081.sitio,'espejo');
  s.hellmariTick081(s.hellmari081.restante);
  assert.equal(s.hellmari081.embestida,false);
  assert.ok(s.hellmariAcelerar082());
  assert.equal(load(s).hellmari081.embestida,true);
});

test('cada impostor tira cada cinco segundos y el empate escoge uno al azar',()=>{
 const s={...guardarPersecucion(),noche:true,dia:5,casa:['astolfo','gabri','isma'],apto:()=>true,naturaleza:{astolfo:'impostor',gabri:'impostor',isma:'humano'}};
 const no=()=>assert.fail('tirada inesperada');
 assert.equal(turno07(s,4.99,no),null);
 let sec=[.25,.25]; const rng=()=>{assert.ok(sec.length);return sec.shift()};
 assert.equal(turno07(s,.01,rng),null); assert.equal(sec.length,0);
 sec=[.1,.2,.9];
 assert.equal(turno07(s,5,rng,()=>true),null); assert.equal(sec.length,0);
 assert.equal(s.persecucion.pendiente.id,'gabri');
 assert.equal(turno07(s,1,no),'gabri');
 assert.equal(turno07(s,15,no),null);
 });

 test('la ruta de Hellmari pasa por un hueco estrecho, no corta la pared y termina en el jugador',()=>{
 const a=[-1.6,-1], b=[1.6,-1];
 const muro=(x,z)=>Math.abs(x)<.42 && Math.abs(z-.49)>.105;
 const ruta=rutaHellmari082(a,b,muro);
 assert.deepEqual(ruta.at(-1),b);
 assert.ok(ruta.length>1 && ruta.length<8);
 let previo=a;
 for(const punto of ruta){
   const n=Math.ceil(Math.hypot(punto[0]-previo[0],punto[1]-previo[1])/.02);
   for(let i=1;i<=n;i++) assert.equal(muro(previo[0]+(punto[0]-previo[0])*i/n,previo[1]+(punto[1]-previo[1])*i/n),false);
   previo=punto;
 }
 assert.deepEqual(rutaHellmari082(a,b,(x,z)=>Math.abs(x)<.42),[]);
 });
