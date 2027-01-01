const lineas = (id, ...frases) => frases.map(text => ({id, text}));
const G = (...frases) => lineas('gabri', ...frases);
const Yo = (...frases) => lineas('protagonista', ...frases);

export const gabriAtasco07 = [
  ...G('Jefe'),
  ...Yo('¿Qué coño haces despierto?'),
  ...G('Tenemos un problema'),
  ...Yo('¿Qué problema?'),
  ...G('He atascado el baño'),
  ...Yo('¿Qué?'),
  ...G('Que he atascado el puto baño', 'No sé cómo desatascarlo', 'He intentado arreglarlo', 'Creo que ahora está peor'),
  ...Yo('¿Y por eso me estabas persiguiendo?'),
  ...G('Sí, jefe', 'Era bastante urgente'),
];

export const olorBano07 = 'El baño huele considerablemente mal';
export const reaccionesBano07 = {
  juan: 'Joder, ¿quién se ha muerto ahí dentro?',
  maxim: 'Esta casa acaba de alcanzar un nuevo nivel de decadencia',
  isma: 'Buah, rey, habría que echarle un vistazo a eso',
  pablo: 'La higiene y el saneamiento han desempeñado un papel fundamental en el desarrollo de las civilizaciones',
  switchboy: 'Nah, tío. Yo no entro ahí',
};
export const repararBanoIsma07 = [
  ...Yo('¿Puedes desatascar el baño?'),
  ...lineas('isma', reaccionesBano07.isma, 'Ya está, rey. Por ahora yo dejaría la ventana abierta'),
];

export function opcionBano07(s,id) {
  if (!s.bano07?.() || !s.apto(id) || !Object.hasOwn(reaccionesBano07,id)) return null;
  if (id==='isma') return ['¿Puedes desatascar el baño?',()=>repararBanoIsma07,'bano07',
    {importante:true,fin:()=>s.repararBano07()}];
  return ['¿Has entrado en el baño?',()=>lineas(id,reaccionesBano07[id]),`bano07:${id}:${s.terror07.banoDesde}`];
}

const diaValido = n => Number.isSafeInteger(n) && n > 0;
const puntoValido = a => Number.isFinite(a?.x) && Number.isFinite(a?.z);

export function extensionTerror07(raw) {
  const t = raw?.terror07;
  const bano = t?.banoDesde ?? raw?.capitulo063?.atasco;
  const gabri = t?.gabri;
  const muerte = t?.muerte;
  return {
    terror07: {
      banoDesde: diaValido(bano) ? bano : 0,
      banoHasta: diaValido(t?.banoHasta) ? t.banoHasta : 0,
      jugador: Array.isArray(t?.jugador) && t.jugador.length===2 && t.jugador.every(Number.isFinite) ? [...t.jugador] : null,
      gabri: gabri?.dia === raw?.dia && puntoValido(gabri) && diaValido(gabri.dia) ? {...gabri} : null,
      muerte: muerte && muerte.dia === raw?.dia && Object.hasOwn(desenlaces07, muerte.clave) ? {...muerte} : null,
    },
    avisarGabri07(x, z) {
      if (!this.noche || this.final || !this.apto('gabri') || this.terror07.gabri || !puntoValido({x,z})) return false;
      this.terror07.gabri = {dia:this.dia, x, z};
      if (!this.bano07()) this.terror07.banoDesde = this.dia + 1;
      this.terror07.banoHasta = this.dia + 2;
      return true;
    },
    finGabri07() {
      if (!this.terror07.gabri) return false;
      this.terror07.gabri = null;
      this.terror07.jugador = null;
      return true;
    },
    bano07() {
      const {banoDesde} = this.terror07;
      return banoDesde > 0 && this.dia >= banoDesde && this.dia <= (this.terror07.banoHasta || banoDesde+1);
    },
    repararBano07() {
      if (!this.bano07() || !this.apto('isma')) return false;
      this.terror07.banoDesde = this.terror07.banoHasta = 0;
      if (this.capitulo063) this.capitulo063.atasco=0;
      return true;
    },
  };
}

// Los tiempos son segundos de escena, no dependen de pulsaciones ni de que el audio esté disponible.
function guion(id, duracion, accion, fundido, titulo, detalle, dialogo, efectos, persecucion) {
  return {
    id, duracion, accion, fundido, titulo:`GAME OVER — ${titulo}`, detalle,
    pistas: persecucion === undefined
      ? [[id==='pablo' ? 13 : 0, `muerte07-${id}`]]
      : [[persecucion,'persecucion07'],[fundido,`muerte07-${id}`]],
    efectos,
    lineas:dialogo.map(([t, personaje, text])=>({t,id:personaje==='yo' ? 'protagonista' : id,text})),
  };
}
export const guionesMuerte07 = {
  'astolfo-ultimatum': guion('astolfo',25.8,17.4,23.1,'ELEGISTE A LA PERSONA EQUIVOCADA',
    'Volviste a casa. Astolfo seguía allí.',[
      [2.4,'yo','¿Astolfo?'], [3.45,'yo','Oye, ¿está todo bien?'],
      [5,'él','¡Sí!'], [5.78,'él','¡Todo está perfectamente!'],
      [7.23,'él','Aunque has hecho algo bastante malo'], [9.44,'yo','¿A qué te refieres?'],
      [10.86,'él','Has elegido a la persona equivocada'],
      [14.2,'él','Pero no pasa nada'], [15.55,'él','Ahora podemos estar juntos'],
    ],[[.44,'puerta07'],[17.45,'pasos07'],[18.84,'crujido07'],[20.36,'pasos07'],[23.18,'impacto07']],17.35),
  'astolfo-noche': guion('astolfo',18.8,9.1,16.3,'NO DEBERÍAS HABER SALIDO DE TU HABITACIÓN',
    'La última puerta del pasillo nunca llegó a cerrarse.',[
      [1,'él','¡Te encontré!'], [2.18,'yo','¿Qué haces despierto?'], [3.68,'él','Estaba buscándote'],
      [5.1,'yo','Vuelve a tu habitación'], [6.8,'él','No'], [7.6,'él','¡Vamos a jugar!'],
    ],[[.48,'respiracion07'],[9.2,'pasos07'],[11,'crujido07'],[13.3,'pasos07'],[16.35,'impacto07']],9.08),
  pablo: guion('pablo',30,14.4,28.1,'MUERTO DE ABURRIMIENTO',
    'Pablo todavía no había terminado de proporcionar contexto histórico',[
      [1.05,'él','Ahora que te encuentro despierto, considero que es un momento adecuado para compartir una reflexión'],
      [4.1,'yo','Pablo, son las tres de la mañana'], [5.75,'él','Precisamente'],
      [6.55,'él','Históricamente, la división del tiempo ha desempeñado un papel fundamental en la organización de las sociedades'],
      [9.65,'yo','Pablo'], [10.36,'él','No obstante, para comprender dicha división debemos retroceder considerablemente'],
      [12.93,'él','Debemos comenzar por las primeras civilizaciones'], [14.83,'yo','Por favor'],
      [15.73,'él','Posteriormente podemos analizar el calendario romano'],
      [17.68,'él','Aunque sería necesario establecer previamente qué entendemos por calendario'],
      [20.4,'yo','Pablo, me estoy muriendo'], [22.12,'él','La muerte también constituye un concepto de considerable interés histórico'],
      [25.22,'él','Permíteme explicarte'],
    ],[[14.6,'reloj07'],[20.1,'reloj07'],[26.83,'reloj07']]),
  switchboy: guion('switchboy',24.8,12.0,22.0,'NO TIENES MÁS VIDAS',
    'La pantalla se quedó en negro. No apareció ningún punto de guardado.',[
      [2,'yo','¿Switchboy?'], [3.45,'él','Buah, tío'], [4.75,'yo','¿Qué haces?'],
      [6.02,'él','¿Te acuerdas de lo del ritual?'], [8.04,'yo','Sí'], [8.95,'él','Te dije que morí'],
      [10.58,'él','Pero sobreviví'], [13.52,'él','No sé si tú vas a tener tanta suerte'],
      [16.6,'yo','¿Qué cojones te pasa?'], [18.78,'él','Respawnear es complicado, tío'],
    ],[[1,'interferencia07'],[15.88,'interferencia07'],[21.75,'interferencia07']]),
  isma: guion('isma',24.4,13.4,22,'REFORMA INTEGRAL',
    'En el nuevo plano, tu habitación ya no comunica con el pasillo.',[
      [1.05,'él','Buah, rey'], [2.15,'él','Una cosilla'], [3.33,'yo','¿Qué pasa?'],
      [4.62,'él','He estado pensando en la distribución de la casa'],
      [7.02,'él','Y hay algo que no termina de encajar'], [9.02,'yo','¿Otra vez los muebles?'],
      [10.62,'él','No, rey'], [11.69,'él','Esta vez eres tú'],
      [15.3,'él','Tranquilo'], [16.8,'él','Es una pequeña reforma'], [18.84,'él','No va a llevar demasiado tiempo'],
    ],[[12.85,'reforma07'],[21.45,'reforma07'],[22.02,'impacto07']]),
};

export const vocesTerror07 = [
  ...Object.values(guionesMuerte07).flatMap(g=>g.lineas.map(({id,text})=>({id,text}))),
  ...gabriAtasco07, ...repararBanoIsma07,
  ...Object.entries(reaccionesBano07).filter(([id])=>id!=='isma').map(([id,text])=>({id,text})),
];

// Sin antagonista ni texto hablado: el jugador ve la nevera desde el suelo.
const desenlaces07 = {...guionesMuerte07, intoxicacion:{
  id:'intoxicacion',duracion:16,accion:3,fundido:12,titulo:'GAME OVER — INTOXICACIÓN',
  detalle:'El cuerpo no resistió dos días seguidos bebiendo hasta perder el conocimiento.',
  pistas:[],lineas:[],efectos:[[.8,'respiracion07'],[3.5,'pulso07'],[6,'pulso07'],[8,'impacto07'],[9,'respiracion07'],[11,'pulso07']],
}};

export function registrarMuerteNocturna07(s, id) {
  const clave = id==='astolfo' ? 'astolfo-noche' : id;
  if (!s.terror07 || s.final || !Object.hasOwn(guionesMuerte07,clave) || clave==='astolfo-ultimatum') return false;
  s.terror07.muerte = {dia:s.dia,clave};
  s.final = 'cinematica07';
  s.finPersecucion = true;
  return true;
}

export function prepararMuerte07(s) {
  if (!s.terror07) return null;
  if (s.final==='fin' && s.capitulo063?.muerte==='intoxicacion' && !s.terror07.muerte) {
    s.terror07.muerte={dia:s.dia,clave:'intoxicacion'};
    s.final='cinematica07';
  }
  if (s.final==='giro' && s.decision!=='astolfo') {
    s.terror07.muerte = {dia:s.dia,clave:'astolfo-ultimatum'};
    s.final = 'cinematica07';
    if (s.persecucion) s.persecucion.activa = null;
  }
  return s.final==='cinematica07' ? desenlaces07[s.terror07.muerte?.clave] ?? null : null;
}

export function terminarMuerte07(s) {
  if (s.final!=='cinematica07' || !s.terror07?.muerte) return false;
  s.final = 'fin';
  return true;
}

export function pantallaMuerte07(s) {
  return s.final==='fin' ? desenlaces07[s.terror07?.muerte?.clave] ?? null : null;
}

export function reproducirMuerte07(g, salidas) {
  let t = 0, siguiente = 0, fin = false;
  const eventos = [
    ...g.pistas.map(([t,pista])=>({t,pista})),
    ...g.efectos.map(([t,fx])=>({t,fx})),
    ...g.lineas.map(({t,id,text},i)=>({t,linea:{id,text}, espacio:(g.lineas[i+1]?.t ?? g.fundido)-t})),
  ].sort((a,b)=>a.t-b.t);
  return {
    paso(dt) {
      if (fin || !Number.isFinite(dt) || dt<0) return;
      t = Math.min(t+dt, g.duracion);
      for (;siguiente<eventos.length && eventos[siguiente].t<=t; siguiente++) {
        const e=eventos[siguiente];
        if (e.linea) salidas.voz(e.linea,e.espacio);
        else if (e.pista) salidas.pista(e.pista);
        else salidas.fx(e.fx);
      }
      salidas.fotograma(t);
      if (t===g.duracion) {
        fin = true;
        salidas.terminar();
      }
    },
  };
}