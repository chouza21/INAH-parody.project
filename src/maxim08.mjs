const M = 'maxim';
const P = 'pablo';
const YO = 'yo';
const dia = n => Number.isSafeInteger(n) && n > 0 ? n : 0;
const linea = (id,text) => ({id,text,literal:true});
const habla = (id,...textos) => textos.map(text => linea(id,text));
const opcion = (q, k, palabras, meta) => [q, () => palabras, k, meta];
const ventanaCuarto = s => s.apto(M) && !s.vino && !s.maxim08.cuarto &&
  dia(s.llegada?.maxim) && s.dia >= s.llegada.maxim && s.dia < s.llegada.maxim+4;
const cuartoLibre = s => !s.casa?.includes('astolfo') && !s.apto('astolfo') &&
  !s.pabloAislado07?.() && !s.habitacionAstolfoOcupada08?.();
const umbrales = {cafe:12,cerveza:15};
const puedeSuministro = (s,tipo) => Object.hasOwn(umbrales,tipo) && !s.maxim08[tipo] &&
  s.maxim08.cafe !== s.dia && s.maxim08.cerveza !== s.dia && s.apto(M) &&
  s.relacion08(M,YO) >= umbrales[tipo] && (tipo === 'cafe' ? !!s.cafe08 && !!s.capuchinos : !!s.latas);

export function extensionMaxim08(raw) {
  const previo = raw?.maxim08;
  return {
    maxim08: {
      cuarto: raw?.vino ? 0 : dia(previo?.cuarto),
      cafe: dia(previo?.cafe),
      cerveza: dia(previo?.cerveza),
      ajedrez: Math.min(4, dia(previo?.ajedrez)),
      ultimoAjedrez: dia(previo?.ultimoAjedrez),
    },
    asignarCuartoMaxim08() {
      if (!ventanaCuarto(this) || !cuartoLibre(this)) return false;
      this.maxim08.cuarto = this.dia;
      this.cambiarRelacion08(M,YO,5,'maxim08:cuarto');
      return true;
    },
    darSuministroMaxim08(tipo) {
      if (!puedeSuministro(this,tipo)) return false;
      if (tipo === 'cafe') {
        // Los regalos no pertenecen al paquete financiado por Switchboy.
        for (let i=0; i<3; i++) this.capuchinos.push(this.cafe08.secuencia++);
      }
      else {
        const ocupadas = new Set(this.latas);
        for (let i=0, id=0; i<6; i++, id++) {
          while (ocupadas.has(id)) id++;
          this.latas.push(id);
        }
      }
      this.maxim08[tipo] = this.dia;
      return true;
    },
    avanzarAjedrez08(paso) {
      if (paso !== this.maxim08.ajedrez || !puedeAjedrez(this)) return false;
      this.maxim08.ajedrez++;
      this.maxim08.ultimoAjedrez = this.dia;
      for (const [de,a] of [[M,P],[P,M]]) this.cambiarRelacion08(de,a,1,`ajedrez08:${paso}:${de}`);
      if (paso === 3) this.cambiarRelacion08(M,'isma',-1,'ajedrez08:interrupcion');
      return true;
    },
  };
}

export function posturaMaxim08(s) {
  const desde = s.maxim08?.cuarto;
  if (!desde || s.vino) return undefined;
  return !cuartoLibre(s) || (s.dia-desde)%2 ? 'muro' : 'cuartoMaxim08';
}

const queja = (s) => habla(M,'Tío, estoy hasta las putas narices.',
  ...(s.apto('switchboy') ? ['Hay un idiota intentando venderme una consola.'] : []),
  ...(s.apto('juan') ? ['Otro está permanentemente borracho.'] : []),
  ...(s.apto('isma') ? ['El otro me llama Frolop.'] : []),
  ...(s.apto(P) ? ['Y hay un imbécil que me intenta contar la historia completa del Imperio bizantino.'] : []),
  'No puedo estar cinco minutos tranquilo.');
const amigos = [
  'Bueno. Supongo que no eres tan imbécil como pensaba.',
  'He conseguido soportar tu presencia durante varios días. Eso es bastante.',
  'No me caes mal. No te emociones demasiado.',
  'Quizás algún día pueda enseñarte a jugar al ajedrez.',
  'Por lo menos tú sabes cuándo dejarme tranquilo.',
];

export function opcionesMaxim08(s,id) {
  if (id !== M || !s.maxim08 || !s.apto(M)) return [];
  const opciones = [];
  const vistos = s.vistos ?? {};
  if (ventanaCuarto(s)) {
    const comentario = !vistos['maxim08:queja'] ? queja(s) : [];
    if (comentario.length) opciones.push(opcion('¿Qué te pasa?', 'maxim08:queja', comentario));
    if (cuartoLibre(s)) {
      opciones.push(opcion('Puedes utilizar la habitación libre.', 'maxim08:cuarto',
        [...comentario,...habla(M,'¿En serio? Joder, gracias. Por fin voy a poder estar tranquilo.')],
        {importante:true,fin:()=>s.asignarCuartoMaxim08()}));
    }
    if (!vistos['maxim08:sinCuarto'] && !vistos['maxim08:soportar']) {
      opciones.push(opcion('Lo siento, no puedo ayudarte.', 'maxim08:sinCuarto',
        [...comentario,...habla(M,'Ya. No esperaba otra cosa.')]),
      opcion('Intenta soportarlos.', 'maxim08:soportar',
        [...comentario,...habla(M,'Joder, ¿qué te crees que llevo haciendo?')]));
    }
  }
  const amistad = s.relacion08(M,YO);
  if (amistad >= 10) {
    const i = amigos.findIndex((_,j)=>!vistos[`maxim08:amistad:${j}`]);
    if (i !== -1) opciones.push(opcion('¿Cómo llevas la convivencia?',`maxim08:amistad:${i}`,habla(M,amigos[i])));
  }
  const suministros = [
    ['cafe','¿Qué hay en la nevera?','Toma, gilipollas. He comprado unos cafés con mi dinero.','Nevera: +3 cafés.'],
    ['cerveza','¿Has traído algo para la casa?',
      s.apto('juan') ? 'He conseguido unas cervezas. No son para ese puto borracho, son para la casa.' : 'He conseguido unas cervezas. Son para la casa. No te las bebas todas, gilipollas.',
      'Nevera: +6 cervezas.'],
  ];
  for (const [tipo,pregunta,frase,aviso] of suministros) {
    if (puedeSuministro(s,tipo)) opciones.push(opcion(pregunta,`maxim08:${tipo}`,habla(M,frase),
      {importante:true,aviso,fin:()=>s.darSuministroMaxim08(tipo)}));
  }
  return opciones;
}

const ajedrez = [
  [linea(P,'¿Juegas al ajedrez?'),linea(M,'Desde pequeño.'),
   ...habla(P,'¿Conoces la evolución del juego desde sus primeros antecedentes en Asia?'),linea(M,'No especialmente.'),
   linea(P,'Pues verás.'),linea(M,'Como empieces a contarme una mierda de veinte minutos, me voy.'),
   linea(P,'Intentaré resumirlo.'),linea(M,'Vale.')],
  [linea(P,'Creo que tengo una posición bastante favorable.'),linea(M,'Estás absolutamente jodido.'),linea(P,'¿Por qué?'),
   linea(M,'Porque dentro de tres movimientos vas a perder la partida.'),
   ...habla(P,'Ah.','Históricamente, muchas figuras militares cometieron errores similares.'),linea(M,'Mueve la puta pieza.')],
  [...habla(P,'En el shatranj, el antepasado de nuestro alfil solo saltaba dos casillas en diagonal.'),linea(M,'Pues eso no lo sabía.'),
   linea(P,'¿Quieres que te explique más?'),linea(M,'Sí.'),linea(P,'¿En serio?'),linea(M,'Sí, gilipollas. Continúa.')],
  [linea('isma','Buah, Frolop, ¿estáis jugando al ajedrez?'),linea(M,'Vete.'),linea('isma','Buah, yo soy máster en el LoL.'),
   linea(P,'No estamos jugando al League of Legends.'),linea('isma','Ya, pero es que también hay macro.'),linea(M,'Sal de aquí.'),
   linea(P,'Técnicamente, el concepto de planificación estratégica sí que…'),linea(M,'Pablo. No le des conversación.')],
];
function puedeAjedrez(s) {
  const m = s.maxim08;
  const p = s.investigacion07;
  const edad = s.dia-Math.max(s.llegada?.maxim ?? s.dia,s.llegada?.pablo ?? s.dia);
  return m && m.ajedrez < ajedrez.length && m.ultimoAjedrez < s.dia && !s.final && !s.noche &&
    s.apto(M) && s.apto(P) && !s.pabloAislado07?.() &&
    (p?.analisisDia || (!p?.colmilloDia && edad >= 1)) && (m.ajedrez !== 3 || s.apto('isma'));
}

export function opcionAjedrez08(s,id) {
  if (![M,P].includes(id) || !puedeAjedrez(s)) return null;
  const paso = s.maxim08.ajedrez;
  return opcion('Ver la partida de ajedrez',`ajedrez08:${paso}`,ajedrez[paso],
    {importante:true,fin:()=>s.avanzarAjedrez08(paso)});
}
