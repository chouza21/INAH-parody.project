import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const b = await chromium.launch({
  executablePath: process.env.CHROMIUM || (process.platform==="win32"?"C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe":"/usr/bin/chromium"),
  args: [
    "--use-angle=swiftshader",
    "--enable-gpu",
    "--ignore-gpu-blocklist",
    "--enable-unsafe-swiftshader",

  ],
});
try {
 const p=await b.newPage({viewport:{width:800,height:450}});
 const {pathToFileURL}=await import('node:url');
 await p.goto(pathToFileURL(process.argv[2]).href+'?qa');await p.click('#start');await p.waitForFunction(()=>!qa.mode);
 await p.keyboard.press('n');await p.waitForFunction(()=>qa.state.visita==='juan');
 await p.evaluate(()=>{Object.assign(qa.player,{x:0,z:4.4,yaw:Math.PI,pitch:-.2});qa.player.sync()});await p.keyboard.press('e');
 while(await p.evaluate(()=>qa.talk.pendiente))await p.keyboard.press('e');await p.keyboard.press('5');
 const prev=await p.evaluate(()=>localStorage.getItem('lacasa.v02'));assert.deepEqual(JSON.parse(prev).casa,['juan']);
 await p.goto(new URL('index.html?qa',import.meta.url).href);await p.evaluate(raw=>localStorage.setItem('lacasa.v02',raw),prev);await p.reload();
 const get=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('lacasa.v02')));const next=await get();assert.equal(next.version,5);
 for(const field of ['dia','energia','latas','visita','casa','pendientes','vistos','atendida','noche'])assert.deepEqual(next[field],JSON.parse(prev)[field]);
 await p.reload();assert.deepEqual((await get()).naturaleza,next.naturaleza);console.log('Guardado nativo 0.4.1: Juan admitido, dos recargas en 0.5 OK');
}finally{await b.close()}
