// Subtítulos ES y texto de locución EN. Los sufijos de voz son permanentes:
// al añadir una línea, elige un ID nuevo sin renumerar las anteriores.
function escena(tema, filas) {
  return Object.freeze(filas.map(([n, text, textEn, id = 'levy']) => Object.freeze({
    id, text, textEn, literal: true,
    ...(id === 'levy' ? { vozId: `levy09.${tema}.${n}` } : { sinVoz: true }),
  })));
}

export const levyPuerta09 = escena('puerta', [
  ['01', 'Hola. Soy Levy. He perdido el vuelo.', 'Hi. I’m Levy. I missed my flight.'],
  ['02', 'Iba a la India a jugar con Sarwagya Singh Kushwaha. Tiene tres años.', 'I was headed to India to play Sarwagya Singh Kushwaha. He’s three years old.'],
  ['03', 'A ver si lo he entendido. ¿Has perdido un vuelo para jugar al ajedrez con un niño de tres años?', 'Let me get this straight. You missed a flight to play chess with a three-year-old?', 'protagonista'],
  ['04', 'Sí. Y ahora tengo que preguntarle si me da la revancha sin haber jugado la primera.', 'Yeah. Now I have to ask him for a rematch without playing the first game.'],
  ['05', '¿Puedo pasar? Se me ha apagado el móvil. Ya ni siquiera puedo ver por cuánto he perdido el vuelo.', 'Can I come in? My phone died, so I can’t even see how badly I missed it anymore.'],
]);

export const levyDentro09 = Object.freeze({
  acepta: escena('acepta', [
    ['01', 'Gracias. Si ves un caballo en mi mochila, no está vivo. Ya me pasó una vez en un control.', 'Thanks. If you see a knight in my bag, it’s not alive. I’ve had this conversation at security.'],
  ]),
  rechaza: escena('rechaza', [
    ['01', 'Vale. Si el del camino me contesta, le pregunto a él. Buenas noches.', 'Okay. If the guy on the road ever answers me, I’ll ask him. Good night.'],
  ]),
  saludo: escena('saludo', [
    ['01', 'Ey. Dame un segundo, que he dejado al rey fatal. Bueno, qué más da, te escucho.', 'Hey. Give me a second, I’ve left my king in a horrible spot. You know what, never mind. What’s up?'],
  ]),
  sobreEl: escena('sobreel', [
    ['01', '¿Y tú quién eres exactamente?', 'And who exactly are you?', 'protagonista'],
    ['02', 'Soy Levy Rozman, jugador profesional de ajedrez. Mi CI es de 6967 puntos.', 'I’m Levy Rozman, professional chess player. My IQ is 6,967.', 'levy'],
    ['03', 'Estaba a punto de coger un vuelo a la India para jugar contra Sarwagya Singh Kushwaha. Tiene tres años. Al final perdí el vuelo.', 'I was about to take a flight to India to play Sarwagya Singh Kushwaha. He’s three years old. I missed the flight.', 'levy'],
    ['04', 'Sí, ya sé que suena raro. Por eso estoy aquí dándole vueltas a la partida.', 'Yes, I know it sounds strange. That’s why I’m here going over the game.', 'levy'],
    ['05', 'Estoy de pie porque estoy practicando mentalmente. No puedo dormir: el torneo es muy pronto y no dejo de repasar las líneas.', 'I’m standing here because I’m practicing mentally. I can’t sleep: the tournament is very soon and I keep going over the lines.', 'levy'],
  ]),
  iq: escena('iq', [
    ['01', '¿De verdad tienes 6967 de CI?', 'Do you really have an IQ of 6,967?', 'protagonista'],
    ['02', 'Antes del vuelo tenía 6968. No sé cuánto me van a quitar cuando vean que también he perdido el cargador.', 'It was six thousand nine hundred sixty-eight before the flight. I don’t know how much they take off for losing your charger, too.'],
    ['03', 'Lo medí yo. No me acuerdo de dónde puse el papel.', 'I tested myself. I don’t remember where I put the paper.'],
  ]),
  yorick: escena('yorick', [
    ['01', 'Lo de Astolfo no se arregla por saber qué pasó. Pero entiendo que quieras saberlo.', 'Knowing what happened won’t fix what happened to Astolfo. But I get why you want to know.'],
    ['02', 'Cuando sea de noche, mira el cuadro rojo de Yorick en el dormitorio principal. Si hay algo raro y tienes cámara, hazle una foto.', 'After dark, go look at Yorick’s red painting in the main bedroom. If something’s off and you have a camera, take a picture.'],
    ['03', 'Ven a buscarme si prefieres no ir solo.', 'Come get me if you’d rather not go alone.'],
  ]),
  noticias3: escena('noticias3', [
    ['01', '¿Viste las noticias de la tercera noche? Hoy no he tocado el volumen de la tele.', 'Did you see the news on the third night? I haven’t touched the TV volume all day.'],
    ['02', 'Si oyes algo en la casa, corta lo que estés haciendo y escucha. El revólver está debajo de tu cama, pero no tienes que ir a ver qué ha hecho el ruido.', 'If you hear something in the house, stop what you’re doing and listen. The revolver’s under your bed, but you don’t have to go see what made the noise.'],
    ['03', 'Prefiero que me despiertes por nada a que te lo guardes.', 'I’d rather you wake me up over nothing than keep it to yourself.'],
  ]),
  hellmari8: escena('hellmari8', [
    ['01', 'La octava noche vi a Hellmari. Por un segundo pensé que era Mari. Luego me di cuenta de que llevaba un rato sin parpadear.', 'I saw Hellmari on the eighth night. For a second I thought it was Mari. Then I realized she hadn’t blinked in a while.'],
    ['02', 'No sé qué quería. Lo que sí sé es que seguimos aquí. Si la vuelves a ver, ven a contármelo.', 'I don’t know what she wanted. I do know we’re still here. If you see her again, come tell me.'],
  ]),
  ayuda: escena('ayuda', [
    ['01', '¿Me puedes echar una mano?', 'Can you help me out?', 'protagonista'],
    ['02', 'Dame un segundo. Aquí hasta un cara o cruz me parece una decisión seria.', 'Give me a second. In this house, even a coin flip feels like a big decision.'],
  ]),
  ayudaSi: escena('ayudasi', [
    ['01', 'Vale, voy contigo. Dime por dónde empezamos.', 'Okay, I’m coming with you. Where do we start?'],
    ['02', 'Si hay que esperar, espero. No voy a mover por ti.', 'If we have to wait, I’ll wait. I’m not making your move for you.'],
  ]),
  ayudaNo: escena('ayudano', [
    ['01', 'Ahora mismo no. No te voy a decir que sí y luego dejarte tirado.', 'Not right now. I’m not going to say yes and then leave you hanging.'],
    ['02', 'Si cambia algo, ven a contármelo, ¿vale?', 'If anything changes, come tell me, okay?'],
  ]),
  maxim: escena('maxim', [
    ['01', 'Maxim, ¿y si hacemos una exhibición de ajedrez aquí? Traigo el tablero.', 'Maxim, what if we put on a chess exhibition here? I’ll bring the board.'],
    ['02', 'Como me juegues con cuatro minutos de ventaja, pongo yo el reloj.', 'If you’re playing me with a four-minute head start, I’m setting the clock.', 'maxim'],
    ['03', 'Tú pon el reloj. Yo pongo el cartel de «Entrada gratis»; si cobro, van a querer ver una partida buena.', 'You set the clock. I’ll put up a free admission sign. If I charge, they’ll expect a good game.'],
    ['04', 'No me vuelvas a vender como «el favorito local».', 'Don’t put me down as the local favorite again.', 'maxim'],
    ['05', 'Pues pongo «Maxim ya sabe dónde están las sillas».', 'Fine. I’ll put, “Maxim already knows where the chairs are.”'],
  ]),
  reparacion: escena('reparacion', [
    ['01', '¿Me ayudas a arreglar esto?', 'Will you help me fix this?', 'protagonista'],
    ['02', 'Puedo sujetar el marco. Si me das el martillo, tú sujeta el marco y vigílame a mí.', 'I can hold the frame. If you give me the hammer, you hold the frame and keep an eye on me.'],
    ['03', 'Eso ya encaja. No lo empujes más. Esta casa hace unos ruidos muy convincentes cuando va a romperse de verdad.', 'It fits now. Don’t push it any farther. This house has a very convincing way of telling you when it’s actually about to break.'],
  ]),
  ventana: escena('ventana', [
    ['01', 'Eso ha sido la ventana. ¿Estás bien?', 'That was the window. Are you okay?'],
    ['02', 'Vale, no te muevas todavía. Hay cristales a tus pies.', 'Okay, don’t move yet. There’s glass by your feet.'],
    ['03', 'Yo aguanto el marco mientras buscamos con qué taparlo. Luego ya averiguamos qué ha pasado.', 'I’ll hold the frame while we find something to cover it. We can figure out what happened later.'],
  ]),
  peticion: escena('peticion', [
    ['01', 'Si ves un enchufe libre, avísame. El del pasillo falla cada vez que miro el porcentaje.', 'Let me know if you find a free outlet. The one in the hall cuts out every time I check the battery.'],
    ['02', 'Y si encuentras mi peón blanco, no lo tires. Le dibujé una corona porque perdí la dama.', 'And if you find my white pawn, don’t throw it out. I drew a crown on it because I lost my queen.'],
  ]),
  elogio: escena('elogio', [
    ['01', 'Has visto lo que pasaba y te has parado un segundo antes de hacer nada. A mí eso me cuesta una barbaridad.', 'You saw what was happening and took a second before doing anything. I’m really bad at that.'],
    ['02', 'Bien jugado. Te lo digo en serio.', 'Well played. I mean it.'],
  ]),
  despedida: escena('despedida', [
    ['01', 'Te dejo. Si ves que sigo en la misma posición cuando vuelvas, no me lo digas.', 'I’ll let you go. If I’m still in the same position when you come back, don’t tell me.'],
  ]),
});

// Alternativas independientes, no una partida ni un diálogo secuencial.
export const levyAmbiente09 = escena('ambiente', [
  ['01', 'Peón a e4. Hoy no me voy a inventar la apertura.', 'Pawn to E four. I’m not making up an opening today.'],
  ['02', 'Peón negro a c5. Vale, sí me la voy a inventar.', 'Black pawn to C five. Okay, I am making it up.'],
  ['03', 'Caballo a f3. Por fin alguien sale de casa.', 'Knight to F three. Somebody finally leaves the house.'],
  ['04', 'Peón a d6. Ese me lo sé.', 'Pawn to D six. I know that one.'],
  ['05', 'Peón a d4. Si me lo comes, invitas tú.', 'Pawn to D four. If you take it, you’re buying.'],
  ['06', 'Caballo por d4. Hasta ahí llegaba mi preparación.', 'Knight takes on D four. That’s as far as my prep goes.'],
  ['07', 'Caballo a c3. Lo de dejar dormir a los caballos hasta el final era broma.', 'Knight to C three. I was joking about letting the knights sleep till the end.'],
  ['08', 'Peón a a6. Sí, juego la Najdorf en una casa donde no me atrevo a abrir la nevera.', 'Pawn to A six. Yeah, I’m playing the Najdorf in a house where I’m scared to open the fridge.'],
  ['09', 'Alfil a g5. ¿Esa clavada valía un café entero?', 'Bishop to G five. Was that pin worth an entire coffee?'],
  ['10', 'Alfil a e2. Tenía que haber hecho esto hace tres jugadas.', 'Bishop to E two. I should’ve done that three moves ago.'],
  ['11', 'Enroque corto. Mira, aquí por lo menos puedo cerrar una puerta.', 'Castle kingside. At least I can close a door here.'],
  ['12', 'Enroque largo. Nadie me ha preguntado si me parecía prudente.', 'Castle queenside. Nobody asked if I thought that was a good idea.'],
  ['13', 'Torre a e1. Levántate, que te toca.', 'Rook to E one. Get up, you’re on.'],
  ['14', 'Torre a d8. Esa columna estaba vacía hace un momento.', 'Rook to D eight. That file was empty a second ago.'],
  ['15', 'Dama a d2. Ah, sí, también tengo dama.', 'Queen to D two. Oh, right. I have a queen, too.'],
  ['16', 'Dama a h5. No pienso dar mate pastor. Solo estoy mirando.', 'Queen to H five. I’m not going for Scholar’s Mate. I’m just looking.'],
  ['17', 'Caballo a e5. Si aguanta ahí una jugada, me doy por satisfecho.', 'Knight to E five. I’ll be happy if it lasts one move there.'],
  ['18', 'Caballo a d5. Desde aquí parece una gran idea.', 'Knight to D five. Looks like a great idea from over here.'],
  ['19', 'Alfil por h7, jaque. Espera. ¿Y ahora qué?', 'Bishop takes H seven, check. Wait. Now what?'],
  ['20', 'Rey a h8. Me gustaría decir que estaba previsto.', 'King to H eight. I’d love to say I planned that.'],
  ['21', 'Torre por e8, jaque. Vale, ahora mira la última fila.', 'Rook takes E eight, check. Okay, now look at the back rank.'],
  ['22', 'Dama por f7, jaque. Hoy no dejo la dama colgada otra vez.', 'Queen takes F seven, check. I’m not hanging my queen again today.'],
  ['23', 'Peón a h3. Una casilla para el rey, un minuto de paz para mí.', 'Pawn to H three. One square for my king, one minute of peace for me.'],
  ['24', 'Peón a b4. Me preocupa más mi peón que la puerta de atrás.', 'Pawn to B four. I’m more worried about this pawn than I am about the back door.'],
  ['25', 'Peón por c6. No, por ahí no. Devuélvemelo un segundo.', 'Pawn takes C six. No, not that way. Give it back for a second.'],
  ['26', 'Alfil a b2. Por fin puedo ver el otro extremo del tablero.', 'Bishop to B two. I can finally see the other end of the board.'],
  ['27', 'Dama a a4, jaque. Si me preguntas qué viene luego, te miento.', 'Queen to A four, check. Ask me what comes next and I’ll lie.'],
  ['28', 'Caballo por f7. Sí, he visto la torre. Eso no quiere decir que haya visto lo demás.', 'Knight takes F seven. Yes, I saw the rook. That doesn’t mean I saw the rest of it.'],
  ['29', 'Torre a c7. No mires la evaluación todavía.', 'Rook to C seven. Don’t look at the evaluation yet.'],
  ['30', 'Peón a g8 y corono dama. ¿Dónde he puesto la otra dama?', 'Pawn to G eight, promote to a queen. Where did I put the other queen?'],
  ['31', 'Rey a f2. En un final sí que te dejan pasear.', 'King to F two. They actually let you go for a walk in an endgame.'],
  ['32', 'Torre a h8, mate. No he gritado. Estoy mejorando.', 'Rook to H eight, mate. I didn’t yell. I’m getting better.'],
  ['33', 'Alfil a f4. Ahí veo mejor qué piezas me faltan.', 'Bishop to F four. Now I can see what pieces I’m missing.'],
  ['34', 'Caballo a b5. No sé quién tiene más ganas de irse de esta esquina, él o yo.', 'Knight to B five. I don’t know which of us wants out of this corner more.'],
  ['35', 'Torre a a2. Eso cuenta como jugada. Como buena jugada, ya veremos.', 'Rook to A two. That counts as a move. Jury’s out on whether it counts as a good one.'],
  ['36', 'Dama a c2. Tenía un plan cuando la levanté.', 'Queen to C two. I had a plan when I picked it up.'],
]);
