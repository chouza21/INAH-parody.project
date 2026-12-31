# La Casa · 0.7.0-alpha.1 — Previa de sprites

Si tienes `LaCasa-0.7.0-alpha.1.html`, ábrelo directamente. Si tienes el ZIP, extrae todo y abre `index.html` desde la carpeta extraída. [Guía y controles](LEEME.txt).

Esta previa visual parte de la 0.6.3 y no incluye las nuevas cinemáticas ni las mecánicas de la 0.7 completa. [Cambios de sprites](SPRITES-07.md).

El televisor muestra el titular diario. La nevera indica el número de latas y beber no cambia la hora. E solo inicia interacciones. ↑ ↓ para elegir; Enter para avanzar y confirmar. Para salir selecciona Irse y pulsa Enter. ¿Qué tal? reúne temas personales y cotidianos. Opiniones reúne comentarios sobre otros residentes. Las aportaciones aparecen en verde y las decisiones importantes en un recuadro amarillo. **N** adelanta la noche.

Juan llega la primera noche. La segunda llamará Astolfo y, unos segundos después de tu decisión, Monoco. Consulta el boletín completo del tercer día, incluso si ya ha anochecido. Verlo entero es obligatorio para dormir el día 3. La primera persecución solo puede ocurrir en la noche 4. A partir de la tercera noche, Gojo visitará la cabaña para advertirte de lo que sucede en el bosque. No se aloja en la casa. Usa ↑ y ↓ para recorrer todas las preguntas e Intro para elegir. Para descubrir más conversaciones, prueba «¿Qué tal?», «Opiniones» y «Escuchar a…». Atiende todas las visitas antes de dormir. Para vivir el calendario completo desde el principio, elige Esc → Nueva partida (sustituye el guardado actual).

Gojo usa dos recortes de las imágenes aportadas. Como en la versión anterior, Gabri aparece en la puerta sin ropa de obra y Pablo utiliza un retrato en la silla de la cocina.


Teléfono e inventario

Empiezas con $20. Apunta al teléfono junto a la puerta y pulsa E. Un paquete cuesta $2 y añade seis cervezas al despertar. Solo puedes pedir uno por jornada. Si ya hay seis o más en la nevera al acostarte, alguien podría bebérselas todas antes del reparto. Pregunta por aportaciones a los huéspedes.

Pulsa I para consultar los objetos. Termina la primera conversación con Pablo para recibir su carta. Si aceptas el regreso de Juan, escucha el relato completo para recibir el colmillo. Enseña la carta a Switchboy y el colmillo a Pablo. Puedes conservarlos y decidir más adelante.

Esc abre los ajustes de voces y música. La 0.6.3 incluye 30 clips nuevos de Isma y Gabri, sin conexión. Pablo tiene un menú adicional: «Dime algo importante».

Las cervezas cuentan por jornada: a la tercera llega el mareo y a la sexta pierdes el conocimiento. No puedes beber mientras te persiguen. En la pantalla de muerte puedes reintentar el día o volver a empezar. El inventario muestra los requisitos que quedan para la reforma de Isma; iniciar la reforma abre el capítulo 2.

Desarrollo: Node 22.15+, `npm ci`, `npm run build`, `npm run test:estado` (sin navegador) y `npm test` (incluye Chromium o Brave). La partida se guarda en el navegador; conserva la ruta de index.html y el perfil si actualizas.