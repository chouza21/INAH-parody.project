import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const b = await chromium.launch({
  executablePath:
    process.env.CHROMIUM ||
    (process.platform === "win32"
      ? "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"
      : "/usr/bin/chromium"),
  args: [
    "--use-angle=swiftshader",
    "--enable-gpu",
    "--ignore-gpu-blocklist",
    "--enable-unsafe-swiftshader",
  ],
});
try {
  let p = await b.newPage({ viewport: { width: 800, height: 450 } });
  let errors = [];
  p.on("pageerror", (e) => {
    errors.push(e);
    console.log(e);
  });
  p.on("console", (m) => {
    if (m.type() !== "debug") console.log(m.text().slice(-800));
  });
  await p.context().setOffline(true);
  p.on("requestfailed", (req) => {
    const code=req.failure()?.errorText;
    if(req.resourceType()==='media' && code==='net::ERR_ABORTED')return;
    errors.push([code,req.url().slice(0, 100)]);
  });
  await p.goto(
    new URL(process.env.GAME || "index.html?qa", import.meta.url).href,
  );
  let ev = (e) => p.evaluate(e);
  assert(await ev("!!window.qa"));
  assert(
    await ev(
      "Object.values(qa.models.models).filter(m=>m.root).every(m=>m.root.geometry?.type==='PlaneGeometry')&&!!qa.models.models.monoco",
    ),
  );
  await p.waitForFunction(() => !document.querySelector("#start").disabled);
  await p.click("#start");
  await p.waitForFunction(() => !qa.mode && document.pointerLockElement);
  const key = (k) => p.keyboard.press(k),
    close = async () => {
      if (await ev("qa.talk.abierta")) await opcion("Irse");
    };
  async function avanzar() {
    for (let i = 0; i < 45 && (await ev("qa.talk.pendiente")); i++)
      await key("Enter");
    assert(!(await ev("qa.talk.pendiente")));
  }
  async function opcion(label) {
    const a = await p.locator("#options div").allTextContents();
    let n = a.findIndex((v) => v.includes(label));
    assert(n >= 0, label + JSON.stringify(a));
    while (n-- > 0) await key("ArrowDown");
    await key("Enter");
    await avanzar();
  }
  async function hablar(i) {
    await p.evaluate((id) => qa.talk.visita(id), i);
    await avanzar();
  }
  await ev(
    `Object.assign(qa.state,{dia:9,noche:true,visita:'yorick',casa:['juan'],muertes:[{id:'astolfo',dia:7}],vistos:{boletin:true}});Object.assign(qa.state.estados,{juan:'alojado',astolfo:'muerto'});qa.state.llegada.juan=1;qa.models.place();Object.assign(qa.player,{x:0,z:4.4,yaw:Math.PI,pitch:-.2});qa.player.sync()`,
  );
  assert.equal(await ev("qa.aim()?.label()"), "Mirar por la mirilla");
  await key("e");
  const line = () => p.innerText("#line");
  let first = await line();
  assert.match(first, /Buenas noches/);
  await key("e");
  assert.equal(await line(), first);
  await p.keyboard.down("Enter");
  let second = await line();
  assert.notEqual(first, second);
  await p.keyboard.down("Enter");
  assert.equal(await line(), second);
  await p.keyboard.up("Enter");
  await avanzar();
  assert(await ev("qa.talk.abierta"));
  assert.match(
    (await p.locator("#options div").allTextContents())[0],
    /cuéntame más/i,
  );
  await opcion("Entregar el cadáver");
  assert.equal(await ev("qa.state.dinero"), 70);
  await opcion("Irse");
  await opcion("Sí, era");
  await close();
  assert(await ev("qa.state.seis.gotica && !qa.state.visita"));
  for (const id of ["inspector", "vendedor", "repartidor", "persona"]) {
    await p.evaluate((i) => {
      qa.state.visita = i;
      qa.talk.visita(i, true);
    }, id);
    await avanzar();
    await close();
    assert(!(await ev("qa.state.visita")));
  }
  await ev(
    `qa.state.visita='monoco';qa.state.seis.mono='dolar';qa.talk.visita('monoco',true)`,
  );
  await avanzar();
  await p.waitForFunction(()=>qa.sound.escena==='monoco' && qa.sound.pista?.currentTime>0);
  await opcion("Entregar 1");
  await close();
  assert.equal(await ev("qa.state.dinero"), 69);
  await ev(
    `qa.state.dia++;qa.state.visita='monoco';qa.state.seis.mono='regalo';qa.talk.visita('monoco',true)`,
  );
  await avanzar();
  await close();
  assert.equal(await ev("qa.state.latas.length"), 12);
  await p.reload();
  assert(
    await ev(
      `qa.state.seis.gotica&&qa.state.seis.entregados.includes('astolfo')&&qa.state.latas.length===12&&qa.state.dinero===69`,
    ),
  );
  assert.deepEqual(errors, []);
  console.log(
    "0.6 sin red: mirilla, teclas, Yorick, Juan, visitas, Monoco y recarga OK",
  );
} finally {
  await b.close();
}
