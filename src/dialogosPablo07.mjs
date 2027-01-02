const habla = (id, texto) => texto.split(' | ').map((text) => ({id, text}));
const pablo = (texto) => habla('pablo', texto);
const pabloVoz = (texto, vozId) => pablo(texto).map((l) => ({ ...l, vozId }));

export const colmilloPablo07 = {
  reservado: pablo('Todavía no he obtenido resultados concluyentes | Necesitaré algo más de tiempo | Prefiero no formular hipótesis precipitadas'),
  informe: [
    ...pablo('He conseguido obtener algunas conclusiones preliminares acerca del colmillo | Su morfología no corresponde con la de una dentadura humana normal | Existen irregularidades en su raíz | También presenta una estructura que parece haber sufrido diferentes transformaciones | Inicialmente consideré la posibilidad de que perteneciese a un animal desconocido | Sin embargo, después de analizar los testimonios de Juan y las emisiones informativas, encontré una posible explicación | Creo que estamos ante entidades conocidas como Wendigos | Dentro de los relatos sobrenaturales que he consultado, estas criaturas se relacionan con personas que recurrieron al canibalismo y terminaron perdiendo su naturaleza humana | Aunque nuestro caso parece presentar particularidades | Estas entidades pueden imitar la apariencia de sus víctimas | También pueden reproducir aspectos de su personalidad | Pero aparentemente presentan dificultades para conservar determinados recuerdos | Lo cual explicaría las contradicciones que hemos observado | En conclusión, estamos ante criaturas considerablemente peligrosas'),
    ...habla('protagonista', '¿No podías haber empezado por eso?'),
    ...pablo('Considero importante proporcionar contexto'),
  ],
};

export const aislamientoPablo07 = [
  pablo('Necesito algo de privacidad | He obtenido resultados que requieren una reflexión considerable | Preferiría que nadie entrase en esta habitación'),
  pablo('¿Has escuchado algo durante la noche? | ¿Alguien ha estado preguntando por mí? | No, no pasa nada | Simplemente necesito estar completamente seguro de algunas cosas'),
  pablo('Creo que finalmente estoy preparado para continuar | Necesito realizar una comprobación adicional | Y para eso necesitaremos otro tipo de evidencias'),
];

export const vecinosPablo07 = {
  juan: habla('juan', 'Pablo se ha encerrado en una habitación | Considero que por fin ha encontrado un sitio en el que podemos dejar de escucharle'),
  gabri: habla('gabri', 'Buah, el historiador está en su arco de personaje'),
  maxim: habla('maxim', 'Finalmente se ha callado | Es una mejora considerable para todos nosotros'),
  switchboy: habla('switchboy', 'Igual está intentando completar algún juego'),
  isma: habla('isma', 'Buah, rey, igual deberíamos dejarle tranquilo unos días'),
};

export const camaraPablo07 = pablo('He estado considerando una posibilidad | Algunas anomalías podrían ser difíciles de apreciar mediante observación directa | Sin embargo, una fotografía podría conservar determinados detalles | Necesito que consigas tres fotografías de acontecimientos paranormales | No fotografías de absolutamente cualquier cosa | Tres muestras que presenten características anormales');

const instrucciones = habla('nota', 'Instrucciones de calibración: conserva tres imágenes nítidas de fenómenos paranormales distintos. Compara los patrones de las tres muestras antes de ajustar la cámara.');
export const notasPablo07 = {
  pendientes: habla('nota', 'La muestra del bosque todavía está pendiente de examen. Comparar la raíz y la forma con las de una dentadura humana. Después, contrastar las diferencias con los testimonios de Juan y las emisiones de Canal 6.'),
  informe: habla('nota', 'Conclusión: las criaturas son Wendigos. | Son capaces de sustituir seres humanos e imitar su comportamiento. | Su origen parece estar relacionado con individuos que perdieron su humanidad tras recurrir al canibalismo. | Presentan alteraciones físicas difíciles de detectar mediante observación normal. | La fotografía podría permitir identificar determinadas irregularidades. | Se recomienda reunir tres muestras fotográficas de fenómenos paranormales.'),
  instrucciones,
  resumen: habla('protagonista', 'El cabrón podía resumir'),
};

export const calibracionPablo07 = pablo('Excelente | Estas muestras me han permitido identificar determinados patrones | He realizado algunas modificaciones en la cámara | Ahora debería ser posible reconocer irregularidades relacionadas con la naturaleza de los impostores | No obstante, recomiendo utilizarla con prudencia');

export const retratosPablo07 = {
  juan: pablo('Ah | Es el borracho que tenemos en el salón | No parece presentar ninguna alteración paranormal | Aunque existen otras alteraciones que resultan bastante evidentes'),
  maxim: pablo('Es el borde de mierda que tenemos en la despensa | No considero que sea necesario clasificarlo como una entidad sobrenatural | Su comportamiento resulta desagradable de una manera completamente humana'),
  gabri: pablo('Es Gabriel utilizando su dispositivo móvil | No observo ninguna irregularidad | Evidentemente, me refiero a irregularidades sobrenaturales'),
  gabriImpostor: pablo('Es Gabriel | Aunque hay algo en esta imagen que me resulta extraño | Necesitaría examinarlo con mayor detenimiento'),
  switchboy: pablo('Es el individuo que intenta vendernos una consola | No detecto ninguna característica anómala | Aparte de su absoluta incapacidad comercial'),
  switchboyImpostor: pablo('Es el individuo que intenta vendernos una consola | Sin embargo, hay determinadas irregularidades en la fotografía | No quiero adelantar conclusiones todavía'),
  isma: pablo('Es Isma | Probablemente esté pensando en mover algún mueble | No observo ninguna característica paranormal'),
  ismaImpostor: pablo('Es Isma | Hay algunos detalles que no terminan de resultar coherentes | Considero que deberíamos continuar observándolo'),
  vigia: pablo('Esto es interesante | Presenta características sobrenaturales | Sin embargo, no parecen coincidir completamente con las que espero encontrar en un Wendigo | Podría tratarse de una entidad diferente'),
};

export const conversacionesPablo07 = {
  PC01: pablo('El colmillo presenta una morfología considerablemente irregular. | No debería pertenecer a una dentadura humana convencional'),
  PC02: pablo('Uno de los aspectos más preocupantes es su capacidad de imitación. | Una criatura no necesita parecer exactamente humana. | Solamente necesita parecerlo lo suficiente'),
  PC03: pablo('Juan encontró un colmillo perteneciente a una criatura con apariencia humana. | Considero que existe una contradicción biológica evidente'),
  PC04: pablo('La fotografía permite conservar detalles que pueden pasar desapercibidos durante una observación rápida'),
  PC05: pablo('No todas las anomalías de esta vivienda parecen compartir un mismo origen'),
  PC06: pablo('He llegado a la conclusión de que necesitamos realizar una clasificación más precisa de las distintas entidades'),
  PC07: pabloVoz('Mari no presenta necesariamente las mismas características que Astolfo', 'pablo|La Vigía no presenta necesariamente las mismas características que Astolfo'),
  PC08: pablo('La vivienda podría estar experimentando modificaciones que no podemos explicar mediante la presencia de impostores'),
  PC09: pablo('He considerado la posibilidad de que las criaturas aprendan de sus víctimas. | Lo cual explicaría la precisión de sus imitaciones'),
  PC10: pablo('El conocimiento de una amenaza no implica necesariamente que sea posible evitarla'),
  PC11: pablo('Me preocupa especialmente la posibilidad de que una criatura pueda imitar a alguien que todavía está vivo'),
  PC12: pablo('El segundo Juan constituye uno de los acontecimientos más relevantes de nuestra investigación. | Aunque también fue considerablemente estúpido'),
  PC13: pablo('Los testimonios de Switchboy presentan determinadas inconsistencias. | Especialmente su afirmación de haber muerto y sobrevivido simultáneamente'),
  PC14: pablo('Maxim me ha sugerido que reduzca la extensión de mis informes. | Después me ha mandado a tomar por culo'),
  PC15: pablo('Considero que estamos progresando. | Lentamente. | Pero estamos progresando'),
};

// Las instrucciones y el informe escrito se leen en silencio.
export const vocesPablo07 = [
  ...Object.values(colmilloPablo07), ...aislamientoPablo07, ...Object.values(vecinosPablo07),
  camaraPablo07, notasPablo07.resumen, calibracionPablo07, ...Object.values(retratosPablo07),
  ...Object.values(conversacionesPablo07),
].flat();
