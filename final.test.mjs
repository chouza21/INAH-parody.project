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
  const p = await b.newPage({ viewport: { width: 960, height: 540 } }),
    errors = [];
  p.on("pageerror", (err) => {
    errors.push(err.message);
    console.error(err.message);
  });
  p.setDefaultTimeout(16000);
  await p.addInitScript(() => {
    for (const k of ["drawElements", "drawArrays", "drawElementsInstanced"]) {
      const fn = WebGL2RenderingContext.prototype[k];
      WebGL2RenderingContext.prototype[k] = function (...args) {
        window.draws = (window.draws || 0) + 1;
        return fn.apply(this, args);
      };
    }
  });
  const ev = (x) => p.evaluate(x),
    press = (k) => p.keyboard.press(k);
  await p.goto(
    new URL(process.env.GAME || "index.html?qa", import.meta.url).href,
  );
  const start = async () => {
    await p.click("#start");
    await p.waitForFunction(
      () => window.draws > 0 && document.pointerLockElement && !qa.mode,
    );
  };
  async function fixture(data) {
    await p.evaluate(
      (d) => localStorage.setItem("lacasa.v02", JSON.stringify(d)),
      data,
    );
    await p.reload();
    await start();
  }
  async function advance() {
    for (let i = 0; i < 24 && (await ev("qa.talk.pendiente")); i++)
      await press("Enter");
    assert(!(await ev("qa.talk.pendiente")));
  }
  for (const id of ["astolfo", "juan"]) {
    await fixture({
      dia: 7,
      casa: ["juan", "astolfo"],
      llegada: { juan: 1, astolfo: 2 },
      noche: true,
      visita: "gojo",
      pendientes: [],
      energia: 10,
      vistos: { boletin: true },
    });
    await ev(
      "Object.assign(qa.player,{x:0,z:4.4,yaw:Math.PI,pitch:-.2});qa.player.sync()",
    );
    await press("e");
    await advance();
    assert.deepEqual(
      await p
        .locator("#options div")
        .allTextContents()
        .then((xs) => xs.map((x) => x.slice(2))),
      ["Eliminar a Juan", "Eliminar a Astolfo"],
    );
    await press("e");
    await press("Space");
    assert(await ev("qa.talk.abierta"));
    await press(id === "juan" ? "1" : "2");
    await press("Enter");
    assert.equal(
      await ev('JSON.parse(localStorage.getItem("lacasa.v02")).decision'),
      id,
    );
    await advance();
    if (await ev("qa.talk.abierta")) await press("Enter");
    assert(!(await ev("qa.talk.abierta")));
    if (id === "astolfo") {
      assert(
        await ev(
          "qa.models.bolsa.parent!=null&&!qa.models.models.astolfo.root.parent&&qa.state.atendida&&!qa.state.final",
        ),
      );
      continue;
    }
    await p.waitForFunction(() => qa.mode === "giro");
    await p.mouse.move(1650, 265);
    await p.waitForFunction(() => qa.mode === "sombra");
    const before = await ev("qa.frames");
    await p.waitForFunction(
      () => !document.querySelector("#end").hidden,
      null,
      { timeout: 16000 },
    );
    console.log("Fotogramas de la aparición", (await ev("qa.frames")) - before);
    assert.equal(await ev("qa.state.final"), "fin");
    await p.reload();
    await p.waitForSelector("#end");
    assert.equal(await ev("qa.state.final"), "fin");
    await p.click("#again");
    await p.waitForFunction(() => window.qa?.state.dia === 1);
    assert(!(await ev("qa.state.decision")));
  }
  assert.deepEqual(errors, []);
  console.log("WebGL, ultimátum obligatorio, dos ramas, recarga y reinicio OK");
} finally {
  await b.close();
}
