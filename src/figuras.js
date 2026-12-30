import * as T from "three";
import { scene, tag } from "./taller.js";
import { personas } from "./dialogos.js";
// Maniquíes articulados. Eje Y hacia la cabeza, Z hacia el frente.
function figura(id, sentado = false) {
  let root = new T.Group(),
    head = new T.Group();
  root.add(head);
  head.position.y = 0.69;
  const j = id === "juan",
    a = id === "astolfo",
    skin = j ? "#cb885c" : a ? "#995639" : "#947968",
    hair = j ? "#342326" : a ? "#291b26" : "#151f27",
    coat = j ? "#ab5833" : a ? "#e4a126" : "#355267",
    ink = "#171419",
    teal = "#216966";
  function part(x, y, z, w, h, d, c, parent = root, round = false) {
    let m = new T.Mesh(
      round ? new T.SphereGeometry(0.5, 12, 8) : new T.BoxGeometry(),
      new T.MeshLambertMaterial({ color: c }),
    );
    m.position.set(x, y, z);
    m.scale.set(w, h, d);
    parent.add(m);
    return m;
  }
  part(0, 0.27, 0, 0.4, 0.55, 0.25, coat);
  part(0, 0.54, 0, 0.17, 0.13, 0.16, skin);
  part(0, 0, 0, 0.34, 0.36, 0.33, skin, head, true);
  part(0, 0.105, -0.023, 0.39, 0.27, 0.39, hair, head, true);
  for (let s of [-1, 1]) {
    part(s * 0.16, -0.013, 0, 0.067, 0.105, 0.061, skin, head, true);
    part(s * 0.065, 0.005, 0.154, 0.038, a ? 0.04 : 0.019, 0.02, ink, head);
    part(s * 0.066, 0.048, 0.155, 0.069, 0.016, 0.018, hair, head).rotation.z =
      s * 0.13;
    part(
      s * 0.094,
      sentado ? 0 : -0.18,
      sentado ? 0.15 : 0,
      0.17,
      sentado ? 0.16 : 0.43,
      sentado ? 0.44 : 0.17,
      "#41424b",
    );
    part(
      s * 0.095,
      sentado ? -0.21 : -0.554,
      sentado ? 0.32 : 0,
      0.14,
      0.4,
      0.15,
      "#34323a",
    );
    part(
      s * 0.095,
      sentado ? -0.412 : -0.786,
      sentado ? 0.36 : 0.04,
      0.166,
      0.128,
      0.26,
      ink,
    );
    part(s * 0.242, 0.353, 0.021, 0.111, 0.345, 0.16, coat).rotation.z =
      s * 0.12;
    part(s * 0.203, 0.172, 0.137, 0.108, 0.13, 0.29, coat).rotation.y =
      -s * 0.41;
    part(s * 0.123, 0.16, 0.253, 0.099, 0.1, 0.118, skin, root, true);
  }
  part(0, -0.074, 0.146, 0.094, 0.018, 0.02, ink, head);
  part(0, -0.023, 0.165, 0.044, 0.055, 0.04, skin, head);
  if (j) {
    part(0, -0.125, 0.046, 0.29, 0.145, 0.209, hair, head, true);
    part(0, 0.154, 0, 0.5, 0.055, 0.48, "#c38b49", head, true);
    part(0, 0.208, 0, 0.364, 0.166, 0.36, "#cf9857", head, true);
    part(0, 0.194, 0, 0.372, 0.059, 0.37, teal, head, true);
    for (let i = 0; i < 3; i++)
      part(
        0,
        0.32 + i * 0.049,
        0.13,
        0.4,
        0.036,
        0.018,
        [teal, "#e5bd69", "#812b2a"][i],
      );
    if (sentado === false) {
      let botella = new T.Group();
      root.add(botella);
      root.userData.botella = botella;
      part(0, 0.172, 0.221, 0.145, 0.231, 0.077, "#133e2d");
      part(0, 0.339, 0.221, 0.051, 0.116, 0.052, "#174637");
      part(0, 0.398, 0.221, 0.057, 0.032, 0.058, "#dd6529");
      part(0, 0.17, 0.263, 0.124, 0.144, 0.009, "#ecdca8");
      part(0, 0.177, 0.27, 0.056, 0.056, 0.009, "#a5451b").rotation.z = 0.785;
      for (let m of root.children.slice(-5)) botella.add(m);
    }
  }
  if (a) {
    for (let i = -2; i <= 2; i++)
      part(
        i * 0.068,
        0.18 + Math.cos(i) * 0.055,
        -0.015,
        0.161,
        0.163,
        0.22,
        hair,
        head,
        true,
      );
    part(0, 0.5, 0, 0.44, 0.104, 0.32, teal);
    part(-0.125, 0.337, 0.15, 0.076, 0.31, 0.053, teal).rotation.z = -0.22;
    part(0, 0.285, 0.138, 0.018, 0.33, 0.02, ink);
    for (let s of [-1, 1])
      part(
        0.049 * s,
        -0.067,
        0.142,
        0.037,
        0.015,
        0.013,
        ink,
        head,
      ).rotation.z = s * 0.52;
  }
  if (!j && !a) {
    part(0, 0.029, 0.158, 0.313, 0.178, 0.072, "#182729", head, true);
    for (let s of [-1, 1])
      part(s * 0.073, 0.034, 0.195, 0.078, 0.079, 0.012, "#d7c492", head, true);
    part(0, 0.163, 0, 0.455, 0.175, 0.44, "#486e74", head, true);
    part(0, 0.24, 0, 0.03, 0.175, 0.03, "#dec77f", head);
    part(0, 0.345, 0, 0.085, 0.085, 0.08, "#f1bc62", head, true);
    part(0, 0.5, 0, 0.49, 0.136, 0.346, "#a49372");
  }
  return { root, head };
}
export function residentes(state, hablar) {
  let models = {};
  for (let id of ["juan", "astolfo"]) {
    let m = (models[id] = figura(id, id === "astolfo"));
    m.root.traverse((o) => {
      if (o.isMesh)
        tag(
          o,
          () => (state.noche ? "" : "Hablar con " + personas[id].nombre),
          () => hablar(id),
        );
    });
  }
  function place() {
    for (let [id, { root }] of Object.entries(models)) {
      if (!state.casa.includes(id)) continue;
      scene.add(root);
      let p = state.postura(id);
      if (id === "juan") {
        let suelo = p === "suelo";
        root.userData.botella.position.set(
          suelo ? -0.38 : 0,
          0,
          suelo ? -0.414 : 0,
        );
        root.position.set(
          ...(suelo ? [-4.25, 0.25, 4.49] : [-5.06, 0.722, 2.4]),
        );
        root.rotation.set(-Math.PI / 2, suelo ? Math.PI / 2 : 0, 0, "YXZ");
      } else {
        let cama = p === "cama";
        root.position.set(
          ...(cama ? [4.45, 0.768, -4.47] : [-2.15, 0.601, -0.28]),
        );
        root.rotation.y = cama ? 0 : -Math.PI / 2;
      }
      root.updateMatrixWorld(true);
    }
  }
  return {
    place,
    models,
    habla(id, on) {
      let h = models[id].head;
      h.position.z = on ? 0.109 : 0;
      h.rotation.x = on ? (id === "juan" ? 0.535 : -0.13) : 0;
    },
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
// Escena independiente vista por la mirilla.
export function exterior() {
  const patio = new T.Scene(),
    eye = new T.PerspectiveCamera(51, 1, 0.04, 14);
  eye.position.set(0, 0.52, 1.19);
  patio.background = new T.Color(0x26374a);
  patio.fog = new T.FogExp2(0x304355, 0.21);
  let lamp = new T.PointLight(0xffcc88, 3.8, 4);
  lamp.position.set(-0.56, 1.38, 0.8);
  patio.add(lamp, new T.HemisphereLight(0xc0e1ff, 0x645560, 0.84));
  for (let i = 0; i < 37; i++) {
    let t = new T.Mesh(
      new T.CylinderGeometry(0.044, 0.144, 6, 6),
      new T.MeshLambertMaterial({ color: 0x10151c }),
    );
    t.position.set(Math.sin(83 * i) * 3, 0, -1 - i * 0.117);
    t.rotation.z = 0.08 * Math.sin(i);
    patio.add(t);
  }
  let cache = {},
    actual;
  return (renderer, id) => {
    actual?.removeFromParent();
    actual = cache[id] ??= figura(id).root;
    patio.add(actual);
    let { width: w, height: h } = renderer.domElement,
      s = Math.min(w, h);
    renderer.setViewport(0, 0, s, s);
    renderer.render(patio, eye);
    renderer.setViewport(0, 0, w, h);
    let c = document.createElement("canvas");
    c.width = c.height = 480;
    c.getContext("2d").drawImage(
      renderer.domElement,
      0,
      h - s,
      s,
      s,
      0,
      0,
      480,
      480,
    );
    return c.toDataURL();
  };
}
