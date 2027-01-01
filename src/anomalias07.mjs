import { extensionVisitantes07, paranaturalLibre07 } from './visitantes07.mjs';
export { esVisitanteAnomalia07, paranaturalLibre07 } from './visitantes07.mjs';
const diurnas = ['AP01', 'AP02', 'AP03', 'AP04', 'AP05', 'AP06', 'AP07'];
const nocturnas = ['AN02', 'AN03', 'AN04', 'AN05', 'AN06', 'AN07'];
const claves = ['AN01', ...diurnas, ...nocturnas];
const variantes = {
  AP01: ['dos', 'una', 'ninguna', 'cuatro', 'vigila'],
  AN04: ['casa', 'estatica'],
  AN07: ['saludo', 'perdido'],
};
const elegir = (lista, rng) => lista[Math.floor(rng() * lista.length)];
const diaValido = (n) => Number.isSafeInteger(n) && n > 0;
const sinPedido = (s) =>
  !s.pedido &&
  !s.pedidoMunicion &&
  !s.capitulo063?.herramientas &&
  !s.obra07?.pedido &&
  !s.obra07?.herramientasPedidas;
const compatible = (s, key) =>
  (key !== 'AN03' || sinPedido(s)) && (!['AP03', 'AN04'].includes(key) || !s.novedades062?.tele);
const crear = (key, rng) => ({ key, variante: variantes[key] ? elegir(variantes[key], rng) : null });
const transitorias = { AP01: 7, AP02: 7, AP03: 7, AP04: 7, AP06: 7 };
const aDistancia = ['AN02', 'AN04', 'AN06', 'AN07'];
function cargar(e, posibles) {
  if (!posibles.includes(e?.key)) return null;
  const { key } = e;
  const copia = { key };
  if ('variante' in e) copia.variante = variantes[key]?.includes(e.variante) ? e.variante : null;
  if (key === 'AP07' && [1, 2].includes(e.mirada)) copia.mirada = e.mirada;
  if (e.fin === true) copia.fin = true;
  if (e.examinada === true) copia.examinada = true;
  if (Number.isFinite(e.resta) && e.resta > 0) copia.resta = e.resta;
  if (['principal', 'secundario', 'bano'].includes(e.sala)) copia.sala = e.sala;
  return copia;
}

export function extensionAnomalias07(raw) {
  const a = raw?.anomalias07;
  return {
    ...extensionVisitantes07(raw),
    anomalias07: {
      dia: diaValido(a?.dia) ? a.dia : 0,
      diurna: cargar(a?.diurna, diurnas),
      noche: diaValido(a?.noche) ? a.noche : 0,
      ventana: cargar(a?.ventana, ['AN01']),
      nocturna: cargar(a?.nocturna, nocturnas),
      descubiertas: [
        ...new Set((Array.isArray(a?.descubiertas) ? a.descubiertas : []).filter((k) => claves.includes(k))),
      ],
    },
    amanecerAnomalias07(rng = Math.random) {
      const a = this.anomalias07;
      if (this.noche || a.dia === this.dia) return a.diurna;
      a.dia = this.dia;
      const key =
        rng() < 0.5
          ? elegir(
              diurnas.filter((k) => compatible(this, k)),
              rng,
            )
          : null;
      a.diurna = key ? crear(key, rng) : null;
      return a.diurna;
    },
    anochecerAnomalias07(rng = Math.random) {
      const a = this.anomalias07;
      if (!this.noche || a.noche === this.dia) return;
      a.noche = this.dia;
      a.ventana = rng() < 0.3 ? { key: 'AN01' } : null;
      // La tirada interior es independiente de la de la figura de la ventana.
      const key =
        rng() < 0.5
          ? elegir(
              nocturnas.filter((k) => compatible(this, k)),
              rng,
            )
          : null;
      a.nocturna = key ? crear(key, rng) : null;
    },
    anomaliasActivas07() {
      const a = this.anomalias07;
      if (!paranaturalLibre07(this)) return [];
      const candidatas = this.noche
        ? a.noche === this.dia
          ? [a.ventana, a.nocturna]
          : []
        : a.dia === this.dia
          ? [a.diurna]
          : [];
      return candidatas.filter((x) => x && !x.fin && compatible(this, x.key));
    },
    anomaliaActiva07(key) {
      return this.anomaliasActivas07().find((x) => x.key === key) ?? null;
    },
    iniciarAnomalia07(key, segundos, sala) {
      const evento = this.anomaliaActiva07(key);
      if (!evento || evento.resta || !Number.isFinite(segundos) || segundos <= 0) return false;
      evento.resta = segundos;
      if (sala) evento.sala = sala;
      return true;
    },
    avanzarAnomalia07(key, dt) {
      const evento = this.anomaliaActiva07(key);
      if (!evento?.resta || !Number.isFinite(dt) || dt <= 0) return false;
      evento.resta = Math.max(0, evento.resta - dt);
      if (evento.resta > 0) return false;
      evento.fin = true;
      return true;
    },
    agotarAnomalia07(key) {
      const evento = this.anomaliaActiva07(key);
      if (!evento) return false;
      evento.fin = true;
      return true;
    },
    examinarAnomalia07(key, rng = Math.random) {
      const evento = this.anomaliaActiva07(key);
      if (!evento || evento.examinada || (aDistancia.includes(key) && !evento.resta)) return false;
      evento.examinada = true;
      if (!this.anomalias07.descubiertas.includes(key)) this.anomalias07.descubiertas.push(key);
      if (key === 'AN01') this.programarVigia07?.(rng);
      if (transitorias[key]) evento.resta = transitorias[key];
      else if (!['AN04', 'AN06'].includes(key)) evento.fin = true;
      return true;
    },
  };
}
