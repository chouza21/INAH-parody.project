import { moverPunto07 } from './geometria07.mjs';

const frase = (id, text) => Object.freeze({ id, text, literal: true });
const isma = (...textos) => textos.map(text => frase('isma', text));
const mision = (id, nombre, instruccion, encargo, informe) => Object.freeze({
  id, nombre, instruccion, encargo: Object.freeze(encargo), informe: Object.freeze(informe),
});

export const misionesObra07 = Object.freeze([
  mision('mesa', 'la mesa de la cocina', 'Mover la mesa 2 cm a la derecha', isma(
    'Buah, rey',
    '¿Has visto la mesa de la cocina?',
    'Está dos centímetros demasiado hacia la izquierda',
    'Si la mueves un poquito a la derecha, quedará mejor alineada con las baldosas',
  ), isma('Buah, ahora sí', '¿Ves cómo cambia completamente la cocina?', 'Es que hay que tener ojo para estas cosas, rey')),
  mision('silla', 'la silla de la ventana', 'Acercar la silla 3 cm a la mesa', isma(
    'La mesa ha quedado bastante bien',
    'Pero ahora tenemos un problema con la silla cercana a la ventana',
    'Está tres centímetros demasiado separada de la mesa',
  ), [
    ...isma('Perfecto', 'Ahora Gabri podrá sentarse con una distribución mucho más eficiente'),
    frase('gabri', 'Me voy a sentar exactamente igual'),
  ]),
  mision('nevera', 'la nevera', 'Alinear la nevera 4 cm hacia la encimera', isma(
    'Buah, rey, ahora vamos a hacer algo importante', 'La nevera',
    'Está cuatro centímetros desalineada respecto a la encimera', 'Hay que moverla un poquito',
  ), isma('Buah, qué bien queda ahora', 'Llevaba varios días pensando en esto')),
  mision('sofa', 'el sofá', 'Girar el sofá 2° a la derecha', isma(
    'Rey, el sofá está ligeramente torcido',
    'Si lo giramos dos grados hacia la derecha, quedará mucho mejor orientado respecto a la televisión',
  ), [frase('juan', 'No noto absolutamente ninguna diferencia'), ...isma('Porque no tienes ojo, rey')]),
  mision('cuadro', 'el cuadro del pasillo', 'Subir el cuadro 1 cm', isma(
    'El cuadro está bien', 'Pero está un centímetro demasiado abajo', 'Yo lo subiría un poquito',
  ), [
    frase('pablo', 'La modificación ha alterado ligeramente la composición visual de mi ubicación'),
    ...isma('Ahora farmeas más aura, rey'),
  ]),
  mision('tele', 'la televisión', 'Adelantar la televisión 3 cm', isma(
    'Buah, rey', 'Última cosilla', 'La televisión debería estar tres centímetros más adelante',
    'Así queda mejor alineada con el sofá',
  ), [
    ...isma('Perfecto', 'Ahora sí', 'La casa está bastante mejor organizada'),
    Object.freeze({ ...frase('isma', 'Aunque estaba pensando en hacer una cosa un poquito más grande'), pausaAntes: 2 }),
  ]),
]);

const diaValido = n => Number.isSafeInteger(n) && n > 0 ? n : 0;
const presente = (s, id) => s.apto(id) && !s.temporal?.(id) &&
  !(id === 'pablo' && s.pabloAislado07?.()) &&
  !(id === 'gabri' && s.seis?.trabajo && !s.seis.despido);
const disponible = s => !s.final && !s.persecucion?.activa && !s.acecho07?.activo;
const listo = s => s.obra07.informadas === misionesObra07.length;
export const precioHerramientas07 = 35;
export const ampliacionObra07 = Object.freeze([
  ...isma('Buah, rey', 'He estado haciendo unas cuentas', 'Creo que podríamos ampliar la casa',
    'Podríamos construir unas escaleras', 'Hacer un segundo piso', 'Meter un par de habitaciones nuevas',
    'Y así no tendríamos a todos estos desgraciados ocupando el mismo sofá'),
  frase('protagonista', '¿Puedes hacer eso?'),
  ...isma('Claro, rey', 'Soy albañil', 'Y Máster en el LoL', 'Aunque necesito herramientas',
    'Si me las consigues, podemos ir preparando todo'),
]);
export const entregaHerramientas07 = Object.freeze(isma('Buah, rey, qué grande',
  'Con esto ya podemos empezar a hacer algo serio', 'Mañana me pongo a medir'));
const recordar = m => isma(`${m.instruccion}, rey.`);
const sinTestigo = isma('Buah, ahora sí');
function informar(s, m) {
  const frases = m.informe.filter(f => presente(s, f.id));
  // En estos dos informes la segunda línea responde directamente al testigo.
  return ['sofa', 'cuadro'].includes(m.id) && frases.length === 1 ? sinTestigo : frases;
}
export const vocesObra07 = Object.freeze([
  ...misionesObra07.flatMap(m => [...m.encargo, ...recordar(m), ...m.informe]),
  ...ampliacionObra07, ...entregaHerramientas07,
]);
const opcion = (label, frases, key, fin, meta) => [label, frases, `obra07:${key}`, {
  importante: true, literal: true, fin, ...meta,
}];

export function extensionObra07(raw) {
  const prev = raw?.obra07;
  const informadas = Number.isSafeInteger(prev?.informadas)
    ? Math.max(0, Math.min(misionesObra07.length, prev.informadas)) : 0;
  const aceptada = informadas < misionesObra07.length && !!prev?.aceptada;
  const anterior = raw?.capitulo063;
  const entregadas = diaValido(prev?.entregadas);
  const recibidas = entregadas ? 0 : diaValido(prev?.recibidas) || diaValido(anterior?.entrega);
  const pedido = entregadas || recibidas ? 0 : diaValido(prev?.pedido) || diaValido(anterior?.herramientas);
  return {
    obra07: {
      informadas, aceptada, movida: aceptada && !!prev?.movida,
      propuesta: !!prev?.propuesta && informadas === misionesObra07.length,
      pedido, recibidas, entregadas,
    },
    misionObra07() {
      const p = this.obra07;
      const actual = misionesObra07[p.informadas];
      return actual ? { ...actual, fase: p.movida ? 'hecha' : p.aceptada ? 'pendiente' : 'oferta' } : null;
    },
    aceptarObra07(id) {
      const m = this.misionObra07();
      if (!disponible(this) || !presente(this, 'isma') || m?.id !== id || m?.fase !== 'oferta') return false;
      this.obra07.aceptada = true;
      return true;
    },
    moverObra07(id) {
      const m = this.misionObra07();
      if (!disponible(this) || m?.id !== id || m?.fase !== 'pendiente') return false;
      this.obra07.movida = true;
      return true;
    },
    informarObra07(id) {
      const m = this.misionObra07();
      if (!disponible(this) || !presente(this, 'isma') || m?.id !== id || m?.fase !== 'hecha') return false;
      this.obra07.informadas++;
      this.obra07.aceptada = this.obra07.movida = false;
      return true;
    },
    muebleMovidoObra07(id) {
      const i = misionesObra07.findIndex(m => m.id === id);
      return i >= 0 && (i < this.obra07.informadas || (i === this.obra07.informadas && this.obra07.movida));
    },
    estadoHerramientasObra07() {
      const { pedido, recibidas } = this.obra07;
      if (this.preparativosObra07()) return 'entregadas';
      if (recibidas) return 'recibidas';
      if (pedido) return 'pedido';
      return listo(this) ? 'disponibles' : 'bloqueadas';
    },
    proponerAmpliacionObra07() {
      if (!disponible(this) || !presente(this, 'isma') || !listo(this) || this.obra07.propuesta || this.preparativosObra07()) return false;
      this.obra07.propuesta = true;
      return true;
    },
    pedirHerramientasObra07() {
      if (!disponible(this) || this.estadoHerramientasObra07() !== 'disponibles' || this.dinero < precioHerramientas07) return false;
      this.dinero -= precioHerramientas07;
      this.obra07.pedido = this.dia + 1;
      return true;
    },
    recibirHerramientasObra07() {
      if (!this.obra07.pedido || this.dia < this.obra07.pedido) return false;
      this.obra07.pedido = 0;
      this.obra07.recibidas = this.dia;
      return true;
    },
    entregarHerramientasObra07() {
      if (!disponible(this) || !presente(this, 'isma') || !listo(this) || !this.obra07.propuesta || this.estadoHerramientasObra07() !== 'recibidas') return false;
      this.obra07.recibidas = 0;
      this.obra07.entregadas = this.dia;
      return true;
    },
    preparativosObra07() { return !!this.obra07.entregadas || this.capitulo063?.numero === 2 || !!this.capitulo063?.pacto; },
  };
}

export function opcionesIsmaObra07(s) {
  if (!s.obra07 || !presente(s, 'isma') || !disponible(s)) return [];
  const m = s.misionObra07();
  if (m?.fase === 'oferta') return [opcion(`Aceptar encargo: ${m.nombre}`, () => m.encargo,
    `aceptar:${m.id}`, () => s.aceptarObra07(m.id), { aviso: `${m.instruccion}. Acércate y pulsa E.` })];
  if (m?.fase === 'pendiente') return [opcion(`Recordar encargo: ${m.nombre}`, () => recordar(m),
    `recordar:${m.id}`, undefined, { aviso: `${m.instruccion}. Acércate y pulsa E.` })];
  if (m?.fase === 'hecha') return [opcion(`Informar a Isma: ${m.nombre}`, () => informar(s, m),
    `informar:${m.id}`, () => s.informarObra07(m.id))];
  if (!m && !s.obra07.propuesta && !s.preparativosObra07()) return [opcion('Hablar de ampliar la casa',
    () => ampliacionObra07, 'ampliacion', () => s.proponerAmpliacionObra07())];
  if (!m && s.estadoHerramientasObra07() === 'recibidas') return [opcion('Entregar las herramientas de construcción',
    () => entregaHerramientas07, 'herramientas', () => s.entregarHerramientasObra07())];
  return [];
}

// La función de confirmación pertenece a la escena: debe comprobar colisiones y mover el modelo real.
export function opcionesMuebleObra07(s, id, confirmar) {
  const m = s.misionObra07();
  return disponible(s) && m?.id === id && m?.fase === 'pendiente'
    ? [opcion(`Confirmar: ${m.instruccion}`, () => [], `mover:${id}`, confirmar, { salir: true })] : [];
}

export const centroSofa07 = Object.freeze([-5.23, 2.41]);
const plazasSofa = { juan: ['sofa', 'compartido'], maxim: ['calvo'], switchboy: ['centro', 'extremo'], isma: ['tercero'] };

// Desplazamientos absolutos desde la geometría original, incluso al cargar un guardado 0.6.2.
export function transformacionMuebleObra07(s, id, movido = s.muebleMovidoObra07(id)) {
  const n = s.novedades062;
  if (id === 'tele') {
    const rota = n?.tele && n.roturaOida;
    return [(rota ? .17 : 0) - (movido ? .03 : 0), rota ? .13 : 0, 0, 0];
  }
  if (id === 'silla') {
    const antigua = n?.movidos?.includes(2);
    const x = antigua ? -.14 : 0, z = antigua ? .13 : 0;
    const u = 2.62 - (2.53 + x), v = 4.654 - (5.392 + z);
    const factor = movido ? .03 / Math.hypot(u, v) : 0;
    return [x + u * factor, z + v * factor, 0, 0];
  }
  if (movido) {
    if (id === 'mesa') return [.02, 0, 0, 0];
    if (id === 'nevera') return [.04, 0, 0, 0];
    if (id === 'cuadro') return [0, 0, .01, 0];
    if (id === 'sofa') return [0, 0, 0, -Math.PI / 90];
  }
  return [0, 0, 0, 0];
}

export function transformarOcupanteObra07(s, id, pos, base, yaw) {
  const sofa = plazasSofa[id]?.includes(pos);
  if (!s.obra07 || (!sofa && !(pos === 'movil' && ['gabri', 'pablo'].includes(id)))) return { base, yaw };
  const [dx, dz, , giro] = transformacionMuebleObra07(s, sofa ? 'sofa' : 'silla');
  const [x, z] = moverPunto07(base[0], base[2], ...centroSofa07, dx, dz, giro);
  return { base: [x, base[1], z], yaw: yaw + giro };
}
