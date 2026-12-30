# La Casa · 0.2.1 — Sprites y voces

Juego en primera persona de terror psicológico y convivencia. Una cabaña junto al bosque, cinco boletines locales y tres visitantes. Tú decides a quién dejar pasar.

[Descargar la versión jugable](https://github.com/chouza21/LaCasa/releases/download/v0.2.1/LaCasa-0.2.1.zip) · [Controles y guía](LEEME.txt)

Extrae el ZIP y abre `index.html` en un navegador de escritorio con WebGL 2. Usa **E** para interactuar, **N** para adelantar la noche y los números para responder. Guarda automáticamente en el navegador.

## Desarrollo

`npm ci` instala las dependencias, `npm run build` genera `juego.js` y `npm test` comprueba el estado y el recorrido en Chromium de Linux. Los sprites 2D se orientan hacia la cámara. La carpeta `local-media` contiene los recortes y 41 clips de diálogo con voces sintéticas de Piper (Davefx, Sharvard y Lessac). El juego funciona sin conexión. Consulta las licencias incluidas de Three.js y three-mesh-bvh.
