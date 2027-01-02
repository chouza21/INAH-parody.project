const J='juan', G='gabri', P='pablo', I='isma', M='maxim', S='switchboy';
const texto = filas => filas.map(([id,text])=>({id,text,literal:true}));
const escena = (id,lugar,filas,meta={}) => ({k:`social08:${id}`,lugar,lineas:texto(filas),...meta});
export const bancoSocial08 = [
 escena('negociacion','cocina',[
  [S,'Maxim, tío, ¿te interesaría una Nintendo Switch?'],[M,'No.'],[P,'Podría ser una buena manera de empezar a socializar con otras personas.'],[M,'Tampoco quiero socializar.'],[S,'Te puedo hacer una oferta especial.'],[M,'No.'],[S,'Doscientos dólares.'],[P,'Si lo analizamos como una inversión recreativa…'],[M,'¡LOS DOS FUERA DE AQUÍ!'],
 ],{requiere:s=>s.objetos.switch==='switchboy',efectos:[[M,S,-1]]}),
 escena('albaniles','cocina',[
  [I,'Gabri, ¿tú sabes colocar una puerta?'],[G,'Sí.'],[I,'¿Y cuánto tardas?'],[G,'Depende de si hay que colocarla bien.'],[J,'Yo sé abrir puertas.'],[I,'Buah, rey, estamos rodeados de profesionales.'],[J,'También sé cerrarlas.'],
 ],{efectos:[[I,G,1],[G,I,1]]}),
 escena('expedicion',s=>s.maxim08?.cuarto && !s.pabloAislado07?.()?'cocina':'investigacion',[
  [P,'Juan, necesito que recuerdes exactamente cómo era aquella criatura.'],[J,'Fea.'],[P,'¿Podrías desarrollar un poco más tu descripción?'],[J,'Muy fea.'],[P,'¿Tenía alguna característica anatómica particular?'],[J,'Tenía cara de hijo de puta.'],[P,'Fascinante.'],
 ],{prioridad:2, requiere:s=>s.regreso && (s.objetos.colmillo==='pablo'||s.informeConocido07?.()), efectos:[[P,J,2]]}),
 escena('modeloEconomico',null,[
  [G,'¿Y si me das la Switch y te la pago cuando encuentre trabajo?'],[S,'Tío, te despidieron el mismo día que encontraste trabajo.'],[G,'Por eso mismo. Estoy a punto de conseguir otro.'],[S,'No me parece una inversión segura.'],[G,'Confía en el proceso.'],
 ],{requiere:s=>s.objetos.switch==='switchboy' && !!s.seis.despido}),
 escena('apuestas','cocina',[
  [I,'Frolop, ¿cuánto te apuestas a que te gano una partida?'],[M,'No quiero apostar contigo.'],[I,'Dos dólares.'],[M,'No.'],[I,'Cinco.'],[M,'Cinco dólares a que te callas.'],[I,'Buah, trato hecho.'],['relato','Isma permanece callado durante aproximadamente un segundo.'],[I,'¿Entonces cuándo me das los cinco dólares?'],[M,'Me cago en todo.'],
 ],{requiere:s=>s.seis.frolop && s.dia>s.seis.frolop,frolop:true}),
 escena('estrategia',null,[
  [S,'Tío, creo que te gustaría el Fire Emblem.'],[P,'¿Tiene guerras?'],[S,'Sí.'],[P,'¿Conflictos políticos?'],[S,'Sí.'],[P,'¿Disputas feudales, sucesiones dinásticas y decisiones militares con consecuencias?'],[S,'Tío, creo que te acabas de vender tú solo la consola.'],
 ],{requiere:s=>s.objetos.switch==='switchboy',efectos:[[P,S,1]]}),
 escena('sofa','salon',[
  [J,'Ese era mi sitio.'],[M,'Ahora es el mío.'],[J,'Pero yo estaba ahí primero.'],[S,'Podemos jugar una partida para decidir quién se queda con el sofá.'],[M,'No.'],[J,'¿Y si me tumbo encima de ti?'],[M,'Inténtalo y verás.'],[J,'Vale, pues voy a lavar los platos.'],
 ],{prioridad:2,encuadre:'sofa',requiere:s=>!!s.vino,efectos:[[J,M,-3]]}),
 escena('reconciliacion','cocina',[
  [G,'Toma, te he conseguido una cerveza.'],[P,'¿Es una de las que me robaste?'],[G,'No.'],[P,'¿Seguro?'],[G,'Bueno, no sé distinguirlas.'],[P,'Aprecio el gesto.'],[G,'¿Me das un dólar?'],[P,'No.'],
 ],{prioridad:2,requiere:s=>s.latas?.length>0 && ['GP01','GP03','GP12','cafe08:historia'].some(k=>s.vistos[k]),efectos:[[P,G,3],[G,P,1]]}),
 escena('nintendo','salon',[
  [M,'Nintendo es una puta mierda.'],[S,'¿Qué has dicho?'],[M,'Que es una puta mierda.'],[S,'Retira eso, tío.'],[M,'No.'],[S,'Ahora entiendo por qué te llama Frolop todo el mundo.'],[M,'¿Tú también?'],
 ],{requiere:s=>!!s.seis.frolop,efectos:[[S,M,-3]]}),
 escena('nintendoRivalidad','salon',[
  [S,'Te he apuntado los juegos que nunca te voy a prestar.'],[M,'No necesito una lista.'],[S,'Por orden alfabético.'],[M,'Pues tacha mi nombre de la lista de clientes.'],[S,'Esa sí que estaba vacía.'],
 ],{requiere:s=>s.vistos['social08:nintendo'] && (s.relacion08?.(S,M)??0)<0}),
 escena('juanTranquilo','salon',[
  [S,'Tío, quiero alcanzar tu nivel de tranquilidad.'],[J,'¿Qué?'],[S,'Es que literalmente no haces nada.'],[J,'Ah.'],[J,'Gracias.'],
 ],{efectos:[[S,J,2]]}),
 escena('frolopManana','salon',[
  [I,'Buenos días, Frolop.'],[M,'Cállate la puta boca.'],[I,'Buah, rey, qué agresividad.'],[M,'Me pregunto todos los días cómo sigues vivo.'],
 ],{prioridad:2,requiere:s=>s.seis.frolop&&(s.relacion08?.(M,I)??0)<=-10,frolop:true}),
 escena('frolopLol','cocina',[
  [I,'Frolop, ¿te has planteado jugar al LoL?'],[M,'Me he planteado abandonar esta puta casa.'],[I,'Pues puedes jugar top.'],[M,'Voy a fingir que no existes.'],
 ],{prioridad:2,requiere:s=>s.vistos['social08:frolopManana']&&(s.relacion08?.(M,I)??0)<=-10,frolop:true}),
 escena('respetaEspacio','cocina',[
  [I,'Te iba a preguntar otra cosa.'],[M,'Joder.'],[I,'Pero igual quieres que me vaya.'],[M,'Sí.'],[I,'Vale, Maxim. Ya me contarás si te apetece.'],[M,'… Gracias.'],
 ],{prioridad:2,requiere:s=>s.vistos['social08:frolopManana']||s.vistos.MF03,efectos:[[M,I,5]]}),
 escena('interesComun','cocina',[
  [I,'Maxim, mira. He marcado el cajón de las piezas para que nadie las pierda.'],[M,'¿Y la etiqueta?'],[I,'Pone «Ajedrez». Sin apodos.'],[M,'Por fin una puta buena idea.'],[I,'Buah, rey, eso es un cumplido.'],[M,'No lo estropees.'],
 ],{requiere:s=>s.vistos['social08:respetaEspacio'] && s.maxim08?.ajedrez>0,efectos:[[M,I,3],[I,M,1]]}),
 escena('silencioSofa','salon',[
  [M,'Llevas diez minutos sin decir ni una palabra.'],[J,'Once.'],[M,'Joder. Por fin alguien que sabe convivir.'],[J,'¿Eso significa que me devuelves el sofá?'],[M,'No jodas. Pero puedes sentarte.'],
 ],{encuadre:'sofa',requiere:s=>s.vistos['social08:sofa'] && !!s.vino,efectos:[[M,J,3],[J,M,2]]}),
 escena('construccion','cocina',[
  [I,'Gabri, ¿por qué has usado dos tornillos distintos?'],[G,'Porque no tenía dos iguales.'],[I,'Buah, rey. Si le metes peso, gira.'],[G,'Así también nos vale de puerta.'],[I,'Dame el destornillador. Lo arreglamos entre los dos.'],[G,'Primero dime que la puerta ha sido buena idea.'],
 ],{efectos:[[I,G,2],[G,I,1]]}),
 escena('consolasLol','salon',[
  [I,'Buah, tío, si te vienes al LoL te enseño a negociar objetivos.'],[S,'En la Switch tenemos un juego en el que negocias con un mapache.'],[I,'¿Te roba el mapa?'],[S,'Peor. Te cobra la hipoteca.'],[I,'Buah. Eso sí que es un jefe final.'],[S,'Así que primero pruebas Nintendo y luego hablamos.'],
 ],{efectos:[[I,S,2],[S,I,2]]}),
 escena('tableroPrestado','cocina',[
  [M,'El tablero cojea.'],[P,'He guardado un calzo debajo.'],[M,'¿No estabas con tus papeles?'],[P,'Lo he dejado todo preparado para seguir la partida.'],[M,'Joder. Vale. Hoy elige tú color.'],[P,'Las blancas. Ayer te dejé empezar tres veces.'],
 ],{encuadre:'ajedrez',prioridad:2,requiere:s=>s.maxim08?.ajedrez>=3 && s.vistos['social08:pabloMaxim:tolera'],efectos:[[P,M,4],[M,P,3]]}),
 escena('anotarPartida','cocina',[
  [P,'He anotado la partida de ayer.'],[M,'¿Hasta cuando hice el ridículo con la torre?'],[P,'Especialmente entonces. Quería enseñarte por qué funcionó después.'],[M,'A ver. No me jodas, esa sí que no la vi.'],[P,'Por eso quería guardarla.'],[M,'Vale. Dame el lápiz.'],
 ],{encuadre:'ajedrez',prioridad:2,requiere:s=>s.vistos['social08:tableroPrestado'] && (s.relacion08?.(P,M)??0)>=10,efectos:[[P,M,4],[M,P,3]]}),
 escena('guardanPartida','cocina',[
  [P,'Puedo recogerlo si quieres estar solo.'],[M,'Déjalo ahí. Mañana seguimos.'],[P,'Pero mañana tocaba cambiar de tema.'],[M,'Tenías veinte minutos más sobre lo del elefante.'],[P,'¿Los quieres oír?'],[M,'Sí, gilipollas. Si no, no te lo habría preguntado.'],
 ],{encuadre:'ajedrez',prioridad:2,requiere:s=>s.vistos['social08:anotarPartida'] && s.vistos['social08:pabloMaxim:amigo'],efectos:[[P,M,3],[M,P,3]]}),
];

// Las extensiones son conversaciones distintas; el ID incluye el tramo de relación.
function pablo(base,bloques,final,tier) {
  const n=({hostil:0,tolera:1,amigo:2,maximo:3})[tier];
  return [...base,...bloques.slice(0,n).flat(),...final];
}
const tiers = r => r<0?'hostil':r<10?'tolera':r<20?'amigo':'maximo';
const dialogosPablo = {
 gabri: {
  clave:'pabloGabri', lugar:'cocina',
  base:[[G,'Pablo, ¿qué estás apuntando?'],[P,'Nada que te interese.']],
  bloques:[
   [[G,'¿Es sobre la casa?'],[P,'Sobre cómo se repartía la comida en los asedios.'],[G,'¿Era por orden de llegada?'],[P,'Así duraban poco las provisiones.']],
   [[G,'Puedes colocar la nevera con la puerta hacia la pared.'],[P,'Eso es un bloqueo, no un sistema de reparto.'],[G,'Pero es muy barato.'],[P,'En algunas plazas se anotaba cada ración en un registro.'],[G,'¿Y si perdías el registro?'],[P,'Te tocaba convencer al encargado sin ninguna prueba.']],
   [[G,'A mí se me da bien convencer a la gente.'],[P,'Precisamente por eso lo escribiría yo.'],[G,'¿Y a mí qué me toca?'],[P,'Pesar las raciones. Si no te fías de la balanza, se calibra con una pesa conocida.'],[G,'Ah, pensé que ibas a decir que no te fiabas de mí.'],[P,'Lo de la balanza tiene solución, Gabri.']],
  ],
  final:[[G,'Bueno, si hace falta una mano, avisa.'],[P,'Te tendré en cuenta.']],
 },
 maxim: {
  clave:'pabloMaxim', lugar:'cocina', requiere:s=>s.maxim08?.ajedrez>=2,
  base:[[M,'¿Qué coño estás escribiendo?'],[P,'Unas notas al margen de la partida.']],
  bloques:[
   [[M,'¿Sobre el caballo?'],[P,'Sobre la costumbre de adjudicarle personalidad a las piezas.'],[M,'Al mío adjudícale la costumbre de comerse tu peón.'],[P,'En eso es bastante constante.']],
   [[M,'¿Tenían caballos en la versión antigua?'],[P,'Sí. Y el elefante saltaba en diagonal.'],[M,'Eso explica por qué no puedes mover tu alfil antiguo como el mío.'],[P,'Exacto. Muchos cambios hicieron que el tablero se abriera antes.'],[M,'La gente se aburría de esperar su turno, supongo.'],[P,'Has resumido bastante bien una tarde de lectura.']],
   [[M,'¿Y qué hay de la reina?'],[P,'Antes su antecesor solo avanzaba una casilla en diagonal.'],[M,'Eso es casi como darle un peón extra.'],[P,'Hasta que empezó a moverse como lo hace hoy. Entonces todo cambió.'],[M,'¿Te sabes alguna partida de aquellas?'],[P,'Puedo enseñarte una, si tienes tiempo.']],
  ],
  final:[[M,'Bueno, déjame ver esas notas.'],[P,'No me muevas el caballo mientras leo.']],
 },
};
export function escenasPablo08(s) {
  return Object.entries(dialogosPablo).map(([id,{clave,lugar,requiere,base,bloques,final}])=>{
    const tier=tiers(s.relacion08?.(P,id)??0);
    const filas=tier==='hostil'
      ? id==='gabri'
        ? [[G,'Pablo, ¿qué estás haciendo?'],[P,'Nada.'],[G,'¿No me vas a contar alguna mierda histórica?'],[P,'No.']]
        : [[M,'¿Esas notas son sobre la partida?'],[P,'Son privadas.'],[M,'Solo era una pregunta.'],[P,'Y esa es mi respuesta.']]
      : pablo(base,bloques,final,tier);
    const meta=id==='maxim'?{prioridad:2,encuadre:'ajedrez',efectos:tier==='hostil'||tier==='maximo'?[]:[[P,M,3],[M,P,2]]}:{};
    return escena(`${clave}:${tier}`,lugar,filas,{requiere,...meta});
  });
}
