import { despensa, reparacion } from "./muebles.js";
import * as T from "three";
import { poses08, transformarPose08 } from './switchVista08.js';
import { variantesRegalos08 } from './regalos08.mjs';
import { scene, tag } from "./taller.js";
import { transformarOcupanteObra07 } from "./obra07.mjs";
import { personas } from "./dialogos.js";
import { auraPersecucion07, encuadrePuerta07, posePabloAislado07, spritePuerta07 } from "./sprites07.mjs";
const images = {},
  textures = {};
// UV de los ojos en los recortes locales usados durante la persecución.
const acechantes = {
  astolfo: ["astolfo", [[.378,.205],[.45,.182]]],
  gabri: ["gabri", [[.397,.303],[.507,.307]]],
  isma: ["isma", [[.36,.333],[.672,.31]]],
  pablo: ["pasillo", [[.646,.101],[.705,.101]]],
  switchboy: ["switchboy", [[.334,.278],[.380,.286]]],
};
const texAcecho = new Map();
export function figuraAcecho(id, caido = false, sinTerror = false) {
  const [nombre, ojos] = auraPersecucion07(id, caido) ?? acechantes[id];
  let tex = textures[nombre];
  if (!caido && !sinTerror) {
    if (!texAcecho.has(id)) {
      const c = document.createElement("canvas");
      c.width = 384;
      c.height = 512;
      const g = c.getContext("2d");
      g.filter = "saturate(.23) brightness(.42)";
      g.drawImage(tex.image, 0, 0, c.width, c.height);
      g.filter = "none";
      g.globalCompositeOperation = "source-atop";
      for (const [u,v] of ojos) {
        const x = u * c.width, y = v * c.height, radio = 7;
        const brillo = g.createRadialGradient(x, y, 0, x, y, radio * 2.7);
        brillo.addColorStop(0, "#ff0a06");
        brillo.addColorStop(.24, "#ff1b12");
        brillo.addColorStop(1, "#99000000");
        g.fillStyle = brillo;
        g.fillRect(x-radio*3, y-radio*3, radio*6, radio*6);
      }
      const t = new T.CanvasTexture(c);
      t.colorSpace = T.SRGBColorSpace;
      t.userData.pixels = tex.userData.pixels;
      texAcecho.set(id,t);
    }
    tex = texAcecho.get(id);
  }
  const img = images[nombre], h = 1.77;
  const w = Math.min(1.09, h * img.width / img.height);
  const root = new T.Mesh(new T.PlaneGeometry(w,h), new T.MeshBasicMaterial({map:tex, alphaTest:.23, side:T.DoubleSide, color:caido?0x635756:0xffffff}));
  const cast = root.raycast.bind(root);
  root.raycast = (ray, hits) => {
    const raw = [];
    cast(ray, raw);
    for (const p of raw) {
      const x = Math.min(127, Math.floor(p.uv.x * 128)), y = Math.min(127, Math.floor((1-p.uv.y)*128));
      if (tex.userData.pixels[(y*128+x)*4+3]>64) hits.push(p);
    }
  };
  const frente = new T.Vector3((ojos[0][0]+ojos[1][0]-1)*w/2,(1-ojos[0][1]-ojos[1][1])*h/2,0);
  return { root, frente };
}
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
  levy: { puerta:"levyRetrato09", ancho:870, top:0, poses:{
    cuadros:{ map:"levySprite09", width:.94, base:[-.93,.03,.20], yaw:Math.PI/2, cabeza:.2 },
  } },
  maxim: {
    puerta: "maxim",
    ancho: 1040,
    offset: 122,
    top: 54,
    poses: {
      aura: {
        map: "maximAura",
        base: [4.87, 0.015, 5.08],
        width: 0.625,
        yaw: -Math.PI / 2,
        cabeza: 0.39,
      },
      muro: {
        map: "muro",
        base: [4.94, 0.015, 5.01],
        width: 0.815,
        yaw: -Math.PI / 2,
        cabeza: 0.4,
      },
      vino: {
        map: "calvo",
        base: [4.93, 0.055, 2.02],
        width: 0.65,
        yaw: 0,
        tilt: -Math.PI / 2,
        centro: true,
        cabeza: 0.4,
      },
      calvo: {
        map: "calvo",
        base: [-4.9, 0.525, 2.41],
        width: 0.686,
        yaw: Math.PI / 2,
        tilt: -0.36,
        crop: 0.58,
        cabeza: 0.33,
      },
    },
  },
  isma: {
    puerta: "isma",
    ancho: 748,
    top: -30,
    poses: {
      tercero: {
        map: "cocina",
        base: [-5.01, 0.525, 1.68],
        width: 0.695,
        yaw: Math.PI / 2,
        cabeza: 0.035,
      },
      tabique: {
        map: "tabique",
        base: [0.885, 0.9, 4.62],
        width: 0.68,
        yaw: -Math.PI / 2,
        cabeza: 0.03,
      },
    },
  },
  juan: {
    puerta: "juan",
    ancho: 915,
    poses: {
      fregadero: {
        map: "inventario",
        base: [4.78, 0.015, 3.98],
        width: 0.85,
        yaw: -1.3,
        cabeza: 0.39,
      },
      responsable: {
        map: "responsable",
        base: [-4.29, 0.015, 4.52],
        width: 0.79,
        yaw: 1.75,
        cabeza: 0.37,
      },
      despensa: {
        map: "inventario",
        base: [5.3, 0.025, 2.025],
        width: 0.88,
        yaw: -Math.PI / 2,
      },
      compartido: {
        map: "sofa",
        base: [-4.81, 0.522, 2.41],
        width: 0.71,
        yaw: Math.PI / 2,
        tilt: -0.58,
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
      obra: {
        map: "obrero",
        base: [3.8, 0.015, 5.51],
        width: 1.65,
        yaw: Math.PI,
        cabeza: 0.42,
      },
      mesa: {
        map: "gabriMesa",
        base: [2.336, 0.485, 4.036],
        width: 0.775,
        yaw: 0.26,
        cabeza: 0.23,
      },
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
      aislado: posePabloAislado07,
      movil: {
        map: "pabloMovil",
        base: [2.53, 0.485, 5.32],
        width: 0.78,
        yaw: 2.86,
        cabeza: 0.34,
      },
      aura: {
        map: "pasillo",
        base: [-0.79, 0.01, -5.27],
        width: 0.788,
        yaw: 0.53,
        cabeza: 0.42,
      },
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
      tumbado: {
        map: "switchSuelo",
        base: [-2.27, 0.05, 4.68],
        width: 1.76,
        yaw: Math.PI / 2,
        tilt: -Math.PI / 2,
        centro: true,
        cabeza: 0,
      },
      aura: {
        map: "switchAura",
        base: [-5.56, 0.014, 5.45],
        width: 0.655,
        yaw: 2.35,
        cabeza: 0.38,
      },
      secundario: {
        map: "cascosCompleto07",
        base: [-2.28, 0.522, -0.28],
        width: 0.62,
        yaw: -Math.PI / 2,
        cabeza: 0.32,
      },
      extremo: {
        map: "cascosCompleto07",
        base: [-5.01, 0.522, 3.12],
        width: 0.58,
        yaw: Math.PI / 2,
      },
      centro: {
        map: "cascosCompleto07",
        base: [-5.01, 0.522, 2.4],
        width: 0.58,
        yaw: Math.PI / 2,
      },
    },
  },
  gojo: {
    puerta: "gojo",
    ancho: 1100,
    offset: 226,
    top: 37,
    poses: {
      aseo: { map: "gojo", base: [4.33, 0.02, -1.47], width: 0.66, yaw: -0.58 },
      bodega: { map: "gojo", base: [4.01, 0.03, 3.23], width: 0.63, yaw: -0.5 },
    },
  },
  yorick: { puerta: "yorick", ancho: 895, offset: 108, top: 2, poses: {} },
  inspector: {
    puerta: "inspector",
    ancho: 740,
    offset: -136,
    top: -36,
    poses: {},
  },
  vendedor: { puerta: "vendedor", ancho: 898, top: 25, poses: {} },
  repartidor: { puerta: "repartidor", ancho: 795, top: 20, poses: {} },
  persona: { puerta: "persona", ancho: 600, top: 10, poses: {} },
  doble: { puerta: "juan", ancho: 915, poses: {} },
  monoco: { puerta: "monoco", ancho: 860, offset: 12, top: -34, poses: {} },
};
for (const [id,poses] of Object.entries(poses08)) Object.assign(fichas[id].poses,poses);
fichas.maxim.poses.cuartoMaxim08={...fichas.maxim.poses.muro,base:[4.18,.03,-5.27],yaw:-1.45};
const VIEGO_ALTURA = 1.9;
const viegoPose=(map,base,yaw,dims)=>({map,base,yaw,width:Number((VIEGO_ALTURA*dims[0]/dims[1]).toFixed(4)),cabeza:.35,
  expresiones:{viego2:'viego2',viego5:'viego5'}});
fichas.viego={puerta:'viego1',ancho:650,top:0,poses:{
  pasillo:viegoPose('viego4',[.15,.04,-5.27],-.45,[826,958]),
  pasilloAlt:viegoPose('viego4B',[.15,.04,-5.27],-.45,[988,910]),
  estanteria:viegoPose('viego3',[-4.3,.04,.47],1.3,[988,702]),
}};
// La mirilla comparte el retrato elegido en puerta() hasta cerrar la visita.
let retratoActual;
export function residentes(state, hablar, notice) {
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
    const caido = () => state.estados[id] === "inconsciente";
    tag(
      root,
      () =>
        model.estado === "muerto" || caido()
          ? "Examinar a " + personas[id].nombre
          : state.noche && id !== "levy"
            ? ""
            : "Hablar con " + personas[id].nombre,
      () =>
        model.estado === "muerto"
          ? notice("Está muerto")
          : caido()
            ? notice("Está inconsciente. No responde")
            : hablar(id),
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
  const limites = new Map();
  let socialPoses=null;
  function set(id, talking, expression, muerte) {
    let model = models[id],
      { root, head, ficha } = model,
      social = !muerte && socialPoses?.[id],
      pos = social?.pose ?? muerte?.pos ?? state.postura(id),
      cfg = ficha.poses[pos] ?? ficha.poses[state.postura(id)] ?? Object.values(ficha.poses)[0];
    if (!cfg || !root) return;
    const caido = muerte || state.estados[id] === "inconsciente";
    if (caido) talking = false;
    if (caido && id === "switchboy") {
      pos = "tumbado";
      cfg = ficha.poses[pos];
    }
    if (id === "maxim" && state.vino && (pos === "muro" || pos === "aura"))
      cfg = { ...ficha.poses.muro, map: "calvo" };
    if (id === "maxim" && !state.vino && pos === "calvo")
      cfg = { ...cfg, map: "muro" };
    if (id === "pablo" && pos === "mesa" && !caido && state.dia % 4 === 3)
      cfg = { ...cfg, map: "pabloFormal", width: 0.505, cabeza: 0.24 };
    if (id === "gojo" && state.seis?.eventos?.includes("aura") && !caido)
      cfg = {
        ...cfg,
        map: "goyoAura",
        width: 0.62,
        base: [cfg.base[0], 0.78, cfg.base[2]],
      };
    let key =
      cfg.expresiones?.[expression] ?? ((talking && cfg.habla) || cfg.map);
    const variantes=variantesRegalos08(state);
    if (id==='maxim' && variantes.maximSinKatana && textures.maximSinKatana08) key='maximSinKatana08';
    if (id==='switchboy' && variantes.switchboySinCascos && !caido && textures.switchSinCascos08) key='switchSinCascos08';
    if (!textures[key]) key=cfg.map;
    if (
      id === "juan" &&
      state.estados.juan === "herido" &&
      textures[key + "Herido"]
    )
      key += "Herido";
    let tex = textures[key],
      w = social?.width ?? cfg.width,
      crop = cfg.crop ?? 1;
    if (expression && key !== cfg.map && cfg.expresiones?.[expression] === key) {
      const baseTex = textures[cfg.map];
      if (baseTex) w = (w * baseTex.image.height * tex.image.width) / (baseTex.image.width * tex.image.height);
    }
    let h = (w * tex.image.height * crop) / tex.image.width;
    Object.assign(model, {
      ubicacion: pos,
      estado: muerte
        ? "muerto"
        : caido
          ? "inconsciente"
          : talking
            ? "habla"
            : "reposo",
      sprite: key,
    });
    root.material.map = tex;
    root.material.color.set(
      muerte ? 0x746061 : caido ? 0x8797bc : state.noche ? 0xc2bbb7 : 0xfff9f0,
    );
    const especial=transformarPose08(state,pos,cfg);
    const pose = social || (especial !== cfg ? especial : transformarOcupanteObra07(state, id, pos, cfg.base, cfg.yaw));
    root.position.set(...pose.base);

    if (caido && id === "pablo") {
      root.position.x += 0.13;
      h *= 0.8;
    }
    root.rotation.set(
      cfg.tilt || 0,
      pose.yaw,
      caido && id === "pablo" ? 0.16 : 0,
      "YXZ",
    );
    root.scale.set(w, h, 1);
    if (!cfg.centro) root.translateY(h / 2);
    const points = root.geometry.attributes.position;
    for (let i = 0; i < points.count; i++) {
      let x = points.getX(i);
      let vertical = points.getY(i) + 0.5;
      root.geometry.attributes.uv.setY(i, 1 - (1 - vertical) * crop);
      let z =
        pos === "suelo" && talking ? 0.164 * Math.max(0, (x - 0.19) / 0.31) : 0;
      if (pos === "mesa") z = 0.018 * Math.sin(vertical * Math.PI);
      if (pos === "movil") z = 0.14 * Math.max(0, 1 - vertical * 2.7);
      if (pos === "butaca") z = -0.19 * Math.min(1, vertical * 4);
      if (key === "cascosCompleto07") z = 0.21 * Math.max(0, 1 - vertical * 3.1);
      if (caido && cfg.centro) z = 0.075 * Math.sin(Math.PI * vertical);
      points.setZ(i, z);
    }
    root.geometry.attributes.uv.needsUpdate = true;
    points.needsUpdate = true;
    root.geometry.computeBoundingSphere();
    head.position.set(
      pos === "suelo" ? 0.28 : pos === "tumbado" ? -0.36 : 0,
      cfg.cabeza ?? (id === "juan" ? 0.055 : 0.193),
      talking ? 0.025 : 0,
    );
    root.updateMatrixWorld(true);
    // La colisión sigue el recorte, incluso en poses inclinadas o sobre el suelo.
    const caja = new T.Box3().setFromObject(root, true).expandByScalar(0.2);
    limites.set(id, caja);
  }
  const bolsa = new T.Group();
  bolsa.name = "Bolsa";
  function pieza(geo, color, x, y, z) {
    let obj = new T.Mesh(
      geo,
      new T.MeshStandardMaterial({ color, roughness: 0.48 }),
    );
    obj.position.set(x, y, z);
    bolsa.add(obj);
    return obj;
  }
  const b = pieza(
    new T.CapsuleGeometry(0.292, 1.12, 12, 24),
    0x212629,
    0,
    0.147,
    0,
  );
  b.rotation.z = Math.PI / 2;
  b.scale.z = 0.88;
  b.scale.x = 0.55;
  pieza(new T.BoxGeometry(1.34, 0.012, 0.02), 0x949692, 0, 0.309, 0);
  pieza(new T.BoxGeometry(0.145, 0.013, 0.095), 0xc9bb9d, 0.49, 0.314, 0.055);
  for (let x of [-0.51, 0, 0.51])
    for (let sign of [-1, 1])
      pieza(
        new T.TorusGeometry(0.098, 0.021, 7, 18),
        0x161a1b,
        x,
        0.104,
        0.253 * sign,
      ).rotation.x = Math.PI / 2;
  const sitios = {
    obra: [3.8, 5.49, 0],
    fregadero: [4.64, 4, Math.PI / 2],
    responsable: [-4.29, 4.52, 0],
    secundario: [-2.64, 0.65, 0],
    tumbado: [-2.27, 4.68, Math.PI / 2],
    cama: [4.19, -3.76, 0],
    butaca: [-2.64, 0.65, 0],
    silla: [3.48, -3.26, 0],
    cocina: [4.51, 4.65, Math.PI / 2],
    muro: [4.57, 4.93, Math.PI / 2],
    vino: [4.93, 2.02, Math.PI / 2],
    despensa: [5.13, 2.02, Math.PI / 2],
    tabique: [0.43, 4.62, Math.PI / 2],
    suelo: [-4.25, 4.49, 0],
    sofa: [-4.43, 2.41, Math.PI / 2],
    compartido: [-4.43, 2.41, Math.PI / 2],
    calvo: [-4.43, 2.41, Math.PI / 2],
    extremo: [-4.43, 3.32, Math.PI / 2],
    centro: [-4.43, 3.32, Math.PI / 2],
    tercero: [-4.43, 1.5, Math.PI / 2],
    aseo: [4.33, -1.27, 0],
    bodega: [4.18, 3.41, 0],
    bano: [3.02, -0.24, 0],
    movil: [3.86, 4.97, 0],
    mesa: [3.94, 3.98, 0],
    pasillo: [-0.45, -4.32, 1.57],
  };
  // Una copia por fallecido, geometrías compartidas y acciones estables.
  const bolsas = new Map();
  function cuerpos() {
    const lista = state.muertes ?? (state.bolsa ? [state.bolsa] : []);
    for (const obj of bolsas.values()) obj.removeFromParent();
    for (const muerte of lista) {
      const { id, pos, causa } = muerte;
      if (state.seis?.entregados?.includes(id)) continue;
      if (muerte.suelo && causa === "persecucion") {
        const obj = bolsas.get(id) ?? figuraAcecho(id,true).root;
        bolsas.set(id,obj);
        obj.rotation.set(-Math.PI/2,0,0);
        obj.position.set(muerte.suelo[0],.035,muerte.suelo[1]);
        tag(obj, () => "Examinar a " + personas[id].nombre, () => notice("Está muerto"));
        scene.add(obj);
        continue;
      }
      if (causa === "alcohol" || id === "switchboy") {
        // Se conserva la pose del accidente, incluso tras volver a cargar.
        const cuerpo = bolsas.get(id) ?? new T.Group();
        cuerpo.userData.difunto = id;
        bolsas.set(id, cuerpo);
        set(id, false, null, muerte);
        cuerpo.add(models[id].root);
        scene.add(cuerpo);
        continue;
      }
      let obj = bolsas.get(id);
      if (!obj) {
        obj = bolsa.clone();
        obj.userData.difunto = id;
        bolsas.set(id, obj);
        for (const pieza of obj.children)
          tag(
            pieza,
            () => "Examinar a " + (personas[id]?.nombre ?? id),
            () => notice("Está muerto"),
          );
      }
      const aura = {
        maxim: sitios.muro,
        pablo: sitios.pasillo,
        switchboy: sitios.tumbado,
      };
      const [x, z, r] = (pos === "aura" ? aura[id] : sitios[pos]) ?? sitios.suelo;
      obj.position.set(x, 0.025, z);
      obj.rotation.y = r;
      obj.scale.x = x === -4.43 ? 0.515 : 1;
      scene.add(obj);
    }
  }
  const sombra = new T.Mesh(
    new T.PlaneGeometry(),
    new T.MeshLambertMaterial({
      color: 0x716985,
      alphaTest: 0.3,
      side: T.DoubleSide,
    }),
  );
  return {
    models,
    social08(poses) { socialPoses=poses; this.place(); },
    get bolsa() {
      return bolsas.get(state.bolsa?.id) ?? bolsa;
    },
    get observando() {
      return !!sombra.parent;
    },
    vigilia(on) {
      if (!on) {
        sombra.removeFromParent();
        return;
      }
      const tex = textures.vigilia;
      sombra.material.map = tex;
      sombra.scale.set((1.72 * tex.image.width) / tex.image.height, 1.72, 1);
      sombra.position.set(-3.17, 0.86, -4.21);
      sombra.rotation.y = -Math.PI / 2;
      scene.add(sombra);
      return sombra;
    },
    puerta(id, key, replica = false) {
      key = spritePuerta07(id, state, key, replica) ?? fichas[id].puerta;
      if (key === "switchboy" && state.seis?.viaje && !state.seis.ritual)
        key = "switchVuelta";
      retratoActual = { id, key };
      Object.assign(models[id], {
        ubicacion: "puerta",
        estado: "visita",
        sprite: key,
      });
    },
    salida() {
      retratoActual = null;
      for (let m of Object.values(models))
        if (m.estado === "visita")
          Object.assign(m, {
            estado: "ausente",
            ubicacion: null,
            sprite: null,
          });
    },
    place() {
      limites.clear();
      for (const [id, m] of Object.entries(models))
        if (m.root && (!state.casa.includes(id) || state.persecucion?.activa?.id === id)) {
          m.root.removeFromParent();
          Object.assign(m, {
            estado: state.estados[id],
            sprite: null,
            ubicacion: null,
          });
        }
      despensa(state.vino);
      reparacion(!!state.seis?.torcido && state.seis.torcido === state.dia);
      cuerpos();
      for (let id of state.casa) {
        if (state.persecucion?.activa?.id === id) continue;
        scene.add(models[id].root);
        set(id, false);
      }
    },
    habla: set,
    hits(x, z) {
      for (const [id, b] of limites) {
        if (!models[id].root.parent) continue;
        if (x > b.min.x && x < b.max.x && z > b.min.z && z < b.max.z)
          return true;
      }
      return false;
    },
  };
}
export function exterior() {
  const c = document.createElement("canvas");
  c.width = c.height = 720;
  let g = c.getContext("2d");
  return (
    _,
    id,
    key = retratoActual?.id === id ? retratoActual.key : fichas[id].puerta,
  ) => {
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
    const encuadre = encuadrePuerta07(key);
    let img = images[key],
      w =
        encuadre?.ancho ?? (key === "obrero"
          ? 1610
          : key === "switchVuelta"
            ? 590
            : key === "serio"
              ? 790
              : key === "juanHerido"
                ? 418
                : fichas[id].ancho);
    g.filter = "brightness(.83) sepia(.24) contrast(1.09)";
    g.drawImage(
      img,
      (720 - w) / 2 +
        (encuadre?.offset ?? (key === "switchVuelta"
          ? 90
          : key === "serio"
            ? 0
            : fichas[id].offset || 0)),
      encuadre?.top ?? (key === "juanHerido"
        ? 37
        : key === "pena"
          ? -390
          : (fichas[id].top ?? -2)),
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
