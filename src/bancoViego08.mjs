// Guion de Viego 0.8. Los números de línea son IDs de locución permanentes.
// No renumerar al editar o insertar líneas: asignar el siguiente número libre.
function escena(k, titulo, filas) {
  const lineas = Object.freeze(filas.map(([n, id, text, detalle]) => {
    // Viego 2 es exclusivo de la puerta; en el interior cualquier enfado usa Viego 5.
    const expresionInterior = !k.startsWith('VGPUERTA') && detalle?.expresion === 'viego2' ? 'viego5' : detalle?.expresion;
    const final = detalle?.expresion ? { ...detalle, expresion: expresionInterior } : detalle;
    return Object.freeze({
      id, text, literal: true, vozId: `${k}.${String(n).padStart(2, '0')}`,
      ...(final?.expresion ? { expresionId: 'viego' } : {}), ...final,
    });
  }));
  return Object.freeze({ k, titulo, lineas });
}

const escenas = [
  escena("VGPUERTA01", "Primera visita", [
    [1, "viego", "¿Isolde?"],
    [2, "relato", "…"],
    [3, "viego", "¿Dónde está?"],
    [4, "protagonista", "¿Quién?"],
    [5, "viego", "Mi esposa."],
    [6, "viego", "La he estado buscando durante demasiado tiempo."],
    [7, "viego", "Dime. ¿La has visto?"],
  ]),
  escena("VGPUERTA02", "¿Cómo es tu mujer?", [
    [1, "viego", "Su belleza superaba a la de cualquier flor."],
    [2, "viego", "Era bondadosa. Hermosa. Pura."],
    [3, "viego", "Ninguna otra mujer podría ocupar su lugar."],
    [4, "viego", "Ah, bueno, sí."],
    [5, "viego", "Está muerta."],
    [6, "protagonista", "¿Está muerta?"],
    [7, "viego", "Efectivamente."],
  ]),
  escena("VGPUERTA03", "Entonces, ¿cómo pretendes encontrarla?", [
    [1, "viego", "La muerte no puede separarnos."],
    [2, "viego", "Llevo varios días buscando entre estos árboles."],
    [3, "viego", "Aunque debo admitir que mi presencia aquí es consecuencia de un pequeño incidente."],
    [4, "protagonista", "¿Qué incidente?"],
    [5, "viego", "Una patada de Lee Sin.", {"expresion": "viego2"}],
    [6, "protagonista", "¿Una patada?"],
    [7, "viego", "Su definitiva me envió a este maldito bosque.", {"expresion": "viego2"}],
    [8, "viego", "Desde entonces no he conseguido regresar."],
    [9, "viego", "Sin embargo, quizás ella se encuentre aquí."],
  ]),
  escena("VGPUERTA04", "No he visto a Isolde.", [
    [1, "viego", "Comprendo."],
    [2, "viego", "Entonces no tengo motivos para permanecer aquí."],
    [3, "viego", "Continuaré mi búsqueda."],
    [4, "viego", "Isolde…"],
  ]),
  escena("VGPUERTA05", "Segunda visita", [
    [1, "viego", "He regresado."],
    [2, "viego", "No he conseguido encontrar a mi esposa."],
    [3, "viego", "Este bosque parece no tener fin."],
    [4, "viego", "Necesito descansar."],
    [5, "viego", "Permíteme entrar."],
  ]),
  escena("VGPUERTA06", "¿Por qué debería dejarte entrar?", [
    [1, "viego", "Puedo ofrecerte mis servicios."],
    [2, "viego", "Gankearé cuando sea necesario."],
    [3, "viego", "Te ayudaré a asegurar objetivos."],
    [4, "viego", "Tengo experiencia suficiente para combatir a nuestros enemigos."],
    [5, "viego", "Aunque debo advertirte que mi verdadero objetivo continúa siendo encontrar a Isolde."],
  ]),
  escena("VGPUERTA07", "Puedes entrar.", [
    [1, "viego", "Agradezco tu hospitalidad."],
    [2, "viego", "Permaneceré aquí hasta que encuentre lo que busco."],
  ]),
  escena("VGPUERTA08", "Entrada forzosa", [
    [1, "viego", "Ah, ¿que crees que tienes opción?", {"expresion": "viego1B"}],
  ]),
  escena("VGRETRATOS", "¿Has cambiado los cuadros de mi familia?", [
    [1, "protagonista", "¿Has cambiado los cuadros de mi familia?"],
    [2, "viego", "Sí."],
    [3, "protagonista", "¿Por qué?"],
    [4, "viego", "Consideré que esta estancia necesitaba una decoración más apropiada."],
    [5, "protagonista", "Todos los cuadros son de tu mujer."],
    [6, "viego", "Efectivamente.", {"expresion": "viego2"}],
    [7, "viego", "Ahora este lugar resulta considerablemente más soportable."],
    [8, "protagonista", "Es mi casa."],
    [9, "viego", "Comprendo."],
    [10, "relato", "…"],
    [11, "viego", "¿Y?"],
  ]),
  escena("VGQUITAR", "Devuelve los retratos de mi familia.", [
    [1, "protagonista", "Devuelve los retratos de mi familia. Si no, quitaré los tuyos."],
    [2, "viego", "Aparta la mano del marco.", {"expresion": "viego5"}],
    [3, "viego", "No te pido que la recuerdes como yo. Te pido que me dejes recordarla.", {"expresion": "viego2"}],
  ]),
  escena("VGINSPECCION", "Los retratos de Isolde", [
    [1, "relato", "Los retratos de tu familia ya no están. En todos los marcos hay pinturas de la misma mujer: Isolde."],
  ]),
  escena("VGRESPETO", "Si necesitas hablar de ella, te escucharé.", [
    [1, "protagonista", "Si necesitas hablar de ella, te escucharé."],
    [2, "viego", "No me pides que la olvide. Eso ya es más de lo que esperaba de este lugar."],
    [3, "viego", "Gracias."],
  ]),
  escena("VGAVISO:juan", "¿Qué ha pasado con los cuadros?", [
    [1, "juan", "Buah, ¿qué mierda?"],
    [2, "juan", "¿Quién coño ha cambiado los cuadros?"],
  ]),
  escena("VGAVISO:switchboy", "¿Qué ha pasado con los cuadros?", [
    [1, "switchboy", "Tío, creo que alguien ha cambiado las texturas de la casa."],
  ]),
  escena("VGAVISO:isma", "¿Qué ha pasado con los cuadros?", [
    [1, "isma", "Buah, rey, ¿desde cuándo tienes esos cuadros?"],
  ]),
  escena("VGAVISO:maxim", "¿Qué ha pasado con los cuadros?", [
    [1, "maxim", "¿Por qué coño hay fotografías de la misma mujer por todo el salón?"],
  ]),
  escena("VG01", "Isolde", [
    [1, "viego", "Isolde…"],
    [2, "viego", "¿Dónde te encuentras?"],
    [3, "viego", "Cada día que pasa sin ti es una eternidad."],
    [4, "protagonista", "¿Estás bien?"],
    [5, "viego", "No."],
  ]),
  escena("VG02", "El propósito", [
    [1, "viego", "Algunos hombres viven para alcanzar la gloria."],
    [2, "viego", "Otros viven para acumular riquezas."],
    [3, "viego", "Yo solamente deseo volver a verla."],
    [4, "viego", "Todo lo demás carece de importancia."],
  ]),
  escena("VG03", "Los fragmentos", [
    [1, "viego", "Debe quedar algo de ella en este lugar."],
    [2, "viego", "Un recuerdo. Una señal. Un fragmento."],
    [3, "viego", "Si encuentras algo extraño, tráemelo."],
    [4, "viego", "Podría tratarse de una parte de Isolde."],
  ]),
  escena("VG04", "El descanso", [
    [1, "protagonista", "Deberías dormir un poco."],
    [2, "viego", "¿Dormir?"],
    [3, "viego", "¿Para qué?"],
    [4, "viego", "Al despertar, ella seguirá sin estar aquí."],
    [5, "protagonista", "Bueno, pero estarás descansado."],
    [6, "viego", "No comprendes mi sufrimiento."],
  ]),
  escena("VG05", "La decoración", [
    [1, "viego", "Debemos sustituir más retratos."],
    [2, "viego", "Considero que tres imágenes de Isolde resultan insuficientes para una casa de este tamaño."],
  ]),
  escena("VG06", "El bosque", [
    [1, "viego", "He recorrido bosques, caminos y senderos."],
    [2, "viego", "He atravesado lugares en los que ningún hombre debería encontrarse."],
    [3, "viego", "Y, sin embargo, no he encontrado ninguna señal."],
    [4, "viego", "No importa. Continuaré."],
  ]),
  escena("VG07", "Lee Sin", [
    [1, "protagonista", "¿Cómo acabaste exactamente aquí?"],
    [2, "viego", "Estábamos disputando un objetivo."],
    [3, "viego", "Aquel desgraciado apareció."],
    [4, "viego", "Una patada."],
    [5, "viego", "Y ahora estoy rodeado de árboles y de un hombre intentando venderme una consola."],
    [6, "viego", "Jamás lo perdonaré."],
  ]),
  escena("VG08", "El sufrimiento", [
    [1, "viego", "El dolor es una compañía constante."],
    [2, "viego", "Al menos es una compañía que no me intenta vender una Nintendo Switch."],
  ]),
  escena("VG09", "Las flores", [
    [1, "viego", "Isolde apreciaba la delicadeza de las flores."],
    [2, "viego", "Cada vez que veo una, recuerdo su rostro."],
    [3, "viego", "Aunque ninguna puede compararse con ella."],
  ]),
  escena("VG10", "La casa", [
    [1, "viego", "Este lugar resulta extrañamente acogedor."],
    [2, "viego", "Si ignoramos los residentes."],
    [3, "viego", "Especialmente los residentes."],
  ]),
  escena("VG11", "El silencio", [
    [1, "viego", "Valoro los breves momentos de silencio que me ofrece este lugar."],
    [2, "viego", "Desafortunadamente, Pablo existe."],
  ]),
  escena("VG12", "Juan", [
    [1, "viego", "No comprendo cómo ese hombre puede vivir sin ningún propósito."],
    [2, "viego", "Permanece tumbado durante horas."],
    [3, "viego", "A veces envidio su capacidad de no pensar en absolutamente nada."],
  ]),
  escena("VG13", "Maxim", [
    [1, "viego", "Ese hombre se encuentra lleno de odio."],
    [2, "viego", "Sin embargo, no creo que comprenda el verdadero dolor."],
    [3, "viego", "Aunque debo admitir que su hostilidad resulta ocasionalmente entretenida."],
  ]),
  escena("VG14", "Gabri", [
    [1, "viego", "Gabri parece capaz de afrontar cualquier tragedia con una sonrisa."],
    [2, "viego", "O con su teléfono móvil."],
    [3, "viego", "Principalmente con su teléfono móvil."],
  ]),
  escena("VG15", "Isma", [
    [1, "viego", "No necesito sus consejos."],
    [2, "viego", "No superaré a Isolde."],
    [3, "viego", "Tampoco necesito aprender a jugar mejor en la jungla."],
  ]),
  escena("VG16", "Switchboy", [
    [1, "viego", "Me ha preguntado si deseo adquirir una consola."],
    [2, "viego", "Le he explicado mi tragedia."],
    [3, "viego", "Me ha ofrecido un descuento."],
    [4, "viego", "No estoy seguro de si me estaba escuchando."],
  ]),
  escena("VG17", "Pablo", [
    [1, "viego", "Aprecio su conocimiento."],
    [2, "viego", "Pero no necesito que compare mi vida sentimental con la de todos los monarcas de la historia."],
  ]),
  escena("VG18", "La televisión", [
    [1, "viego", "He observado vuestro extraño dispositivo."],
    [2, "viego", "Contiene numerosas historias."],
    [3, "viego", "Ninguna de ellas habla de Isolde."],
    [4, "viego", "Considero que es bastante inútil."],
  ]),
  escena("VG19", "Los recursos", [
    [1, "protagonista", "¿Necesitas algo?"],
    [2, "viego", "A Isolde."],
    [3, "protagonista", "Me refería a comida o bebida."],
    [4, "viego", "A Isolde."],
  ]),
  escena("VG20", "Objetivos", [
    [1, "viego", "He visto a varias criaturas en el bosque."],
    [2, "viego", "No he comprendido sus intenciones."],
    [3, "viego", "En cualquier caso, si aparece un objetivo importante, avísame."],
    [4, "viego", "Puedo asegurar objetivos."],
  ]),
  escena("VG21", "El precio de la consola", [
    [1, "viego", "¿Por qué ese hombre cambia constantemente el precio de su artefacto?"],
    [2, "viego", "No entiendo vuestra economía."],
    [3, "viego", "En mi época, las cosas se solucionaban de otra forma."],
  ]),
  escena("VG22", "La soledad", [
    [1, "viego", "A veces me pregunto si merezco encontrarla."],
    [2, "viego", "Después recuerdo que no podría soportar abandonarla."],
    [3, "viego", "Y continúo buscando."],
  ]),
  escena("VG23", "El amor", [
    [1, "viego", "No me pidas que explique lo que siento."],
    [2, "viego", "No existen palabras suficientes."],
    [3, "viego", "Todo cuanto he hecho ha estado motivado por ella."],
  ]),
  escena("VG24", "La habitación", [
    [1, "viego", "Este lugar tiene demasiadas paredes vacías."],
    [2, "viego", "Podríamos llenarlas con retratos."],
    [3, "protagonista", "No."],
    [4, "viego", "Comprendo tu postura."],
    [5, "relato", "…"],
    [6, "viego", "Seguiré considerándolo."],
  ]),
  escena("VG25", "Las entidades", [
    [1, "viego", "He sentido algo extraño en este bosque."],
    [2, "viego", "Algo que imita lo que una vez fue humano."],
    [3, "viego", "No permitiré que utilice su apariencia para engañarme."],
  ]),
  escena("VG26", "La pérdida", [
    [1, "viego", "Hay heridas que el tiempo no cura."],
    [2, "viego", "Solamente enseña a convivir con ellas."],
    [3, "viego", "Yo me niego a convivir con la mía."],
  ]),
  escena("VG27", "Mi reino", [
    [1, "viego", "No deseo destruir cuanto me rodea."],
    [2, "viego", "Deseo recuperar aquello que me fue arrebatado."],
    [3, "viego", "Aunque algunos no comprendan la diferencia."],
  ]),
  escena("VG28", "Por favor, puedes irte. No quiero que estés aquí.", [
    [1, "protagonista", "Por favor, puedes irte. No quiero que estés aquí."],
    [2, "protagonista", "No tienes opción.", {"expresion": "viego5"}],
  ]),
  escena("VG29", "Jungle Diff.", [
    [1, "protagonista", "Jungle Diff.", {"expresion": "viego5"}],
    [2, "viego", "¿Deseas morir?", {"expresion": "viego5"}],
    [3, "relato", "…", {"expresion": "viego5"}],
  ]),
  escena("VG30", "El farmeo", [
    [1, "viego", "He acumulado una cantidad considerable de recursos."],
    [2, "viego", "He derrotado a mis enemigos."],
    [3, "viego", "He asegurado varios objetivos."],
    [4, "viego", "Y aun así, Isma considera que el problema es la jungla."],
    [5, "viego", "No comprendo a ese hombre."],
  ]),
  escena("VG31", "El dolor eterno", [
    [1, "viego", "La mayor de las victorias sería insignificante si no pudiera compartirla con ella."],
    [2, "viego", "Todos los tesoros del mundo carecen de valor."],
    [3, "protagonista", "Pablo dice que depende del tesoro."],
    [4, "viego", "No me sorprende."],
  ]),
  escena("VG32", "La reputación", [
    [1, "protagonista", "Los demás dicen que eres un simp."],
    [2, "viego", "No conozco ese concepto."],
    [3, "protagonista", "Básicamente estás demasiado obsesionado con tu mujer."],
    [4, "viego", "Entonces todos ellos son incapaces de comprender el amor.", {"expresion": "viego2"}],
  ]),
  escena("VG33", "Una conversación normal", [
    [1, "protagonista", "¿Puedes hablarme de algo que no sea Isolde?"],
    [2, "viego", "Por supuesto."],
    [3, "relato", "…"],
    [4, "viego", "Isolde tenía una afición que…"],
    [5, "protagonista", "Viego."],
    [6, "viego", "¿Qué?"],
  ]),
  escena("VG34", "El retrato favorito", [
    [1, "viego", "De todos los retratos que he colocado, ese es mi favorito."],
    [2, "protagonista", "Son todos de la misma persona."],
    [3, "viego", "Precisamente."],
  ]),
  escena("VG35", "El jugador", [
    [1, "viego", "No comprendo del todo tus motivaciones."],
    [2, "viego", "Has permitido que todos estos individuos permanezcan bajo tu techo."],
    [3, "viego", "Quizás poseas una paciencia que yo ya he perdido."],
  ]),
  escena("VG36", "La búsqueda", [
    [1, "viego", "Aunque tenga que recorrer cada rincón de este bosque…"],
    [2, "viego", "Aunque deba enfrentarme a todas las criaturas que lo habitan…"],
    [3, "viego", "Encontraré lo que busco."],
  ]),
  escena("VG37", "El amor perdido", [
    [1, "viego", "Echo de menos a Isolde.", {"musica": "viegoRomantico"}],
    [2, "viego", "Algún día la recuperaré."],
    [3, "viego", "Aunque deba enfrentarme al mundo entero para conseguirlo."],
  ]),
  escena("VG38", "El mundo moderno", [
    [1, "viego", "He conocido numerosos guerreros en mi vida."],
    [2, "viego", "Ninguno me había preguntado antes si deseaba comprar una consola, apostar dinero o jugar al ajedrez."],
    [3, "viego", "Vuestro mundo es verdaderamente fascinante."],
    [4, "viego", "Y profundamente estúpido."],
  ]),
  escena("VGB01", "Más sobre Viego", [
    [1, "viego", "Isolde... Cada día que transcurre sin ti hace que este mundo me parezca todavía más vacío."],
  ]),
  escena("VGB02", "Más sobre Viego", [
    [1, "viego", "Algunos hombres buscan riquezas. Otros buscan poder. Yo solo deseo recuperar aquello que me fue arrebatado."],
  ]),
  escena("VGB03", "Más sobre Viego", [
    [1, "viego", "¿Has encontrado algún objeto extraño últimamente? Quizá contenga un fragmento de Isolde."],
  ]),
  escena("VGB04", "Más sobre Viego", [
    [1, "viego", "No me interesa el pasado de las criaturas de este bosque. Únicamente me interesa saber si han visto a mi mujer."],
  ]),
  escena("VGB05", "Más sobre Viego", [
    [1, "viego", "La muerte no puede destruir un amor verdadero."],
  ]),
  escena("VGB06", "Más sobre Viego", [
    [1, "viego", "He comenzado a sospechar que Isolde no se encuentra en esta región. Pero no puedo abandonar la búsqueda."],
  ]),
  escena("VGB07", "Más sobre Viego", [
    [1, "viego", "¿Tienes alguna noticia de Isolde? No. Por supuesto que no."],
  ]),
  escena("VGB08", "Más sobre Viego", [
    [1, "viego", "Ese cuadro no está colocado correctamente. Isolde merece un lugar más digno."],
  ]),
  escena("VGB09", "Más sobre Viego", [
    [1, "viego", "¿Por qué ese hombre duerme permanentemente abrazado a una botella?"],
  ]),
  escena("VGB10", "Más sobre Viego", [
    [1, "viego", "Hay más sufrimiento en mi corazón que muebles en esta miserable residencia."],
  ]),
  escena("VGB11", "Más sobre Viego", [
    [1, "viego", "No entiendo por qué el hombre de los cascos insiste en venderme una consola."],
  ]),
  escena("VGB12", "Más sobre Viego", [
    [1, "viego", "No necesito una Nintendo Switch. Necesito a mi mujer."],
  ]),
  escena("VGB13", "Más sobre Viego", [
    [1, "viego", "La oscuridad de este bosque me resulta extrañamente familiar."],
  ]),
  escena("VGB14", "Más sobre Viego", [
    [1, "viego", "Si una de esas criaturas se hiciera pasar por Isolde... No. Ni siquiera quiero imaginarlo."],
  ]),
  escena("VGB15", "Más sobre Viego", [
    [1, "viego", "No comprendo cómo alguien puede pasar todo el día observando un teléfono."],
  ]),
  escena("VGB16", "Más sobre Viego", [
    [1, "viego", "¿Qué es exactamente un capuchino?"],
  ]),
  escena("VGB17", "Más sobre Viego", [
    [1, "viego", "Me resulta ofensivo que me comparen constantemente con otros hombres de cabellera blanca."],
  ]),
  escena("VGB18", "Más sobre Viego", [
    [1, "viego", "Ese tal Maxim parece cargar con una ira considerable. Quizá comprenda mi sufrimiento."],
  ]),
  escena("VGMX01", "Sasuke", [
    [1, "maxim", "Buah, no he visto a nadie más putamente edgy desde que vi a Sasuke en Naruto."],
    [2, "viego", "No conozco a ese individuo."],
    [3, "maxim", "Os llevaríais de puta madre."],
    [4, "viego", "¿También ha perdido a alguien importante?"],
    [5, "maxim", "Sí. La capacidad de mantener una conversación normal."],
  ]),
  escena("VGMX02", "Dos personas farmeando aura", [
    [1, "viego", "El dolor fortalece el espíritu."],
    [2, "maxim", "Cállate."],
    [3, "viego", "He sufrido pérdidas que ningún hombre debería experimentar.", {"expresion": "viego2"}],
    [4, "maxim", "Yo estoy sufriendo una ahora mismo."],
    [5, "viego", "¿Qué has perdido?"],
    [6, "maxim", "Mi puto silencio."],
  ]),
  escena("VGMX03", "Ajedrez", [
    [1, "maxim", "¿Sabes jugar al ajedrez?"],
    [2, "viego", "He gobernado ejércitos."],
    [3, "viego", "He dirigido guerreros."],
    [4, "viego", "He afrontado batallas cuya importancia…"],
    [5, "maxim", "Es una pregunta de sí o no."],
    [6, "viego", "No."],
  ]),
  escena("VGPA01", "historia del simpeo", [
    [1, "pablo", "Desde tiempos inmemoriales, el simpeo ha sido una práctica que ha evolucionado considerablemente."],
    [2, "pablo", "El contexto cambia dependiendo de la época."],
    [3, "pablo", "Sin embargo, el principio fundamental se mantiene."],
    [4, "viego", "¿De qué estás hablando?"],
    [5, "pablo", "De un hombre arrastrándose por una mujer."],
    [6, "pablo", "Tenemos ejemplos en numerosas civilizaciones."],
    [7, "pablo", "Napoleón, por ejemplo."],
    [8, "pablo", "O nuestro compañero Diego."],
    [9, "viego", "Mi nombre es Viego.", {"expresion": "viego2"}],
    [10, "pablo", "Efectivamente."],
  ]),
  escena("VGPA02", "las cartas", [
    [1, "pablo", "Bueno, por lo menos tú no has llegado al nivel de escribir cartas de amor desesperadas."],
    [2, "pablo", "Arrastrándote por tu mujer incluso después de perderla."],
    [3, "viego", "Pero…"],
    [4, "viego", "¿Cómo sabes?"],
    [5, "pablo", "Efectivamente, el oso es Bonilla."],
    [6, "relato", "…"],
  ]),
  escena("VGPA03", "una explicación histórica", [
    [1, "pablo", "Resulta curioso cómo determinadas figuras históricas han permitido que sus relaciones personales condicionasen decisiones políticas."],
    [2, "viego", "No comprendes la magnitud de mi amor."],
    [3, "pablo", "Eso es exactamente lo que dijeron algunos de ellos."],
    [4, "viego", "No soy comparable con esos hombres."],
    [5, "pablo", "Tengo una lista bastante extensa."],
    [6, "pablo", "Podemos empezar por el siglo XVIII."],
  ]),
  escena("VGPA04", "una conversación sorprendentemente sincera", [
    [1, "pablo", "¿Crees que ella habría querido que siguieras viviendo de esta manera?"],
    [2, "viego", "No lo sé."],
    [3, "pablo", "¿Has considerado esa posibilidad?"],
    [4, "viego", "Constantemente."],
    [5, "viego", "Y aun así no soy capaz de abandonar mi búsqueda."],
    [6, "pablo", "Comprendo."],
  ]),
  escena("VGIS01", "ya la superarás", [
    [1, "viego", "La vida carece de sentido sin ella."],
    [2, "isma", "Buah, no te preocupes, rey."],
    [3, "isma", "Ya la superarás."],
    [4, "viego", "¡NO!", {"expresion": "viego5"}],
    [5, "viego", "¡No debo superarla!", {"expresion": "viego5"}],
    [6, "viego", "¡Debo recuperarla!", {"expresion": "viego5"}],
    [7, "isma", "Me cago en todo, este tío es insalvable."],
  ]),
  escena("VGIS02", "Jungle Diff", [
    [1, "isma", "Buah, rey, ¿cómo que llevas doscientos de farmeo por encima del jungla rival?"],
    [2, "viego", "Efectivamente."],
    [3, "isma", "¿Y llevas ocho kills?"],
    [4, "viego", "Así es."],
    [5, "isma", "¿Pero te han robado un dragón?"],
    [6, "viego", "Ha sido un pequeño inconveniente."],
    [7, "isma", "Jungle Diff.", {"expresion": "viego5"}],
    [8, "viego", "Voy a destruirte.", {"expresion": "viego5"}],
    [9, "isma", "Buah, rey, no te enfades."],
    [10, "isma", "Es que hay que asegurar los objetivos."],
  ]),
  escena("VGIS03", "el consejo sentimental", [
    [1, "isma", "Buah, Viego, deberías conocer a más gente."],
    [2, "viego", "No deseo conocer a nadie más."],
    [3, "isma", "Hombre, rey, es que llevas varios días hablando de lo mismo."],
    [4, "viego", "Mi amor es eterno."],
    [5, "isma", "Ya, pero es que también puedes hablar del tiempo."],
    [6, "viego", "El tiempo no ha reducido mi sufrimiento."],
    [7, "isma", "Me cago en todo."],
  ]),
  escena("VGIS04", "el máster", [
    [1, "isma", "¿Sabías que soy máster?"],
    [2, "viego", "¿Maestro de qué disciplina?"],
    [3, "isma", "Del LoL, rey."],
    [4, "viego", "Fascinante."],
    [5, "isma", "Si quieres te enseño a jugar jungla."],
    [6, "viego", "No lo necesito.", {"expresion": "viego2"}],
    [7, "isma", "Pues asegúrate los dragones."],
  ]),
  escena("VGIS05", "una reforma", [
    [1, "isma", "Buah, rey, he estado pensando en mover ese cuadro dos centímetros."],
    [2, "viego", "No toques a Isolde.", {"expresion": "viego2"}],
    [3, "isma", "Que es un cuadro, cabrón."],
    [4, "viego", "No lo toques.", {"expresion": "viego2"}],
    [5, "isma", "Vale, vale. No me pillen tomentón."],
  ]),
  escena("VGIS06", "una posibilidad de amistad", [
    [1, "isma", "Oye, rey, ahora en serio."],
    [2, "isma", "Si necesitas ayuda con algo, puedes decirlo."],
    [3, "viego", "No creo que puedas ayudarme."],
    [4, "isma", "Bueno, pero por lo menos puedes quedarte aquí."],
    [5, "viego", "Agradezco tu ofrecimiento."],
    [6, "isma", "De nada, jungla."],
    [7, "viego", "Estabas haciéndolo bien."],
  ]),
  escena("VGSW01", "Ganondorf", [
    [1, "switchboy", "Buah, tío, tú no pretendes sumir un reino entero en la oscuridad, ¿verdad?"],
    [2, "viego", "No."],
    [3, "viego", "Naturalmente que no."],
    [4, "switchboy", "Es que me recuerdas bastante a Ganondorf."],
    [5, "viego", "Yo salvaría mi reino."],
    [6, "viego", "No lo sumiría en la oscuridad."],
    [7, "switchboy", "Ah, vale."],
    [8, "switchboy", "¿Quieres comprar una Switch?"],
  ]),
  escena("VGSW02", "Zelda", [
    [1, "switchboy", "Tío, ¿y si buscas a tu mujer como Link busca a Zelda?"],
    [2, "viego", "¿Quiénes son esos individuos?"],
    [3, "switchboy", "Mira, si me compras la Switch te lo puedo enseñar."],
    [4, "viego", "No necesito tu artefacto."],
    [5, "switchboy", "Es que creo que te gustaría."],
  ]),
  escena("VGSW03", "Pokémon", [
    [1, "switchboy", "Si tú fueses un Pokémon, serías de tipo fantasma."],
    [2, "viego", "No soy una criatura de esa naturaleza."],
    [3, "switchboy", "Y posiblemente de tipo siniestro."],
    [4, "viego", "No comprendo tus palabras."],
    [5, "switchboy", "Es una combinación bastante guapa."],
    [6, "viego", "Comprendo."],
    [7, "viego", "Gracias, supongo."],
  ]),
  escena("VGGA01", "el amor verdadero", [
    [1, "viego", "Gabri."],
    [2, "viego", "Tú comprendes lo que significa amar profundamente a alguien, ¿verdad?"],
    [3, "gabri", "¿Qué?"],
    [4, "viego", "Desearías proteger aquello que más amas."],
    [5, "gabri", "Ah, bueno."],
    [6, "gabri", "Si mi móvil cuenta como mujer, entonces sí."],
    [7, "viego", "¿Tu móvil?"],
    [8, "gabri", "Yo también destruiría un reino entero si alguien me quitase el móvil."],
    [9, "gabri", "Posiblemente intentaría conquistar el mundo."],
    [10, "viego", "Finalmente."],
    [11, "viego", "Alguien que comprende mi situación."],
  ]),
  escena("VGGA02", "las fotos", [
    [1, "gabri", "¿No tienes fotos de tu mujer en el móvil?"],
    [2, "viego", "No poseo un dispositivo como el tuyo."],
    [3, "gabri", "Buah, pues te estás perdiendo bastantes cosas."],
    [4, "viego", "He sustituido los retratos del salón."],
    [5, "gabri", "Bueno, eso es como una galería, pero más incómoda."],
  ]),
  escena("VGGA03", "una recomendación laboral", [
    [1, "gabri", "Tío, deberías buscar trabajo."],
    [2, "viego", "He gobernado un reino."],
    [3, "gabri", "Pues tienes experiencia."],
    [4, "viego", "No necesito empleo."],
    [5, "gabri", "Yo tampoco."],
    [6, "gabri", "Bueno, técnicamente nadie quiere contratarme."],
  ]),
  escena("VGJU01", "la gótica culona", [
    [1, "juan", "Buah, Diego."],
    [2, "viego", "Viego."],
    [3, "juan", "Tu mujer no sería por casualidad una gótica culona."],
    [4, "viego", "¿Qué?"],
    [5, "viego", "No comprendo ese concepto."],
    [6, "viego", "Parece un término demasiado moderno para mí."],
    [7, "viego", "Mi esposa era una bella flor."],
    [8, "viego", "Hermosa, atractiva y pura."],
    [9, "juan", "Buah, pues menuda mierda de mujer.", {"expresion": "viego5"}],
    [10, "viego", "¿Qué has dicho?", {"expresion": "viego5"}],
    [11, "viego", "Voy a destruirte ahora mismo.", {"expresion": "viego5"}],
    [12, "juan", "Vale, vale, vale.", {"expresion": "viego5"}],
    [13, "juan", "Acepto que tu mujer quizás esté cerca del nivel de una gótica culona.", {"expresion": "viego5"}],
    [14, "viego", "Te aconsejo que no vuelvas a pronunciar su nombre.", {"expresion": "viego5"}],
    [15, "juan", "Bueno."],
  ]),
  escena("VGJU02", "la solución de Juan", [
    [1, "viego", "No encuentro consuelo en nada."],
    [2, "juan", "¿Has probado el Jäger?"],
    [3, "viego", "Ninguna bebida podrá devolverme a mi esposa."],
    [4, "juan", "Ya, bueno."],
    [5, "juan", "Pero igual te ayuda a dejar de dar por culo un rato."],
    [6, "viego", "No estoy interesado."],
    [7, "juan", "Tú te lo pierdes."],
  ]),
  escena("VGJU03", "vivir sin preocupaciones", [
    [1, "viego", "¿Cómo eres capaz de permanecer ahí tumbado sin preocuparte por nada?"],
    [2, "juan", "No sé."],
    [3, "viego", "¿No tienes ningún objetivo?"],
    [4, "juan", "Dormir."],
    [5, "viego", "¿Ninguna ambición?"],
    [6, "juan", "Conseguir más Jäger."],
    [7, "viego", "¿Nada más?"],
    [8, "juan", "Las góticas culonas."],
    [9, "viego", "Comprendo."],
  ]),
  escena("VGJU04", "dos maneras de afrontar el mundo", [
    [1, "juan", "Tío, piensas demasiado."],
    [2, "viego", "No puedo dejar de pensar en ella."],
    [3, "juan", "Pues no pienses."],
    [4, "viego", "No funciona de esa manera."],
    [5, "juan", "A mí me funciona."],
    [6, "viego", "Eso explica muchas cosas."],
  ]),
  escena("VGREACCION:maxim:1", "¿Qué te parece Viego?", [
    [1, "maxim", "Es el ser humano más edgy que he conocido."],
  ]),
  escena("VGREACCION:maxim:2", "¿Qué te parece Viego?", [
    [1, "maxim", "Si vuelve a hablarme de su mujer, me voy."],
  ]),
  escena("VGREACCION:maxim:3", "¿Qué te parece Viego?", [
    [1, "maxim", "Nunca pensé que echaría de menos cuando Pablo me contaba cosas."],
  ]),
  escena("VGREACCION:maxim:4", "¿Qué te parece Viego?", [
    [1, "maxim", "Por lo menos sabe quedarse quieto en el pasillo."],
  ]),
  escena("VGREACCION:pablo:1", "¿Qué te parece Viego?", [
    [1, "pablo", "Su situación sentimental constituye un caso de estudio fascinante."],
  ]),
  escena("VGREACCION:pablo:2", "¿Qué te parece Viego?", [
    [1, "pablo", "Creo que podría escribir un ensayo sobre él."],
  ]),
  escena("VGREACCION:pablo:3", "¿Qué te parece Viego?", [
    [1, "pablo", "Se parece considerablemente a determinadas figuras de la historia."],
  ]),
  escena("VGREACCION:pablo:4", "¿Qué te parece Viego?", [
    [1, "pablo", "Me gustaría preguntarle por sus cartas de amor."],
  ]),
  escena("VGREACCION:isma:1", "¿Qué te parece Viego?", [
    [1, "isma", "Buah, rey, ese tío necesita salir un poco."],
  ]),
  escena("VGREACCION:isma:2", "¿Qué te parece Viego?", [
    [1, "isma", "No hay quien lo ayude."],
  ]),
  escena("VGREACCION:isma:3", "¿Qué te parece Viego?", [
    [1, "isma", "Como jungla no sé, pero como simp es challenger."],
  ]),
  escena("VGREACCION:isma:4", "¿Qué te parece Viego?", [
    [1, "isma", "He intentado aconsejarle y casi me mata."],
  ]),
  escena("VGREACCION:gabri:1", "¿Qué te parece Viego?", [
    [1, "gabri", "Buah, está enamoradísimo."],
  ]),
  escena("VGREACCION:gabri:2", "¿Qué te parece Viego?", [
    [1, "gabri", "Yo también estaría así si perdiese mi móvil."],
  ]),
  escena("VGREACCION:gabri:3", "¿Qué te parece Viego?", [
    [1, "gabri", "Creo que nunca le he escuchado hablar de otra cosa."],
  ]),
  escena("VGREACCION:gabri:4", "¿Qué te parece Viego?", [
    [1, "gabri", "Tiene más fotos de su mujer que yo memes guardados."],
  ]),
  escena("VGREACCION:switchboy:1", "¿Qué te parece Viego?", [
    [1, "switchboy", "Tío, es literalmente un jefe final de un videojuego."],
  ]),
  escena("VGREACCION:switchboy:2", "¿Qué te parece Viego?", [
    [1, "switchboy", "Creo que una Switch podría distraerle bastante."],
  ]),
  escena("VGREACCION:switchboy:3", "¿Qué te parece Viego?", [
    [1, "switchboy", "Me preocupa que algún día intente conquistar Hyrule."],
  ]),
  escena("VGREACCION:switchboy:4", "¿Qué te parece Viego?", [
    [1, "switchboy", "No sé cómo venderle una consola a alguien que solamente quiere encontrar a su mujer."],
  ]),
  escena("VGREACCION:juan:1", "¿Qué te parece Viego?", [
    [1, "juan", "Buah, menudo simp."],
  ]),
  escena("VGREACCION:juan:2", "¿Qué te parece Viego?", [
    [1, "juan", "Habla demasiado de su mujer."],
  ]),
  escena("VGREACCION:juan:3", "¿Qué te parece Viego?", [
    [1, "juan", "Le he recomendado Jäger y no me ha hecho caso."],
  ]),
  escena("VGREACCION:juan:4", "¿Qué te parece Viego?", [
    [1, "juan", "Seguro que nunca ha conocido a una gótica culona de verdad."],
  ]),
];
export const bancoViego08 = Object.freeze(Object.fromEntries(escenas.map((s) => [s.k, s])));
export const vocesViego08 = () => escenas.flatMap((s) => s.lineas).filter((l) => l.id !== 'relato');
