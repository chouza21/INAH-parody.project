# La Casa · 0.2 — Los primeros visitantes

Juego en primera persona de terror psicológico y convivencia. Una cabaña junto al bosque, cinco boletines locales y tres visitantes. Tú decides a quién dejar pasar.

[Descargar la versión jugable](https://github.com/chouza21/LaCasa/releases/tag/v0.2) · [Controles y guía](LEEME.txt)

Extrae el ZIP y abre `index.html` en un navegador de escritorio con WebGL 2. Usa **E** para interactuar, **N** para adelantar la noche y los números para responder. Guarda automáticamente en el navegador.

## Desarrollo

`npm ci` instala las dependencias, `npm run build` genera `juego.js` y `npm test` comprueba el estado y el recorrido en Chromium de Linux. Los modelos y sonidos se generan localmente. Consulta las licencias incluidas de Three.js y three-mesh-bvh.
