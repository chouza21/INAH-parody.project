# La Casa · 0.9 — Jaque en el pasillo

Abre `La Casa 0.9.html` en un navegador de escritorio con WebGL 2. Si tienes el ZIP, extrae todo y abre `index.html` desde la carpeta extraída. Ambas opciones funcionan sin conexión y no necesitan Godot, Node ni servidor. [Guía y controles](LEEME.txt).

En la 0.9, Levy Rozman llega la primera noche después de Juan: si le niegas la entrada se cuela rompiendo la ventana del salón, que queda rota hasta pagar $60 a Isma. Desde entonces vive en el pasillo junto a los cuadros, juega al ajedrez contra ti con quince damas y te ayuda a sobrevivir si se lo pides durante una persecución. Además, el aviso de la nevera vaciada aparece esa misma mañana y, si un impostor te persigue y te esconde, al día siguiente puedes confrontarlo y decidir si confiar, matarlo o expulsarlo.

En la 0.8.2, Mari visita la casa la noche 5. La noche 8, «Mari?» llama cuando ya no quedan otras visitas. Después de ese encuentro solo puedes dormir. Desde la noche 9, Hellmari tiene un 20 % de aparecer en cada noche y bloquea el descanso mientras siga presente. Acecha despacio y se abalanza en cuanto la ves. Cada impostor apto tira por separado cada cinco segundos y, si coinciden varios, solo uno elegido al azar inicia la persecución. K abre el selector de depuración de residentes. El revólver vuelve debajo de la cama al cambiar de noche, y la cafeína máxima deja pendiente el incidente de la silla de Pablo hasta que hables con Switchboy.

- **Levy Rozman:** conversaciones de día y de noche (es el único que habla de noche), ajedrez 8×8 con IA propia, ayuda al 50 % durante las persecuciones con cinemática de fichas y edit final, y comentarios sobre noticias, Yorick, Hellmari, Maxim y la ventana rota.
- **Convivencia:** las conversaciones cambian relaciones direccionales (de −20 a +20) que desbloquean reacciones, amistades y regalos. Maxim puede ocupar la habitación libre; Pablo y Maxim juegan al ajedrez; Isma y Maxim discuten por «Frolop».
- **Cafeína de Switchboy:** la nevera empieza con dos capuchinos. Al tercer día Switchboy pide financiación para un pack de tres por **$5**; la petición, el dinero y el desbloqueo del teléfono son únicos. Los estados de cafeína alteran su postura, sus reacciones y la vida cotidiana.
- **Viego:** puede visitar la casa por primera vez desde la noche 5 y vuelve dos noches después. Sus siete retratos, sus temas musicales y sus conversaciones se integran con las rutinas y el resto de sistemas.
- **Regalos y arqueología:** con amistad alta, Switchboy entrega sus cascos, Maxim su katana y Pablo sus restos arqueológicos. El arqueólogo puede visitar la casa y comprar piezas; la katana se consume al salvar una muerte compatible.
- **Noches, fenómenos e investigación:** se conservan los impostores, los eventos paranormales, la investigación de Pablo, la cámara, la mirilla y los encargos de Isma de la 0.7 sin eliminar contenido anterior.

**E** inicia interacciones; **↑/↓** eligen y **Enter** confirma o avanza. **I** abre el inventario; **N** adelanta la noche. Vuelve al dormitorio o usa el revólver si hay peligro: **E** para recogerlo debajo de la cama grande, **R** para cargar y clic cuando tengas una oportunidad. También puedes pedir munición en el teléfono del recibidor.

Consulta entero el boletín del día 3 antes de dormir. Atiende las visitas y usa «¿Qué tal?», «Opiniones» y «Escuchar a…» para descubrir conversaciones. Tres cervezas en una jornada causan mareo y seis provocan un desmayo. Hay ajustes independientes de voces y música en **Esc**.

La partida se guarda por navegador, perfil y ruta. Mantén la ruta del archivo y el perfil si quieres conservar el guardado. [Sprites de la 0.8](SPRITES-08.md) · [Sprites de la 0.7](SPRITES-07.md) · [Audio y doblaje](AUDIO.md).

Desarrollo: Node 26 y FFmpeg para la verificación. `npm ci`, `npm run build`, `npm run test:estado` (sin jugar ni abrir un navegador). `npm test` añade las pruebas que arrancan partidas en navegador.