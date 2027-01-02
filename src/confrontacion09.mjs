export function extensionConfrontacion09(s) {
  const previo = s?.confrontacion09;
  return {
    confrontacion09: Object.fromEntries(Object.entries(previo ?? {})
      .filter(([, dia]) => Number.isSafeInteger(dia) && dia > 0)),
    registrarHuida09(a) {
      if (!this.noche || this.final || !a || a.debug || a.fase !== 'seguir' ||
          this.naturaleza[a.id] !== 'impostor' || !this.apto(a.id)) return false;
      this.confrontacion09[a.id] = this.dia;
      return true;
    },
    confrontacionPendiente09(id) {
      const dia = this.confrontacion09[id];
      return !this.noche && !this.final && dia < this.dia &&
        this.naturaleza[id] === 'impostor' && this.apto(id) ? dia : 0;
    },
    resolverConfrontacion09(id, dia, decision) {
      if (!dia || this.confrontacionPendiente09(id) !== dia ||
          !['confiar', 'matar', 'expulsar'].includes(decision)) return false;
      delete this.confrontacion09[id];
      if (decision === 'matar') this.muerte(id, 'jugador');
      if (decision === 'expulsar') this.retirar(id, 'expulsado');
      return true;
    },
  };
}

const linea = (id, text) => ({ id, text, literal: true, sinVoz: true });

export function planConfrontacion09(s, id, fuera = false) {
  const dia = !fuera && s.confrontacionPendiente09?.(id);
  if (!dia) return null;
  const cuando = dia === s.dia - 1 ? 'Anoche' : 'La otra noche';
  const opcion = (etiqueta, decision, replica) => [
    etiqueta, () => replica, `confrontacion09:${id}:${dia}:${decision}`, {
      salir: true,
      fin: () => s.resolverConfrontacion09(id, dia, decision),
    },
  ];
  return {
    id, porche: false, exclusivo: true, ocultarPrecioBase: true,
    inicio: [
      linea('protagonista', `${cuando} me perseguiste. Tuve que esconderme para que no me encontraras.`),
      linea(id, '¿Yo? ¿Cuándo? Estaba durmiendo.'),
      linea('relato', 'Mira hacia la puerta y se encoge de hombros. La sonrisa le sale tarde.'),
      linea(id, 'A lo mejor oíste mis pasos cuando fui a por agua.'),
      linea('protagonista', 'Acabas de decir que estabas durmiendo.'),
      linea(id, '¿He dicho eso? Bueno. Da igual, ¿no?'),
    ],
    opciones: [
      opcion('Ignorar y confiar', 'confiar', [linea('protagonista', 'Voy a dejarlo pasar. De momento confío en ti.')]),
      opcion('Matar', 'matar', [linea('relato', 'La sonrisa se le borra cuando das un paso hacia delante.')]),
      opcion('Expulsar', 'expulsar', [linea('protagonista', 'Recoge tus cosas. No puedes quedarte en la casa.')]),
    ],
  };
}
