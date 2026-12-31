// Chromium, sin juego.js ni WebGL. Se ejercita el módulo de diálogo directamente.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { chromium } from "playwright-core";
const b = await chromium.launch({
  executablePath: process.env.CHROMIUM || "/usr/bin/chromium",
});
try {
  const p = await b.newPage({ viewport: { width: 800, height: 450 } });
  const read = (f) => readFile(new URL(f, import.meta.url), "utf8");
  await p.route("https://casa.test/**", async (route) => {
    const file = new URL(route.request().url()).pathname.slice(1);
    if (!file)
      return route.fulfill({
        contentType: "text/html",
        body: (await read("index.html")).split("<script")[0],
      });
    if (file.endsWith(".css"))
      return route.fulfill({ contentType: "text/css", body: await read(file) });
    if (!/^src\/[\w.-]+\.m?js$/.test(file)) return route.abort();
    const body =
      file === "src/figuras.js"
        ? 'export const exterior=()=>()=>""'
        : file === "src/fixture.js"
          ? "export const plan06=(...args)=>window.plan(...args)"
          : (await read(file)).replace(
              file === "src/charla.js" ? "./seis.js" : "___none",
              "./fixture.js",
            );
    return route.fulfill({ contentType: "application/javascript", body });
  });
  await p.goto("https://casa.test/");
  await p.addStyleTag({ content: await read("seis.css") });
  await p.evaluate(async () => {
    const { charla } = await import("./src/charla.js");
    const { partida } = await import("./src/estado.mjs");
    window.s = partida();
    window.plan = (await import("./src/seis.js")).plan06;
    window.calls = [];
    const noop = () => {};
    window.t = charla(
      s,
      null,
      noop,
      {
        salida: noop,
        puerta: noop,
        habla: noop,
        place: () => calls.push("place"),
      },
      { speak: (text) => calls.push(text), stopVoice: noop },
    );
    window.onkeydown = (e) => {
      if (!e.repeat) t.key(e.code);
    };
    window.finish = () => {
      for (let i = 0; t.pendiente && i < 200; i++) t.key("Enter");
    };
    t.telefono();
  });
  const ev = (expr) => p.evaluate(expr),
    press = (key) => p.keyboard.press(key);
  for (const k of ["e", "Space", "i", "3"]) await press(k);
  assert(await ev("t.abierta && !s.pedido"));
  assert.match(await p.locator("#options .sel").innerText(), /Irse/);
  await press("1");
  assert.equal(await ev("s.pedido"), 0);
  await press("Enter");
  assert(await ev("s.pedido && t.abierta"));
  await press("ArrowUp");
  await press("Enter");
  assert(!(await ev("t.abierta")));
  await ev("t.inventario()");
  await press("i");
  assert(await ev("t.abierta"));
  await press("Enter");
  await ev("s.dia=3;t.noticiasTV()");
  const line = await ev("line.textContent");
  for (const k of ["e", "Space", "2"]) await press(k);
  assert.equal(await ev("line.textContent"), line);
  await ev("finish()");
  assert(await ev("s.vistos.boletin && t.abierta"));
  await press("Enter");
  await ev(
    `s.visita='monoco';s.monocos=1;t.visita('monoco',true);finish();t.tick(100)`,
  );
  assert(await ev('t.abierta && s.visita==="monoco"'));
  await press("Enter");
  assert(!(await ev("t.abierta")));
  await ev(`s.casa=['switchboy'];s.llegada.switchboy=3;s.estados.switchboy='alojado';s.objetos.carta='yo';s.dinero=250;
    t.visita('switchboy');finish()`);
  assert.match(
    await p.locator("#options .sel").textContent(),
    /Entregar la carta/,
  );
  await press("Enter");
  assert(await ev('s.objetos.carta==="yo" && s.precio===250'));
  await ev("finish()");
  assert(await ev('s.objetos.carta==="switchboy" && s.precio===200'));
  await press("1");
  assert.match(
    await p.locator("#options .sel").textContent(),
    /Comprar Nintendo Switch/,
  );
  await press("Enter");
  assert(await ev('s.objetos.switch==="switchboy" && s.dinero===250'));
  await ev("finish()");
  assert(
    await ev(
      's.objetos.switch==="yo" && s.dinero===50 && s.veces.switchboy===1',
    ),
  );
  assert.doesNotMatch(
    await p.locator("#options").textContent(),
    /Comprar Nintendo Switch/,
  );
  await press("ArrowUp");
  await press("Enter");
  assert(!(await ev("t.abierta")));
  await p.evaluate(async () => {
    const { personales } = await import("./src/seis.js");
    const relatos = personales(s, "switchboy");
    for (const { k } of relatos) s.vistos[k] = true;
    t.visita("switchboy");
    finish();
  });
  assert(await ev(`!!document.querySelector('#options .mas.gris')`));
  assert.match(
    await p.locator("#avisoCharla").textContent(),
    /todas las conversaciones/,
  );
  await press("ArrowUp");
  await press("Enter");
  await ev(
    `s.casa.push('juan');s.estados.juan='alojado';s.llegada.juan=1;s.visita='doble';t.visita('doble',true);finish()`,
  );
  await press("3");
  await press("Enter");
  await ev("finish()");
  assert(await ev(`t.voz==='juan' && talk.className==='casa'`));
  for (const n of ["1", "2", "3"]) {
    await press(n);
    await press("Enter");
    await ev("finish()");
  }
  await press("4");
  await press("Enter");
  await ev("finish()");
  await press("Enter");
  assert(await ev(`!t.abierta && s.seis.doble==='confrontado'`));
  await ev(`window.plan=(s,id,porche,base)=>({exclusivo:true,aviso:s.vistos.extra?'Agotado':'',inicio:[{id,text:'hola'}],onInicio:()=>calls.push('inicio'),opciones:[
 ['Probar',()=>[{id,text:'uno'},{id:'juan',text:'dos'},{id:'pablo',text:'tres'}],'test',{fin:()=>calls.push('fin'),seguir:()=>({id:'juan',porche:false,exclusivo:true,inicio:[],opciones:[['Irse',()=>[],null,{salir:true}]]})}],
 ['Extra',()=>[{id,text:'vender por 250 dólares',literal:true}],'extra',{mas:true,color:s.vistos.extra?'gris':'naranja'}]]});
 s.precio=150;s.objetos.switch='yo'; t.visita('switchboy',true)`);
  assert(!(await ev('calls.includes("inicio")')));
  await press("Enter");
  assert.equal(await p.locator("#options div").count(), 2);
  assert.match(await p.locator("#options .sel").textContent(), /^EXTRA/);
  const color = () =>
    p.locator("#options .sel").evaluate((el) => getComputedStyle(el).color);
  const orange = await color();
  await press("Enter");
  assert.equal(await ev("line.textContent"), "vender por 250 dólares");
  assert(!(await ev("s.vistos.extra")));
  await press("Enter");
  assert(await ev("s.vistos.extra"));
  assert.notEqual(await color(), orange);
  assert.equal(await p.locator("#avisoCharla").innerText(), "Agotado");
  assert.equal(await ev('calls.filter(x=>x==="inicio").length'), 1);
  await press("1");
  await press("Enter");
  await p.keyboard.down("Enter");
  await p.keyboard.down("Enter");
  await p.keyboard.up("Enter");
  assert.equal(await ev("line.textContent"), "dos");
  await press("Enter");
  assert.equal(await ev("line.textContent"), "tres");
  assert(!(await ev('s.vistos.test || calls.includes("fin")')));
  await press("Enter");
  assert(
    await ev(
      's.vistos.test && calls.includes("fin") && t.voz==="juan" && t.abierta',
    ),
  );
  await press("Enter");
  assert(!(await ev("t.abierta")));
  assert(!(await ev('Object.keys(s.vistos).some(k=>k.endsWith(":Irse"))')));
  await p.evaluate(async () => {
    const { generarSocial } = await import("./src/relatos.js");
    s.casa = ["juan", "pablo", "maxim", "isma", "gabri", "astolfo"];
    for (const id of s.casa) {
      s.estados[id] = "alojado";
      s.llegada[id] = 1;
    }
    generarSocial(s, () => 0);
    window.pendientes = s.seis.agenda.map((a) => a.k);
  });
  assert(await ev("pendientes.length>1 && t.escuchar()"));
  assert(await ev("!s.vistos[pendientes[0]]"));
  await ev("finish()");
  assert(
    await ev(
      "s.vistos[pendientes[0]] && s.social.k===pendientes[1] && !s.social.escuchada",
    ),
  );
  await press("Enter");
  assert(await ev("!t.abierta && t.escuchar()"));
  await ev("finish()");
  assert(await ev("s.vistos[pendientes[1]]"));
  await press("Enter");
  await ev("s.objetos={carta:'yo',switch:'yo',colmillo:'yo'};t.inventario()");
  const visible = await p
    .locator("#options .sel")
    .evaluate(
      (el) =>
        el.getBoundingClientRect().bottom <=
        el.closest("article").getBoundingClientRect().bottom,
    );
  assert(visible, "Irse visible también con inventario lleno");
  await press("PageDown");
  assert(await ev("line.scrollTop>0 && t.abierta"));
  await press("PageUp");
  assert(await ev("line.scrollTop===0"));
  await press("Enter");
  console.log(
    "OK: controles, teléfono, inventario, TV, Monoco, planes y diálogos de grupo",
  );
} finally {
  await b.close();
}
