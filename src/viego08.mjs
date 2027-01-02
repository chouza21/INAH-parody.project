import { bancoViego08 as banco } from './bancoViego08.mjs';

const V = 'viego';
const primeraNoche = 5;
export const probabilidadViego08 = 0.25;
const intervalo = 3.2;
const diaValido = n => Number.isSafeInteger(n) && n > 0 ? n : 0;
const testigos = {
  juan: ['sofa', 'compartido', 'suelo'],
  switchboy: ['centro', 'extremo', 'sofa'],
  isma: ['tercero'],
  maxim: ['calvo', 'salon', 'amistadSalon'],
};

export const inspeccionViego08 = banco.VGINSPECCION.lineas;

export function extensionViego08(raw) {
  const prev = raw?.viego08;
  const primera = diaValido(prev?.primera);
  return {
    viego08: {
      primera,
      // Una noche omitida no cambia la fecha reservada.
      regreso: primera ? primera + 2 : 0,
      entrada: diaValido(prev?.entrada),
      retratos: diaValido(prev?.retratos),
      inspeccion: diaValido(prev?.inspeccion),
      testigo: Object.hasOwn(testigos, prev?.testigo) ? prev.testigo : null,
      sorteoDia: diaValido(prev?.sorteoDia),
      sorteado: prev?.sorteado === true,
    },
    resolverViego08() {
      if (this.visita !== V || this.viego08.entrada || this.final || this.bloqueada?.()) return false;
      if (esRegreso(this)) {
        this.viego08.entrada = this.dia;
        if (!this.casa.includes(V)) this.casa.push(V);
        this.estados[V] = 'alojado';
        this.llegada[V] = this.dia;
      } else {
        // También cubre una llamada directa al resolver, fuera del diálogo.
        registrarPrimera(this);
        this.estados[V] = 'ausente';
      }
      this.visita = null;
      this.pendientes = this.pendientes.filter(id => id !== V);
      this.atendida = this.pendientes.length === 0;
      this.siguiente = this.tiempo + intervalo;
      return true;
    },
    inspeccionarRetratosViego08() {
      if (!this.viego08.retratos || this.viego08.inspeccion) return false;
      this.viego08.inspeccion = this.dia;
      return true;
    },
  };
}

const esRegreso = s => !!s.viego08.regreso && s.dia >= s.viego08.regreso;
const registrarPrimera = s => {
  if (s.visita !== V || s.viego08.primera || s.dia < primeraNoche) return;
  s.viego08.primera = s.dia;
  s.viego08.regreso = s.dia + 2;
};

// Aplicar tras fusionar el calendario normal, los encuentros narrativos y los aplazados.
export function visitasViego08(s, lista, rng = Math.random) {
  const v = s.viego08;
  const cola = lista.filter(id => id !== V);
  if (s.dia < primeraNoche || s.final || s.visita === V || v.entrada || s.casa.includes(V)
    || ['muerto', 'expulsado'].includes(s.estados[V])) return cola;
  if (v.primera) return esRegreso(s) ? [...cola, V] : cola;
  if (lista.includes(V)) return [...cola, V]; // Primera visita aún no atendida tras un desmayo.
  if (v.sorteoDia !== s.dia) {
    v.sorteoDia = s.dia;
    v.sorteado = rng() < probabilidadViego08;
  }
  return v.sorteado ? [...cola, V] : cola;
}

const opt = (k, meta = {}, etiqueta) => [etiqueta ?? banco[k].titulo, () => banco[k].lineas, k, meta];

export function escenaViego08(s, id) {
  if (id !== V || s.visita !== V || s.viego08.entrada) return null;
  const terminar = { salir: true, fin: () => s.resolverViego08() };
  const base = { id, porche: true, exclusivo: true, participantes: [V], musica: V };
  if (!esRegreso(s))
    return {
      ...base,
      inicio: banco.VGPUERTA01.lineas,
      onInicio: () => registrarPrimera(s),
      opciones: [
        opt('VGPUERTA02'),
        ...(s.vistos?.VGPUERTA02 ? [opt('VGPUERTA03')] : []),
        opt('VGPUERTA04', terminar),
      ],
    };
  return {
    ...base,
    inicio: banco.VGPUERTA05.lineas,
    opciones: [
      opt('VGPUERTA06'),
      opt('VGPUERTA07', terminar),
      opt('VGPUERTA08', terminar, 'Pareces bastante raro. No quiero dejarte entrar.'),
      opt('VGPUERTA08', terminar, 'No voy a dejarte entrar.'),
    ],
  };
}

export function poseViego08(s, id) {
  if (id !== V) return undefined;
  const edad = s.dia - s.viego08.entrada;
  return edad % 2 ? 'estanteria' : edad % 6 === 0 && edad > 0 ? 'pasilloAlt' : 'pasillo';
}

export function amanecerViego08(s) {
  const v = s.viego08;
  if (s.noche || !v.entrada || s.dia <= v.entrada || v.retratos || !s.casa.includes(V)) return false;
  v.retratos = v.entrada + 1;
  v.testigo = Object.keys(testigos).find(id => s.apto(id) && testigos[id].includes(s.postura(id))) ?? null;
  return true;
}

const vecino = {
  VG11: 'pablo', VG12: 'juan', VG13: 'maxim', VG14: 'gabri', VG15: 'isma',
  VG16: 'switchboy', VG17: 'pablo', VG21: 'switchboy', VG30: 'isma', VG31: 'pablo',
  VGB08: V, VGB09: 'juan', VGB11: 'switchboy', VGB12: 'switchboy', VGB15: 'gabri', VGB18: 'maxim',
};
const solas = Object.keys(banco).filter(k => /^(?:VG|VGB)\d\d$/.test(k) && !['VG28', 'VG29'].includes(k));
const esta = (s, id) => s.casa.includes(id) && s.apto(id);
const cambiar = (s, delta, clave) => s.cambiarRelacion08?.(V, 'yo', delta, clave);

export function opcionesViego08(s, id) {
  if (s.noche || s.final || !s.viego08?.entrada || !esta(s, id)) return [];
  const v = s.viego08;
  const sinVer = k => !s.vistos?.[k];
  const o = [];
  if (id === V) {
    if (v.inspeccion && sinVer('VGRETRATOS')) o.push(opt('VGRETRATOS', { importante: true }));
    if (v.inspeccion && !sinVer('VGRETRATOS') && sinVer('VGQUITAR'))
      o.push(opt('VGQUITAR', { fin: () => cambiar(s, -2, 'VGQUITAR') }));
    const k = solas.find(k => sinVer(k)
      && (!['VG05', 'VG34', 'VGB08'].includes(k) || v.retratos)
      && (!vecino[k] || esta(s, vecino[k])));
    if (k) o.push(opt(k, { mas: true, fin: () => cambiar(s, 1, `viegoEscucha:${s.dia}`) }, 'Cuéntame algo más'));
    if (sinVer('VGRESPETO')) o.push(opt('VGRESPETO', { fin: () => cambiar(s, 3, 'VGRESPETO') }));
    o.push(opt('VG28', { fin: () => cambiar(s, -2, 'VG28') }));
    o.push(opt('VG29', { fin: () => cambiar(s, -2) }));
  } else {
    const aviso = `VGAVISO:${id}`;
    if (v.retratos && v.testigo === id && sinVer(aviso)) o.push(opt(aviso, { importante: true }));
    if (esta(s, V)) {
      const reaccion = Object.keys(banco).find(k => k.startsWith(`VGREACCION:${id}:`) && sinVer(k));
      if (reaccion) o.push(opt(reaccion));
    }
  }
  return o;
}

const efectos = {
  VGMX02: [[V, 'maxim', -1]],
  VGPA01: [[V, 'pablo', -1]],
  VGPA04: [[V, 'pablo', 4], ['pablo', V, 2]],
  VGIS01: [[V, 'isma', -2]],
  VGIS02: [[V, 'isma', -4]],
  VGIS05: [[V, 'isma', -1]],
  VGIS06: [[V, 'isma', 3], ['isma', V, 2]],
  VGSW01: [[V, 'switchboy', -1]],
  VGGA01: [[V, 'gabri', 3]],
  VGJU01: [[V, 'juan', -5], ['juan', V, -2]],
  VGJU04: [[V, 'juan', -1]],
};

export const gruposViego08 = Object.freeze(Object.values(banco).filter(({ k }) => /^VG(?:MX|PA|IS|SW|GA|JU)\d\d$/.test(k)).map(e => Object.freeze({
  ...e,
  participantes: Object.freeze([V, ...new Set(e.lineas.map(l => l.id).filter(id => id !== V && id !== 'relato'))]),
  relaciones: Object.freeze((efectos[e.k] ?? []).map(Object.freeze)),
  musica: V,
})));

export function socialesViego08(s) {
  if (s.noche || s.final || !s.viego08?.entrada || !esta(s, V)) return [];
  return gruposViego08.filter(({ k, participantes }) =>
    !s.vistos?.[k] && participantes.every(id => esta(s, id)) &&
    (k !== 'VGJU01' || (s.seis?.yorick && s.seis?.gotica)) &&
    (!['VGIS05', 'VGGA02'].includes(k) || s.viego08.retratos) &&
    (!['VGSW01', 'VGSW02'].includes(k) || s.objetos?.switch !== 'yo') &&
    (k !== 'VGPA04' || ['VGPA01', 'VGPA02', 'VGPA03'].some(id => s.vistos?.[id]))
  );
}

export function completarSocialViego08(s, k) {
  const grupo = gruposViego08.find(g => g.k === k);
  for (const [de, a, delta] of grupo?.relaciones ?? []) s.cambiarRelacion08?.(de, a, delta, k);
}
