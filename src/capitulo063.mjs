export const precioHerramientas063 = 100;
const cerrada = new Set(['muerto','rechazado','expulsado']);
const sin = (s,id) => cerrada.has(s.estados[id]);
const misiones = [
  ['juan','Juan: regreso del bosque', s => !!s.regreso],
  ['pablo','Pablo: entregar la carta a Switchboy', s => s.objetos.carta === 'switchboy' || sin(s,'switchboy')],
  ['pablo','Pablo: entregar y estudiar el colmillo de Juan', s => (s.objetos.colmillo === 'pablo' && !!s.vistos.examen) || (s.objetos.colmillo === 'juan' && sin(s,'juan'))],
  ['switchboy','Switchboy: venta de la consola o regreso del ritual', s => s.objetos.switch === 'yo' || !!s.seis.ritual],
  ['gabri','Gabri: volver de la obra', s => !!s.seis.despido],
  ['maxim','Maxim: resolver la convivencia y hablar de Frolov', s => !!(s.vino || s.maxim08?.cuarto) && !!s.seis.frolop],
  ['astolfo','Gojo y Astolfo: resolver el ultimátum', s => !!s.decision],
  ['monoco','Monoco: cerrar el trato del dólar', s => !!s.seis.dolar && !s.seis.envio],
  ['yorick','Yorick: resolver la visita del enterrador', s => !!s.seis.yorick || ['rechazado','expulsado'].includes(s.estados.astolfo)],
];
export function misionesPendientes063(s) {
  return misiones.filter(([id,, hecho]) => !hecho(s) && !cerrada.has(s.estados[id])).map(([,label]) => label);
}
export function reparto063(variables, rng) {
  const dos = rng() < 1 / 3;
  const bolsa = [...variables];
  const tomar = () => bolsa.splice(Math.min(bolsa.length - 1, Math.floor(rng() * bolsa.length)),1)[0];
  return dos ? [tomar(),tomar()] : [tomar()];
}
// 0.8: la probabilidad individual de Switchboy no cambia el cupo total.
export function reparto08(variables, rng) {
  const cupo = rng() < 1 / 3 ? 2 : 1;
  const bolsa = variables.filter(id => id !== 'switchboy');
  const elegidos = rng() < .2 ? ['switchboy'] : [];
  while (elegidos.length < cupo) {
    const i = Math.min(bolsa.length - 1, Math.floor(rng() * bolsa.length));
    elegidos.push(bolsa.splice(i, 1)[0]);
  }
  return elegidos;
}
export const gabriLlamada063 = 'Eh, jefe, espera un segundo.';
export const gabriAtasco063 = 'No corras, que no te voy a hacer nada. Hace un rato atasqué el baño. No tires de la cadena, que lo vas a poner peor.';
export const entradaIsma063 = '¿Esta es tu casa? Tu madre sí que sabe elegir sitio. Mírame a mí: perdido en el bosque y sigo estando buenísimo.';
export const puyasIsma063 = [
  'Eso me dijo tu madre. Y ahí la tienes, con peor criterio que una puerta sin bisagras.',
  'Me recuerda a tu madre. También necesita tres explicaciones para entender un chiste.',
  'Como tu madre: mucho consejo y luego pone el cuadro torcido.',
  'Tu madre me habría preguntado lo mismo. Ella nunca pilla a la primera cuándo estoy de broma.',
];
export const egoIsma063 = [
  'Lo bueno es que se me da bien todo. Y encima estoy buenísimo. Normal que moleste.',
  'Soy un crack, coño. Hasta cuando improviso me sale mejor que cuando los demás hacen un plano.',
  'A mí no me sale nada mal. Alguna vez el mundo tarda un poco en ponerse a mi altura, eso sí.',
];
const rimas = [
  [/on$/, 'Mi polla en tu mentón.'],
  [/(ones|iones)$/, 'Pues me comes los cojones.'],
  [/(ano|ana|anos|anas)$/, 'Pues me la agarras con la mano.'],
  [/(ado|ada|ados|adas)$/, 'Pues mi paquete te ha rimado, y eso que ni se ha esforzado.'],
  [/(ente|entes|iente|ientes)$/, 'Pues mis huevos van de frente.'],
  [/(ero|era|eros|eras)$/, 'A mi paquete no lo tapa ni la cremallera.'],
  [/ar$/, 'A mi paquete le sobra arte: hasta se ha puesto a rimar.'],
  [/er$/, 'Con lo que me cuelga no me hace falta correr.'],
  [/ir$/, 'El de la bragueta también tiene algo que decir.'],
  [/(or|ores)$/, 'Lo de mi bragueta es asunto de un calibre mayor.'],
  [/(al|ales)$/, 'Mi paquete no distingue lo normal de lo monumental.'],
  [/(ete|eta|etes|etas)$/, 'Tu rima va en bicicleta y la mía presume de bragueta.'],
  [/(ura|uras)$/, 'Mi paquete escribe poesía y la firma con soltura.'],
  [/(ido|ida|idos|idas)$/, 'Mucho ruido y poca bragueta; mi paquete ni se ha movido.'],
];
export function rimaIsma(q) {
  const palabra = q.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase().match(/[a-z]+(?=\W*$)/)?.[0] ?? '';
  return rimas.find(([fin]) => fin.test(palabra))?.[1] ?? 'La última palabra no me da para mucho, campeón. Mi polla en tu mentón.';
}
export const rimasIsma063 = [...rimas.map(entry => entry[1]), rimaIsma('sí')];
export const ofertaReforma063 = [
  'Tres encargos hechos y la casa está mejor. Por fin alguien que reconoce el buen gusto.',
  'Lo tuyo no necesita una casa nueva. Te reformo esta, entera. Soy un crack; hasta los tabiques lo saben.',
  'Son cien por las herramientas. Pídelas por teléfono. A cambio me quedo a vivir contigo toda mi vida. Menudo fichaje has hecho.',
];
export const iniciarReforma063 = [
  'Ya están las herramientas. Tengo buen gusto, pulso y un físico espectacular. No sé qué más se le puede pedir a una reforma.',
  'Venga, empezamos. Esta sigue siendo tu casa. Desde hoy también es la mía.',
];
export function extra063(raw) {
  const c=raw?.capitulo063 ?? {};
  return {
    capitulo063:{numero:c.numero===2?2:1, oferta:c.oferta??0, herramientas:c.herramientas??0, entrega:c.entrega??0, pacto:c.pacto??0,
      atasco:c.atasco??0, bebidasDia:c.bebidasDia??0, bebidas:c.bebidas??0, ultimoDesmayo:c.ultimoDesmayo??0, desmayo:c.desmayo??0, suelo:c.suelo??0, muerte:c.muerte??null,
      visitasAplazadas:Array.isArray(c.visitasAplazadas)?c.visitasAplazadas:[], boletinAplazado:!!c.boletinAplazado},
    banoAtascado() { return this.capitulo063.atasco===this.dia; },
    mareado063() { return this.capitulo063.bebidasDia===this.dia && this.capitulo063.bebidas>=3 && !this.final; },
    proponerReforma063() {
      const c=this.capitulo063;
      if(c.oferta || !this.apto('isma') || this.novedades062.movidos.length!==3 || misionesPendientes063(this).length) return false;
      c.oferta=this.dia; return true;
    },
    pedirHerramientas063() {
      const c=this.capitulo063;
      if(!c.oferta || c.herramientas || c.entrega || c.pacto || this.dinero<precioHerramientas063) return false;
      this.dinero-=precioHerramientas063;
      c.herramientas=this.dia+1; return true;
    },
    iniciarCapitulo2() {
      const c=this.capitulo063;
      if(c.numero!==1 || !c.entrega || c.entrega>this.dia || !this.apto('isma')) return false;
      c.numero=2; c.pacto=this.dia; return true;
    },
  };
}
export function avisoGabri(s,d,despejado) {
  if(s.persecucion.activa?.id!=='gabri' || s.final || !despejado || d>.64) return false;
  s.capitulo063.atasco=s.dia+1;
  s.persecucion.activa=null;
  return true;
}
export function registrarCerveza063(s) {
  const c=s.capitulo063;
  if(c.bebidasDia!==s.dia) { c.bebidasDia=s.dia; c.bebidas=0; }
  if(++c.bebidas<6) return;
  if(c.ultimoDesmayo && c.ultimoDesmayo===s.dia-1) {
    c.muerte='intoxicacion'; s.final='fin';
  } else {
    c.ultimoDesmayo=s.dia;
    c.desmayo=s.dia;
  }
}
export function capturaDia063(s) {
  return !s.final ? JSON.parse(JSON.stringify(s)) : null;
}
export function reintento063(s, copia) {
  if(copia?.dia===s.dia && !copia.final) return copia;
  // Guardados de versiones anteriores pueden no tener aún una copia del día.
  const nuevo=JSON.parse(JSON.stringify(s));
  Object.assign(nuevo,{final:null,finPersecucion:false,noche:false,energia:100,visita:null,pendientes:[],atendida:false,tiempo:0,escena:false});
  nuevo.persecucion={};
  Object.assign(nuevo.capitulo063,{muerte:null,bebidas:0,desmayo:0,suelo:0});
  return nuevo;
}
