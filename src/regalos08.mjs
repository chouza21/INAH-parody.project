export const objetosRegalos08 = {
  cascos: ['♫','Cascos de Switchboy','Un recuerdo de amistad. Switchboy todavía tiene sus repuestos.',null],
  katana: ['◈','Katana de Maxim','Un recuerdo de amistad. Puede salvarte una vez en una cinemática de ataque compatible.',null],
  restos: ['▧','Restos arqueológicos de Pablo','De procedencia excepcional, según Pablo. Quizá interesen a algún coleccionista.',null],
};
const porAmigo = {switchboy:'cascos',maxim:'katana',pablo:'restos'};
const positivo = n => Number.isSafeInteger(n) && n > 0 ? n : 0;
const lineas = (id,...frases) => frases.map(text=>({id,text,literal:true}));
const yo = (...frases) => lineas('protagonista',...frases);
const M = (...frases) => lineas('maxim',...frases);
const S = (...frases) => lineas('switchboy',...frases);
const P = (...frases) => lineas('pablo',...frases);

function elegible(s,id) {
  const objeto = porAmigo[id];
  return Object.hasOwn(porAmigo,id) && s.regalos08 && s.objetos && !s.regalos08[id] &&
    s.objetos[objeto] !== 'yo' && !(id === 'maxim' && s.regalos08.katanaUsada) &&
    !s.final && s.apto(id) && s.relacion08(id,'yo') >= 20;
}

export function extensionRegalos08(raw) {
  const r = raw?.regalos08;
  const dia = positivo(raw?.dia) || 1;
  return {
    regalos08: {
      switchboy: positivo(r?.switchboy) || (raw?.objetos?.cascos === 'yo' ? dia : 0),
      maxim: positivo(r?.maxim) || (raw?.objetos?.katana === 'yo' || r?.katanaUsada ? dia : 0),
      pablo: positivo(r?.pablo) || (raw?.objetos?.restos === 'yo' || raw?.arqueologo08?.resultado === 'venta' ? dia : 0),
      katanaUsada: positivo(r?.katanaUsada),
      rescate: r?.rescate?.dia === dia && positivo(r?.katanaUsada) === dia &&
        typeof r?.rescate?.clave === 'string' ? {dia,clave:r.rescate.clave} : null,
    },
    recibirRegalo08(id) {
      if (!elegible(this,id)) return false;
      this.regalos08[id] = this.dia;
      this.objetos[porAmigo[id]] = 'yo';
      return true;
    },
    tieneKatana08() {
      return this.objetos?.katana === 'yo' && !this.regalos08.katanaUsada;
    },
    consumirKatana08() {
      if (!this.tieneKatana08()) return false;
      this.regalos08.katanaUsada = this.dia;
      this.objetos.katana = 'perdido';
      return true;
    },
  };
}

export function variantesRegalos08(s) {
  return {
    switchboySinCascos: !!s.regalos08?.switchboy && s.regalos08.switchboy === s.dia,
    maximSinKatana: !!s.regalos08?.maxim || s.objetos?.katana === 'yo',
  };
}

const dialogos = {
  switchboy: s => [
    ...S('Tío, quería darte una cosa.'),...yo('¿Qué cosa?'),
    ...S('Mis cascos.', s.objetos.switch === 'yo'
      ? 'Me has dejado quedarme aquí y encima me compraste la consola.'
      : 'Me has dejado quedarme aquí y has aguantado que intente venderte la Switch constantemente.',
      'Así que, bueno, creo que te los mereces.','Están bastante guapos, la verdad.'),
  ],
  maxim: s => [
    ...M('Oye.'),...yo('¿Qué pasa?'),
    ...M('¿Te acuerdas de cuando entré en esta casa?','Cuando te llamé gilipollas nada más verte.',
      'Cuando dije que mi mayor error había sido venir aquí.'),
    ...yo('Sí.'),...M('Bueno.','Puede que no esté tan mal, la verdad.',
      ...(s.maxim08?.cuarto ? ['Lo del cuarto me sentó de puta madre.'] : []),
      ...(s.vino ? ['Hasta lo de la bodega quedó atrás.'] : []),
      'Podría llegar a considerarte un buen vecino.','Me has caído bastante bien.',
      'Quizás algún día pueda enseñarte a jugar al ajedrez.',
      ...(s.apto('isma') ? ['Incluso estoy empezando a tolerar a Isma intentando enseñarme esa mierda del LoL.'] : []),
      ...(s.apto('gabri') ? ['Y a esa cosa llamada Gabriel enseñándome memes todo el rato.'] : []),
      'Así que quería entregarte una cosa.'),
    ...lineas('relato','Maxim te muestra su katana.'),
    ...M('Es una de mis posesiones más importantes.',
      'Me gustaría decirte que tiene algún nombre especial o alguna historia épica detrás, pero…',
      'Nevermind.','Tómala, simplemente.'),
  ],
  pablo: () => [
    ...P('He estado reflexionando sobre todo lo que has hecho por nosotros.','Creo que mereces una recompensa adecuada.'),
    ...yo('¿El qué?'),...P('Unos restos arqueológicos de un valor incalculable.'),...yo('¿Cuánto valen?'),
    ...P('Son súper épicamente ultra hiper máximamente valiosos.',
      'Aunque dependerá considerablemente del individuo que esté dispuesto a comprarlos.'),
  ],
};

export function opcionesRegalos08(s,id) {
  if (!Object.hasOwn(porAmigo,id) || !s.regalos08 || !s.apto(id)) return [];
  if (id === 'switchboy' && s.regalos08.switchboy && s.dia > s.regalos08.switchboy && !s.vistos?.['regalo08:repuesto']) {
    return [['¿No me habías dado tus cascos?',()=>[
      ...S('Ah, sí.','Es que tenía otros de repuesto.'),...yo('¿Entonces tienes dos?'),
      ...S('Bueno, tengo alguno más.','Nunca sabes cuándo vas a necesitar unos buenos cascos.'),
    ],'regalo08:repuesto']];
  }
  if (!elegible(s,id)) return [];
  return [['Escuchar a '+({maxim:'Maxim',pablo:'Pablo',switchboy:'Switchboy'}[id]),()=>dialogos[id](s),`regalo08:${id}`,
    {importante:true,aviso:objetosRegalos08[porAmigo[id]][1]+' · En el inventario',fin:()=>s.recibirRegalo08(id)}]];
}
