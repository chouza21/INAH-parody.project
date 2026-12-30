# La Casa · 0.3 — Identidad visual y correcciones

Extrae la carpeta completa y abre `index.html`. [Guía y controles](LEEME.txt).

El televisor muestra el titular diario. La nevera indica el número de latas y beber no cambia la hora. Pulsa **E** para avanzar frase a frase. Cuando aparezcan las opciones usa números o flechas e Intro. **N** adelanta la noche.

## Desarrollo

`npm ci`, `npm run build`, `npm test` (Chromium en Linux). La clave de guardado de 0.2 se conserva en la misma ruta y perfil. Las fichas de `src/figuras.js` definen imágenes, anclajes y poses. `local-media/sprites.js` asigna a cada clave una imagen transparente en data URL. Para asociar una expresión añade `expresiones: {nombre: clave}` en la postura y una entrada `{id, text, expresion: nombre}` en una secuencia. Las voces se asocian al texto exacto en `local-media/voces.js`. El identificador interno `monoko` se conserva para leer partidas anteriores. Las ilustraciones de Astolfo y Monoco son provisionales. Consulta las licencias incluidas de Three.js y three-mesh-bvh.
