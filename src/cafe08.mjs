const S = 'switchboy', G = 'gabri', P = 'pablo', Y = 'protagonista';
const decir = (id, ...textos) => textos.map(text => ({ id, text, literal: true }));
const turno = (...pares) => pares.flatMap(([id, text]) => decir(id, text));
export const packCafe08 = Object.freeze({ unidades: 3, precio: 5 });

const financiacion = turno(
  [S,'Tío, tenemos un problema.'], [Y,'¿Qué problema?'],
  [S,'Mi barra de cafeína está al treinta por ciento.'], [Y,'¿Tu qué?'],
  [S,'Mi barra de cafeína. Necesito capuchinos urgentemente.'],
  [S,'Toma, cinco dólares. Te voy a pasar el número de donde los compro.'],
  [S,'Por favor, tío. Es una cuestión de vital importancia.'],
);
const financiacionAlternativa = turno(
  [S,'Tío.'], [Y,'¿Qué pasa?'], [S,'Tenemos un problema bastante grave.'], [Y,'¿Qué problema?'],
  [S,'Mi barra de cafeína está al treinta por ciento.'], [Y,'¿Tu qué?'],
  [S,'Mi barra de cafeína, tío. Estoy a punto de entrar en modo ahorro de energía.'], [S,'Necesito capuchinos.'],
  [Y,'¿Y qué quieres que haga?'], [S,'Toma cinco dólares. Te paso el número de los capuchinos.'],
  [S,'Por favor. Mi supervivencia depende de esto.'],
);
const permiso = decir(S,
  'Oye, tío, ¿puedo pillar un capuchino?', 'Prometo que solamente voy a coger uno.',
  'Necesito recuperar mis estadísticas.',
  'Tío, estoy jugando a quince fotogramas por segundo en la vida real. Necesito cafeína.',
);
const gracias = decir(S,'Gracias, tío. Solamente uno.');
const rechazos = [decir(S,'Vale, tío. Lo dejo para luego.'), decir(S,'Técnicamente, siempre se puede mejorar una estadística.')];
const robo = turno(
  [S,'Oye, tío.'], [S,'Ha ocurrido una cosa.'], [S,'Resulta que los capuchinos han desaparecido.'],
  [Y,'¿Te los has bebido?'], [S,'Técnicamente, sí.'], [S,'Perdón.'], [S,'No volverá a ocurrir.'],
);
const roboMenor = decir(S,'Tío, me he bebido un capuchino. Perdón.');
const bronca = turno(
  [S,'Gabri.'], [G,'¿Qué pasa?'], [S,'¿Te has bebido mi café?'], [G,'Depende.'],
  [S,'¿De qué depende?'], [G,'De si era tuyo.'], [S,'¡QUE YO HE PAGADO CINCO DÓLARES POR ESOS CAFÉS!'],
  [G,'Bueno, pues muchas gracias.'], [S,'¡Me cago en tu puta madre!'], [G,'De nada, hombre.'],
);
const invertir = turno(
  [S,'Tío, me ha estafado. Literalmente ha utilizado mi financiación para beneficio propio.'],
  [G,'Es una inversión a largo plazo.'], [S,'¿QUÉ INVERSIÓN?'], [G,'Producción de orina.'],
  [S,'No quiero volver a hablar contigo.'],
);
const historia = turno(
  [P,'Bienvenido al club.'], [S,'¿A ti también?'],
  [P,'Durante toda la historia, los pueblos han sufrido el saqueo de sus recursos.'],
  [G,'Eran dos cervezas y un café, tío.'], [P,'Así empezó la decadencia de muchas civilizaciones.'],
);
const normal = decir(S,
  'La gente subestima muchísimo los capuchinos. Son literalmente el mejor consumible del juego.',
  'Si fuese un Pokémon, sería Wimpod. No por ser débil, sino porque podría escapar de cualquier situación social.',
  'Creo que mi mayor objetivo en la vida es conseguir una habitación con enchufes suficientes.',
  'Tío, ¿tú sabes cuánto dinero he invertido en Nintendo? Preferiría no calcularlo.',
  'Hay gente que se levanta por las mañanas para trabajar. Yo me levanto para comprobar si hay un Nintendo Direct.',
  'Isma me ha intentado enseñar a regatear. Ahora mismo no sé si estoy vendiendo una consola o negociando un tratado internacional.',
  'Juan es un tío bastante sabio. No parece consciente de nada, pero creo que tiene razón en muchas cosas.',
  'Pablo me ha explicado el origen histórico de las consolas portátiles. Solamente le había preguntado si quería jugar.',
);
const baja = decir(S,
  'Tío, no tengo ganas ni de jugar.', 'Mi barra de cafeína está prácticamente vacía.',
  'Creo que me voy a quedar aquí un rato.', 'No quiero venderte la Switch ahora. Tengo sueño.',
  'Me estoy convirtiendo en un Wimpod de verdad.', 'No tengo energía ni para insultar a alguien que juega al Sonic.',
  'Tío, creo que me estoy quedando sin fotogramas.', 'Cuando consiga café, hablaremos.',
  'Mi personaje ahora mismo tiene todos los efectos negativos.', 'Creo que llevo veinte minutos mirando el menú principal.',
  'No quiero vender nada. Quiero dormir.', '¿Puedes guardar la partida por mí?',
);
// Acotaciones visibles, no locuciones del protagonista.
const dormido = decir('narrador',
  'Switchboy está dormido.', 'Switchboy parece encontrarse completamente desconectado de la realidad.',
  'Switchboy no responde. Sigue abrazando su consola.',
);
const elevada = decir(S,
  'Buah, tío, qué bien me siento.', 'Creo que ahora mismo podría pasarme todos los Kirby.',
  '¿Sabías que puedo pensar en tres videojuegos al mismo tiempo?', 'Tío, creo que he desbloqueado una habilidad pasiva.',
  'Tengo una idea increíble. ¿Quieres comprarme una Switch?',
);
const maxima = decir(S,
  '¡Oh, tío! ¡Me siento, me siento increíble, tío!', '¡PUEDO HACER CUALQUIER COSA!',
  '¡ESTOY FUNCIONANDO A CIENTO CUARENTA Y CUATRO HERCIOS!',
  '¡TÍO, HE TENIDO UNA IDEA! ¿Y SI COMPRAS DOS SWITCH? Bueno, solamente tengo una, pero podemos solucionarlo.',
  'He descubierto que puedo mover los brazos y pensar en Pokémon simultáneamente.',
  'Creo que me he convertido en un Pokémon de tipo eléctrico.',
  '¿Sabías que existen cientos de Pokémon? Podría enumerártelos ahora mismo.',
  '¡PUEDO DERROTAR A GANONDORF SIN USAR LAS MANOS!',
  'Tengo tanta energía que creo que podría soportar una conversación completa de Pablo.',
  'Tío, creo que puedo ver mis propios fotogramas.',
  '¿Quieres comprarme la Switch? ¿Quieres comprarme la Switch? ¿Quieres comprarme la Switch?',
  '¡HE DESBLOQUEADO EL VIAJE RÁPIDO!', 'He descubierto una nueva estrategia económica. Cambiar los precios sin ningún criterio.',
  'Creo que podría construir el segundo piso sin ayuda de Isma.', '¡NO NECESITO DORMIR, NECESITO GUARDAR PARTIDA!',
  'He escuchado a Maxim insultarme y mi cerebro ha procesado siete respuestas simultáneamente.',
  'Tío, por favor, compra la consola antes de que vuelva a cambiar de precio.',
);
const reacciones = {
  juan: decir('juan','Buah, tenemos un drogata en casa.','Y luego el problema era que yo bebía Jäger.',
    'El pavo está vibrando, tío.','Yo por lo menos me quedo quieto cuando estoy borracho.'),
  maxim: decir('maxim','¿Por qué coño está temblando ese imbécil?','¿Se puede apagar?',
    'El primer ser humano que me provoca dolor de cabeza sin necesidad de hablar.',
    'Si vuelve a ofrecerme una consola mientras se multiplica, voy a perder la paciencia.'),
  gabri: decir(G,'Creo que el tío ha desbloqueado una animación nueva.','Está a más FPS que el resto de nosotros.',
    'Nah, yo creo que está perfectamente.','A lo mejor tenemos que darle otro café para que vuelva a estar normal.'),
  isma: decir('isma','Buah, rey, tenemos al jungla con el bufo azul permanente.','Tío, ¿tú has visto cómo se mueve?',
    'Este cabrón tiene más velocidad de movimiento que un Hecarim.','A este le pillan tomentón y atraviesa la pared.'),
  pablo: decir(P,'Su comportamiento me recuerda a determinados testimonios de las expediciones científicas del siglo XIX.',
    'Aunque personalmente creo que su caso es considerablemente más estúpido.',
    'Me preocupa que esté convirtiendo la cocina en un experimento de física cuántica.','No quiero que se acerque a mi silla.'),
};
export const lineasCafe08 = Object.freeze([
  ...financiacion,...financiacionAlternativa,...permiso,...gracias,...rechazos.flat(),...robo,...roboMenor,...bronca,...invertir,...historia,
  ...normal,...baja,...dormido,...elevada,...maxima,...Object.values(reacciones).flat(),
]);

export const sitiosCafe08 = ['cafeEntrada','cafePasillo','cafeTele','cafeSalon','cafeNevera','cafeCocina','cafeBodega','cafeSilla'];
const entero = (n, d = 0) => Number.isSafeInteger(n) && n >= 0 ? n : d;
const ids = xs => Array.isArray(xs) ? [...new Set(xs.filter(x => Number.isSafeInteger(x) && x >= 0))] : [];
export function extensionCafe08(s = {}) {
  const previo = s?.cafe08 ?? {}, capuchinos = Array.isArray(s?.capuchinos) ? ids(s.capuchinos) : [0,1];
  return {
    capuchinos,
    cafe08: {
      financiada: !!previo.financiada, pedido: entero(previo.pedido), recibida: entero(previo.recibida),
      rastreo: previo.rastreo === true, financiados: ids(previo.financiados).filter(id => capuchinos.includes(id)),
      secuencia: capuchinos.reduce((n,id)=>Math.max(n,id+1), entero(previo.secuencia,2)),
      diaToma: entero(previo.diaToma), tomas: entero(previo.tomas),
      diaMax: entero(previo.diaMax), diaTarde: entero(previo.diaTarde),
      robo: [1,6].includes(previo.robo) ? previo.robo : 0,
      roboGabri: !!previo.roboGabri, disputa: entero(previo.disputa),
      pos: sitiosCafe08.includes(previo.pos) ? previo.pos : null,
      negativa: entero(previo.negativa), diaPeticion: entero(previo.diaPeticion),
      sillaEvento: entero(previo.sillaEvento), sillaPendiente: previo.sillaPendiente === true,
    },
    puedeFinanciarCafe08() {
      return this.apto(S) && !this.cafe08.financiada && this.dia >= this.llegada[S] + 2;
    },
    financiarCafe08() {
      if (!this.puedeFinanciarCafe08()) return false;
      this.cafe08.financiada = true;
      this.dinero += packCafe08.precio;
      return true;
    },
    pedirCafe08() {
      const c = this.cafe08;
      if (!c.financiada || c.pedido || this.dinero < packCafe08.precio) return false;
      this.dinero -= packCafe08.precio;
      c.pedido = this.dia + 1;
      return true;
    },
    recibirCafe08() {
      const c = this.cafe08;
      if (!c.pedido || this.dia < c.pedido) return false;
      const nuevos = Array.from({length:packCafe08.unidades},()=>c.secuencia++);
      this.capuchinos.push(...nuevos);
      if (!c.rastreo) { c.financiados = nuevos; c.rastreo = true; }
      c.recibida = this.dia;
      c.pedido = 0;
      return true;
    },
    beberCafe08(id) {
      const index = this.capuchinos.indexOf(id);
      if (index < 0) return false;
      this.capuchinos.splice(index,1);
      this.cafe08.financiados = this.cafe08.financiados.filter(i=>i!==id);
      return true;
    },
    darCafe08() {
      if (!this.cafe08.financiada || this.cafe08.negativa === this.dia || !this.apto(S) || !this.capuchinos.length) return false;
      return toma(this,1);
    },
    robarCafeGabri08() {
      const c = this.cafe08;
      if (!this.apto(G) || c.roboGabri || !this.capuchinos.length) return false;
      const financiado = this.apto(S) ? c.financiados[0] : undefined;
      if (!this.beberCafe08(financiado ?? this.capuchinos[0])) return false;
      if (financiado !== undefined) c.roboGabri = true;
      return true;
    },
    atardecerCafe08(rng = Math.random) {
      const c = this.cafe08;
      if (c.diaTarde === this.dia) return false;
      c.diaTarde = this.dia;
      if (this.apto(S) && this.naturaleza[S] === 'impostor' && this.capuchinos.length) {
        const n = this.capuchinos.length > 6 ? 6 : rng() < .12 ? 1 : 0;
        if (n && toma(this,n)) { c.robo = Math.max(n,c.robo); return true; }
      }
      return this.apto(G) && this.capuchinos.length > 0 && rng() < .18 && this.robarCafeGabri08();
    },
    intensidadCafe08() {
      if (!this.apto(S)) return 0;
      const { diaMax, diaToma, tomas } = this.cafe08;
      const cola = diaMax ? [1,.75,.35][this.dia-diaMax] ?? 0 : 0;
      return Math.max(cola, diaToma === this.dia && tomas >= 3 ? .35 : 0);
    },
    cafeina08() {
      const i = this.intensidadCafe08();
      if (i >= .75) return 'maxima';
      if (i > 0) return 'elevada';
      const {diaToma} = this.cafe08;
      return this.apto(S) && this.dia - (diaToma || this.llegada[S]) >= 4 ? 'baja' : 'normal';
    },
    duermeCafe08() {
      return this.cafeina08() === 'baja' && (this.dia + (this.veces?.[S] ?? 0)) % 3 !== 2;
    },
    moverCafe08(rng = Math.random) {
      const estado = this.cafeina08(), c = this.cafe08;
      if (c.sillaPendiente) return false;
      const posibles = (estado === 'maxima' ? sitiosCafe08 : ['cafeSalon','cafeTele','cafeNevera'])
        .filter(p=>p !== c.pos && (p !== 'cafeSilla' || this.puedeOcuparSilla08?.()));
      if (estado !== 'maxima' && estado !== 'elevada') return false;
      c.pos = posibles[Math.min(posibles.length-1, Math.floor(rng()*posibles.length))];
      return true;
    },
    posturaCafe08(id) {
      if (id !== S || this.noche || !this.apto(S) || this.debeSalir?.()) return;
      const c = this.cafe08, estado = this.cafeina08();
      if (c.sillaPendiente) {
        if (this.apto(P) && this.silla08?.estado === 'intacta') return 'cafeSilla';
        c.sillaPendiente = false;
      }
      if (estado === 'maxima' || estado === 'elevada') {
        if (c.pos === 'cafeSilla' && (estado !== 'maxima' || !this.puedeOcuparSilla08?.())) return 'cafeSalon';
        return c.pos ?? 'cafeSalon';
      }
      if (this.duermeCafe08()) return this.estados.astolfo === 'muerto' && this.dia%2 ? 'cafeSiestaAstolfo' : 'cafeSiesta';
    },
  };
}
function toma(s,n) {
  const c = s.cafe08;
  if (s.capuchinos.length < n) return false;
  for (const id of s.capuchinos.slice(0,n)) s.beberCafe08(id);
  if (c.diaToma !== s.dia) c.tomas = 0;
  c.diaToma = s.dia;
  if (c.tomas < 3 && c.tomas+n >= 3) c.pos = null;
  if (c.tomas < 6 && c.tomas+n >= 6) {
    c.diaMax = s.dia;
    c.pos = null;
    if (!c.sillaEvento) {
      c.sillaEvento = s.dia;
      if (s.apto?.(P) && s.silla08?.estado === 'intacta') {
        c.sillaPendiente = true;
        c.pos = 'cafeSilla';
      }
    }
  }
  c.tomas += n;
  return true;
}
const salir = ['Irse',()=>[],null,{salir:true}];
const escena = (id,inicio,opciones=[salir],onInicio) => ({id,porche:false,inicio,opciones,onInicio,exclusivo:true});
function peticion(s) {
  const pedir = (si, etiqueta, replica, k) => [etiqueta,()=>replica,'cafe08:'+k,{salir:true,fin:()=>{
    if (si) s.darCafe08(); else s.cafe08.negativa = s.dia;
  }}];
  return escena(S,[permiso[(s.cafe08.tomas+s.dia)%permiso.length]],[
    pedir(true,'Sí, puedes coger uno.',gracias,'si'),
    pedir(false,'No, ahora mismo no.',rechazos[0],'no'),
    pedir(false,'¿No has tomado ya suficientes?',rechazos[1],'duda'),salir,
  ],()=>{s.cafe08.diaPeticion=s.dia;});
}
export function planCafe08(s,id,fuera=false) {
  if (fuera || !s.cafe08 || !s.apto(id) || s.noche) return null;
  const c = s.cafe08;
  if ((id === S || id === G) && s.apto(S) && s.apto(G) && c.roboGabri && !c.disputa)
    return escena(id,bronca,undefined,()=>{
      if (c.disputa) return;
      c.disputa = s.dia;
      s.cambiarRelacion08(S,G,-12,'cafe08:roboGabri');
    });
  if (id !== S) return null;
  if (c.robo) return escena(S,c.robo === 6 ? robo : roboMenor,undefined,()=>{c.robo=0;});
  if (s.puedeFinanciarCafe08())
    return escena(S,s.llegada[S]%2 ? financiacionAlternativa : financiacion,undefined,()=>s.financiarCafe08());
  if (s.duermeCafe08()) {
    const opciones = c.financiada && s.capuchinos.length && c.negativa !== s.dia
      ? [['Despertarlo y ofrecerle un capuchino',()=>[],'cafe08:despertar',{importante:true,seguir:()=>peticion(s)}],salir]
      : [salir];
    return escena(S,[dormido[s.dia%dormido.length]],opciones);
  }
  if (s.naturaleza[S] === 'humano' && c.financiada && s.capuchinos.length && c.diaPeticion !== s.dia &&
      c.negativa !== s.dia && s.cafeina08() !== 'maxima') return peticion(s);
  return null;
}
export function opcionesCafe08(s,id,fuera=false) {
  if (fuera || s.noche || !s.cafe08 || !s.apto(id)) return [];
  const c = s.cafe08, opciones = [];
  if (id === S) {
    const estado = s.cafeina08(), banco = {normal,baja,elevada,maxima}[estado], indice = s.veces?.['cafe08:'+estado] ?? 0;
    opciones.push(['Hablar de cómo te encuentras',()=>[banco[indice%banco.length]],`cafe08:${estado}:${indice%banco.length}`,{
      fin:()=>{s.veces ??= {}; s.veces['cafe08:'+estado]=indice+1;},
    }]);
    if (c.financiada && s.capuchinos.length && c.negativa !== s.dia)
      opciones.push(['Ofrecer un capuchino',()=>[],'cafe08:permiso',{importante:true,seguir:()=>peticion(s)}]);
  }
  if (s.cafeina08() === 'maxima' && reacciones[id])
    opciones.push(['¿Has visto cómo está Switchboy?',()=>reacciones[id],`cafe08:reaccion:${id}`]);
  if (c.disputa && s.dia > c.disputa && [S,G].includes(id) && s.apto(S) && s.apto(G) && !s.vistos?.['cafe08:inversion'])
    opciones.push(['Hablar del capuchino robado',()=>invertir,'cafe08:inversion']);
  if (c.disputa && s.dia > c.disputa && id === P && s.apto(S) && s.apto(G) && !s.vistos?.['cafe08:historia'])
    opciones.push(['¿A ti también te pasó?',()=>historia,'cafe08:historia']);
  return opciones;
}
export function ampliarCafe08(s,id,fuera,p) {
  if (!p || fuera || !s.cafe08) return p;
  const estado = s.cafeina08();
  const banco = {baja,elevada,maxima}[estado];
  const visita = Math.max(0,(s.veces?.[S] ?? 1)-1);
  const inicio = id===S && !p.exclusivo && !p.evento && !p.previo && banco ? [banco[visita%banco.length]] : p.inicio;
  return {...p,inicio,opciones:[...p.opciones,...opcionesCafe08(s,id,fuera)]};
}
