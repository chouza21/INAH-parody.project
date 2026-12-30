export const reglas = { max: 100, coste: 35, umbral: 30, reserva: 6 };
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
    beber(i) {
      if (!this.latas.includes(i)) return false;
      this.latas = this.latas.filter((n) => n !== i);
      this.energia = Math.max(0, this.energia - reglas.coste);
      return true;
    },
    dormir() {
      if (this.energia > reglas.umbral) return false;
      this.dia++;
      this.energia = reglas.max;
      return true;
    },
  };
}
