# La Casa · 0.8 — Convivencia, amistades y absoluto caos

Abre `LaCasa-0.8.html` directamente en un navegador de escritorio con WebGL 2. Si tienes el ZIP, extrae todo y abre `index.html` desde la carpeta extraída. Ambas versiones funcionan sin conexión. [Guía y controles](LEEME.txt).

- **Convivencia:** las conversaciones cambian relaciones direccionales (de −20 a +20) que desbloquean reacciones, amistades y regalos. Maxim puede ocupar la habitación libre; Pablo y Maxim juegan al ajedrez; Isma y Maxim discuten por «Frolop».
- **Cafeína de Switchboy:** la nevera empieza con dos capuchinos. Al tercer día Switchboy pide financiación para un pack de tres por **$5**; la petición, el dinero y el desbloqueo del teléfono son únicos. Los estados de cafeína alteran su postura, sus reacciones y la vida cotidiana.
- **Viego:** puede visitar la casa por primera vez desde la noche 5 y vuelve dos noches después. Sus siete retratos, sus temas musicales y sus conversaciones se integran con las rutinas y el resto de sistemas.
- **Regalos y arqueología:** con amistad alta, Switchboy entrega sus cascos, Maxim su katana y Pablo sus restos arqueológicos. El arqueólogo puede visitar la casa y comprar piezas; la katana se consume al salvar una muerte compatible.
- **Noches, fenómenos e investigación:** se conservan los impostores, los eventos paranormales, la investigación de Pablo, la cámara, la mirilla y los encargos de Isma de la 0.7 sin eliminar contenido anterior.

**E** inicia interacciones; **↑/↓** eligen y **Enter** confirma o avanza. **I** abre el inventario; **N** adelanta la noche. Vuelve al dormitorio o usa el revólver si hay peligro: **E** para recogerlo debajo de la cama grande, **R** para cargar y clic cuando tengas una oportunidad. También puedes pedir munición en el teléfono del recibidor.

Consulta entero el boletín del día 3 antes de dormir. Atiende las visitas y usa «¿Qué tal?», «Opiniones» y «Escuchar a…» para descubrir conversaciones. Tres cervezas en una jornada causan mareo y seis provocan un desmayo. Hay ajustes independientes de voces y música en **Esc**.

La partida se guarda por navegador, perfil y ruta. Mantén la ruta del archivo y el perfil si quieres conservar el guardado. [Sprites de la 0.8](SPRITES-08.md) · [Sprites de la 0.7](SPRITES-07.md) · [Audio y doblaje](AUDIO.md).

Desarrollo: Node 26 y FFmpeg para la verificación. `npm ci`, `npm run build`, `npm run test:estado` (sin jugar ni abrir un navegador). `npm test` añade las pruebas que arrancan partidas en navegador.
