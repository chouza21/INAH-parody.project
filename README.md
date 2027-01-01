# La Casa · 0.7 — Algo se mueve en la oscuridad

Abre `LaCasa-0.7.html` directamente en un navegador de escritorio con WebGL 2. Si tienes el ZIP, extrae todo y abre `index.html` desde la carpeta extraída. Ambas versiones funcionan sin conexión. [Guía y controles](LEEME.txt).

- **Noches:** desde la quinta noche puede ocurrir un encuentro con un impostor alojado; hay una tirada del 25 % por noche y no todos los encuentros acaban en un ataque. Los Game Overs tienen cinemáticas propias y permiten reintentar el día.
- **Fenómenos paranormales:** la casa cambia durante el día y la noche. Presta atención a ventanas, cuadros, televisor, espejo y sonidos. La Vigía y el Hombre del Plano tienen apariciones propias.
- **Investigación:** entrega el colmillo a Pablo y sigue su investigación. Con la cámara, **F** fotografía fuera de conversaciones. En la mirilla puedes elegir «Fotografiar al visitante» y confirmar con **Enter**. Hacen falta tres evidencias paranormales distintas, no tres fotos de lo mismo.
- **Isma:** acepta el encargo, ve al mueble indicado, pulsa **E**, confirma con **Enter** y luego informa a Isma. Tras los seis encargos podrás pedir las herramientas por **$35**. Llegan al día siguiente y preparan el capítulo 2, sin abrir aún la segunda planta.

**E** inicia interacciones; **↑/↓** eligen y **Enter** confirma o avanza. **I** abre el inventario; **N** adelanta la noche. Vuelve al dormitorio o usa el revólver si hay peligro: **E** para recogerlo debajo de la cama grande, **R** para cargar y clic cuando tengas una oportunidad. También puedes pedir munición en el teléfono del recibidor.

Consulta entero el boletín del día 3 antes de dormir. Atiende las visitas y usa «¿Qué tal?», «Opiniones» y «Escuchar a…» para descubrir conversaciones. Tres cervezas en una jornada causan mareo y seis provocan un desmayo. Hay ajustes independientes de voces y música en **Esc**.

La partida se guarda por navegador, perfil y ruta. Mantén la ruta del archivo y el perfil si quieres conservar el guardado. [Sprites](SPRITES-07.md) · [Audio y doblaje](AUDIO.md).

Desarrollo: Node 26 y FFmpeg para la verificación. `npm ci`, `npm run build`, `npm run test:estado` (sin jugar ni abrir un navegador). `npm test` añade las pruebas que arrancan partidas en navegador.
