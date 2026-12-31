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
  // Cada recarga reconstruye la partida. Mantener las poses de esta ruta fija.
  const fijarAmanecer = () => ev(
    `{const dormir=qa.state.dormir.bind(qa.state);qa.state.dormir=()=>dormir(()=>.97);const paso=qa.acecho.paso;qa.acecho.paso=dt=>paso(dt,()=>.97)}`,
  );
  await fijarAmanecer();
  assert(await ev("!!window.qa"));
  assert(
    await ev(
      "Object.values(qa.models.models).filter(m=>m.root).every(m=>m.root.geometry?.type==='PlaneGeometry')&&!!qa.models.models.monoco",
    ),
  );
  await p.waitForFunction(() => !document.querySelector("#start").disabled);
  const sizes = await p.evaluate(async () =>
    Promise.all(
      ["astolfo", "monoco", "cama", "butaca"].map(async (k) => {
        let im = new Image();
        im.src = window.recortes[k];
        await im.decode();
        return [im.width, im.height];
      }),
    ),
  );
  assert.deepEqual(sizes.slice(0, 2), [
    [667, 606],
    [250, 214],
  ]);
  assert(sizes.slice(2).every(([w, h]) => w > 460 && h > 680));
  await p.click("#start");
  await p.waitForFunction(() => document.pointerLockElement, null, {
    timeout: 3000,
  });
  let shot = async (n) => {
    await p.waitForTimeout(300);
    await p.screenshot({
      path: (process.env.INAH_SHOTS || process.env.TMPDIR) + "/" + n + ".jpg",
    });
  };
  await p.waitForFunction(() => !qa.mode);
  await shot("inicio");
  if(process.env.RUTA_RAPIDA) {
    await ev('qa.renderer.setSize(170,96,false)');
    shot=async()=>{};
  }
  if(!process.env.RUTA_RAPIDA) console.log(
    "audio",
    await ev(
      `(async()=>{let buffers=Object.values(window.locuciones);for(let clip of buffers){let b=await qa.sound.ctx.decodeAudioData(Uint8Array.from(atob(clip),c=>c.charCodeAt(0)).buffer);if(!b.getChannelData(0).some(x=>Math.abs(x)>.01))throw Error('silent')}return buffers.length})()`,
    ),
  );
  let bright = process.env.RUTA_RAPIDA ? null : await ev(
    `(async()=>{let c=document.createElement('canvas'),g=c.getContext('2d');let img=new Image();img.src='data:image/jpeg;base64,${(await p.screenshot({ type: "jpeg" })).toString("base64")}';await img.decode();g.drawImage(img,0,0,100,100);return g.getImageData(0,0,100,100).data.filter((_,i)=>i%4===0).reduce((a,b)=>a+b)/10000})()`,
  );
  console.log("brightness", bright);
  if(!process.env.RUTA_RAPIDA)assert(bright > 30);
  let route = async () =>
    console.log(
      await ev(
        `(()=>{let seen=new Set(),q=[[-25,-35]];for(let [i,j] of q){let key=i+','+j;if(seen.has(key)||qa.block(i/10,j/10))continue;seen.add(key);if(Math.abs(i)>60||Math.abs(j)>60)throw Error('exterior');q.push([i-1,j],[i+1,j],[i,j-1],[i,j+1])}for(let [x,z] of [[-25,-35],[-30,20],[0,51],[0,-50],[30,-40],[19,-5],[30,30],[50,21]])if(!seen.has(x+','+z))throw Error('ruta '+x+','+z);let lost=[];for(let i=-60;i<=60;i++)for(let j=-60;j<=60;j++)if(!qa.block(i/10,j/10)&&!seen.has(i+','+j))lost.push([i,j]);if(lost.length)throw Error(JSON.stringify(lost));return seen.size})()`,
      ),
    );
  await route();
  assert(await ev("qa.block(0,5.9)&&qa.block(-4,-4.8)&&qa.block(3,1.5)"));
  let pose = async (x, z, u, y, v) => {
    await ev(
      `{let p=qa.player;p.x=${x};p.z=${z};p.yaw=Math.atan2(${x}-(${u}),${z}-(${v}));p.pitch=Math.atan2(${y}-1.64,Math.hypot(${u}-(${x}),${v}-(${z})));p.sync()}`,
    );
    await p.waitForTimeout(140);
  };
  let use = async (label) => {
    assert.equal(await ev("qa.aim()?.label()"), label);
    await p.keyboard.press("e");
  };
  async function avance() {
    for (let i = 0; i < 40 && (await ev("qa.talk.pendiente")); i++) {
      assert(
        await ev(
          "!qa.talk.voz || !!window.locuciones[qa.sound.speaking?.key] || !qa.sound.speaking",
        ),
      );
      await key("Enter");
    }
    assert(!(await ev("qa.talk.pendiente")));
  }
  async function news(title) {
    await pose(-2.94, 1.74, -2.1, 1, 1.76);
    await use("Ver las noticias");
    await panel(title);
    assert(await ev("qa.tv.dia===qa.state.dia&&qa.tv.mesh.visible"));
    await avance();
    await cerrar();
  }
  await pose(-2.87, -4.21, -4, 0.56, -4.21);
  await use("Dormir");
  assert.equal(await ev("qa.state.dia"), 1);
  await pose(0, 4.4, 0, 1.3, 5.8);
  await shot("entrada");
  assert(!(await ev("qa.aim()")));
  await pose(-1.69, 3.83, -5, 1.04, 1.73);
  await shot("salon");
  await pose(2, -0.44, 3.28, 1.36, -1.7);
  await shot("wc");
  await pose(3.04, 3.22, 3.14, 1.25, 1.86);
  await use("Abrir nevera");
  await p.waitForFunction(() => qa.door.angle > 1.63);
  await shot("latas");
  assert(await ev('document.querySelector("#stock")?.innerText.includes("6")'));
  await route();
  assert(await ev("qa.block(3.66,2.4)"));
  for (let i = 0; i < 2; i++) {
    await pose(3.04, 3.22, 2.79 + i * 0.136, 1.162, 1.684);
    await use("Beber cerveza");
    await p.keyboard.press("e");
    assert.equal(await ev("qa.state.latas.length"), 5 - i);
  }
  await pose(3.04, 3.22, 3.64, 1.24, 2.48);
  await use("Cerrar nevera");
  await p.waitForFunction(() => qa.door.angle === 0);
  assert(await ev("!qa.state.noche&&qa.state.energia===30"));
  await pose(3.04, 3.22, 3.14, 1.25, 1.86);
  await use("Abrir nevera");
  await p.waitForFunction(() => qa.door.angle > 1.63);
  assert(await ev('document.querySelector("#stock").innerText.includes("4")'));
  await pose(3.04, 3.22, 2.79, 1.162, 1.684);
  assert(!(await ev('qa.aim()?.label()==="Beber cerveza"')));
  await p.keyboard.press("n");
  await shot("noche");
  const key = async (k) => p.keyboard.press(k),
    panel = async (text) => {
      await p.waitForTimeout(100);
      assert(
        (await p.locator("#talk").innerText({ timeout: 1200 })).includes(text),
        text,
      );
    };
  const elegir = async (texto) => {
    const ix = await p
      .locator("#options div")
      .evaluateAll(
        (els, t) => els.findIndex((x) => x.textContent.includes(t)),
        texto,
      );
    assert(ix >= 0, texto);
    for (let n = 0; n < ix; n++) await key("ArrowDown");
    await key("Enter");
  };
  const cerrar = async () => {
    if (!(await ev("qa.talk.abierta"))) return;
    await avance();
    const labels = await p.locator("#options div").allTextContents();
    await elegir(
      labels.find((t) =>
        /Irse|Finalizar conversación|Dejar de hablar/i.test(t),
      ) ?? "Irse",
    );
  };
  const visit = async (name) => {
    await pose(0, 4.4, 0, 1.3, 5.8);
    await p.waitForFunction(() => qa.state.visita, null, { timeout: 6500 });
    if (name === "Juan" && (await ev("qa.state.latas.length===4"))) {
      await p.waitForFunction(
        () => {
          let a = new Float32Array(2048);
          qa.sound.golpes.getFloatTimeDomainData(a);
          return Math.max(...a) > 0.015;
        },
        null,
        { timeout: 1500 },
      );
    }
    await use("Mirar por la mirilla");
    await panel(name);
    if (["Juan", "Astolfo", "Monoco", "Switchboy", "Gabri"].includes(name))
      await p.waitForFunction(
        () => {
          let a = new Float32Array(2048);
          qa.sound.voiceMeter.getFloatTimeDomainData(a);
          return Math.max(...a) > 0.008;
        },
        null,
        { timeout: 2200 },
      );
    await shot(
      name === "Juan" && (await ev("qa.state.salida")) ? "herido041" : name,
    );
    if (name !== "Monoco") {
      assert(await ev("qa.talk.abierta"));
      await avance();
    }
  };
  await visit("Juan");
  await key("1");
  await key("Enter");
  await panel("Juan.");
  for(let n=0;n<10 && !await ev(`qa.sound.speaking?.text.includes('Me suena')`);n++) await key('Enter');
  await panel("Me suena");
  assert(await ev(`qa.sound.speaking?.text.includes('Me suena')`));
  await avance();
  await elegir("Dejar entrar");
  assert(await ev('qa.state.casa.includes("juan")'));
  await pose(-2.87, -4.21, -4, 0.56, -4.21);
  await use("Dormir");
  await p.waitForFunction(() => !qa.mode && qa.state.dia === 2);
  assert.equal(await ev("qa.state.energia"), 100);
  console.log(
    await ev(
      `(()=>{let a=new Float32Array(2048);qa.sound.meter.getFloatTimeDomainData(a);return [qa.sound.ctx.state,Math.max(...a),qa.renderer.info.render.calls]})()`,
    ),
  );
  await p.mouse.move(160, 80);
  await p.mouse.move(220, 100);
  await p.waitForTimeout(250);
  assert.notEqual(await ev("qa.player.yaw"), 1.003);
  await pose(0, 0, 0, 1.64, -5);
  let start = await ev("qa.frames"),
    t = Date.now();
  await p.keyboard.down("w");
  await p.waitForTimeout(2300);
  await p.keyboard.up("w");
  console.log(
    "fps",
    (1000 * ((await ev("qa.frames")) - start)) / (Date.now() - t),
  );
  assert(await ev("qa.player.z<-.4"));
  await p.keyboard.press("Escape");
  await p.waitForFunction(() => !document.pointerLockElement);
  await p.reload();
  await fijarAmanecer();
  assert(await ev("qa.state.dia===2&&qa.state.latas.length===4"));
  await p.click("#start");
  await p.waitForFunction(() => !qa.mode);
  await route();
  async function next() {
    await pose(-2.87, -4.21, -4, 0.56, -4.21);
    await ev("qa.state.tick(60)");
    const cine = await ev(
      "qa.state.dia===4&&qa.state.casa.includes('astolfo')",
    );
    await use("Dormir");
    if (cine) {
      await p.waitForFunction(
        () =>
          qa.models.observando &&
          Number(document.querySelector("#black").style.opacity) < 0.1,
      );
      await shot("vigilia041");
    }
    await p.waitForFunction(() => !qa.mode);
    await route();
  }
  async function night() {
    await key("n");
    await ev("qa.state.tiempo=3.96");
  }
  await pose(-2.94, 1.74, -2.1, 1, 1.76);
  await use("Ver las noticias");
  await panel("Vehículos");
  await shot("tele");
  await avance();
  await cerrar();
  await shot("crt");
  await pose(-4.42, 2.1, -5.06, 0.7, 2.4);
  await use("Hablar con Juan");
  assert(await ev("qa.models.models.juan.root.material.map.image.complete"));
  await shot("sofa");
  await panel("Buah, tío");
  await avance();
  await panel("un sofá y una botella");
  assert(await ev("qa.state.vistos.amnesia"));
  await cerrar();
  const monoco = async () => {
    await ev("qa.state.siguiente=qa.state.tiempo+.1");
    await visit("Monoco");
    await avance();
    await cerrar();
    await p.waitForFunction(() => !qa.state.visita);
    assert(
      await ev(
        'qa.models.models.monoco.sprite===null&&!document.querySelector("#portrait").hasAttribute("src")',
      ),
    );
  };
  const speak = async (id, coords, n) => {
    await pose(...coords);
    await shot(n);
    await use("Hablar con " + id);
    await avance();
    await cerrar();
  };
  await night();
  await visit("Astolfo");
  await elegir("Dejar entrar");
  assert(await ev("!qa.state.atendida"));
  await monoco();
  await next();
  await speak("Juan", [3.77, 2.02, 5.095, 1.08, 2.025], "robo");
  assert(await ev("qa.state.vistos.robo"));
  await use("Hablar con Juan");
  await avance();
  await elegir("Jäger");
  await panel("problema");
  await avance();
  await cerrar();
  await pose(4.1, -3.45, 4.5, 1.1, -4.49);
  await use("Hablar con Astolfo");
  await avance();
  assert(await ev("!!qa.state.social"));
  await cerrar();
  async function nuevo(name, r, option) {
    await ev(
      `{let calls=0;qa.state.anochecer(()=>calls++?.97:${r});qa.state.tiempo=3.96}`,
    );
    if (name === "Gabri") {
      await pose(0, 4.4, 0, 1.3, 5.8);
      await p.waitForFunction(() => qa.state.visita);
      await use("Mirar por la mirilla");
      assert(
        await ev(
          'document.querySelector("#notice").textContent.includes("importante")&&!qa.talk.abierta',
        ),
      );
      await news("Suplantaciones");
      assert(await ev("qa.state.vistos.boletin"));
    }
    if (name === "Switchboy") {
      await visit("Juan");
      await key("1");
      await key("Enter");
      await panel("Cierras");
      await avance();
      await panel("Jäger");
      assert(await ev(`qa.state.objetos.colmillo==="yo"`));
      await cerrar();
      assert(await ev("qa.state.regreso===5"));
      await ev("qa.state.siguiente=0");
    }
    await visit(name);
    if (name === "Gabri") {
      await key("3");
      await key("Enter");
      await panel("Por favor");
      await shot("pena");
      assert(
        await ev(
          'qa.models.models.gabri.sprite==="pena"&&qa.sound.speaking.key.startsWith("gabri|")',
        ),
      );
      await avance();
    }
    await elegir("Dejar entrar");
    assert(await ev("!qa.talk.abierta"));
    if (name === "Gabri") {
      await ev("qa.state.siguiente=0");
      await visit("Go");
      await shot("aviso041");
      await cerrar();
    }
    await next();
  }
  await nuevo("Gabri", 0.01, "4");
  assert(await ev("qa.state.monocos===1"));
  await news("Testimonios");
  await speak("Gabri", [3.65, 4.56, 2.53, 1.02, 5.32], "movil");
  await speak("Astolfo", [-2.95, 0.49, -2.16, 1, -0.28], "butaca");
  await pose(-4.42, 2.1, -5.06, 0.7, 2.4);
  await use("Hablar con Juan");
  await avance();
  await elegir("pensado hacer");
  await avance();
  await cerrar();
  assert(await ev("!qa.models.models.juan.root.parent&&qa.state.salida===4"));
  await nuevo("Pablo", 0.01, "3");
  await news("Aviso de seguridad");
  assert(await ev("qa.state.latas.length===3&&qa.door.stock.size===3"));
  await speak("Pablo", [3.54, 4.36, 2.336, 1.06, 3.98], "mesa");
  assert(await ev(`qa.state.objetos.carta==='yo'`));
  await key("i");
  await panel("Leafeon EX");
  await cerrar();
  await ev(`qa.talk.visita('astolfo',false)`);
  await avance();
  await elegir("mi habitación");
  await avance();
  await cerrar();
  assert(await ev("qa.state.dia===5&&qa.state.vistos.q372"));
  await speak("Gabri", [1.9, -0.5, 3.02, 0.054, -0.24], "bano");
  await nuevo("Switchboy", 0.01, "3");
  await speak("Pablo", [0.25, -4.22, -0.79, 1.1, -5.27], "pasillo");
  assert(await ev("qa.state.postura('switchboy')==='tumbado'"));
  await ev("qa.talk.visita('switchboy',false)");
  await avance();
  await cerrar();
  assert(
    await ev(
      'qa.state.vistos.vigilia&&qa.models.models.juan.sprite==="sofaHerido"',
    ),
  );
  await pose(-2.95, 0.49, -2.16, 1, -0.28);
  await use("Hablar con Astolfo");
  await avance();
  await elegir("mi habitación");
  await avance();
  await cerrar();
  assert(await ev("qa.state.vistos.q372"));
  await ev("qa.state.anochecer(()=>.99);qa.state.tiempo=3.98");
  await visit("Go");
  await cerrar();
  await ev("qa.state.siguiente=0");
  await visit("Isma");
  await elegir("Dejar entrar");
  await next();
  await ev("qa.state.anochecer(()=>.99);qa.state.tiempo=3.98");
  await visit("Go");
  await shot("ultimatum05");
  assert.equal(await p.locator("#options div").count(), 6);
  await elegir("Eliminar a Astolfo");
  assert(
    await ev("!!qa.models.bolsa.parent&&!qa.models.models.astolfo.root.parent"),
  );
  await avance();
  await cerrar();
  await ev("qa.state.siguiente=0");
  await visit("Maxim");
  await elegir("Dejar entrar");
  await next();
  assert(
    await ev(
      "qa.state.dia===8&&qa.state.casa.length===6&&!!qa.models.bolsa.parent&&!qa.models.models.astolfo.root.parent",
    ),
  );
  const data = await ev(
    "JSON.stringify([qa.state.social,qa.state.naturaleza,qa.state.bolsa])",
  );
  await p.reload();
  await fijarAmanecer();
  assert.equal(
    await ev(
      "JSON.stringify([qa.state.social,qa.state.naturaleza,qa.state.bolsa])",
    ),
    data,
  );
  assert.deepEqual(errors, []);
  console.log("Días 1–8, siete alojados, desenlace y recarga OK");
} finally {
  await b.close();
}
