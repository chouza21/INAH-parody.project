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
// Coordenadas en metros. Se fija cada pose a su superficie de apoyo.
export const fichas = {
  juan: {
    puerta: "juan",
    ancho: 915,
    poses: {
      despensa: {
        map: "inventario",
        base: [5.095, 0.025, 2.025],
        width: 0.88,
        yaw: -Math.PI / 2,
      },
      sofa: {
        map: "sofa",
        base: [-4.81, 0.522, 2.4],
        width: 1.04,
        yaw: Math.PI / 2,
        tilt: -0.58,
      },
      suelo: {
        map: "suelo",
        habla: "levanta",
        base: [-4.25, 0.046, 4.49],
        width: 1.78,
        yaw: 0,
        tilt: -Math.PI / 2,
        centro: true,
      },
    },
  },
  astolfo: {
    puerta: "astolfo",
    ancho: 1130,
    offset: 122,
    top: 74,
    poses: {
      cama: { map: "cama", base: [4.54, 0.681, -4.58], width: 0.74, yaw: 0 },
      butaca: {
        map: "butaca",
        base: [-2.45, 0.522, -0.28],
        width: 0.695,
        yaw: -Math.PI / 2,
      },
    },
  },
  gabri: {
    puerta: "gabri",
    ancho: 824,
    top: 21,
    poses: {
      movil: {
        map: "movil",
        base: [2.53, 0.03, 5.32],
        width: 0.735,
        yaw: 2.58,
      },
      bano: {
        map: "bano",
        base: [3.02, 0.054, -0.24],
        width: 1.49,
        yaw: 0,
        tilt: -Math.PI / 2,
        centro: true,
      },
    },
  },
  pablo: {
    puerta: "pablo",
    ancho: 720,
    top: -70,
    poses: {
      pasillo: {
        map: "pasillo",
        base: [-0.79, 0.01, -5.27],
        width: 0.788,
        yaw: 0.53,
      },
      mesa: {
        map: "mesa",
        base: [2.336, 0.588, 4.045],
        width: 0.765,
        yaw: 0.36,
      },
    },
  },
  switchboy: {
    puerta: "switchboy",
    ancho: 727,
    top: 46,
    poses: {
      extremo: {
        map: "cascos",
        base: [-5.01, 0.5, 3.12],
        width: 0.58,
        yaw: Math.PI / 2,
      },
      centro: {
        map: "cascos",
        base: [-5.01, 0.5, 2.4],
        width: 0.58,
        yaw: Math.PI / 2,
      },
    },
  },
  gojo: {
    puerta: "gojo",
    ancho: 616,
    top: 62,
    poses: {
      aseo: { map: "gojo", base: [4.33, 0.02, -1.47], width: 0.66, yaw: -0.58 },
      bodega: { map: "gojo", base: [4.84, 0.03, 3.19], width: 0.63, yaw: -0.5 },
    },
  },
  monoco: { puerta: "monoco", ancho: 860, offset: 12, top: -34, poses: {} },
};
export function residentes(state, hablar) {
  let models = {};
  for (let [id, ficha] of Object.entries(fichas)) {
    let model = (models[id] = {
      id,
      ficha,
      ubicacion: null,
      estado: "ausente",
      sprite: null,
    });
    if (!Object.keys(ficha.poses).length) continue;
    const root = new T.Mesh(
      new T.PlaneGeometry(1, 1, 24, 32),
      new T.MeshLambertMaterial({
        side: T.DoubleSide,
        alphaTest: 0.16,
        transparent: true,
        emissive: 0x151515,
      }),
    );
    root.frustumCulled = false;
    const head = new T.Object3D();
    root.add(head);
    Object.assign(model, { root, head });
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
  function set(id, talking, expression) {
    let model = models[id],
      { root, head, ficha } = model,
      pos = state.postura(id),
      cfg = ficha.poses[pos];
    let key =
      cfg.expresiones?.[expression] ?? ((talking && cfg.habla) || cfg.map);
    let tex = textures[key],
      w = cfg.width,
      h = (w * tex.image.height) / tex.image.width;
    Object.assign(model, {
      ubicacion: pos,
      estado: talking ? "habla" : "reposo",
      sprite: key,
    });
    root.material.map = tex;
    root.material.color.set(state.noche ? 0xc2bbb7 : 0xfff9f0);
    root.position.set(...cfg.base);
    if (pos === "sofa" && state.casa.includes("switchboy"))
      root.position.z = 2.04;
    root.rotation.set(cfg.tilt || 0, cfg.yaw, 0, "YXZ");
    root.scale.set(w, h, 1);
    if (!cfg.centro) root.translateY(h / 2);
    const points = root.geometry.attributes.position;
    for (let i = 0; i < points.count; i++) {
      let x = points.getX(i);
      let vertical = points.getY(i) + 0.5;
      let z =
        pos === "suelo" && talking ? 0.164 * Math.max(0, (x - 0.19) / 0.31) : 0;
      if (pos === "mesa") z = 0.018 * Math.sin(vertical * Math.PI);
      if (pos === "movil") z = 0.14 * Math.max(0, 1 - vertical * 2.7);
      if (pos === "butaca") z = -0.19 * Math.min(1, vertical * 4);
      points.setZ(i, z);
    }
    points.needsUpdate = true;
    root.geometry.computeBoundingSphere();
    head.position.set(
      pos === "suelo" ? 0.28 : 0,
      id === "juan" ? 0.055 : 0.193,
      talking ? 0.025 : 0,
    );
    root.updateMatrixWorld(true);
  }
  return {
    models,
    puerta(id, key = fichas[id].puerta) {
      Object.assign(models[id], {
        ubicacion: "puerta",
        estado: "visita",
        sprite: key,
      });
    },
    salida() {
      for (let m of Object.values(models))
        if (m.estado === "visita")
          Object.assign(m, {
            estado: "ausente",
            ubicacion: null,
            sprite: null,
          });
    },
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
  return (_, id, key = fichas[id].puerta) => {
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
    let img = images[key],
      w = fichas[id].ancho;
    g.filter = "brightness(.83) sepia(.24) contrast(1.09)";
    g.drawImage(
      img,
      (720 - w) / 2 + (fichas[id].offset || 0),
      key === "pena" ? -390 : (fichas[id].top ?? -2),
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
