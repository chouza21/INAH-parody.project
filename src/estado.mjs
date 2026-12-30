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
export const nuevos = ["gabri", "pablo", "switchboy", "gojo"];
function calendario(s, rng) {
  let lista = [];
  if (s.dia === 1) lista = ["juan"];
  else if (s.dia === 2) lista = ["astolfo", "monoco"];
  else {
    let pool = nuevos.filter(
      (x) => !s.presentados.includes(x) && !s.casa.includes(x),
    );
    if (pool.length) lista.push(pool[Math.floor(rng() * pool.length)]);
    if (s.dia === 3 || rng() < reglas.monocoExtra) lista.push("monoco");
  }
  return lista.filter((id) => !s.casa.includes(id));
}
export function partida(raw) {
  let s;
  try {
    s = JSON.parse(raw);
  } catch {}
  const ids = Array.from({ length: reglas.reserva }, (_, i) => i);
  const game = {
    dia: Number.isSafeInteger(s?.dia) && s.dia > 0 ? s.dia : 1,
    energia: Number.isFinite(s?.energia)
      ? Math.max(0, Math.min(reglas.max, s.energia))
      : reglas.max,
    latas: Array.isArray(s?.latas)
      ? ids.filter((i) => s.latas.includes(i))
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
    postura(id) {
      let edad = this.dia - this.llegada[id],
        par = edad % 2 === 0;
      switch (id) {
        case "juan":
          return this.dia === 3 ? "despensa" : par ? "suelo" : "sofa";
        case "astolfo":
          return par ? "butaca" : "cama";
        case "gabri":
          return edad > 0 && edad % 3 === 2 ? "bano" : "movil";
        case "pablo":
          return this.dia % 2 ? "mesa" : "pasillo";
        case "switchboy":
          return this.casa.includes("juan") && this.postura("juan") === "sofa"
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
        this.casa.includes("pablo") &&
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
      this.noche = true;
      this.tiempo = 0;
      this.pendientes = calendario(this, rng);
      this.siguiente = reglas.espera;
      this.atendida = !this.pendientes.length;
    },
    tick(dt) {
      this.tiempo += dt;
      if (!this.noche) {
        if (this.tiempo >= reglas.diaSeg) this.anochecer();
        return;
      }
      if (
        !this.visita &&
        this.pendientes.length &&
        this.tiempo >= this.siguiente
      ) {
        this.visita = this.pendientes.shift();
        if (this.visita === "monoco") this.monocos++;
        else if (!this.presentados.includes(this.visita))
          this.presentados.push(this.visita);
      }
      if (this.energia > reglas.umbral)
        this.energia = Math.max(
          reglas.umbral,
          this.energia - (dt * (reglas.max - reglas.umbral)) / reglas.cansancio,
        );
    },
    resolver(si) {
      let id = this.visita;
      if (si && id && id !== "monoco" && !this.casa.includes(id)) {
        this.casa.push(id);
        this.llegada[id] = this.dia;
      }
      this.visita = null;
      this.atendida = this.pendientes.length === 0;
      this.siguiente = this.tiempo + reglas.intervalo;
    },
    beber(i) {
      if (!this.latas.includes(i)) return false;
      this.latas = this.latas.filter((n) => n !== i);
      this.energia = Math.max(0, this.energia - reglas.coste);

      return true;
    },
    dormir() {
      if (
        !this.noche ||
        !this.atendida ||
        this.visita ||
        this.pendientes.length ||
        this.energia > reglas.umbral
      )
        return false;
      this.noche = false;
      this.tiempo = 0;
      this.visita = null;
      this.atendida = false;
      this.dia++;
      this.energia = reglas.max;
      this.rutinas();
      return true;
    },
  };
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
  return game;
}
