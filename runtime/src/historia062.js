const frase = (id, text) => ({ id, text });
const serie = (id, ...textos) => textos.map(text => frase(id,text));
export const alertaPablo = '(yapping alert: este personaje habla MUCHO)';
export const esperaPeligro = 'No es buen momento, estoy en peligro.';
export const noticias062 = [
  ...serie('presentador',
    'Atención. Las autoridades han actualizado el protocolo para las viviendas que puedan haber acogido a un imitador.',
    'Durante el día, estas criaturas pueden conservar la voz, los gestos y hasta las costumbres de quien dicen ser. Que alguien esté viendo la televisión o charlando como siempre no demuestra que sea humano.',
    'Los ataques confirmados comenzaron de noche. A veces los vecinos oyeron primero un mueble arrastrándose. Otras veces no vieron nada hasta darse la vuelta.',
    'Los testimonios sitúan los peores ataques a medida que avanza la noche. Cuando estén cansados, no bajen la guardia: cuanto más agotados se encuentren, más posibilidades habrá de que la criatura pase a la acción.',
    'No hay una hora fija. Pueden seguir con su rutina durante un buen rato y moverse en un momento imprevisible, cuando nadie las esté mirando.',
    'Si una criatura ya les está persiguiendo dentro de casa, pedirle que se calme no sirve de nada. No intenten razonar con ella. Los únicos que sobrevivieron en esas condiciones acabaron con el atacante.'),
  frase('protagonista', 'Tengo el revólver debajo de la cama. Por si la cosa se pone fea.'),
];
export const muebles062 = [
  { nombre:'mesa baja del salón', dx:0, dz:.21, idea:'Mueve la mesa baja un poco hacia la entrada. Desde ahí no te comes la pata al pasar.' },
  { nombre:'mesita del recibidor', dx:0, dz:-.23, idea:'La mesita del recibidor quedaría mejor un poco más adentro. No quiero que lo primero al entrar sea pegarme en la cadera.' },
  { nombre:'silla libre de la cocina', dx:-.14, dz:.13, idea:'Arrima la silla libre de la cocina hacia el lado de la puerta. Así se puede sacar sin pelearte con la mesa.' },
];
export const tele062 = {
  isma: [
    serie('isma','¿La tele? Se soltó sola. Yo solo intenté agarrarla cuando vi que se iba.'),
    serie('isma','Sí, sí. La pata, la pared, la tele. Contadlo otra vez, que igual a la quinta tiene gracia.'),
    serie('isma','No. Ya está bien, rey. Me tropecé con la pata de la mesa y la reventé contra la pared. ¿Contento?'),
  ],
  juan: serie('juan','La tele no se cayó sola. Isma se llevó por delante la pata de la mesa y la estampó contra la pared.'),
  pablo: serie('pablo','El trayecto fue breve: la pata de la mesa, dos pasos y la pared. Lo extraordinario es que Isma lo recuerda sin su participación.'),
  gabri: serie('gabri','Isma dice que la tele se tiró sola. Claro. Y la pata de la mesa se puso ahí a propósito.'),
  maxim: serie('maxim','Hoy no hay noticias. Un genio tropezó con una mesa y usó la tele de ariete.'),
  switchboy: serie('switchboy','Una partida sin guardar por culpa de una pata de mesa. Y el tío dice que ni la tocó.'),
  astolfo: serie('astolfo','¿Y si ponemos la mesa a ver si nos cuenta su versión? A diferencia de Isma, ella no ha cambiado de historia.'),
};
export const promesa062=serie('isma','Tres veces me has hecho caso y las tres ha quedado mejor. Por fin alguien que reconoce el buen gusto.','Un día te voy a construir una casa. Una de verdad, pensada para ti desde los cimientos. Acuérdate de esto.');
export const ecos062={
  switchboy:serie('switchboy','Después de aquel ritual oigo dos golpes cuando todo está apagado. Siempre dos. El segundo llega desde el sitio del que me levanté.'),
  pablo:serie('pablo','No sé si el ritual devolvió a Switchboy o dejó algo abierto. Guardemos el sitio y la fecha. Si vuelve a ocurrir, podremos comparar.'),
};
export const hipotesis062=[
  { k:'hip062:imitador', dia:3, lineas:serie('pablo','Un impostor que aprende una rutina no necesita comprenderla. Eso explicaría por qué acierta con las costumbres y falla con los recuerdos.','Pero es una hipótesis. Una mala memoria por sí sola no convierte a nadie en una criatura.') },
  { k:'hip062:anomalia', dia:6, lineas:serie('pablo','Llamo anomalía a una regla que deja de cumplirse en un lugar concreto. Una voz que llega antes que sus pasos, por ejemplo.','Quizá las criaturas aprovechan esos lugares. No sabemos si las anomalías las crean ellas o si solo saben encontrarlas.') },
  { k:'hip062:umbral', dia:9, lineas:serie('pablo','Si todo empezara en el bosque, la puerta debería separar un sitio seguro de uno peligroso. Pero la casa también cambia.','Me preocupa que no estemos defendiendo una frontera. Puede que la estemos construyendo cada vez que decidimos a quién dejamos pasar.') },
];
export function extra062(raw) {
  const prev = raw?.novedades062 ?? {};
  return {
    novedades062: { tele: prev.tele ?? 0, roturaOida: prev.roturaOida ?? false, bromas: prev.bromas ?? 0, chistes: {...prev.chistes}, pedido: prev.pedido ?? null,
      movidos: [...new Set((prev.movidos ?? []).filter(i=>Number.isInteger(i) && muebles062[i]))], promesa: prev.promesa ?? 0, eco: prev.eco ?? null },
    aceptarMueble(i) {
      const v=this.novedades062;
      if (!this.apto('isma') || !muebles062[i] || v.pedido || v.movidos.includes(i)) return false;
      v.pedido={i,dia:this.dia};
      return true;
    },
    moverMueble(i) {
      const v=this.novedades062;
      if (!v.pedido || v.pedido.i!==i || v.movidos.includes(i)) return false;
      v.movidos.push(i);
      v.pedido=null;
      return true;
    },
  };
}
export function dia062(s) {
  const v=s.novedades062;
  if (s.dia===11 && s.casa.includes('isma') && !v.tele) v.tele=11;
  if (s.seis.ritual && s.dia>s.seis.ritual && !v.eco) v.eco={ritual:s.seis.ritual, primeraNoche:s.seis.ritual+1, observado:0};
}
export function importantePablo(r) {
  return r.k.startsWith('hip062:') || r.k==='eco062:pablo' || r.lineas.some(({text})=>/\b(impostor(?:es)?|imitador(?:es)?|anomal[ií]a[s]?|colmillo|criaturas? del bosque|naturaleza del bosque|presencia extraña)\b/i.test(text));
}
export function gagTV(s) {
  const n=s.novedades062;
  if (!n?.tele || !s.apto('isma')) return null;
  const quien=Object.keys(tele062).filter(id=>id!=='isma' && s.apto(id)).sort((a,b)=>(n.chistes[a]||0)-(n.chistes[b]||0))[0];
  if(!quien) return null;
  return { k:`gagTV062:${s.dia}`, participantes:[quien,'isma'], lineas:[...tele062[quien], ...tele062.isma[n.bromas>=4?2:n.bromas>=2?1:0]] };
}
