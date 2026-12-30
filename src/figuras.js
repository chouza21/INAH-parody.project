import * as T from "three";
import { scene, tag } from "./taller.js";
import { personas } from "./dialogos.js";
const images = {},
  textures = {};
export const ready = Promise.all(
  Object.entries(window.recortes).map(async ([name, url]) => {
    let img = (images[name] = new Image());
    img.src = url;
    await img.decode();
    let tex = (textures[name] = new T.Texture(img));
    tex.name = name;
    tex.colorSpace = T.SRGBColorSpace;
    tex.needsUpdate = true;
    let c = document.createElement("canvas");
    c.width = c.height = 128;
    let g = c.getContext("2d");
    g.drawImage(img, 0, 0, 128, 128);
    tex.userData.pixels = g.getImageData(0, 0, 128, 128).data;
  }),
);
// Anchors are in world metres. SpriteMaterial follows both camera pitch and yaw.
const poses = {
  sofa: [-5.01, 0.76, 2.4, 1.05, 0.63],
  suelo: [-4.25, 0.25, 4.49, 1.27, 0.64],
  levanta: [-4.25, 0.4, 4.49, 0.94, 1.02],
  cama: [4.45, 1.02, -4.24, 0.655, 1.11],
  butaca: [-2.31, 0.943, -0.28, 0.68, 1.14],
};
export function residentes(state, hablar) {
  let models = {};
  for (let id of ["juan", "astolfo"]) {
    let root = new T.Sprite(
      new T.SpriteMaterial({ alphaTest: 0.16, transparent: true }),
    );
    let head = new T.Object3D();
    root.add(head);
    models[id] = { root, head };
    tag(
      root,
      () => (state.noche ? "" : "Hablar con " + personas[id].nombre),
      () => hablar(id),
    );
    const cast = root.raycast.bind(root);
    root.raycast = (ray, hits) => {
      let picks = [];
      cast(ray, picks);
      for (let p of picks) {
        let u = Math.min(127, Math.floor(p.uv.x * 128)),
          v = Math.min(127, Math.floor((1 - p.uv.y) * 128));
        if (root.material.map.userData.pixels[(v * 128 + u) * 4 + 3] > 35)
          hits.push(p);
      }
    };
  }
  function set(id, talking) {
    let { root, head } = models[id],
      p = state.postura(id);
    if (p === "suelo" && talking) p = "levanta";
    let [x, y, z, w, h] = poses[p];
    root.material.map = textures[p];
    root.material.color.set(state.noche ? 0xb7a598 : 0xe9d9c4);
    root.position.set(x, y, z);
    root.scale.set(w, h, 1);
    head.position.set(0, id === "juan" ? 0.055 : 0.193, talking ? 0.025 : 0);
    root.updateMatrixWorld(true);
  }
  return {
    models,
    place() {
      for (let id of state.casa) {
        scene.add(models[id].root);
        set(id, false);
      }
    },
    habla: set,
    hits(x, z) {
      return (
        state.casa.includes("juan") &&
        state.postura("juan") === "suelo" &&
        Math.abs(z - 4.49) < 0.51 &&
        Math.abs(x + 4.25) < 1.17
      );
    },
  };
}
export function exterior() {
  const c = document.createElement("canvas");
  c.width = c.height = 720;
  let g = c.getContext("2d");
  return (_, id) => {
    let sky = g.createLinearGradient(0, 0, 0, 720);
    sky.addColorStop(0, "#435565");
    sky.addColorStop(1, "#0e1114");
    g.fillStyle = sky;
    g.fillRect(0, 0, 720, 720);
    for (let j = 0; j < 39; j++) {
      let x = 360 + Math.sin(j * 47) * 360;
      g.fillStyle = j % 3 ? "#131a2391" : "#0a161c44";
      g.beginPath();
      g.moveTo(x, 720);
      g.lineTo(x + Math.sin(j) * 64, 0);
      g.lineTo(x + Math.sin(j) * 64 + 9, 0);
      g.lineTo(x + 36, 720);
      g.fill();
    }
    let img = images[id],
      w = { juan: 915, astolfo: 740, monoko: 633 }[id];
    g.filter = "brightness(.83) sepia(.24) contrast(1.09)";
    g.drawImage(
      img,
      (720 - w) / 2,
      id === "juan" ? -2 : 26,
      w,
      (w * img.height) / img.width,
    );
    g.filter = "none";
    let light = g.createRadialGradient(309, 314, 63, 360, 360, 364);
    light.addColorStop(0, "#ffb36710");
    light.addColorStop(0.72, "#2017262e");
    light.addColorStop(1, "#050609fa");
    g.fillStyle = light;
    g.fillRect(0, 0, 720, 720);
    return c.toDataURL();
  };
}
