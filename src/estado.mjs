export const reglas = {
  max: 100,
  coste: 35,
  umbral: 30,
  reserva: 6,
  diaSeg: 180,
  espera: 4,
  cansancio: 35,
  agenda: ["juan", "astolfo", "monoco", null, "monoco"],
};
export function partida(raw) {
  let s;
  try {
    s = JSON.parse(raw);
  } catch {}
  const ids = Array.from({ length: reglas.reserva }, (_, i) => i);
  return {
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
    turno: s?.turno ?? 0,
    visita: s?.visita === "monoko" ? "monoco" : (s?.visita ?? null),
    atendida: s?.atendida ?? false,
    casa: s?.casa ?? [],
    llegada: s?.llegada ?? {},
    postura(id) {
      let par = (this.dia - this.llegada[id]) % 2 === 0;
      return id === "juan" ? (par ? "suelo" : "sofa") : par ? "butaca" : "cama";
    },
    anochecer() {
      if (!this.noche) {
        this.noche = true;
        this.tiempo = 0;
      }
    },
    tick(dt) {
      this.tiempo += dt;
      if (!this.noche) {
        if (this.tiempo >= reglas.diaSeg) this.anochecer();
        return;
      }
      if (!this.atendida && this.tiempo >= reglas.espera) {
        this.atendida = true;
        this.visita = reglas.agenda[this.turno % reglas.agenda.length];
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
    },
    beber(i) {
      if (!this.latas.includes(i)) return false;
      this.latas = this.latas.filter((n) => n !== i);
      this.energia = Math.max(0, this.energia - reglas.coste);

      return true;
    },
    dormir() {
      if (!this.noche || this.energia > reglas.umbral) return false;
      if (this.atendida)
        this.turno =
          this.turno < reglas.agenda.length - 1
            ? this.turno + 1
            : reglas.agenda.length - 2;
      this.noche = false;
      this.tiempo = 0;
      this.visita = null;
      this.atendida = false;
      this.dia++;
      this.energia = reglas.max;
      return true;
    },
  };
}
