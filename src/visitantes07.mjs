export const llamadaAnonima07 = { id: 'Voz desconocida', text: '¿Hay alguien más contigo?', literal: true };
export const ecoJuan07 = { saludo: "What's up?", perdido: 'Mierda, tío, no sé dónde estoy' };
export const esVisitanteAnomalia07 = (id) => id === 'vigia' || id === 'mari' || id === 'plano' || id === 'hellmari';
export const paranaturalLibre07 = (s) =>
  !s.final &&
  !s.soloDescanso082?.() &&
  s.visita !== "hellmari" &&
  !s.escena &&
  !s.bloqueada?.() &&
  !s.persecucion?.activa &&
  !s.terror07?.muerte &&
  !s.terror07?.gabri &&
  !s.pendientes?.length &&
  !s.capitulo063?.desmayo &&
  !(s.visita && !esVisitanteAnomalia07(s.visita));

const avisos = [
  'No todos los cuadros representan recuerdos',
  'Si encuentras una habitación que no reconoces, no entres',
  'Las casas también pueden recordar',
  'He visto lugares que son más grandes por dentro',
  'No construyas demasiado rápido',
];
const positivo = (n) => (Number.isSafeInteger(n) && n > 0 ? n : 0);

export function extensionVisitantes07(raw) {
  const v = raw?.visitantes07;
  return {
    visitantes07: {
      vigiaDesde: positivo(v?.vigiaDesde),
      vigiaHasta: positivo(v?.vigiaHasta),
      vigiaVistas: [...new Set((Array.isArray(v?.vigiaVistas) ? v.vigiaVistas : []).filter(positivo))],
      vigiaConversaciones: Math.min(1 + avisos.length, positivo(v?.vigiaConversaciones)),
      planoDia: positivo(v?.planoDia),
      planoCerrado: positivo(v?.planoCerrado),
      planoRecibido: positivo(v?.planoRecibido),
    },
    prepararMari07() {
      const v = this.visitantes07;
      if (this.noche !== true || this.dia !== 5 || this.hellmari081?.primerDia === 5) return false;
      if (['vigia', 'mari'].includes(this.visita) || this.pendientes?.some(id => ['vigia', 'mari'].includes(id))) return false;
      this.pendientes ??= [];
      this.pendientes.push('vigia');
      this.atendida = false;
      return true;
    },
    ofrecerVisitante07() {
      const v = this.visitantes07;
      if (
        !this.noche ||
        this.visita ||
        this.pendientes?.length ||
        (this.pendientePuerta082?.() ? (this.final || this.escena || this.persecucion?.activa || this.terror07?.muerte || this.terror07?.gabri || this.capitulo063?.desmayo) : !paranaturalLibre07(this)) ||
        this.tiempo < Math.max(this.siguiente ?? 0, 4)
      )
        return null;
      const mari =
        this.dia === 5 &&
        this.hellmari081?.primerDia !== 5 &&
        !v.vigiaVistas.includes(this.dia);
      const plano =
        !v.planoCerrado && v.planoDia !== this.dia && new Set(this.anomalias07?.descubiertas ?? []).size >= 3;
      const oscuro = this.pendientePuerta082?.() === true;
      const id = oscuro ? 'hellmari' : mari ? 'vigia' : plano ? 'plano' : null;
      if (!id) return null;
      if (mari) v.vigiaVistas.push(this.dia);
      else if (id === "plano") v.planoDia = this.dia;
      this.visita = id;
      if (this.estados) this.estados[id] = 'visitante';
      this.atendida = false;
      return id;
    },
    recibirPlano07() {
      const v = this.visitantes07;
      if (this.visita !== 'plano' || v.planoRecibido) return false;
      v.planoRecibido = this.dia;
      if (this.objetos) this.objetos.plano = 'yo';
      return true;
    },
    resolverVisitante07() {
      const id = this.visita;
      if (!esVisitanteAnomalia07(id)) return false;
      const v = this.visitantes07;
      if (id === 'hellmari') {
        if (!this.resolverPuerta082?.()) return false;
      } else if (id === 'vigia' || id === 'mari') {
        v.vigiaConversaciones++;
        v.vigiaDesde = v.vigiaHasta = 0;
        this.habilitarHellmari081?.();
      } else v.planoCerrado = this.dia;
      if (this.estados) this.estados[id] = 'ausente';
      this.visita = null;
      this.atendida = !this.pendientes?.length;
      this.siguiente = this.tiempo + 3.2;
      return true;
    },
  };
}

const linea = (id, text) => ({ id, text, literal: true });
const opcion = (q, id, textos, k) => [q, () => textos.map((t) => linea(id, t)), k];
export function escenaVisitante07(s, id) {
  if (!esVisitanteAnomalia07(id) || s.visita !== id) return null;
  const irse = ['Irse', () => [], null, { salir: true, fin: () => s.resolverVisitante07() }];
  const base = { id, porche: true, exclusivo: true };
  if (id === 'plano')
    return {
      ...base,
      inicio: [
        linea(id, 'Buenas noches'),
        linea(id, 'Creo que esto te pertenece'),
        linea('protagonista', '¿Qué es?'),
        linea(id, 'El plano de tu casa'),
        linea('protagonista', 'Mi casa no tiene dos plantas'),
        linea(id, 'Todavía no'),
        linea(
          'relato',
          'Reconoces la cabaña en el papel, pero una escalera conduce hacia una segunda planta. Pulsa P al salir para ver el plano.',
        ),
        linea('protagonista', '¿Quién ha dibujado esto?'),
        linea(id, 'No lo sé'),
        linea(id, 'Pero llevo mucho tiempo esperando a entregártelo'),
      ],
      onInicio: () => s.recibirPlano07(),
      opciones: [irse],
    };
  const visitas = s.dia !== 5 && s.visitantes07.vigiaConversaciones;
  if (id === 'vigia' || id === 'mari') {
    // Mari normal: agradable, asustada y todavía no quiere entrar en la casa.
    const lineas = visitas
      ? [
          linea(id, 'Hola... ¿Todo bien?'),
          linea(id, 'Sigo por aquí cerca. Todavía no me atrevo a entrar.'),
        ]
      : [
          linea(id, 'Hola... Perdona. ¿Puedo preguntarte una cosa?'),
          linea('protagonista', 'Claro.'),
          linea(id, '¿Hay alguna gasolinera o algún pueblo cerca? Llevo un rato caminando y no encuentro nada.'),
          linea('protagonista', 'No hay mucho por aquí. ¿Estás bien? ¿Quieres entrar?'),
          linea(id, 'No, gracias... Todavía no. Prefiero no entrar.'),
          linea(id, 'Solo quería saber si había alguien cerca. Me da un poco de miedo estar sola por el bosque.'),
          linea('protagonista', '¿Seguro que no quieres que llame a alguien?'),
          linea(id, 'No hace falta. Gracias de verdad. Me quedaré por aquí cerca, por si acaso.'),
        ];
    const marcar = (arr) => arr.map((l) => ({ ...l, sinVoz: true }));
    const escenaMari = {
      ...base,
      inicio: marcar(lineas),
      opciones: [
        ...(visitas
          ? []
          : [
              opcion(
                '¿De verdad no quieres pasar?',
                id,
                ['No... todavía no. Gracias.'],
                'mariEntrar',
              ),
              opcion(
                '¿Cómo te llamas?',
                id,
                ['Mari.'],
                'mariNombre',
              ),
              opcion(
                '¿Necesitas ayuda?',
                id,
                ['No hace falta. Gracias de verdad.'],
                'mariAyuda',
              ),
            ]),
        irse,
      ],
    };
    escenaMari.opciones = escenaMari.opciones.map((o) => {
      const textos = o[1];
      return [o[0], () => marcar(textos()), o[2], o[3]];
    });
    return escenaMari;
  }
  return {
    ...base,
    inicio: [
      linea(id, 'Buenas noches'),
    ],
    opciones: [irse],
  };
}

const reacciones = {
  pablo: [
    ['AP02', '¿Qué ha pasado con tus libros?', ['Es una pérdida considerable de patrimonio cultural.']],
  ],
  gabri: [['AP02', 'La estantería está vacía', ['Igual los libros han conseguido trabajo y se han ido.']]],
  isma: [
    [
      'AP03',
      'La televisión estaba del revés',
      ['Buah, rey, yo te dije que deberíamos cambiarla de sitio. Pero tampoco así.'],
    ],
    [
      'AP06',
      '¿Has movido la silla?',
      [
        'Yo no he sido. Pero, medido desde el pasillo, ahora deja un paso bastante más limpio. Buah, casi dan ganas de dejarla así.',
      ],
    ],
  ],
  juan: [
    [
      'AN07',
      'Anoche oí tu voz en un cuarto vacío',
      ['No he dicho eso, tío. Si quería algo de ti, ya habría ido a buscarte.'],
    ],
  ],
};
export function reaccionesAnomalia07(s, id) {
  if (!s.apto?.(id)) return [];
  const o = [];
  if (id === 'isma' && s.visitantes07?.planoRecibido)
    o.push(
      opcion(
        'Enseñarle el plano',
        id,
        ['Buah, rey.', 'Casualmente estaba pensando en hacer unas escaleras aquí.', 'Qué curioso.'],
        'planoIsma07',
      ),
    );
  for (const [k, q, palabras] of reacciones[id] ?? [])
    if (s.anomalias07.descubiertas.includes(k)) o.push(opcion(q, id, palabras, `reaccion07:${id}:${k}`));
  return o;
}

export function reaccionFotoVisitante07(id) {
  if (id === 'vigia' || id === 'mari') return [linea('relato', 'El destello ilumina la puerta. Mari parpadea y sonríe con timidez.')];
  if (id === 'plano') return [linea(id, 'Perdona, ¿querías fotografiar el plano?')];
  return null;
}

// Siluetas originales, dibujadas a mano sobre un lienzo transparente.
export function pintarFigura07(g, ancho, alto, id) {
  const humano = id === 'plano',
    espectro = id === 'espectro';
  g.save();
  g.scale(ancho / 200, alto / 360);
  function forma(color, puntos) {
    g.fillStyle = color;
    g.beginPath();
    for (let i = 0; i < puntos.length; i++) {
      const p = puntos[i];
      if (!i) g.moveTo(...p);
      else if (p.length === 4) g.quadraticCurveTo(...p);
      else g.lineTo(...p);
    }
    g.closePath();
    g.fill();
  }
  const oscuro = humano ? '#1b2320' : espectro ? '#111317da' : '#0e1219';
  const centro = g.createLinearGradient(36, 90, 163, 300);
  centro.addColorStop(0, humano ? '#6d6c57' : espectro ? '#374553b0' : '#43505a');
  centro.addColorStop(0.52, humano ? '#373e33' : '#202734');
  centro.addColorStop(1, oscuro);
  forma(oscuro, [
    [51, 210],
    [71, 353],
    [95, 353],
    [103, 253],
    [111, 352],
    [138, 352],
    [154, 198],
  ]);
  forma(centro, [
    [83, 81],
    [63, 92],
    [43, 116, 36, 148],
    [15, 249],
    [34, 261],
    [51, 207],
    [45, 289],
    [91, 302],
    [130, 285, 163, 299],
    [151, 221],
    [177, 262],
    [190, 246],
    [158, 127, 144, 107],
    [115, 90],
  ]);
  if (humano) {
    forma('#968f70', [
      [86, 86],
      [113, 86],
      [122, 108],
      [105, 153],
      [91, 126],
    ]);
    forma('#202626', [
      [96, 105],
      [107, 104],
      [112, 122],
      [104, 149],
      [98, 138],
    ]);
    forma('#928371', [
      [68, 42],
      [86, 18, 119, 24],
      [134, 32, 132, 63],
      [123, 85],
      [107, 93],
      [87, 86],
      [74, 71],
    ]);
    forma('#2f2c2a', [
      [66, 54],
      [66, 29, 79, 20],
      [111, 10, 128, 22],
      [143, 38],
      [127, 42],
      [121, 33],
      [104, 42],
      [80, 40],
      [74, 58],
    ]);
    forma('#574739', [
      [106, 47],
      [114, 64],
      [105, 66],
      [102, 61],
    ]);
    forma('#4a3a34', [
      [93, 73],
      [114, 73],
      [110, 76],
      [94, 76],
    ]);
    for (const x of [88, 115]) {
      g.fillStyle = '#363431';
      g.fillRect(x, 48, 9, 3);
    }
    g.save();
    g.translate(77, 165);
    g.rotate(-0.25);
    g.fillStyle = '#c9ba97';
    g.fillRect(0, 0, 66, 79);
    g.strokeStyle = '#4f686a';
    g.lineWidth = 2;
    g.strokeRect(7, 9, 49, 53);
    g.strokeRect(35, 21, 21, 22);
    g.strokeRect(12, 39, 23, 23);
    for (let i = 0; i < 6; i++) g.strokeRect(15, 17 + 3 * i, 16, 1);
    g.restore();
    forma('#9a836b', [
      [56, 197],
      [72, 194],
      [101, 200],
      [97, 208],
      [77, 207],
      [64, 221],
      [53, 217],
    ]);
  } else {
    forma(oscuro, [
      [58, 79],
      [57, 46, 74, 20],
      [90, 4, 112, 11],
      [140, 34, 142, 58],
      [139, 95],
      [148, 132],
      [121, 106],
      [80, 108],
      [50, 132],
    ]);
    const cara = g.createLinearGradient(68, 0, 126, 67);
    cara.addColorStop(0, espectro ? '#4b5a6994' : '#65787e');
    cara.addColorStop(1, '#20262b');
    forma(cara, [
      [85, 34],
      [121, 36],
      [129, 65],
      [117, 91],
      [104, 96],
      [81, 79],
      [72, 55],
    ]);
    forma('#100f18', [
      [75, 55],
      [89, 51],
      [97, 56],
      [88, 62],
      [76, 60],
    ]);
    forma('#100f18', [
      [110, 55],
      [123, 51],
      [129, 54],
      [122, 61],
      [112, 62],
    ]);
    for (const [x, y] of [
      [87, 56],
      [119, 56],
    ]) {
      g.fillStyle = '#b7c9c4';
      g.fillRect(x, y, 3, 2);
    }
    forma('#191d23', [
      [98, 78],
      [111, 78],
      [109, 81],
      [96, 82],
    ]);
    forma('#66777d65', [
      [70, 98],
      [87, 115],
      [107, 134],
      [132, 108],
      [116, 140],
      [106, 150],
      [81, 122],
    ]);
  }
  g.restore();
}

const retratos = new Map();
export function retratoVisitante07(id) {
  if (!esVisitanteAnomalia07(id)) return null;
  if (id !== "plano" && globalThis.window?.recortes?.mari081) return window.recortes.mari081;
  if (retratos.has(id)) return retratos.get(id);
  const c = document.createElement('canvas');
  c.width = c.height = 720;
  const g = c.getContext('2d');
  const fondo = g.createRadialGradient(364, 288, 70, 371, 379, 455);
  fondo.addColorStop(0, '#4f5760');
  fondo.addColorStop(0.65, '#242e36');
  fondo.addColorStop(1, '#090d12');
  g.fillStyle = fondo;
  g.fillRect(0, 0, 720, 720);
  for (let i = 0; i < 43; i++) {
    let x = 360 + Math.sin(i * 45.7) * 389;
    g.fillStyle = i % 2 ? '#0e181c70' : '#1a1e2b90';
    g.beginPath();
    g.moveTo(x, 683);
    g.lineTo(x + Math.sin(i) * 28, 0);
    g.lineTo(x + Math.sin(i) * 28 + 12, 0);
    g.lineTo(x + 32, 683);
    g.fill();
  }
  g.save();
  g.translate(90, 20);
  pintarFigura07(g, 540, 958, id);
  g.restore();
  const borde = g.createRadialGradient(360, 348, 220, 360, 370, 475);
  borde.addColorStop(0, '#080d1200');
  borde.addColorStop(1, '#05060a');
  g.fillStyle = borde;
  g.fillRect(0, 0, 720, 720);
  const url = c.toDataURL();
  retratos.set(id, url);
  return url;
}

let imagenPlano;
export function dibujoPlano07() {
  if (imagenPlano) return imagenPlano;
  const c = document.createElement('canvas');
  c.width = 680;
  c.height = 460;
  const g = c.getContext('2d');
  g.fillStyle = '#172831';
  g.fillRect(0, 0, 680, 460);
  g.strokeStyle = '#30505a';
  g.lineWidth = 1;
  for (let x = 0; x < 680; x += 16) {
    g.beginPath();
    g.moveTo(x, 0);
    g.lineTo(x, 460);
    g.stroke();
  }
  for (let y = 0; y < 460; y += 16) {
    g.beginPath();
    g.moveTo(0, y);
    g.lineTo(680, y);
    g.stroke();
  }
  g.strokeStyle = '#c5d6cd';
  g.lineWidth = 4;
  g.strokeRect(55, 88, 275, 300);
  for (const [x, y, w, h] of [
    [55, 88, 108, 116],
    [225, 88, 105, 98],
    [225, 186, 105, 69],
    [225, 255, 105, 133],
    [279, 255, 51, 44],
    [55, 204, 108, 184],
  ])
    g.strokeRect(x, y, w, h);
  g.setLineDash([6, 5]);
  g.strokeRect(418, 121, 206, 225);
  g.setLineDash([]);
  g.strokeStyle = '#d9af72';
  g.lineWidth = 2;
  for (let i = 0; i < 9; i++) g.strokeRect(202, 180 + i * 7, 17, 7);
  g.beginPath();
  g.moveTo(210, 179);
  g.lineTo(210, 158);
  g.lineTo(401, 158);
  g.lineTo(387, 149);
  g.moveTo(401, 158);
  g.lineTo(387, 167);
  g.stroke();
  g.fillStyle = '#dcdccc';
  g.font = '17px monospace';
  g.fillText('CABAÑA / PLANTA BAJA', 55, 62);
  g.fillText('PLANTA SEGUNDA', 420, 99);
  g.fillText('ESCALERA', 218, 146);
  g.fillText('LÍMITE SIN VERIFICAR', 415, 377);
  imagenPlano = c.toDataURL();
  return imagenPlano;
}
// Mismas líneas que recibe charla; excluye los rótulos sin locución.
export function vocesParanormales07() {
  const s = {
    visita: 'vigia',
    visitantes07: { vigiaConversaciones: 0, planoRecibido: 1 },
    apto: () => true,
    anomalias07: {
      descubiertas: Object.values(reacciones)
        .flat()
        .map((r) => r[0]),
    },
  };
  const lineas = [llamadaAnonima07, ...Object.values(ecoJuan07).map((t) => linea('juan', t))];
  for (const id of ['vigia', 'plano']) {
    s.visita = id;
    const p = escenaVisitante07(s, id);
    lineas.push(...p.inicio, ...p.opciones.flatMap((o) => o[1]()));
  }
  lineas.push(...avisos.map((t) => linea('vigia', t)));
  for (const id of Object.keys(reacciones))
    for (const o of reaccionesAnomalia07(s, id)) lineas.push(...o[1]());
  return [
    ...new Map(
      lineas.filter((l) => l.id !== 'relato' && !l.sinVoz).map(({ id, text }) => [id + '|' + text, { id, text }]),
    ).values(),
  ];
}
