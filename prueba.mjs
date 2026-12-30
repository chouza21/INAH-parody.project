import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const b = await chromium.launch({
  executablePath: "/usr/bin/chromium",
  args: [
    "--use-angle=vulkan",
    "--enable-features=Vulkan",
    "--disable-vulkan-surface",
    "--enable-gpu",
    "--ignore-gpu-blocklist",
    "--enable-unsafe-swiftshader",
    "--no-sandbox",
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
  await p.goto(new URL("index.html?qa", import.meta.url).href);
  let ev = (e) => p.evaluate(e);
  assert(await ev("!!window.qa"));
  await p.click("#start");
  await p.waitForFunction(() => document.pointerLockElement, null, {
    timeout: 3000,
  });
  let shot = async (n) => {
    await p.waitForTimeout(300);
    await p.screenshot({ path: process.env.TMPDIR + "/" + n + ".jpg" });
  };
  await p.waitForFunction(() => !qa.mode);
  await shot("inicio");
  let bright = await ev(
    `(async()=>{let c=document.createElement('canvas'),g=c.getContext('2d');let img=new Image();img.src='data:image/jpeg;base64,${(await p.screenshot({ type: "jpeg" })).toString("base64")}';await img.decode();g.drawImage(img,0,0,100,100);return g.getImageData(0,0,100,100).data.filter((_,i)=>i%4===0).reduce((a,b)=>a+b)/10000})()`,
  );
  console.log("brightness", bright);
  assert(bright > 30);
  let route = async () =>
    console.log(
      await ev(
        `(()=>{let seen=new Set(),q=[[-25,-35]];for(let [i,j] of q){let key=i+','+j;if(seen.has(key)||qa.block(i/10,j/10))continue;seen.add(key);if(Math.abs(i)>60||Math.abs(j)>60)throw Error('exterior');q.push([i-1,j],[i+1,j],[i,j-1],[i,j+1])}for(let [x,z] of [[-25,-35],[-30,20],[0,51],[0,-50],[30,-40],[30,-5],[30,30],[50,21]])if(!seen.has(x+','+z))throw Error('ruta '+x+','+z);let lost=[];for(let i=-60;i<=60;i++)for(let j=-60;j<=60;j++)if(!qa.block(i/10,j/10)&&!seen.has(i+','+j))lost.push([i,j]);if(lost.length)throw Error(JSON.stringify(lost));return seen.size})()`,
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
  await shot("noche");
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
  assert(await ev("qa.state.dia===2&&qa.state.latas.length===4"));
  assert.deepEqual(errors, []);
  console.log("OK");
} finally {
  await b.close();
}
