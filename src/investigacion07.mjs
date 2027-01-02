import { colmilloPablo07, aislamientoPablo07, vecinosPablo07, camaraPablo07, notasPablo07, calibracionPablo07, retratosPablo07, conversacionesPablo07 } from './dialogosPablo07.mjs';

const diaValido = (n) => Number.isSafeInteger(n) && n > 0 ? n : 0;
const pregunta = (titulo, lineas, key, meta) => [titulo, () => lineas, key, meta];
const faltante = (s) => ['muerto', 'secuestrado', 'ausente', 'expulsado'].includes(s.estados?.pablo);

// Decorar el plan de una visita normal, no sustituir escenas obligatorias.
export function planInvestigacionPablo07(s, id, porche, plan) {
  if (!plan || plan.exclusivo || porche || !s.apto(id) || !s.investigacion07) return plan;
  const p = s.investigacion07;
  const opciones = [...plan.opciones];
  let nuevo = plan;
  if (id === 'pablo' && p.colmilloDia) {
    const dia = s.diaAislamientoPablo07();
    const key = `pablo07:aislamiento:${p.analisisDia}:${dia}`;
    if (dia && !s.vistos[key]) nuevo = {
      ...plan,
      inicio: plan.evento || plan.previo
        ? [plan.inicio ?? [], aislamientoPablo07[dia - 1]].flat()
        : [aislamientoPablo07[dia - 1], plan.inicio ?? []].flat(),
      onInicio() {
        plan.onInicio?.();
        s.vistos[key] = true;
      },
    };
    const compartir = p.analisisDia && s.naturaleza?.pablo === 'humano';
    opciones.push(pregunta('¿Qué has descubierto sobre el colmillo?',
      compartir ? colmilloPablo07.informe : colmilloPablo07.reservado, 'pablo07:colmillo',
      { importante: !!compartir && !p.informeConocido, fin: compartir ? () => { p.informeConocido = true; } : undefined }));
    if (compartir && p.informeConocido) {
      const requiere = {
        PC07: s.visitantes07?.vigiaConversaciones || s.evidenciasFoto07().includes('vigia'),
        PC12: s.seis.doble === 'confrontado', PC13: s.seis.ritual, PC14: s.apto('maxim'),
      };
      const tema = Object.keys(conversacionesPablo07).find(k => !s.vistos[k] && (!(k in requiere) || requiere[k]));
      if (tema) opciones.push(pregunta('¿Alguna otra observación sobre la investigación?', conversacionesPablo07[tema], tema));
    }
    if (compartir && s.tieneCamara07()) {
      const retratos = new Set(s.fotos07().filter(f => f.clara).map(f => f.id));
      for (const [persona, nombre] of Object.entries({juan: 'Juan', maxim: 'Maxim', gabri: 'Gabri', switchboy: 'Switchboy', isma: 'Isma', vigia: 'Mari'})) {
        if (!retratos.has(persona)) continue;
        const variante = s.naturaleza[persona] === 'impostor' ? persona + 'Impostor' : persona;
        opciones.push(pregunta('Mostrar la fotografía de ' + nombre, retratosPablo07[variante], 'pablo07:foto:' + persona));
      }
    }
    if (s.puedeCalibrarCamara07('pablo')) opciones.push(pregunta('Entregar tres evidencias y modificar la cámara',
      calibracionPablo07, 'pablo07:calibrar', { importante: true, fin: () => s.calibrarCamara07('pablo') }));
    if (s.puedeRecibirCamaraPablo07()) opciones.push(pregunta('¿Cómo conseguimos más evidencias?',
      camaraPablo07, 'pablo07:camara', { importante: true, fin: () => s.recibirCamaraPablo07() }));
  } else if (Object.hasOwn(vecinosPablo07, id) && s.pabloAislado07()) {
    opciones.push(pregunta('¿Qué hace Pablo encerrado?', vecinosPablo07[id], `pablo07:vecino:${id}`));
  }
  return opciones.length !== plan.opciones.length ? { ...nuevo, opciones } : nuevo;
}

// Los adaptadores de E/Enter muestran las líneas y llaman a confirmar al terminar.
export function accionNotasPablo07(s) {
  if (!s.notasPabloDisponibles07()) return null;
  const completo = Boolean(s.investigacion07.analisisDia);
  return {
    titulo: completo ? 'INFORME SOBRE EL COLMILLO' : 'NOTAS DE INVESTIGACIÓN',
    lineas: completo
      ? [...notasPablo07.informe, ...notasPablo07.instrucciones, ...notasPablo07.resumen]
      : [...notasPablo07.pendientes, ...notasPablo07.instrucciones],
    confirmar: () => s.recogerNotasPablo07(),
  };
}

export function accionInformeEscritorio07(s) {
  if (!s.puedeAnalizarColmillo07()) return null;
  return {
    titulo: 'INFORME SOBRE EL COLMILLO',
    lineas: notasPablo07.informe,
    confirmar: () => s.analizarColmillo07(),
  };
}

// Se incorpora por spread al estado de partida. Solo investigacion07 se serializa.
export function extensionInvestigacion07(raw) {
  const previo = raw?.investigacion07;
  return {
    investigacion07: {
      colmilloDia: diaValido(previo?.colmilloDia),
      analisisDia: diaValido(previo?.analisisDia),
      informeConocido: previo?.informeConocido === true,
      notas: previo?.notas === true,
      camara: ['basica', 'modificada'].includes(previo?.camara) ? previo.camara : null,
      fotos: Array.isArray(previo?.fotos) ? previo.fotos.filter(f => f && typeof f.id === 'string').map(f => {
        const foto = {...f};
        // Conserva los hallazgos de guardados anteriores sin redibujar el arte retirado.
        if (['AN01', 'AP07'].includes(f.id) || (f.id === 'vigia' && raw?.hellmari081?.primerDia !== 5)) delete foto.imagen;
        return foto;
      }) : [],
    },
    informeConocido07() {
      return this.investigacion07.informeConocido;
    },
    conclusionesPablo07() {
      return this.informeConocido07();
    },
    tieneCamara07() {
      return this.investigacion07.camara !== null;
    },
    fotos07() { return this.investigacion07.fotos; },
    evidenciasFoto07() { return [...new Set(this.fotos07().map(f => f.evidencia).filter(Boolean))]; },
    camaraCalibrada07() { return this.investigacion07.camara === 'modificada'; },
    puedeCalibrarCamara07(via) {
      if (this.investigacion07.camara !== 'basica' || this.evidenciasFoto07().length < 3) return false;
      if (via === 'escritorio') return this.investigacion07.notas && this.informeConocido07();
      return via === 'pablo' && this.apto('pablo') && this.naturaleza.pablo === 'humano' && !this.pabloAislado07();
    },
    calibrarCamara07(via) {
      if (!this.puedeCalibrarCamara07(via)) return false;
      this.investigacion07.camara = 'modificada';
      return true;
    },
    fotografiar07({tipo, id, clara = false} = {}, imagen = '') {
      if (!this.tieneCamara07() || !id) return null;
      let evidencia = null, resultado = null;
      if (tipo === 'hellmari') {
        if (id !== 'vigia' || !this.hellmariVisible081?.()) return null;
        if (clara) evidencia = 'vigia';
      } else if (tipo === 'anomalia') {
        if (!/^(AP|AN)0[1-7]$/.test(id) || !this.anomaliasActivas07().some(a => a.key === id)) return null;
        if (clara) evidencia = id;
      } else if (tipo === 'cuadro') {
        if (id !== 'cuadroYorick' || !this.noche || this.estados.astolfo !== 'muerto') return null;
        if (clara) evidencia = id;
      } else {
        if (tipo === 'visitante' ? id !== this.visita : tipo !== 'residente' || !this.apto(id)) return null;
        const especial = ['vigia', 'mari', 'plano', 'hombrePlano', 'yorick', 'gojo', 'monoco'].includes(id);
        if (clara && especial) evidencia = id === 'hombrePlano' ? 'plano' : id;
        if (clara && this.camaraCalibrada07()) resultado = especial ? 'especial' :
          id === 'doble' ? 'impostor' : this.naturaleza[id] ?? 'humano';
      }
      const nueva = !!evidencia && !this.evidenciasFoto07().includes(evidencia);
      const foto = {tipo, id, clara, evidencia, resultado, dia: this.dia, noche: this.noche};
      const fotos = this.fotos07();
      // Reservar espacio también para la copia de inicio de día de localStorage.
      if (/^data:image\/(jpeg|webp);base64,/.test(imagen) && imagen.length <= 24000) {
        foto.imagen = imagen;
        let bytes = imagen.length;
        for (let i = fotos.length - 1; i >= 0; i--) {
          const anterior = fotos[i];
          if (anterior.imagen && (bytes += anterior.imagen.length) > 700000) delete anterior.imagen;
        }
      }
      fotos.push(foto);
      return {foto, nueva};
    },
    puedeRecibirCamaraPablo07() {
      const p = this.investigacion07;
      return Boolean(this.naturaleza?.pablo === 'humano' && this.apto('pablo') &&
        p.analisisDia && this.dia >= p.analisisDia + 3 && !this.tieneCamara07());
    },
    recibirCamaraPablo07() {
      if (!this.puedeRecibirCamaraPablo07()) return false;
      this.investigacion07.camara = 'basica';
      return true;
    },
    notasPabloDisponibles07() {
      return faltante(this) && !this.investigacion07.notas;
    },
    recogerNotasPablo07() {
      if (!this.notasPabloDisponibles07()) return false;
      const p = this.investigacion07;
      p.notas = true;
      p.camara ??= 'basica';
      if (p.analisisDia) p.informeConocido = true;
      else if (this.objetos?.colmillo === 'pablo') this.objetos.colmillo = 'yo';
      return true;
    },
    puedeAnalizarColmillo07() {
      const p = this.investigacion07;
      return p.notas && !p.informeConocido && this.objetos?.colmillo === 'yo';
    },
    analizarColmillo07() {
      if (!this.puedeAnalizarColmillo07()) return false;
      this.investigacion07.informeConocido = true;
      return true;
    },
    // Desde entregar('colmillo'), justo después del cambio de propietario.
    registrarColmillo07() {
      if (this.objetos?.colmillo !== 'pablo' || !this.apto('pablo') || this.investigacion07.colmilloDia)
        return false;
      this.investigacion07.colmilloDia = this.dia;
      return true;
    },
    // En el arranque y al avanzar el día, tras actualizar estados y antes de rutinas/poses.
    amanecerInvestigacion07() {
      const p = this.investigacion07;
      if (this.objetos?.colmillo === 'pablo' && !p.colmilloDia) this.registrarColmillo07();
      if (this.objetos?.colmillo === 'pablo' && p.colmilloDia && !p.analisisDia && this.dia >= p.colmilloDia + 2 && this.apto('pablo'))
        p.analisisDia = this.dia;
    },
    diaAislamientoPablo07() {
      const {analisisDia} = this.investigacion07;
      const dia = this.dia - analisisDia + 1;
      return analisisDia && dia >= 1 && dia <= 3 && this.apto('pablo') ? dia : 0;
    },
    pabloAislado07() {
      return this.diaAislamientoPablo07() !== 0;
    },
    pabloPuedeAcechar07() {
      const {colmilloDia, analisisDia} = this.investigacion07;
      return Boolean(this.naturaleza?.pablo === 'impostor' && this.apto('pablo') &&
        colmilloDia && analisisDia && this.dia >= analisisDia + 3);
    },
  };
}

export function accionCalibrarEscritorio07(s) {
  if (!s.puedeCalibrarCamara07('escritorio')) return null;
  return {
    titulo: 'CALIBRAR LA CÁMARA',
    lineas: [{id: 'nota', text: 'Patrones cotejados. Cámara modificada. Haz una fotografía nítida para identificar al sujeto.'}],
    confirmar: () => s.calibrarCamara07('escritorio'),
  };
}
