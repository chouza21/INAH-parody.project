# Audio · La Casa 0.5.1

Para jugar no necesitas cuentas ni conexión. Esc permite ajustar las voces y música por separado. Los temas originales de conversación se sintetizan en `src/musica.js`. El sonido ambiente no depende de la música.

## Sustituir doblaje provisional

`local-media/voces.js` contiene las voces empaquetadas, incluidas locuciones temporales. `local-media/voces-provisionales.json` indica las líneas pendientes de los cinco personajes con una voz de ElevenLabs asignada. Los demás usan voz provisional. Para comprobar los bancos: `node voces.test.mjs`.

Desde esta carpeta, con Node 22.15 o posterior, `node doblaje.mjs` muestra lo pendiente y reconstruye `local-media/local.js` desde los MP3 locales sin usar Internet. No borra el audio base.

Solo con autorización y saldo disponible, configura ELEVENLABS_API_KEY en el entorno privado de la terminal. No añadas claves a los archivos. `node doblaje.mjs pablo 1` solicita una frase pendiente y consume créditos. Sustituye `pablo` por `juan`, `maxim`, `gabri` o `switchboy` y el número por el máximo de frases que quieras autorizar. No repite las ya descargadas en `local-media/sustituciones/`. Si se interrumpe, ejecuta `node doblaje.mjs` sin argumentos y recarga index.html. No compartas cambios locales del doblaje sin autorización.

La utilidad anterior `audio-pablo.mjs` se conserva para importar el catálogo antiguo y MP3 autorizados, no para calcular la cobertura de 0.5.1. Las sustituciones de local.js tienen prioridad.
