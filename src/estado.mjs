import {
  extension,
  amanecer,
  noche06,
  volver,
  temporal,
  pose06,
} from "./ciclo06.js";
import { economia } from "./economia.js";
import { guardarPersecucion } from "./persecucion061.mjs";
import { extensionConfrontacion09 } from "./confrontacion09.mjs";
import { dia062, extra062 } from "./historia062.js";
import { extra063, reparto08, registrarCerveza063 } from "./capitulo063.mjs";
import { generarSocial } from "./relatos.js";
import { datosSocial07 } from "./social07.mjs";
import { extensionAnomalias07, esVisitanteAnomalia07 } from "./anomalias07.mjs";
import { extensionTerror07 } from "./terror07.mjs";
import { extensionInvestigacion07 } from "./investigacion07.mjs";
import { extensionObra07 } from "./obra07.mjs";
import { extensionRelaciones08 } from "./relaciones08.mjs";
import { extensionCafe08 } from "./cafe08.mjs";
import { extensionPrecios08 } from "./precios08.mjs";
import { extensionSilla08 } from "./silla08.mjs";
import { extensionViego08, visitasViego08, poseViego08, amanecerViego08 } from "./viego08.mjs";
import { extensionMaxim08, posturaMaxim08 } from "./maxim08.mjs";
import { extensionRegalos08 } from "./regalos08.mjs";
import { extensionArqueologo08, esArqueologo08 } from "./arqueologo08.mjs";
import { extensionHellmari081 } from "./hellmari081.mjs";
import { extensionLevy09 } from "./levy09.mjs";
export const reglas = {
  max: 100,
  coste: 35,
  umbral: 30,
  reserva: 6,
  diaSeg: 180,
  espera: 4,
  cansancio: 35,
  intervalo: 3.2,
  monocoExtra: 0.28,
};
export const nuevos = ["gabri", "pablo", "switchboy"];
const naturaleza = {
  levy: "humano",
  maxim: "humano",
  isma: "humano",
  juan: "humano",
  gabri: "humano",
  pablo: "humano",
  switchboy: "humano",
  astolfo: "impostor",
  monoco: "desconocido",
  gojo: "especial",
  viego: "humano",
};
function calendario(s, rng) {
  let lista = [];
  if (s.dia === 1) lista = ["juan", "levy"];
  else if (s.dia === 2) lista = ["astolfo", "monoco"];
  else {
    const pool = (s.dia === 3 ? nuevos : [...nuevos, "maxim", "isma"]).filter(
      (x) => !s.presentados.includes(x) && s.estados[x] === "no descubierto",
    );
    if (s.salida && s.dia >= s.salida + 1 && s.estados.juan === "ausente")
      lista.push("juan");
    const invitado = pool.length ? pool[Math.floor(rng() * pool.length)] : null;
    if (invitado && s.dia === 3) lista.push(invitado);
    if (
      s.dia === 3 ||
      s.dia === 6 ||
      (s.dia >= 7 && s.casa.includes("astolfo") && !s.decision)
    )
      lista.push("gojo");
    else if (rng() < reglas.monocoExtra) lista.push("monoco");
    if (invitado && s.dia !== 3) lista.push(invitado);
  }
  return lista.filter(
    (id) =>
      !s.casa.includes(id) &&
      !["muerto", "expulsado", "rechazado"].includes(s.estados[id]),
  );
}
export function partida(raw, rng = Math.random) {
  let s;
  try {
    s = JSON.parse(raw);
  } catch {}
  const ids = Array.from({ length: reglas.reserva }, (_, i) => i);
  const perfil = { ...naturaleza };
  const variables = [...nuevos, "isma"];
  const extra = s?.naturaleza ? [] : reparto08(variables, rng);
  for (const id of variables) {
    const previo = s?.naturaleza?.[id];
    perfil[id] = ["humano", "impostor"].includes(previo)
      ? previo
      : extra.includes(id)
        ? "impostor"
        : "humano";
  }
  const game = {
    version: 6,
    ...extension(s),
    ...economia(s ?? {}),
    ...guardarPersecucion(s),
    ...extensionConfrontacion09(s),
    ...extra062(s),
    ...extra063(s),
    ...extensionTerror07(s),
    ...datosSocial07(s),
    ...extensionAnomalias07(s),
    ...extensionInvestigacion07(s),
    ...extensionObra07(s),
    ...extensionRelaciones08(s),
    ...extensionCafe08(s),
    ...extensionPrecios08(s),
    ...extensionSilla08(s),
    ...extensionViego08(s),
    ...extensionMaxim08(s),
    ...extensionRegalos08(s),
    ...extensionArqueologo08(s),
    ...extensionHellmari081(s),
    ...extensionLevy09(s),
    dia: Number.isSafeInteger(s?.dia) && s.dia > 0 ? s.dia : 1,
    energia: Number.isFinite(s?.energia)
      ? Math.max(0, Math.min(reglas.max, s.energia))
      : reglas.max,
    latas: Array.isArray(s?.latas)
      ? [...new Set(s.latas.filter((i) => Number.isSafeInteger(i) && i >= 0))]
      : ids,
    noche: s?.noche ?? s?.energia <= reglas.umbral,
    vistoJuan: s?.vistoJuan ?? false,
    tiempo: s?.tiempo ?? 0,
    pendientes: s?.pendientes ?? [],
    siguiente: s?.siguiente ?? reglas.espera,
    presentados: s?.presentados ?? [...(s?.casa ?? [])],
    vistos: s?.vistos ?? {},
    veces: s?.veces ?? {},
    monocos: s?.monocos ?? 0,
    ultimoPablo: s?.ultimoPablo ?? 0,
    visita: s?.visita === "monoko" ? "monoco" : (s?.visita ?? null),
    atendida: s?.atendida ?? false,
    casa: s?.casa ?? [],
    llegada: s?.llegada ?? {},
    naturaleza: perfil,
    estados: { ...s?.estados },
    salida: s?.salida ?? 0,
    regreso: s?.regreso ?? 0,
    escena: s?.escena ?? false,
    final: s?.final ?? null,
    diaSocial: s?.diaSocial,
    social: s?.social ?? null,
    parejaAnterior: s?.parejaAnterior ?? null,
    decision: s?.decision ?? null,
    bolsa: s?.bolsa ?? null,
    emision() {
      return this.dia > 3 && !this.vistos.boletin ? 3 : this.dia;
    },
    bloqueada() {
      return (this.dia === 3 || this.capitulo063.boletinAplazado) && !this.vistos.boletin;
    },
    retirar(id, estado) {
      this.casa = this.casa.filter((x) => x !== id);
      this.estados[id] = estado;
      generarSocial(this);
    },
    salir() {
      if (this.dia >= 4 && !this.salida && this.casa.includes("juan")) {
        this.salida = this.dia;
        this.retirar("juan", "ausente");
        this.vistos.partir = true;
      }
    },
    decisiva() {
      return (
        this.visita === "gojo" &&
        this.dia >= 7 &&
        this.casa.includes("astolfo") &&
        !this.decision
      );
    },
    decidir(id) {
      if (
        !this.decisiva() ||
        !this.casa.includes(id) ||
        !["alojado", "herido", "inconsciente"].includes(this.estados[id])
      )
        return false;
      this.decision = id;
      this.muerte(id, "jugador");
      if (this.casa.includes("astolfo")) this.final = "giro";
      return this.resolver(false);
    },
    consecuencia() {
      if (
        this.decision !== "conservar" ||
        this.bolsa ||
        !this.casa.includes("astolfo")
      )
        return;
      const candidatos = this.casa.filter(
        (id) =>
          this.naturaleza[id] === "humano" &&
          ["alojado", "herido"].includes(this.estados[id]),
      );
      if (!candidatos.length) return;
      const id = candidatos[Math.floor(Math.random() * candidatos.length)];
      this.muerte(id, "impostor");
    },
    postura(id) {
      if (id === "levy") return "cuadros";
      if (id === "pablo" && this.pabloAislado07()) return "aislado";
      let edad = this.dia - this.llegada[id],
        par = edad % 2 === 0;
      if (this.estados[id] === "inconsciente")
        return {
          juan: "suelo",
          gabri: "bano",
          pablo: "pasillo",
          switchboy: "tumbado",
        }[id];
      const nueva = this.posturaSilla08(id) ?? (id === 'maxim' ? posturaMaxim08(this) : undefined) ??
        pose06(this, id) ?? this.posturaCafe08(id) ?? poseViego08(this,id);
      if (nueva) return nueva;
      switch (id) {
        case "maxim":
          return !this.vino
            ? "muro"
            : (this.dia - this.vino) % 2
              ? "calvo"
              : "vino";
        case "isma":
          return par ? "tercero" : "tabique";
        case "juan":
          if (this.dia === 3) return "despensa";
          if (
            par ||
            (this.casa.includes("maxim") && this.postura("maxim") === "calvo")
          )
            return "suelo";
          return this.casa.includes("switchboy") ||
            (this.casa.includes("isma") && this.postura("isma") === "tercero")
            ? "compartido"
            : "sofa";
        case "astolfo":
          return par ? "butaca" : "cama";
        case "gabri":
          return edad > 0 && edad % 3 === 2 ? "bano" : "movil";
        case "pablo":
          return this.dia % 2 ? "mesa" : "pasillo";
        case "switchboy":
          return (this.casa.includes("juan") &&
            this.postura("juan") === "compartido") ||
            (this.casa.includes("maxim") &&
              this.postura("maxim") === "calvo") ||
            (this.casa.includes("isma") && this.postura("isma") === "tercero")
            ? "extremo"
            : "centro";
        case "gojo":
          return (this.casa.includes("gabri") &&
            this.postura("gabri") === "bano") ||
            edad % 3 === 0
            ? "bodega"
            : "aseo";
      }
    },
    rutinas() {
      if (
        !this.noche &&
        this.apto("pablo") &&
        this.dia % 2 &&
        this.ultimoPablo !== this.dia &&
        this.latas.length
      ) {
        this.ultimoPablo = this.dia;
        this.latas.pop();
      }
    },
    anochecer(rng = Math.random) {
      if (this.noche) return;
      // 0.8.1: el revólver se recoge y recarga en cada noche distinta.
      this.revolver = false;
      this.atardecerCafe08(rng);
      this.noche = true;
      this.tiempo = 0;
      const lista=calendario(this, rng);
      // Reponer primeras visitas aplazadas por un desmayo, sin duplicarlas.
      const aplazadas=this.capitulo063.visitasAplazadas.filter(id =>
        !this.casa.includes(id) && !['muerto','expulsado','rechazado'].includes(this.estados[id]));
      this.pendientes = visitasViego08(this,[...new Set([...aplazadas, ...noche06(this, lista, rng)])],rng);
      this.prepararMari07?.();
      this.capitulo063.visitasAplazadas=[];
      this.siguiente = reglas.espera;
      this.atendida = !this.pendientes.length;
      this.anochecerAnomalias07();
      this.hellmariAnochecer081?.(rng);
    },
    tick(dt) {
      if (this.final) return;
      this.tiempo += dt;
      if (!this.noche) {
        if (this.tiempo >= reglas.diaSeg) this.anochecer();
        return;
      }
      if (this.dia === 1 && !this.visita && !this.pendientes.length && this.presentados.includes("juan") && !this.presentados.includes("levy")) {
        this.pendientes.push("levy");
        this.atendida = false;
      }
      if (
        !this.visita &&
        this.pendientes.length &&
        this.tiempo >= this.siguiente
      ) {
        this.visita = this.pendientes.shift();
        this.estados[this.visita] =
          this.visita === "juan" && this.salida ? "herido" : "visitante";
        if (this.visita === "monoco") this.monocos++;
        else if (!this.presentados.includes(this.visita))
          this.presentados.push(this.visita);
      }
      if (this.energia > reglas.umbral)
        this.energia = Math.max(
          reglas.umbral,
          this.energia - (dt * (reglas.max - reglas.umbral)) / reglas.cansancio,
        );
      if (this.pendientePuerta082()) this.ofrecerVisitante07();
      else if (!this.soloDescanso082()) this.ofrecerArqueologo08();
    },
    resolver(si) {
      let id = this.visita;
      if (!id || this.bloqueada() || this.decisiva()) return false;
      if (esVisitanteAnomalia07(id)) return this.resolverVisitante07();
      if (id === 'viego') return this.resolverViego08();
      if (esArqueologo08(id)) return this.resolverArqueologo08(si);
      if (id === "levy") {
        if (!this.resolverLevy09(si)) return false;
      } else if (id === "gojo" || id === "monoco" || temporal(id)) {
        if (temporal(id)) this.seis.hechos[id] = true;
        this.estados[id] = "ausente";
        if (id === "gojo") this.vistos["aviso" + this.dia] = true;
      } else if (volver(this, id)) {
        this.estados[id] = "alojado";
        if (!this.casa.includes(id)) this.casa.push(id);
      } else if (!si) this.estados[id] = "rechazado";
      else if (!this.casa.includes(id)) {
        this.estados[id] = "alojado";
        if (id === "juan" && this.salida) {
          this.estados[id] = "herido";
          this.regreso = this.dia;
          this.objetos.colmillo = "yo";
        }
        this.casa.push(id);
        this.llegada[id] = this.dia;
      }
      this.visita = null;
      generarSocial(this);
      this.atendida = this.pendientes.length === 0;
      this.siguiente = this.tiempo + reglas.intervalo;
      return true;
    },
    avisoNevera09() {
      // riesgo() fecha el vaciado con el día que empieza, no con la noche anterior.
      return !this.noche && this.alcohol?.dia === this.dia ? "Alguien vació la nevera." : "";
    },
    beber(i) {
      if (this.final || this.persecucion.activa || this.capitulo063.desmayo || this.soloDescanso082() || !this.latas.includes(i)) return false;
      this.latas = this.latas.filter((n) => n !== i);
      this.energia = Math.max(0, this.energia - reglas.coste);
      registrarCerveza063(this);
      return true;
    },
    dormir(rng = Math.random) {
      if (this.final || this.persecucion.activa || this.capitulo063.desmayo || (!this.soloDescanso082() && this.bloqueada()) || this.hellmariBloqueaSueño081()) return false;
      if (this.pendientePuerta082()) return false;
      this.prepararMari07(); // Recupera la visita al cargar un guardado antiguo de la noche 5.
      if (
        !this.noche ||
        !this.atendida ||
        this.visita ||
        this.pendientes.length ||
        this.energia > reglas.umbral
      )
        return false;
      this.amanecer063(rng);
      return true;
    },
    despertarSuelo063(rng = Math.random) {
      if (this.capitulo063.desmayo !== this.dia || this.final || this.persecucion.activa) return false;
      const c=this.capitulo063;
      c.desmayo = 0;
      // El desmayo no sustituye al descanso si queda una presencia ni salta la visita de Mari.
      if (this.hellmariBloqueaSueño081() || this.pendientePuerta082() || (this.dia === 5 && this.hellmari081.primerDia !== 5)) {
        c.suelo = this.dia;
        if (this.noche) this.prepararMari07();
        return true;
      }
      c.suelo = this.dia + 1;
      if (this.dia===3 && !this.vistos.boletin) c.boletinAplazado=true;
      const pendientes=this.noche?[this.visita,...this.pendientes]:[...c.visitasAplazadas,...calendario(this,rng)];
      c.visitasAplazadas=[...new Set(pendientes.filter(id => id && !temporal(id) && !esVisitanteAnomalia07(id) && !esArqueologo08(id) && id!=='monoco'))];
      if (this.visita && this.estados[this.visita] === 'visitante') {
        this.estados[this.visita] = 'no descubierto';
        this.presentados = this.presentados.filter(id => id !== this.visita);
      }
      this.pendientes = [];
      this.amanecer063(rng, true);
      return true;
    },
    amanecer063(rng, suelo = false) {
      this.consecuencia();
      if (!suelo) this.riesgo(rng);
      this.noche = false;
      this.tiempo = 0;
      this.visita = null;
      this.atendida = false;
      this.dia++;
      this.recibir();
      this.recibirCafe08();
      this.recibirHerramientasObra07();
      for (const id of this.casa)
        if (
          this.estados[id] === "inconsciente" &&
          (!this.alcohol ||
            this.alcohol.id !== id ||
            this.alcohol.dia < this.dia)
        )
          this.estados[id] = "alojado";
      this.escena =
        this.dia === 5 && this.casa.includes("astolfo") && !this.vistos.vigilia;
      if (
        this.regreso &&
        this.dia > this.regreso + 1 &&
        this.estados.juan === "herido"
      )
        this.estados.juan = "alojado";
      this.energia = reglas.max;
      this.rutinas();
      this.actualizar();
      this.generarPremios(rng);
      this.amanecerInvestigacion07();
      amanecerViego08(this);
      amanecer(this, rng);
      dia062(this);
      generarSocial(this, rng);
      this.amanecerAnomalias07();
      this.hellmariAmanecer081?.();
      return true;
    },
  };
  game.novedades062.pedido = null;
  game.casa = game.casa.filter(
    (id) =>
      ["humano", "impostor"].includes(naturaleza[id]) &&
      !["muerto", "ausente", "rechazado", "expulsado"].includes(
        game.estados[id],
      ),
  );
  for (const id of Object.keys(naturaleza))
    game.estados[id] ??= game.casa.includes(id)
      ? "alojado"
      : game.visita === id
        ? "visitante"
        : game.presentados.includes(id) && naturaleza[id] !== "especial"
          ? "rechazado"
          : "no descubierto";
  if (!s?.estados && game.dia === 3 && game.noche) {
    if (game.visita === "monoco") {
      game.visita = "gojo";
      game.estados.monoco = "ausente";
      game.estados.gojo = "visitante";
      game.monocos = Math.max(0, game.monocos - 1);
    }
    game.pendientes = game.pendientes.filter(
      (x) => x !== "monoco" && x !== "gojo",
    );
    if (game.visita !== "gojo") game.pendientes.push("gojo");
    game.atendida = false;
  }
  if (game.noche && !s?.pendientes) {
    if (!game.atendida && !game.visita)
      game.pendientes = calendario(game, Math.random);
    if (game.visita === "astolfo" && game.dia === 2)
      game.pendientes = ["monoco"];
    if (
      game.visita &&
      game.visita !== "monoco" &&
      !game.presentados.includes(game.visita)
    )
      game.presentados.push(game.visita);
    game.atendida = !game.visita && !game.pendientes.length;
  }
  game.rutinas();
  game.actualizar();
  game.amanecerInvestigacion07();
  amanecerViego08(game);
  amanecer(game, rng);
  dia062(game);
  if (!game.noche) generarSocial(game, rng);
  if (game.noche) {
    if (game.viego08.regreso && !game.viego08.entrada && game.dia >= game.viego08.regreso && game.visita !== 'viego') {
      game.pendientes=visitasViego08(game,game.pendientes,rng);
      if (game.pendientes.length) game.atendida=false;
    }
    game.anochecerAnomalias07();
  }
  else game.amanecerAnomalias07();
  if (game.visita === "hellmari" && !game.pendientePuerta082()) {
    game.visita = null;
    game.estados.hellmari = "ausente";
    game.atendida = !game.pendientes.length;
  }
  if (!game.noche) game.hellmariAmanecer081?.();
  return game;
}
