import { completarSocial } from "./relatos.js";
import { reglas061 } from "./persecucion061.mjs";

const importes = {
  juan: 2,
  gabri: 3,
  pablo: 12,
  switchboy: 4,
  isma: 5,
  maxim: 4,
  astolfo: 2,
};
import { objetosRegalos08 } from './regalos08.mjs';
export const objetos = {
  ...objetosRegalos08,
  plano: ["▧", "Plano de la cabaña", "P · Examinar la segunda planta", null],
  carta: [
    "❧",
    "Carta extraña · Leafeon EX",
    "Una carta coleccionable encontrada por Pablo en las inmediaciones del bosque. Su valor y procedencia son desconocidos.",
    "switchboy",
  ],
  colmillo: [
    "◥",
    "Colmillo extraño",
    "Un colmillo anormal encontrado por Juan tras su encuentro con una criatura del bosque.",
    "pablo",
  ],
  switch: [
    "◉",
    "Nintendo Switch",
    "La consola de Switchboy. No incluye juegos.",
    null,
  ],
};
export function economia(s = {}) {
  return {
    dinero: Number.isSafeInteger(s.dinero) ? Math.max(0, s.dinero) : 20,
    pedido: s.pedido || 0,
    recibido: s.recibido || 0,
    aportaciones: s.aportaciones ?? {},
    premios: s.premios ?? [],
    objetos: {
      carta: "pablo",
      colmillo: s.regreso ? "yo" : "juan",
      switch: "switchboy",
      ...s.objetos,
    },
    descuento: s.descuento || 0,
    precio: s.precio ?? 250,
    vino: s.vino || 0,
    muertes: s.muertes ?? (s.bolsa ? [s.bolsa] : []),
    alcohol: s.alcohol || null,
    apto(id) {
      return (
        this.casa.includes(id) &&
        ["alojado", "herido"].includes(this.estados[id])
      );
    },
    pedir() {
      if (this.pedido || this.dinero < 2) return false;
      this.dinero -= 2;
      this.pedido = this.dia + 1;
      this.seis.pedidos++;
      return true;
    },
    recibir() {
      const obra = this.capitulo063;
      if (obra?.herramientas && this.dia >= obra.herramientas) {
        obra.entrega = this.dia;
        obra.herramientas = 0;
      }
      if (this.pedidoMunicion && this.dia >= this.pedidoMunicion) {
        this.municion += reglas061.pack;
        this.pedidoMunicion = 0;
      }
      if (!this.pedido || this.dia < this.pedido) return;
      let j = 0;
      for (let i = 0; i < 6; i++) {
        while (this.latas.includes(j)) j++;
        this.latas.push(j++);
      }
      this.recibido = this.dia;
      this.pedido = 0;
    },
    diaPremios: s.diaPremios ?? 0,
    generarPremios(rng) {
      if (this.diaPremios === this.dia) return;
      this.diaPremios = this.dia;
      const posibles = this.casa.filter(
        (id) =>
          this.apto(id) &&
          this.dia - (this.aportaciones[id] ?? -2) >= 2 &&
          rng() < 0.5,
      );
      this.premios = [];
      while (posibles.length && this.premios.length < 2)
        this.premios.push(
          ...posibles.splice(Math.floor(rng() * posibles.length), 1),
        );
    },
    cobrar(id) {
      if (
        !this.apto(id) ||
        !this.premios.includes(id) ||
        this.dia - (this.aportaciones[id] ?? -2) < 2
      )
        return false;
      this.dinero += importes[id];
      this.aportaciones[id] = this.dia;
      this.premios = this.premios.filter((x) => x !== id);
      return true;
    },
    completar(k) {
      if (k === "carta" && this.objetos.carta === "pablo" && this.apto("pablo"))
        this.objetos.carta = "yo";
      if (k.startsWith("pago:")) this.cobrar(k.split(":")[1]);
      this.vistos[k] = true;
      completarSocial(this, k);
    },
    entregar(k) {
      const id = objetos[k]?.[3];
      if (!id || !this.apto(id) || this.objetos[k] !== "yo") return false;
      this.objetos[k] = id;
      if (k === "colmillo") this.registrarColmillo07?.();
      if (k === "carta") {
        this.descuento = this.dia;
        this.precio = 200;
      }
      return true;
    },
    comprar() {
      if (
        this.objetos.switch !== "switchboy" ||
        !this.apto("switchboy") ||
        this.debeSalir() ||
        this.dinero < this.precio
      )
        return false;
      this.dinero -= this.precio;
      this.objetos.switch = "yo";
      this.cambiarRelacion08?.('switchboy','yo',8,'compraSwitch08');
      return true;
    },
    muerte(id, causa, pos = this.postura(id)) {
      if (!this.casa.includes(id)) return;
      this.retirar(id, "muerto");
      this.bolsa = { id, pos, dia: this.dia, causa, testigos: [...this.casa] };
      this.muertes.push(this.bolsa);
    },
    riesgo(rng) {
      const pesos = { juan: 4, gabri: 3, pablo: 2, switchboy: 1 };
      const lista = Object.keys(pesos)
        .filter((i) => this.apto(i))
        .flatMap((i) => Array(pesos[i]).fill(i));
      if (this.latas.length < 6 || !lista.length || rng() >= 0.25) return;
      const id = lista[Math.floor(rng() * lista.length)];
      this.latas = [];
      this.alcohol = { id, dia: this.dia + 1, fatal: rng() < 0.35 };
      this.estados[id] = "inconsciente";
      if (this.alcohol.fatal) this.muerte(id, "alcohol");
    },
    actualizar() {
      if (
        !this.vino && !this.maxim08?.cuarto &&
        this.apto("maxim") &&
        this.dia - this.llegada.maxim >= 4
      )
        this.vino = this.llegada.maxim + 4;
      if (
        this.descuento &&
        this.dia >= this.descuento + 3 &&
        this.apto("switchboy") &&
        this.objetos.switch !== "yo"
      )
        this.precio = 150;
    },
  };
}
