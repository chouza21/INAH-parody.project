import { chromium } from 'playwright-core';
import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
const b=await chromium.launch({executablePath:process.env.CHROMIUM || '/usr/bin/chromium', args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
try {
  const p=await b.newPage({offline:true,viewport:{width:840,height:500}});
  const errores=[];
  p.on('pageerror', e=>errores.push(e.message));
  const url=process.env.GAME || pathToFileURL(resolve('index.html')).href+'?qa';
  await p.goto(url);
  const ev=e=>p.evaluate(e);
  const key=k=>p.keyboard.press(k);
  const begin=async (day, extra={})=>{
    await p.evaluate(s=>localStorage.setItem('lacasa.v02',JSON.stringify(s)),{dia:day,noche:day===3,atendida:true,energia:day===3?0:100,casa:['isma','pablo','juan'],llegada:{juan:1,pablo:4,isma:5},...extra});
    await p.reload();
    await p.click('#start');
    await p.waitForFunction(()=>window.qa&&!qa.mode&&document.pointerLockElement);
  };
  const pose=(x,z,u,y,v)=>p.evaluate(([x,z,u,y,v])=>{
    Object.assign(qa.player,{x,z,yaw:Math.atan2(x-u,z-v),pitch:Math.atan2(y-1.64,Math.hypot(u-x,v-z))});
    qa.player.sync();
  },[x,z,u,y,v]);
  const finish=async()=>{
    for(let i=0;i<80&&await ev('qa.talk.pendiente');i++)await key('Enter');
    assert(!await ev('qa.talk.pendiente'));
  };
  const elegir=async texto=>{
    const lista=await p.locator('#options div').allTextContents(); const i=lista.findIndex(t=>t.includes(texto));
    assert(i>=0,`${texto}: ${lista.join(' | ')}`);
    const actual=await ev('Array.from(document.querySelectorAll("#options div")).findIndex(o=>o.classList.contains("sel"))');
    const n=(i-actual+lista.length)%lista.length;
    for(let j=0;j<n;j++)await key('ArrowDown');
    await key('Enter');
  };
  await begin(3);
  await pose(-2.87,-4.21,-4,.56,-4.21);
  await key('e');
  assert.match(await p.locator('#notice').innerText(),/boletín/);
  assert.equal(await ev('qa.state.dia'),3);
  await pose(-2.94,1.74,-2.1,1,1.76);
  assert.equal(await ev('qa.aim()?.label()'),'Ver las noticias');
  await key('e');
  const historia=[];
  for(let i=0;i<45&&await ev('qa.talk.pendiente');i++) {
    historia.push(await p.locator('#line').innerText());
    if (historia.at(-1).includes('revólver debajo')) {
      assert.equal(await p.locator('#who').innerText(),'Tú');
      assert(!await ev('qa.state.vistos.boletin'));
    }
    await key('Enter');
  }
  assert(historia.some(x=>x.includes('Los ataques confirmados comenzaron de noche')) && historia.at(-1).includes('revólver debajo'));
  assert(await ev('qa.state.vistos.boletin'));
  await elegir('Irse');
  await begin(11,{vistos:{boletin:true}, seis:{ritual:9}, naturaleza:{isma:'impostor'}});
  assert(await ev('qa.tv.rota && qa.state.novedades062.tele===11'));
  await p.waitForFunction(()=>qa.state.novedades062.roturaOida);
  await ev(`qa.talk.visita('pablo')`); await finish();
  assert.match(await p.locator('#who').innerText(),/Pablo\s*\(yapping alert: este personaje habla MUCHO\)/);
  assert.deepEqual(await p.locator('#options .mas').allTextContents(),['¿QUÉ TAL?','OPINIONES','DIME ALGO IMPORTANTE']);
  await elegir('DIME ALGO IMPORTANTE');
  assert.match(await p.locator('#line').innerText(),/Un impostor que aprende una rutina/); await finish();
  await elegir('Irse');
  for(let i=0;i<3;i++) {
    await ev(`qa.talk.visita('isma')`); await finish();
    await elegir('Aceptar petición:'); await finish(); await elegir('Irse');
    assert.equal(await ev(`qa.state.novedades062.pedido.i`),i);
    const hallado=await p.evaluate(i=>{
      const p=qa.player;
      const pieza=qa.casaNueva.piezas[i];
      const centro=pieza.piezas[0].position;
      for(let d=.65;d<=1.85;d+=.15)for(let k=0;k<24;k++) {
        const x=centro.x+d*Math.cos(k*Math.PI/12),z=centro.z+d*Math.sin(k*Math.PI/12);
        if(qa.block(x,z))continue;
        Object.assign(p,{x,z,yaw:Math.atan2(x-centro.x,z-centro.z),pitch:Math.atan2(centro.y-1.64,d)});p.sync();
        if(qa.aim()?.label()?.startsWith('Mover '))return true;
      }
      return false;
    },i);
    assert(hallado,`Mueble ${i} alcanzable desde suelo libre`);
    await key('e');
    await p.waitForFunction(i=>qa.state.novedades062.movidos.includes(i),i);
    assert(await ev(`qa.casaNueva.piezas[${i}].grupo.position.length()>.1`));
  }
  await ev(`qa.talk.visita('isma')`); await finish();
  assert.equal(await ev('qa.state.capitulo063.oferta'),0);
  assert(!(await p.locator('#options').innerText()).includes('reformar'));
  await elegir('Irse');
  await key('n');
  await p.waitForFunction(()=>qa.state.novedades062.eco?.observado===11);
  await ev(`qa.state.visita='monoco'; qa.talk.visita('monoco',true); qa.state.persecucion.reloj=4.95;`);
  await p.waitForTimeout(620);
  assert.equal(await ev('qa.state.persecucion.reloj'),4.95);
  await begin(4,{noche:true,energia:100,visita:'monoco',vistos:{boletin:true},llegada:{juan:1,pablo:3,isma:4},naturaleza:{isma:'impostor'}});
  const forzar=await ev(`(()=>{const a=qa.acecho;const f=a.paso;a.paso=()=>{}; window.saltar=(dt,r)=>f(dt,()=>r);return !!qa.models.models.isma.root.parent})()`);
  assert(forzar);
  const punto=await ev(`(()=>{const a=qa.models.models.isma.root.position; const p=qa.player; for(let d=1.1;d<3.8;d+=.16)for(let k=0;k<24;k++){
    const x=a.x+d*Math.cos(k*Math.PI/12),z=a.z+d*Math.sin(k*Math.PI/12);
    if(qa.block(x,z))continue;
    Object.assign(p,{x,z,yaw:Math.atan2(x-a.x,z-a.z),pitch:Math.atan2(a.y-1.64,d)});p.sync();
    if(qa.acecho.visible('isma'))return [x,z];
  }return null})()`);
  assert(punto,'Isma visible desde un punto libre');
  await ev('saltar(5,0)');
  assert(await ev(`qa.state.persecucion.pendiente.id==='isma' && !qa.acecho.actual()`));
  await ev(`qa.player.yaw+=Math.PI;qa.player.sync();saltar(.11,1)`);
  assert(await ev(`qa.acecho.actual()?.id==='isma'`));
  await pose(0,4.4,0,1.3,5.8);
  await key('e');
  assert.equal(await p.locator('#notice').innerText(),'No es buen momento, estoy en peligro.');
  assert(!await ev('qa.talk.abierta'));
  assert.deepEqual(errores,[]);
  console.log('0.6.2 offline: boletín obligatorio, TV, tres muebles, Pablo, ritual, tirada pausada y mirilla bajo amenaza OK');
} finally { await b.close(); }
