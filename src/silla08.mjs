const S='switchboy',P='pablo',G='gabri',I='isma';
const decir=(id,...textos)=>textos.map(text=>({id,text,literal:true}));
const turnos=(...pares)=>pares.flatMap(([id,text])=>decir(id,text));
export const guionSilla08 = {
  sentado: decir(S,'Tío, creo que esta es la mejor posición de toda la casa.','¿Por qué nunca me había sentado aquí?'),
  cruje: decir(S,'Espera.'),
  suelo: decir(S,'Oh, mierda.','Perdón, Pablo.'),
  pablo: decir(P,'Me cago en tu puta madre, Switchboy.'),
  seSienta: decir(P,'Bueno, por fin puedo volver a sentarme.'),
  fracaso: turnos([P,'ME CAGO EN TU PUTA MADRE, GABRIEL.'],[G,'¿Qué?'],[P,'¿QUÉ COÑO HAS HECHO?'],
    [G,'Una silla.'],[P,'¡ESTO NO ES UNA SILLA!'],[G,'Bueno, técnicamente ahora tampoco era una silla.']),
  disculpa: turnos([S,'Tío, lo siento muchísimo.'],[S,'La silla tenía unas estadísticas bastante bajas, la verdad.'],
    [S,'No creo que fuese completamente culpa mía.'],[S,'Vale, sí. Quizás era culpa mía.'],
    [P,'No quiero que vuelvas a acercarte a ningún elemento del mobiliario que me pertenezca.']),
  isma: decir(I,'Buah, rey, ¿qué habéis hecho aquí?','Esta silla ha sufrido más reformas que algunas obras en las que he trabajado.','Déjamela a mí.'),
  gabri: decir(G,'Tranquilo, que yo he trabajado en una obra.','Esto lo arreglo yo en cinco minutos.',
    'Buah, es que es una obra de arte.','Deberíais contratarme para construir el segundo piso.'),
};
export const lineasSilla08=Object.freeze(Object.values(guionSilla08).flat());
export function extensionSilla08(s={}) {
  const previo=s?.silla08??{};
  const estado=['rota','apanada','reparada'].includes(previo.estado)?previo.estado:'intacta';
  return {
    silla08:{estado, rotura:previo.rotura||0, intento:previo.intento||0, fracaso:previo.fracaso||0},
    puedeOcuparSilla08() {
      return !this.noche && this.silla08.estado==='intacta' && this.apto(P) &&
        !['mesa','movil','pabloSilla08'].includes(this.postura(P)) &&
        !(this.apto(G) && ['movil','pabloSilla08'].includes(this.postura(G)));
    },
    puedeRomperSilla08(id) {
      if (id!==S || !this.apto(S) || this.silla08.estado!=='intacta' || !this.apto(P)) return false;
      if (this.cafe08?.sillaPendiente === true) return this.postura(S)==='cafeSilla';
      return this.cafeina08?.()==='maxima' && this.puedeOcuparSilla08() && this.postura(S)==='cafeSilla';
    },
    romperSilla08() {
      if (!this.puedeRomperSilla08(S)) return false;
      Object.assign(this.silla08,{estado:'rota',rotura:this.dia});
      if (this.cafe08) this.cafe08.sillaPendiente=false;
      this.cambiarRelacion08(P,S,-24,'silla08:rotura');
      return true;
    },
    puedeRepararSilla08(id) {
      return !this.noche && this.apto(id) && this.silla08.estado==='rota' && (id===I || (id===G && !this.silla08.intento));
    },
    repararSilla08(id) {
      if (!this.puedeRepararSilla08(id)) return false;
      if (id===G) Object.assign(this.silla08,{estado:'apanada',intento:this.dia});
      else {
        this.silla08.estado='reparada';
        this.cambiarRelacion08(P,I,14,'silla08:reparacion');
      }
      return true;
    },
    puedeCaerPablo08() {
      return !this.noche && this.silla08.estado==='apanada' && !this.silla08.fracaso &&
        this.dia>this.silla08.intento && this.apto(P) && this.apto(G);
    },
    caerPabloSilla08() {
      if (!this.puedeCaerPablo08()) return false;
      Object.assign(this.silla08,{estado:'rota',fracaso:this.dia});
      this.cambiarRelacion08(P,G,-12,'silla08:fracaso');
      return true;
    },
    posturaSilla08(id) {
      if (this.planoSilla08?.[id]) return this.planoSilla08[id];
      if (id===P && this.cafe08?.sillaPendiente === true && this.silla08.estado==='intacta' && this.apto(P))
        return 'pabloEntra08';
      if (id!==P || this.noche || !this.apto(P) || this.silla08.estado!=='rota') return;
      const fecha=this.silla08.fracaso || this.silla08.rotura;
      return (this.dia-fecha)%2 ? 'pasillo':'pabloRestos08';
    },
  };
}
export function opcionesSilla08(s,id,fuera=false) {
  if (fuera || !s.silla08 || !s.apto(id) || s.noche) return [];
  const opciones=[];
  if (s.puedeRepararSilla08(id)) opciones.push([
    '¿Puedes reparar la silla de Pablo?',()=>id===G?guionSilla08.gabri.slice(0,2):guionSilla08.isma,`silla08:reparar:${id}`,
    {importante:true,fin:()=>s.repararSilla08(id),...(id===G?{seguir:()=>({
      id:G,porche:false,exclusivo:true,inicio:guionSilla08.gabri.slice(2),opciones:[['Irse',()=>[],null,{salir:true}]],
    })}:{})},
  ]);
  if ([S,P].includes(id) && s.silla08.rotura && s.apto(S) && s.apto(P) && !s.vistos?.['silla08:disculpa'])
    opciones.push(['Hablar de la silla de Pablo',()=>guionSilla08.disculpa,'silla08:disculpa']);
  return opciones;
}
