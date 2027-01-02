// Sin bundle: probar directamente los módulos de la escena y los recortes locales.
import { chromium } from "playwright-core";
import { existsSync } from "node:fs";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  executablePath:
    process.env.CHROMIUM ||
    (process.platform === "win32"
      ? "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"
      : "/usr/bin/chromium"),
  args: ["--allow-file-access-from-files"],
});
try {
  const page = await browser.newPage();
  await page.goto(new URL("README.md", import.meta.url).href);
  await page.addScriptTag({
    type: "importmap",
    content: JSON.stringify({
      imports: {
        three: "./node_modules/three/build/three.module.js",
        "three/addons/": "./node_modules/three/examples/jsm/",
        "three-mesh-bvh": "./node_modules/three-mesh-bvh/build/index.module.js",
      },
    }),
  });
  for (const name of ["sprites", "nuevos", "seis", "sprites07", "sprites08"]) {
    const url = new URL(`local-media/${name}.js`, import.meta.url);
    if (existsSync(url)) await page.addScriptTag({ url: url.href });
  }
  const keys = [
    "maxim",
    "muro",
    "calvo",
    "isma",
    "cocina",
    "tabique",
    "cascos",
    "cascosCompleto07",
    "ismaSonrisa07",
    "pabloAislado07",
    "gabriVuelta07",
    "switchSuelo",
    "switchAura",
    "responsable",
    "obrero",
    "yorick",
    "repartidor",
    "inspector",
    "vendedor",
    "persona",
  ];
  const coverage = await page.evaluate(
    async (keys) =>
      Promise.all(
        keys.map(async (key) => {
          if (!window.recortes[key]) return 0;
          const img = new Image();
          img.src = window.recortes[key];
          await img.decode();
          const c = document.createElement("canvas");
          c.width = c.height = 128;
          const g = c.getContext("2d");
          g.drawImage(img, 0, 0, 128, 128);
          return (
            g
              .getImageData(0, 0, 128, 128)
              .data.filter((x, i) => i % 4 === 3 && x > 40).length / 16384
          );
        }),
      ),
    keys,
  );
  coverage.forEach((v, i) =>
    assert(v > 0.25 && v < 0.96, `${keys[i]}: cobertura ${v}`),
  );
  console.log("Recortes transparentes:", keys.join(", "));
  const issues = await page.evaluate(async () => {
    const { ready, fichas, residentes, exterior, figuraAcecho } =
      await import("./src/figuras.js");
    const { scene, block, fixed } = await import("./src/taller.js");
    const { house } = await import("./src/arquitectura.js");
    const { bedrooms, kitchen, living } = await import("./src/muebles.js");
    const { Box3 } = await import("three");
    await ready;
    house();
    bedrooms();
    kitchen();
    living();
    const state = { casa: [], estados: {}, postura: (id) => poses[id] };
    const poses = {},
      r = residentes(state, () => {}),
      faults = [];
    if (r.vigilia(true)?.parent !== scene) faults.push("vigilia");
    r.vigilia(false);
    state.seis = { trabajo: 6 };
    r.puerta("gabri");
    if (r.models.gabri.sprite !== "gabriVuelta07" || !exterior()(null,"gabri").startsWith("data:image/png"))
      faults.push("Gabri regresa del trabajo");
    r.puerta("isma",undefined,true);
    if (r.models.isma.sprite !== "ismaSonrisa07" || !exterior()(null,"isma").startsWith("data:image/png"))
      faults.push("Isma sonríe en la puerta");
    r.salida();
    state.seis = {};
    state.casa = ["pablo", "switchboy"];
    Object.assign(poses, { pablo:"aislado", switchboy:"centro" });
    r.place();
    if (r.models.pablo.root.material.map.name !== "pabloAislado07") faults.push("Pablo aislado");
    if (r.models.switchboy.root.material.map.name !== "cascosCompleto07") faults.push("Switchboy sentado");
    const { root: aura } = figuraAcecho("switchboy",false,true);
    const { root: cuerpo } = figuraAcecho("switchboy",true);
    if (aura.material.map.name !== "switchAura" || cuerpo.material.map.name !== "switchboy") faults.push("Aura y cadáver de Switchboy");
    for (const root of [aura,cuerpo]) { root.geometry.dispose(); root.material.dispose(); }
    for (const id of ["maxim", "isma"]) {
      if (!fichas[id]) {
        faults.push(id);
        continue;
      }
      r.puerta(id);
      exterior()(null, id);
      r.salida();
      for (const pos of id === "maxim"
        ? ["muro", "vino", "calvo"]
        : ["tercero", "tabique"]) {
        state.casa = [id];
        poses[id] = pos;
        r.place();
        const root = r.models[id].root;
        if (
          !block(root.position.x, root.position.z) &&
          !r.hits(root.position.x, root.position.z)
        )
          faults.push("atravesable " + pos);
        const bounds = new Box3().setFromObject(root);
        for (const mesh of fixed.children)
          if (bounds.intersectsBox(new Box3().setFromObject(mesh)))
            faults.push(pos + " / mueble " + mesh.position.toArray());
        for (const [other, f] of Object.entries(fichas))
          if (other !== id)
            for (const alt of Object.keys(f.poses)) {
              if (
                (pos === "calvo" &&
                  ["sofa", "compartido", "centro", "cafeSiesta", "cafeSiestaAstolfo"].includes(alt)) ||
                (pos === "tercero" && ["sofa", "centro", "cafeSiesta", "cafeSiestaAstolfo"].includes(alt))
              )
                continue;
              poses[other] = alt;
              r.habla(other, false);
              if (
                bounds.intersectsBox(
                  new Box3().setFromObject(r.models[other].root),
                )
              )
                faults.push(pos + " / " + alt);
            }
      }
    }
    state.casa = [];
    for (const pos of [
      "cama",
      "butaca",
      "muro",
      "silla",
      "cocina",
      "tabique",
    ]) {
      state.bolsa = { pos };
      try {
        r.place();
        if (!r.bolsa.position.toArray().every(Number.isFinite))
          faults.push(pos);
      } catch {
        faults.push("bolsa " + pos);
      }
    }
    const { actions, batch } = await import("./src/taller.js");
    const { cuadro06 } = await import("./src/cuadro06.js");
    let saves = 0,
      calls = 0;
    state.invocar = () => ++calls === 1;
    const update = cuadro06(
      state,
      () => saves++,
      (text) => (msg = text),
    );
    const { telefono } = await import("./src/telefono.js");
    const { fridge } = await import("./src/nevera.js");
    let msg = "";
    telefono(() => (msg = "abierto"));
    state.latas = [60, 6, 12, 24, 90, 120, 23];
    state.beber = (id) => state.latas.splice(state.latas.indexOf(id), 1).length;
    const door = fridge(
      state,
      () => {},
      () => {},
      () => {},
    );
    batch();
    const act = (label) =>
      [...actions.values()].find((a) => a.label() === label)?.act();
    const { Raycaster, Vector3 } = await import("three");
    const apuntar = (x, z, a, b, c) => {
      scene.updateMatrixWorld(true);
      const eye = new Vector3(x, 1.58, z);
      const ray = new Raycaster(
        eye,
        new Vector3(a, b, c).sub(eye).normalize(),
        0,
        2.14,
      );
      return actions
        .get(ray.intersectObjects(scene.children, true)[0]?.object)
        ?.label();
    };
    if (apuntar(0, 4.6, 1.05, 1.43, 5.19) !== "Usar teléfono")
      faults.push("ray teléfono");
    const cuadro = () => apuntar(-4.65, -2.61, -5.24, 1.3, -1.8);
    state.noche = true;
    update();
    if (cuadro()) faults.push("cuadro prematuro");
    state.estados.astolfo = "muerto";
    state.noche = false;
    update();
    if (cuadro()) faults.push("cuadro de día");
    state.noche = true;
    update();
    if (cuadro() !== "Examinar cuadro") faults.push("cuadro de noche");
    act("Examinar cuadro");
    if (msg !== "Parece que has llamado a una presencia" || saves !== 1)
      faults.push("invocar");
    act("Examinar cuadro");
    if (saves !== 1) faults.push("invocación repetida");
    state.noche = false;
    update();
    for (const id of [
      "yorick",
      "inspector",
      "vendedor",
      "repartidor",
      "persona",
      "doble",
    ]) {
      r.puerta(id);
      exterior()(null, id);
      r.salida();
    }
    state.casa = [
      "switchboy",
      "juan",
      "gabri",
      "pablo",
      "maxim",
      "isma",
      "gojo",
    ];
    for (const [switchboy, juan, gabri, pablo, maxim] of [
      ["tumbado", "fregadero", "obra", "mesa", "calvo"],
      ["aura", "responsable", "movil", "aura", "aura"],
      ["secundario", "suelo", "mesa", "movil", "muro"],
    ]) {
      Object.assign(poses, {
        switchboy,
        juan,
        gabri,
        pablo,
        maxim,
        isma: "tercero",
        gojo: "bodega",
      });
      r.place();
      const bounds = [];
      for (const id of state.casa) {
        const m = r.models[id],
          box = new Box3().setFromObject(m.root, true);
        if (m.estado !== "reposo" || m.ubicacion !== poses[id])
          faults.push("postura " + id);
        if (bounds.some((b) => b.intersectsBox(box)))
          faults.push("solapamiento " + id + " " + poses[id]);
        bounds.push(box);
        const { x, z } = m.root.position;
        if (!block(x, z) && !r.hits(x, z)) faults.push("sin colisión " + id);
      }
    }
    state.casa = ["maxim", "isma", "switchboy"];
    Object.assign(poses, {
      maxim: "calvo",
      isma: "tercero",
      switchboy: "extremo",
    });
    r.place();
    for (const [id, z, y] of [
      ["Isma", 1.68, 0.9],
      ["Maxim", 2.41, 1.1],
      ["Switchboy", 3.12, 1.13],
    ])
      if (apuntar(-4.42, z, -5.01, y, z) !== "Hablar con " + id)
        faults.push("ray " + id);
    Object.assign(poses, { maxim: "muro", isma: "tabique" });
    r.place();
    if (apuntar(4, 4.7, 4.94, 1.31, 5.01) !== "Hablar con Maxim")
      faults.push("ray cocina");
    if (apuntar(0, 4.4, 0.885, 1.22, 4.62) !== "Hablar con Isma")
      faults.push("ray tabique");
    poses.maxim = "vino";
    state.vino = 4;
    r.place();
    if (apuntar(4.14, 2.02, 4.93, 0.055, 2.02) !== "Hablar con Maxim")
      faults.push("ray vino");
    state.casa = [];
    r.place();
    act("Usar teléfono");
    if (msg !== "abierto") faults.push("teléfono");
    act("Abrir nevera");
    door.update(1, 0, 0);
    if (
      new Set([...door.stock.values()].map((parts) => parts[0].position.x))
        .size !== 6
    )
      faults.push("latas");
    act("Beber cerveza");
    if (door.stock.size !== 6 || !door.stock.has(23)) faults.push("reposición");
    state.latas = [];
    door.sync();
    if (door.stock.size) faults.push("vaciar");
    state.casa = ["juan", "pablo", "switchboy", "gabri"];
    Object.assign(poses, {
      juan: "suelo",
      pablo: "pasillo",
      switchboy: "extremo",
      gabri: "bano",
    });
    for (const id of state.casa) state.estados[id] = "inconsciente";
    const check = residentes(
      state,
      () => {},
      (text) => (msg = text),
    );
    check.place();
    for (const id of state.casa) {
      actions.get(check.models[id].root).act();
      if (msg !== "Está inconsciente. No responde") faults.push(id);
      msg = "";
    }
    state.muertes = state.casa.map((id) => ({
      id,
      pos: poses[id],
      causa: "alcohol",
    }));
    state.casa = [];
    check.place();
    check.place();
    for (const { id } of state.muertes) {
      const target = [...actions].find(
        ([obj]) => obj.parent?.userData.difunto === id,
      );
      if (!target?.[0].material.map) faults.push("postura mortal " + id);
      target?.[1].act();
      if (msg !== "Está muerto") faults.push("muerto " + id);
      msg = "";
    }
    state.seis = { entregados: state.muertes.map((m) => m.id) };
    check.place();
    if (scene.children.some((o) => o.userData.difunto))
      faults.push("entregados a Yorick");
    return faults;
  });
  assert.deepEqual(issues, []);
} finally {
  await browser.close();
}
