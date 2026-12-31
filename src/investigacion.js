export const visitas = {
  maxim: [
    "Buah, tío | Tienes cara de ser bastante gilipollas | Bueno, ¿me dejas entrar o qué?",
    [
      "¿Qué te ha pasado?",
      "Estaba fuera | Me he perdido | ¿Quieres que te haga un PowerPoint?",
    ],
    [
      "¿Por qué debería dejarte entrar?",
      "Because I fucking asked you | Tampoco es tan complicado",
    ],
    [
      "¿De dónde vienes?",
      "¿Y a ti qué coño te importa? | ¿Eres policía? | ¿Por qué te lo debería decir?",
    ],
  ],
  isma: [
    "¡Buah, qué tal, rey! | Menos mal que he encontrado una casa | Llevo dando vueltas por ahí un buen rato | Oye, tienes una entrada bastante guapa | Aunque yo cambiaría la puerta de sitio | ¿Me dejas pasar?",
    [
      "¿Qué te ha pasado?",
      "Buah, una movida tremenda | Estaba por aquí cerca | Y de repente había un bicho rarísimo en el bosque | He dicho: mira, rey, hasta aquí | Y he empezado a correr",
    ],
    [
      "¿Por qué debería dejarte entrar?",
      "Buah, porque soy buen chaval, rey | Además, si necesitas arreglar algo de la casa, yo entiendo de obras | Aunque igual te recomiendo cambiar más cosas de las necesarias",
    ],
    [
      "¿De dónde vienes?",
      "De Ceuta, rey. | Buen sitio. | Aunque hace tiempo que ando trabajando de un lado para otro",
    ],
  ],
};
export const evasivas = {
  gabri: [
    [
      "¿De dónde vienes?",
      "De por ahí | De una obra que había cerca | Tampoco me sé todos los nombres de las ciudades, jefe",
    ],
    [
      "¿Cómo se llamaba la empresa?",
      "Buah, ni idea | ¿Tú te sabes el nombre de todas las empresas para las que has trabajado?",
    ],
    [
      "¿Dónde vivías?",
      "En una casa | Con paredes y esas cosas | ¿Qué eres, Hacienda?",
    ],
    [
      "¿Por qué no recuerdas nada concreto?",
      "Porque estoy desempleado, no porque sea un puto demonio | Déjame ver el móvil",
    ],
  ],
  pablo: [
    [
      "¿De dónde vienes?",
      "La procedencia es un concepto mucho más complejo de lo que parece | A lo largo de la historia, las fronteras han cambiado constantemente | Un individuo puede nacer en un territorio | Y terminar perteneciendo a un país completamente diferente | Por tanto, considero que tu pregunta necesita una definición previa",
    ],
    [
      "Vale. ¿Dónde naciste?",
      "Bueno | En una población | Relativamente normal | Aunque no recuerdo exactamente su denominación",
    ],
    [
      "¿No venías del Imperio bizantino?",
      "No recuerdo haberte dicho eso | Quizá hayas confundido una de mis explicaciones históricas con una experiencia personal",
    ],
    [
      "¿Por qué sabes tanto de historia, pero no sabes dónde naciste?",
      "El conocimiento histórico y la memoria autobiográfica son conceptos diferentes | No considero que exista necesariamente una contradicción",
    ],
  ],
  switchboy: [
    [
      "¿De dónde vienes?",
      "Buah, de un sitio bastante guapo | Tenían muchas tiendas | Y vendían juegos",
    ],
    ["¿Cómo se llamaba?", "No me acuerdo, tío | ¿Te interesa una Switch?"],
    [
      "¿Dónde compraste la consola?",
      "En una tienda | Una bastante buena | 250 dólares y es tuya",
    ],
    [
      "¿Recuerdas a tu familia?",
      "Ah, sí | Bueno | No suelo hablar de esas cosas | ¿Has jugado al Mario Kart?",
    ],
  ],
  isma: [
    [
      "¿De dónde vienes?",
      "Buah, de una obra | Que quedaba a unas cuantas ciudades de aquí | No me acuerdo muy bien de cómo se llamaba aquello, rey",
    ],
    [
      "¿Dónde naciste exactamente?",
      "Pues por esa zona | Había muchas obras | Oye, hablando de obras, deberías revisar esa pared",
    ],
    [
      "¿Recuerdas cómo era tu ciudad?",
      "Buah, normal | Tenía edificios, calles y esas cosas | ¿Te puedo recomendar una cosa de la cocina?",
    ],
    [
      "¿No eras de Ceuta?",
      "¿Ceuta? | Buah, puede ser | Ya sabes que he estado en muchos sitios, rey",
    ],
  ],
};
export const historias = {
  rusia:
    "Que sí, pesado | Soy de Rusia | ¿Estás contento? | ¿Quieres también mi certificado de nacimiento?",
  ciudad:
    "De Ciudad Porcelana | Estaba currando en una obra | Hasta que encontraron motivos para despedirme | Motivos bastante discutibles, por cierto",
  trabajo:
    "Hacíamos movidas de construcción | Bueno, ellos hacían movidas de construcción | Yo supervisaba desde una distancia prudencial",
  obra: "Buah, rey, ¿te he contado lo del baño de una obra? | Estábamos construyendo un edificio | Y había un baño que todavía no estaba terminado | Total, que me entraron unas ganas increíbles de cagar | Y yo pensé: bueno, para eso está el baño | El problema es que todavía no estaba preparado para utilizarse | Buah, la que lié | Venían mis jefes preguntando quién había sido | Y yo salí del edificio como si estuviese jugando a League of Legends | No me pillaron, rey | Máster también en escapismo",
  amigos:
    "Una vez vino un colega mío a ayudarme en una obra | Le dije que moviera una cosa | El tío movió exactamente lo que no tenía que mover | Buah, empezaron a caer cosas | Yo le dije que hiciésemos como si no hubiésemos visto nada | Y estuvimos diez minutos mirando una pared | Fue una jornada bastante productiva",
  lol: "¿Tú juegas al LoL, rey? | Buah, yo soy Máster | Bueno, no te voy a decir que eres malo | Pero seguramente eres bastante malo | Si quieres te doy unos consejos | Lo primero es que dejes de hacer el gilipollas | Lo segundo ya te lo explico después",
};

export function habla(id, texto) {
  return texto.split(" | ").map((text) => ({ id, text }));
}
// Las mismas preguntas para ambas naturalezas. Los textos del archivo se reutilizan por clave.
export const recuerdos = {
  gabri: [
    historias.ciudad,
    "Construcciones Porcelana. | Mi carta de despido lleva el logo bien grande.",
    "Encima de una tienda, en Ciudad Porcelana.",
    "¿Quieres que te dé también el código postal?",
  ],
  pablo: [
    null,
    "En Constantinopla, a dos calles de las murallas.",
    "Precisamente. | Aunque nosotros nos llamábamos romanos.",
    "Sí sé dónde nací. | Constantinopla. | ¿Quieres que te dibuje el plano?",
  ],
  switchboy: [
    null,
    "Reino Champiñón, tío.",
    "En la tienda junto a la pista de karts del Reino Champiñón.",
    "Claro. | Mi hermano todavía me debe dos mandos.",
  ],
  isma: [
    visitas.isma[3][1],
    "En Ceuta, rey. | Allí empecé a trabajar de albañil.",
    "Desde la ventana de casa veía el puerto. | Buah, qué ganas de volver, rey.",
    "¡Claro, rey! | De Ceuta de toda la vida.",
  ],
};
