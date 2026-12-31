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
  assert.equal(await ev("qa.state.dinero"), 20);
  await ev(
    `Object.assign(qa.player,{x:0,z:5.19,yaw:-Math.PI/2,pitch:-.2});qa.player.sync()`,
  );
  await p.waitForFunction(
    () => qa.aim()?.label() === "Usar teléfono",
    {},
    { timeout: 4000 },
  );
  await key("e");
  await opcion("Pedir");
  assert(
    await ev(
      "qa.state.dinero===18&&qa.state.pedido===2&&qa.state.latas.length===6",
    ),
  );
  await close();
  await key("i");
  assert.match(await p.innerText("#line"), /Pedido/);
  await close();
  await p.evaluate(() => {
    let s = qa.state;
    Object.assign(s, {
      dia: 5,
      vistos: { vigilia: true, boletin: true },
      regreso: 5,
    });
    s.recibir();
    s.objetos.colmillo = "yo";
    for (let i of ["juan", "pablo", "maxim", "switchboy", "astolfo", "isma"]) {
      s.casa.push(i);
      s.estados[i] = "alojado";
      s.llegada[i] = 4;
    }
    qa.models.place();
  });
  assert.equal(await ev("qa.state.latas.length"), 12);
  await hablar("pablo");
  await p.waitForFunction(
    () =>
      qa.sound.escena === "pablo" &&
      qa.sound.pista?.loop &&
      qa.sound.pista.currentTime > 0,
  );
  assert(await ev(`qa.state.objetos.carta==='yo'`));
  await opcion("Enseñarle el colmillo");
  await opcion("Entregar");
  await close();
  await hablar("switchboy");
  await opcion("Entregar");
  await close();
  assert(
    await ev(`qa.state.precio===200&&qa.state.objetos.colmillo==='pablo'`),
  );
  await hablar("astolfo");
  await opcion("mi habitación");
  await close();
  assert(await ev("qa.state.vistos.q372"));
  await ev(
    `qa.state.dia=8;qa.state.dinero=150;qa.state.actualizar();qa.models.place()`,
  );
  await hablar("switchboy");
  await close();
  assert(await ev("!qa.state.apto('switchboy')"));
  await ev("qa.state.visita='switchboy';qa.talk.visita('switchboy',true)");
  await avanzar();
  await opcion("entrar");
  await hablar("switchboy");
  await opcion("Comprar Nintendo Switch");
  await close();
  assert(
    await ev(
      `qa.state.objetos.switch==='yo'&&qa.state.dinero===0&&qa.state.vino===8`,
    ),
  );
  await key("i");
  assert.match(await p.innerText("#line"), /Nintendo Switch/);
  await close();
  await p.reload();
  assert(
    await ev(
      `qa.state.objetos.switch==='yo'&&qa.state.dinero===0&&qa.state.objetos.colmillo==='pablo'`,
    ),
  );
  assert.deepEqual(errors, []);
  console.log("Intercambios, inventario, confrontación, música y recarga OK");
} finally {
  await b.close();
}
