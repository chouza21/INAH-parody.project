import { textos } from "./extra.js";
import { visitas, habla } from "./investigacion.js";
import { reaccion, investigar, ampliar, advertencia } from "./relatos.js";
import { banco } from "./archivo.js";
import { guion as g } from "./guion.js";
import { personas, elegir } from "./dialogos.js";
const porches = {
  gabri: [
    ["¿Por qué te han despedido?", "despido"],
    ["¿Qué hacías en el bosque?", "buscar"],
    ["¿Por qué debería dejarte entrar?", "pena"],
  ],
  pablo: [
    ["¿Qué te ha pasado?", "historia"],
    ["¿Por qué debería dejarte entrar?", "refugio"],
  ],
  switchboy: [
    ["¿Qué te ha pasado?", "rapto"],
    ["¿Por qué debería dejarte entrar?", "precio"],
  ],
  gojo: [
    ["¿Qué hacías en el bosque?", "investigar"],
    ["¿Por qué debería dejarte entrar?", "fuerte"],
  ],
};
const casa = {
  gabri: [
    ["¿Qué miras en el móvil?", "movil"],
    ["¿Qué hay en el bosque?", "bichos"],
  ],
  pablo: [
    ["¿Qué fue aquella guerra?", "rey"],
    ["¿De dónde viene el aura?", "aura"],
    ["Háblame del bosque.", "bosque"],
  ],
  switchboy: [
    ["¿Y la consola?", "venta"],
    ["¿Qué oíste en el bosque?", "cascos"],
  ],
  gojo: [
    ["¿Qué es el infinito?", "infinito"],
    ["¿Quién está detrás de esto?", "maligma"],
  ],
};
const chistes = {
  juan: ["astolfo", "bJuan"],
  astolfo: ["switchboy", "bAstolfo"],
  gabri: ["juan", "bGabri"],
  switchboy: ["pablo", "bSwitch"],
  pablo: ["gabri", "bPablo"],
  gojo: ["gojo", "bGojo"],
};
export function encuentro(s, id, fuera) {
  if (!fuera && !s.apto(id)) return null;
  const p = personas[id],
    pos = s.postura(id),
    tiene = (x) => s.apto(x),
    opciones = [];
  const agregar = (q, k) => opciones.push([q, () => g[k], k]);
  let inicio, evento;
  if (fuera) {
    if (id === "gojo") return advertencia(s);
    if (id === "juan" && s.salida) return { inicio: banco.herida, opciones };
    if (visitas[id]) {
      investigar(s, id, opciones, true);
      return { inicio: habla(id, visitas[id][0]), opciones };
    }
    if (p.breve)
      return {
        inicio:
          s.monocos === 1
            ? g.primera
            : s.monocos === 2
              ? [g.segunda[0], elegir(g.segunda.slice(1))]
              : [
                  {
                    id,
                    text: elegir([
                      ...p.entrada,
                      ...textos.monoco.slice(0, s.vino ? undefined : -2),
                    ]),
                  },
                ],
        opciones,
      };
    if (porches[id]) for (let [q, k] of porches[id]) agregar(q, k);
    else
      for (let [q, a] of Object.entries(p.puerta)) opciones.push([q, () => a]);
    return { inicio: g[id] ?? elegir(p.entrada), opciones };
  }
  const veces = s.veces[id] ?? 0;
  s.veces[id] = veces + 1;
  if (id === "juan" && pos === "despensa") {
    evento = "robo";
    inicio = [elegir(g.excusas)];
    opciones.push(["¿Qué estás haciendo?", () => [elegir(g.excusas)]]);
    agregar("¿Qué pasa con el Jäger?", "jager");
  } else if (visitas[id]) {
    inicio = id === "isma" ? "¿Qué tal, rey?" : "¿Qué quieres?";
  } else if (p.casa) {
    inicio = pos === "suelo" ? "No estoy muerto." : elegir(p.saludo);
    for (let [q, a] of Object.entries(p.casa)) opciones.push([q, () => a]);
    const [q, a] = p.posturas[pos === "compartido" ? "sofa" : pos];
    opciones.push([q, () => elegir(a)]);
    if (s.dia === s.llegada[id] + 1)
      opciones.push([p.primero[0], () => p.primero[1]]);
    if (id === "juan") {
      if (s.dia === 2) evento = "amnesia";
      if (s.dia >= 3) agregar("¿Te queda Jäger?", "jager");
      if (tiene("astolfo")) opciones.push([p.otro[0], () => p.otro[1]]);
    }
  } else {
    for (let [q, k] of casa[id])
      if (k !== "venta" || s.objetos.switch !== "yo") agregar(q, k);
    switch (id) {
      case "gabri":
        inicio = pos === "bano" ? g.mantenimiento : [elegir(g.memes)];
        if (pos === "movil") evento = "movil";
        break;
      case "pablo":
        inicio = g[["aura", "rey", "bosque"][veces % 3]];
        if (s.ultimoPablo) agregar("¿Dónde está mi cerveza?", "latas");
        break;
      case "switchboy":
        inicio =
          s.objetos.switch === "yo"
            ? habla(id, elegir(textos.vendida))
            : [elegir(g.chill)];
        if (tiene("juan")) agregar("¿Qué te parece Juan?", "grande");
        break;
      case "gojo":
        inicio = [elegir(g.ego)];
        evento = "infinito";
        break;
    }
  }
  if (id === "astolfo" && tiene("juan") && s.dia >= 3) {
    agregar("¡Intenta levantar a Juan!", "salir");
    agregar("¿Está bien Juan?", "muerto");
    agregar("¿Y su botella?", "botella");
  }
  const [otro, k] = chistes[id] ?? [];
  if (otro && tiene(otro)) agregar("¿Quién destaca en la cabaña?", k);
  const relato = ampliar(s, id, opciones);
  const ofrecer = (q, k, t = textos[k]) =>
    opciones.unshift([q, () => habla(id, t), k]);
  if (s.premios.includes(id))
    ofrecer(
      "¿Puedes aportar algo para la casa?",
      `pago:${id}:${s.dia}`,
      id === "switchboy" && s.objetos.switch === "yo"
        ? "Toma, tío"
        : textos["pago" + id],
    );
  if (id === "pablo" && s.objetos.colmillo === "yo")
    ofrecer("Enseñarle el colmillo", "examen");
  if (id === "pablo" && s.objetos.colmillo === "pablo")
    ofrecer("¿Cómo va la investigación?", "progreso", elegir(textos.progreso));
  if (id === "switchboy" && s.objetos.switch !== "yo") {
    if (s.dinero >= s.precio)
      ofrecer(
        `Comprar Nintendo Switch · $${s.precio}`,
        "comprar",
        textos.venta,
      );
    if (s.objetos.carta === "yo") ofrecer("Enseñarle la carta", "oferta");
  }
  if (id === "maxim" && s.vino) {
    ofrecer("¿Qué ha pasado con el vino?", "vino");
    ofrecer("¿Por qué estás calvo?", "pelo");
  }
  const pendiente = reaccion(s, id);
  let especial;
  if (id === "pablo" && s.objetos.carta === "pablo") especial = "carta";
  if (id === "switchboy" && s.objetos.switch !== "yo") {
    if (s.objetos.carta === "yo" && !s.vistos.oferta) especial = "oferta";
    else if (s.precio === 150 && !s.vistos.rebaja) especial = "rebaja";
  }
  if (id === "maxim") {
    const k = "m" + Math.min(4, s.dia - s.llegada.maxim);
    if (textos[k] && !s.vistos[k]) especial = k;
  }
  if (especial) {
    const refs = {
      m2: [null, "juan", "pablo", "switchboy"],
      m3: [null, "isma", "gabri", "astolfo"],
    };
    let lineas = habla(id, textos[especial]).filter((_, j) => {
      const otro = refs[especial]?.[j];
      return (
        !otro ||
        (s.apto(otro) && !(otro === "switchboy" && s.objetos.switch === "yo"))
      );
    });
    return {
      evento: especial,
      inicio: pendiente ? [...pendiente.inicio, ...lineas] : lineas,
      previo: pendiente?.evento,
      opciones,
    };
  }
  if (
    !pendiente &&
    s.alcohol &&
    !s.alcohol.fatal &&
    s.dia === s.alcohol.dia &&
    textos["alcohol" + id] &&
    !s.vistos["resaca" + s.dia + id]
  )
    return {
      evento: "resaca" + s.dia + id,
      inicio: habla(id, textos["alcohol" + id]),
      opciones,
    };
  if (pendiente) return { ...pendiente, opciones };
  if (evento && !s.vistos[evento])
    return { inicio: g[evento], evento, opciones };
  if (relato && !s.vistos[relato.k] && pos !== "despensa")
    return { inicio: relato.lineas, evento: relato.k, opciones };
  return { inicio, opciones };
}
