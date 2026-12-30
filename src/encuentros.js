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
  const p = personas[id],
    pos = s.postura(id),
    tiene = (x) => s.casa.includes(x),
    opciones = [];
  const agregar = (q, k) => opciones.push([q, () => g[k], k]);
  let inicio, evento;
  if (fuera) {
    if (p.breve)
      return {
        inicio:
          s.monocos === 1
            ? g.primera
            : s.monocos === 2
              ? [g.segunda[0], elegir(g.segunda.slice(1))]
              : [{ id, text: elegir(p.entrada) }],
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
  } else if (p.casa) {
    inicio = pos === "suelo" ? "No estoy muerto." : elegir(p.saludo);
    for (let [q, a] of Object.entries(p.casa)) opciones.push([q, () => a]);
    const [q, a] = p.posturas[pos];
    opciones.push([q, () => elegir(a)]);
    if (s.dia === s.llegada[id] + 1)
      opciones.push([p.primero[0], () => p.primero[1]]);
    if (id === "juan") {
      if (s.dia === 2) evento = "amnesia";
      if (s.dia >= 3) agregar("¿Te queda Jäger?", "jager");
      if (tiene("astolfo")) opciones.push([p.otro[0], () => p.otro[1]]);
    }
  } else {
    for (let [q, k] of casa[id]) agregar(q, k);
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
        inicio = [elegir(g.chill)];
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
  const [otro, k] = chistes[id];
  if (tiene(otro)) agregar("¿Quién destaca en la cabaña?", k);
  if (evento && !s.vistos[evento])
    return { inicio: g[evento], evento, opciones };
  return { inicio, opciones };
}
