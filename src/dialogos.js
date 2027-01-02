export const elegir = (a) => a[Math.floor(Math.random() * a.length)];
export const personas = {
  levy: { nombre: "Levy Rozman" },
  viego: { nombre: 'Viego' },
  arqueologo: { nombre: 'Arqueólogo' },
  vigia: { nombre: "Mari" },
  mari: { nombre: "Mari" },
  plano: { nombre: "El Hombre del Plano" },
  doble: { nombre: "Juan²" },
  protagonista: { nombre: "Tú" },
  yorick: { nombre: "Yorick" },
  inspector: { nombre: "Inspector" },
  repartidor: { nombre: "Repartidor" },
  vendedor: { nombre: "Vendedor" },
  persona: { nombre: "Desconocido" },
  impostor: { nombre: "Desconocido" },
  jugador: { nombre: "Tú" },
  relato: { nombre: "La cabaña" },
  gabri: { nombre: "Gabri" },
  pablo: { nombre: "Pablo" },
  switchboy: { nombre: "Switchboy" },
  gojo: { nombre: "Gojo" },
  maxim: { nombre: "Maxim" },
  isma: { nombre: "Isma" },
  juan: {
    secuencia: [
      "¿Qué pasa?",
      "¿Sabes qué es lo peor?",
      "Que no me acuerdo de una mierda.",
      "Solo recuerdo que estaba en el bosque. Después, nada.",
    ],
    nombre: "Juan",
    entrada: [
      "Mierda, no sé dónde estoy. ¿Me dejas entrar, porfa?",
      "¿Esto es tu casa o me he metido en un Airbnb? ¿Me puedo quedar?",
    ],
    puerta: {
      "¿Quién eres?": "Juan. Creo. Sí, Juan. Me suena bastante.",
      "¿De dónde vienes?":
        "Del bosque. Había árboles y esas mierdas. Bastantes.",
      "¿Qué te ha pasado?":
        "Si supiese qué me ha pasado, probablemente no estaría aquí preguntándote dónde coño estoy.",
      "¿Por qué debería dejarte entrar?":
        "Porque soy gracioso. Y porque fuera hace un frío de cojones.",
    },
    saludo: [
      "Cinco minutitos más.",
      "¿Qué pasa?",
      "Estaba pensando. No ha funcionado.",
    ],
    casa: {
      "¿Recuerdas algo más?":
        "Sé que venía del bosque. El resto de mi cerebro ha decidido no colaborar.",
      "¿Y esa botella?":
        "He encontrado una botella. Considero que mi situación ha mejorado considerablemente.",
    },
    posturas: {
      suelo: [
        "¿Por qué estás en el suelo?",
        [
          "El suelo es gratis.",
          "Es una posición táctica.",
          "Me da pereza subir al sofá.",
        ],
      ],
      sofa: [
        "¿Te gusta el sofá?",
        ["Ni el mejor hotel tiene un sofá con esta forma. Ya tiene mi forma."],
      ],
    },
    primero: [
      "¿Cómo has dormido?",
      "Me he despertado sin saber dónde estaba. Pero esta vez había techo. Progreso.",
    ],
    otro: [
      "¿Qué opinas de Astolfo?",
      "Me ha preguntado si estaba vivo. Le he dicho que a ratos.",
    ],
  },
  astolfo: {
    nombre: "Astolfo",
    entrada: [
      "¡Holaaaa! Me perdí siguiendo un ruido. ¿Puedo quedarme esta noche?",
      "¡Buenas! La buena noticia es que estoy vivo. La mala es que no sé dónde estoy. ¿Me haces un hueco?",
    ],
    puerta: {
      "¿Quién eres?":
        "¡Astolfo! Me salí del camino porque oí algo silbar. Quería ver qué era.",
      "¿Qué había en el bosque?":
        "¡Pues no lo sé! Parecía una persona, pero corría de una manera rarísima. Así que decidí correr yo también.",
      "¿No tenías miedo?": "¡Claro que sí! ¡Pero ya estoy aquí!",
      "¿Por qué esta casa?":
        "Porque había una luz. Y porque dormir entre árboles empieza a perder la gracia después de unas cuantas horas.",
    },
    saludo: [
      "¡Hoy he decidido que va a ser un buen día!",
      "¿Podemos hacer algo? Me estoy aburriendo.",
      "¿Tienes comida?",
    ],
    casa: {
      "¿Qué oíste en el bosque?":
        "Un silbido. Primero delante, luego detrás. ¡Y cuando paré para escuchar, también paró!",
      "¿Qué te parece la cabaña?":
        "¡Muy acogedora! Aunque da un poquito de miedo. ¿Elegiste vivir aquí solo a propósito?",
      "Sí, buscaba tranquilidad.":
        "¡Ah! Entonces voy a intentar hablar más bajito. ¿Así está bien?",
    },
    posturas: {
      cama: [
        "¿Se duerme bien aquí?",
        [
          "¡Estupendamente! Aunque esa rama lleva toda la noche rascando el cristal.",
        ],
      ],
      butaca: [
        "¿Qué miras?",
        ["Desde aquí veo el pasillo. ¡Así puedo saludar a todo el que pase!"],
      ],
    },
    primero: [
      "¿Planes para hoy?",
      "¡Volver al camino! Bueno, a lo mejor mañana.",
    ],
    otro: [
      "¿Y Juan?",
      "Astolfo: ¿Juan, quieres salir un rato?\nJuan: No.\nAstolfo: ¿Y si nos quedamos aquí?\nJuan: Eso ya lo estás haciendo.",
    ],
  },
  monoco: {
    nombre: "Monoco",
    entrada: [
      "What a lovely feet",
      "Your floor is very interesting",
      "I have returned",
      "Do you sell shoes?",
      "Good evening, human. Probably",
      "Too many people",
      "Nice weather. Terrible forest",
      "I like your door",
      "No feet, no friendship",
      "You look confused",
      "Interesting collection of humans",
      "See you. Maybe",
      "Interesting door",
      "Good evening. Probably",
      "Nice floor",
      "You have a house",
      "Hm. Fascinating",
      "Goodbye",
    ],
    breve: true,
  },
};
export const noticias = [
  [
    "Desapariciones",
    "Las autoridades locales han informado de un aumento en el número de desapariciones denunciadas durante las últimas semanas. Varios de los desaparecidos fueron vistos por última vez en las inmediaciones del bosque. Se recomienda evitar los caminos secundarios durante la noche.",
  ],
  [
    "Vehículos abandonados",
    "Durante las últimas horas se han encontrado varios vehículos abandonados en las carreteras próximas a la zona forestal. Algunos presentan daños de origen desconocido. Por el momento no se ha establecido una relación oficial entre los incidentes.",
  ],
  [
    "Suplantaciones en el bosque",
    "Diversos testigos aseguran haber observado figuras humanoides de características anómalas en el interior del bosque. Algunos habitantes las relacionan con criaturas conocidas popularmente como wendigos. Las autoridades insisten en que todavía no existe una explicación confirmada.",
  ],
  [
    "Testimonios contradictorios",
    "La policía investiga varias denuncias sobre supuestos imitadores. Distintos testigos dicen haber reconocido a personas que, aparentemente, se encontraban en otro lugar a la misma hora. Las autoridades piden prudencia y desaconsejan difundir rumores sin verificar.",
  ],
  [
    "Aviso de seguridad",
    "Se recomienda a los residentes de viviendas aisladas mantener las puertas cerradas durante la noche y evitar desplazamientos innecesarios por las zonas forestales hasta nuevo aviso.",
  ],
];
