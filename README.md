# La Casa · 0.4 — La cabaña de los huevones

Extrae la carpeta completa y abre `index.html`. [Guía y controles](LEEME.txt).

El televisor muestra el titular diario. La nevera indica el número de latas y beber no cambia la hora. Pulsa **E** para avanzar frase a frase. Cuando aparezcan las opciones usa números o flechas e Intro. **N** adelanta la noche.

Juan llega la primera noche. La segunda llamará Astolfo y, unos segundos después de tu decisión, Monoco. Desde la tercera noche irás conociendo a Gabri, Pablo, Switchboy y Gojo en orden aleatorio. Monoco volverá esa misma noche y podrá reaparecer más adelante. Atiende todas las visitas antes de dormir. Para vivir el calendario completo desde el principio, elige Esc → Nueva partida (sustituye el guardado actual).

Sprites provisionales: Gojo usa una silueta genérica, Gabri aparece en la puerta sin ropa de obra y Pablo utiliza un retrato en la silla de la cocina.

## Desarrollo

`src/estado.mjs` controla el calendario, las rutinas y el guardado. `src/guion.js` y `src/encuentros.js` contienen las secuencias y las condiciones para verlas.

`npm ci`, `npm run build`, `npm test` (Chromium en Linux). La clave de guardado de 0.2 se conserva en la misma ruta y perfil. Las fichas de `src/figuras.js` definen imágenes, anclajes y poses. `local-media/sprites.js` asigna a cada clave una imagen transparente en data URL. Para asociar una expresión añade `expresiones: {nombre: clave}` en la postura y una entrada `{id, text, expresion: nombre}` en una secuencia. Las voces se asocian al personaje y al texto exacto en `local-media/voces.js`. Las partidas anteriores se migran al identificador `monoco` al cargarse. Las frases de Juan y Gabri son síntesis de voz de ElevenLabs y se reproducen sin conexión. Astolfo: Fate/Grand Order, Rider Character Sprite y Memories of Trifas. Monoco: Clair Obscur: Expedition 33, Game Character Portrait. Adaptaciones de las imágenes aportadas al proyecto. Consulta las licencias incluidas de Three.js y three-mesh-bvh.