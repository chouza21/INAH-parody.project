import { chromium } from "playwright-core";
for (let flags of [
  [
    "--use-angle=vulkan",
    "--enable-features=Vulkan",
    "--disable-vulkan-surface",
  ],
  ["--use-angle=gl"],
  ["--use-angle=vulkan", "--disable-vulkan-surface"],
]) {
  let b = await chromium.launch({
    executablePath: "/usr/bin/chromium",
    args: [
      ...flags,
      "--disable-frame-rate-limit",
      "--disable-gpu-vsync",
      "--enable-gpu",
      "--ignore-gpu-blocklist",
      "--no-sandbox",
    ],
  });
  try {
    let p = await b.newPage({ viewport: { width: 1440, height: 810 } });
    let gpu = await p.evaluate(() => {
      let g = document.createElement("canvas").getContext("webgl2");
      return (
        g &&
        g.getParameter(
          g.getExtension("WEBGL_debug_renderer_info").UNMASKED_RENDERER_WEBGL,
        )
      );
    });
    console.log(flags, gpu);
    if (!gpu || /SwiftShader|llvmpipe/.test(gpu)) continue;
    await p.goto(new URL("index.html?qa", import.meta.url).href);
    await p.click("#start");
    await p.waitForFunction(() => !qa.mode);
    console.log(
      await p.evaluate(async () => {
        let data = [];
        for (let [x, z] of [
          [0, 0],
          [3, -0.48],
          [-3, 3.8],
          [3.1, 3.3],
        ]) {
          let t = performance.now(),
            n = qa.frames;
          while (performance.now() - t < 1900) {
            qa.player.x = x;
            qa.player.z = z;
            qa.player.look(19, 0);
            await new Promise(requestAnimationFrame);
          }
          data.push(((qa.frames - n) * 1000) / (performance.now() - t));
        }
        return data;
      }),
    );
    break;
  } finally {
    await b.close();
  }
}
