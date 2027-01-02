// 0.8.1 — Hellmari: manifestación nocturna posterior al encuentro con Mari.
// La vista HTML representa el sprite, el movimiento y el susto.
export const reglasHellmari081 = Object.freeze({
  probabilidad: 0.20,
  esperaMin: 60,
  esperaMax: 180,
  miradaSegundos: 1.0,
  cerca: 3.0,
  alcance: 2.2,
  velocidad: 1.15,
  velocidadVista: 8.5,
  captura: 0.82,
  susto: 5.0,
});

// Cuatro ventanas de la casa y el espejo del baño. Las coordenadas coinciden
// con assets/house.json y con el espejo de la vista.
export const sitiosHellmari081 = Object.freeze([
  Object.freeze({ id: 'ventana:0', tipo: 'ventana', indice: 0, x: -3.6, y: 1.55, z: -5.79, inZ: 1 }),
  Object.freeze({ id: 'ventana:1', tipo: 'ventana', indice: 1, x: -3.6, y: 1.55, z: 5.79, inZ: -1 }),
  Object.freeze({ id: 'ventana:2', tipo: 'ventana', indice: 2, x: 3.55, y: 1.55, z: -5.79, inZ: 1 }),
  Object.freeze({ id: 'ventana:3', tipo: 'ventana', indice: 3, x: 3.55, y: 1.55, z: 5.79, inZ: -1 }),
  Object.freeze({ id: 'espejo', tipo: 'espejo', indice: -1, x: 3.04, y: 1.77, z: -1.766, inZ: 1 }),
]);

const entero = (n) => (Number.isSafeInteger(n) && n > 0 ? n : 0);
const numero = (n) => (Number.isFinite(n) && n >= 0 ? n : 0);
const par = (p) => (Array.isArray(p) && p.length === 2 && p.every(Number.isFinite) ? [p[0], p[1]] : null);
const sitioPorId = (id) => sitiosHellmari081.find((s) => s.id === id) ?? null;
const puntoSalida = (sitio) => {
  if (!sitio) return null;
  if (sitio.tipo === 'espejo') return [sitio.x, sitio.z + 0.42];
  return [sitio.x, sitio.z + sitio.inZ * 0.36];
};

export function extensionHellmari081(raw) {
  const registro = raw?.hellmari081;
  const primerDia = registro?.primerDia === 5 && raw?.dia >= 5 ? 5 : 0;
  const fecha = entero(registro?.puertaDia);
  // En partidas anteriores a la noche 9 se respeta la nueva visita de la noche 8.
  const puertaDia = !primerDia ? 0 : fecha >= 8 && fecha <= raw.dia ? fecha : fecha === 6 && raw.dia >= 9 ? 8 : 0;
  const habilitada = puertaDia >= 8;
  const h = habilitada && raw?.noche === true && raw.dia > puertaDia && registro.dia === raw.dia ? registro : null;
  return {
    hellmari081: {
      habilitada,
      primerDia,
      puertaDia,
      dia: entero(h?.dia),
      fase: ['inactiva', 'aparecida', 'persiguiendo', 'susto'].includes(h?.fase) ? h.fase : 'inactiva',
      sitio: sitioPorId(h?.sitio) ? h.sitio : null,
      restante: Math.min(reglasHellmari081.esperaMax, numero(h?.restante)),
      mirada: Math.min(10, numero(h?.mirada)),
      listaParaIrse: h?.listaParaIrse === true,
      vista: h?.vista === true,
      embestida: h?.fase === "persiguiendo" && h.embestida === true,
      pos: par(h?.pos),
      t: numero(h?.t),
      sustoRestante: Math.min(reglasHellmari081.susto, numero(h?.sustoRestante)),
      resuelta: ['interaccion', 'mirada', 'susto'].includes(h?.resuelta) ? h.resuelta : null,
      carga: h?.carga && typeof h.carga === 'object'
        ? { total: numero(h.carga.total), falta: numero(h.carga.falta) }
        : null,
      lista: h?.lista === true,
      disparos: entero(h?.disparos),
      sorpresa: entero(h?.sorpresa),
    },
    habilitarHellmari081() {
      const h0 = this.hellmari081;
      if (!this.noche || this.dia !== 5 || !["vigia", "mari"].includes(this.visita)) return false;
      h0.primerDia = 5;
      return true;
    },
    pendientePuerta082() {
      return this.dia >= 8 && this.hellmari081.primerDia === 5 && !this.hellmari081.puertaDia;
    },
    soloDescanso082() {
      return this.noche === true && this.dia >= 8 && this.hellmari081.puertaDia === this.dia;
    },
    resolverPuerta082() {
      if (!this.noche || this.visita !== "hellmari" || !this.pendientePuerta082()) return false;
      this.hellmari081.puertaDia = this.dia;
      this.hellmari081.habilitada = true;
      this.persecucion.activa = this.persecucion.pendiente = null;
      this.energia = Math.min(this.energia, 30);
      return true;
    },
    hellmariBloqueaSueño081() {
      const h0 = this.hellmari081;
      return this.noche === true && h0.dia === this.dia &&
        ['aparecida', 'persiguiendo', 'susto'].includes(h0.fase);
    },
    hellmariVisible081() {
      return this.hellmari081.habilitada && this.noche === true &&
        this.hellmari081.dia === this.dia &&
        ['aparecida', 'persiguiendo'].includes(this.hellmari081.fase);
    },
    hellmariAmanecer081() {
      const h0 = this.hellmari081;
      if (h0.fase === 'inactiva' && !h0.sitio && !h0.pos) return false;
      h0.fase = 'inactiva';
      h0.sitio = null;
      h0.pos = null;
      h0.restante = 0;
      h0.mirada = 0;
      h0.listaParaIrse = false;
      h0.vista = false;
      h0.sustoRestante = 0;
      h0.carga = null;
      h0.lista = false;
      return true;
    },
    hellmariAnochecer081(rng = Math.random) {
      const h0 = this.hellmari081;
      if (!h0.habilitada || this.noche !== true || this.dia < 9 || this.dia <= h0.puertaDia) return false;
      if (h0.dia === this.dia) return h0.fase === 'aparecida' || h0.fase === 'persiguiendo';
      h0.dia = this.dia;
      h0.fase = 'inactiva';
      h0.sitio = null;
      h0.restante = 0;
      h0.mirada = 0;
      h0.listaParaIrse = false;
      h0.vista = false;
      h0.pos = null;
      h0.embestida = false;
      h0.t = 0;
      h0.sustoRestante = 0;
      h0.resuelta = null;
      h0.carga = null;
      h0.lista = false;
      h0.disparos = 0;
      h0.sorpresa = 0;
      if (rng() >= reglasHellmari081.probabilidad) return false;
      const sitio = sitiosHellmari081[Math.min(sitiosHellmari081.length - 1, Math.floor(rng() * sitiosHellmari081.length))];
      h0.fase = 'aparecida';
      h0.sitio = sitio.id;
      h0.restante = reglasHellmari081.esperaMin +
        rng() * (reglasHellmari081.esperaMax - reglasHellmari081.esperaMin);
      h0.mirada = 0;
      h0.listaParaIrse = false;
      h0.vista = false;
      return true;
    },
    hellmariTick081(dt) {
      if (!Number.isFinite(dt) || dt <= 0 || this.noche !== true) return null;
      const h0 = this.hellmari081;
      if (h0.dia !== this.dia || !['aparecida', 'persiguiendo', 'susto'].includes(h0.fase)) return null;
      if (h0.carga) {
        h0.carga.falta = Math.max(0, h0.carga.falta - dt);
        if (h0.carga.falta <= 1e-8) {
          h0.carga = null;
          h0.lista = true;
          if (h0.fase === 'susto') return null;
          return 'lista';
        }
      }
      if (h0.fase === 'aparecida') {
        h0.restante = Math.max(0, h0.restante - dt);
        if (h0.restante <= 0) {
          const sitio = sitioPorId(h0.sitio);
          h0.fase = 'persiguiendo';
          h0.embestida = false;
          h0.pos = puntoSalida(sitio);
          h0.t = 0;
          h0.mirada = 0;
          h0.listaParaIrse = false;
          h0.vista = false;
          return 'persiguiendo';
        }
        return null;
      }
      if (h0.fase === 'persiguiendo') {
        h0.t += dt;
        return null;
      }
      h0.sustoRestante = Math.max(0, h0.sustoRestante - dt);
      if (h0.sustoRestante <= 0) {
        this.hellmariRetirar081('susto');
        return 'fin';
      }
      return null;
    },
    hellmariObservar081(dt, mirando = false, cerca = false) {
      if (!Number.isFinite(dt) || dt <= 0) return false;
      const h0 = this.hellmari081;
      if (h0.fase !== 'aparecida' || h0.dia !== this.dia) return false;
      if (!cerca) {
        h0.mirada = 0;
        h0.listaParaIrse = false;
        return false;
      }
      if (mirando) {
        h0.vista = true;
        h0.mirada = Math.min(10, h0.mirada + dt);
        if (h0.mirada + 1e-9 >= reglasHellmari081.miradaSegundos) h0.listaParaIrse = true;
        return false;
      }
      if (h0.listaParaIrse) {
        this.hellmariRetirar081('mirada');
        return true;
      }
      h0.mirada = 0;
      return false;
    },
    hellmariRetirar081(motivo = 'interaccion') {
      const h0 = this.hellmari081;
      h0.fase = 'inactiva';
      h0.sitio = null;
      h0.pos = null;
      h0.restante = 0;
      h0.mirada = 0;
      h0.listaParaIrse = false;
      h0.vista = false;
      h0.carga = null;
      h0.lista = false;
      h0.sustoRestante = 0;
      h0.resuelta = ['interaccion', 'mirada', 'susto'].includes(motivo) ? motivo : null;
      return true;
    },
    hellmariInteractuar081() {
      const h0 = this.hellmari081;
      if (h0.fase !== 'aparecida') return false;
      return this.hellmariRetirar081('interaccion');
    },
    hellmariAcelerar082() {
      const h = this.hellmari081;
      if (h.fase !== "persiguiendo" || !this.hellmariVisible081() || h.embestida) return false;
      h.embestida = true;
      return true;
    },
    hellmariMover081(x, z) {
      const h0 = this.hellmari081;
      if (h0.fase !== 'persiguiendo' || !Number.isFinite(x) || !Number.isFinite(z)) return false;
      h0.pos = [x, z];
      return true;
    },
    hellmariCatch081(distancia = 0, despejado = true) {
      const h0 = this.hellmari081;
      if (h0.fase !== 'persiguiendo' || !despejado) return false;
      if (!Number.isFinite(distancia) || distancia > reglasHellmari081.captura) return false;
      h0.fase = 'susto';
      h0.sustoRestante = reglasHellmari081.susto;
      h0.sitio = null;
      h0.carga = null;
      h0.lista = false;
      h0.mirada = 0;
      h0.listaParaIrse = false;
      return true;
    },
    hellmariRecoger081() {
      const h0 = this.hellmari081;
      if (!['aparecida', 'persiguiendo'].includes(h0.fase) || h0.dia !== this.dia) return false;
      if (this.revolver) return false;
      this.revolver = true;
      return true;
    },
    hellmariCarga081() {
      const h0 = this.hellmari081;
      if (!['aparecida', 'persiguiendo'].includes(h0.fase) || !this.revolver || !this.municion || h0.carga || h0.lista)
        return false;
      h0.carga = { total: 1.15, falta: 1.15 };
      return true;
    },
    hellmariAvanzarCarga081(dt) {
      const h0 = this.hellmari081;
      if (!h0.carga || !Number.isFinite(dt) || dt <= 0) return null;
      h0.carga.falta -= dt;
      if (h0.carga.falta > 1e-8) return null;
      h0.carga = null;
      h0.lista = true;
      return 'lista';
    },
    hellmariDisparar081() {
      const h0 = this.hellmari081;
      const a = this.persecucion?.activa;
      const cargada = h0.lista === true || a?.lista === true;
      if (!['aparecida', 'persiguiendo'].includes(h0.fase) || !this.revolver || !cargada || !this.municion)
        return false;
      this.municion--;
      h0.disparos++;
      h0.sorpresa = this.dia;
      h0.carga = null;
      h0.lista = false;
      if (a) {
        a.carga = null;
        a.lista = false;
      }
      return true;
    },
    hellmariSustoActivo081() {
      return this.hellmari081.fase === 'susto';
    },
    hellmariSustoRestante081() {
      return this.hellmari081.fase === 'susto' ? this.hellmari081.sustoRestante : 0;
    },
  };
}
