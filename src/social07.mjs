const lineas = (id, ...textos) => textos.map(text => ({id, text, literal:true}));
const G='gabri', S='switchboy', P='protagonista';
const pregunta = (label, lines, key, meta) => [label,()=>lines,key,meta];
export const gabriMarcha07 = lineas(G,'Buah, jefe.','Hoy empieza una nueva etapa en mi vida.','He conseguido curro.','Voy a dejar de ser un desempleado.','Nos vemos esta noche.');
export const gabriVuelve07 = lineas(G,'Buenas, jefe.','Tenemos una pequeña actualización.','Estoy desempleado otra vez.');
export const despidos07 = [
  lineas(G,'Estaba trabajando.','Bueno, técnicamente estaba mirando el móvil.','Me dijeron que lo guardase.','Lo guardé.','Luego me lo saqué otra vez.','Discrepancias laborales.'),
  lineas(G,'Me dijeron que tirase una pared.','Tiré una pared.','Resulta que no era esa pared.','Un error de comunicación.'),
  lineas(G,'El encargado era un tío bastante raro.','Me dijo que ya me conocía.','Pero yo no le había visto en mi puta vida.','Luego me dijo que había trabajado conmigo el día anterior.','Le dije que era gilipollas.','Me despidió.'),
];
const anteriores = {
  maxim:lineas('maxim','No va a durar ni un día.'),
  pablo:lineas('pablo','Estadísticamente, sus antecedentes laborales no resultan alentadores.'),
  isma:lineas('isma','Buah, ojalá le vaya bien, rey.'),
  juan:lineas('juan','¿Apostamos cuánto tarda en volver?'),
};
const posteriores = {
  maxim:[...lineas('maxim','Te dije que no durarías un día.'),...lineas(G,'He durado siete horas.'),...lineas('maxim','Patético.'),...lineas(G,'Una jornada prácticamente completa.')],
  isma:[...lineas('isma','Buah, rey, ¿qué ha pasado?'),...lineas(G,'Problemas con el jefe.'),...lineas('isma','¿Otra vez?'),...lineas(G,'Otra vez.'),...lineas('isma','Buah, tienes que mejorar la comunicación.')],
  pablo:[...lineas('pablo','Tu trayectoria laboral presenta una consistencia sorprendente.'),...lineas(G,'Gracias.'),...lineas('pablo','No era un cumplido.')],
};
const ritual = [
  ...lineas(P,'¿Recuerdas algo más del ritual?'),
  ...lineas(S,'Buah, tío.','Había cosas dibujadas en el suelo.','Y gente diciendo cosas rarísimas.'),
  ...lineas(P,'¿Qué decían?'),...lineas(S,'No sé.','Tenía los cascos puestos antes de que me noqueasen.'),
  ...lineas(P,'¿Y cómo escapaste?'),...lineas(S,'Morí.','Pero sobreviví.'),
  ...lineas(P,'Me estás contando exactamente lo mismo.'),...lineas(S,'Porque es exactamente lo que pasó.'),
];
const switchboy = [
  lineas(S,'Pablo dice que igual los tíos del bosque eran Wendigos.','No sé.','A mí me parecieron unos desgraciados.'),
  lineas(S,'Si esas criaturas pueden copiar personas, espero que ninguna copie mi partida guardada.'),
  lineas(S,'Buah, imagínate que un impostor se pone a vender otra Switch.','Sería competencia desleal.'),
  lineas(S,'Creo que durante el ritual escuché algo sobre volver.','No sé a qué se referían.'),
  lineas(S,'La cámara esa está bastante guapa.','¿Tiene modo Pokémon Snap?'),
  lineas(S,'¿Me estás haciendo una foto?','Espera, que farmee un poquito de aura.'),
  lineas(S,'Pablo dice que hay diferentes tipos de criaturas.','Como los Pokémon, básicamente.'),
  lineas(S,'No me interesa volver al lugar del ritual.','Ya he explorado suficiente.'),
];
export const switchFoto07 = switchboy[5];
export const vocesSocial07 = [gabriMarcha07,gabriVuelve07,...despidos07,...Object.values(anteriores),...Object.values(posteriores),ritual,...switchboy].flat();
export function datosSocial07(raw) {
  const n=raw?.social07?.despido;
  return {social07:{despido:Number.isInteger(n) && n>=0 && n<despidos07.length ? n : null}};
}
export function escogerDespido07(s,rng=Math.random) {
  return s.social07.despido ??= Math.min(despidos07.length-1,Math.floor(rng()*despidos07.length));
}
export function opcionesSocial07(s,id) {
  if (!s.apto(id) || s.noche) return [];
  const opts=[];
  const agregar=(label, lines, key, importante=false)=>{
    if (!s.vistos[key]) opts.push(pregunta(label,lines,key,{importante}));
  };
  const {trabajo,despido,ritual:volvio}=s.seis;
  if (anteriores[id] && trabajo===s.dia && !despido)
    agregar('¿Qué tal lo del trabajo de Gabri?',anteriores[id],'obra07:prev:'+id);
  if (posteriores[id] && despido && s.apto(G))
    agregar('Gabri ya ha vuelto de la obra.',posteriores[id],'obra07:post:'+id);
  if (id===G && despido && trabajo) {
    // La misma variante que el porche, también cuando el guardado es anterior a 0.7.
    const variante=s.social07?.despido ?? (trabajo % despidos07.length);
    agregar('¿Cómo te despidieron otra vez?',despidos07[variante],'despedido');
  }
  if (id===S) {
    if (volvio && s.dia>volvio && s.informeConocido07?.()) {
      agregar('¿Recuerdas algo más del ritual?',ritual,'ritual07',true);
      const k=[0,1,2,3,6,7].find(i=>!s.vistos['SW70'+(i+1)]);
      if (k!==undefined) agregar('¿Qué piensas de la investigación?',switchboy[k],'SW70'+(k+1));
    }
    if (s.tieneCamara07?.()) agregar('Enseñarle la cámara',switchboy[4],'SW705');
  }
  return opts;
}
