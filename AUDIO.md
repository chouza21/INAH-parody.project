# Audio · La Casa 0.5.2

Para jugar no necesitas cuentas ni conexión. Esc permite ajustar las voces y música por separado. `python importar-ost.py /ruta/a/OSTs` importa los diez archivos de audio autorizados y registra las pistas locales para día, noche, final malo de Astolfo, Monoco y las seis presentaciones. Los temas sintetizados previos siguen como recurso alternativo cuando no hay pista local. El sonido ambiente no depende de la música.

## Sustituir doblaje provisional

`local-media/voces.js` contiene las voces empaquetadas. El doblaje de Juan, Pablo, Gabri, Switchboy y Maxim usa ElevenLabs. Los demás conservan sus voces provisionales. Las pausas («…») se muestran sin audio. `local-media/voces-provisionales.json` registra futuras frases de estos cinco personajes pendientes de doblar. Para comprobar los bancos: `node voces.test.mjs`.

Desde esta carpeta, con Node 22.15 o posterior, `node doblaje.mjs` muestra lo pendiente y reconstruye `local-media/local.js` desde los MP3 locales sin usar Internet. No borra el audio base.

Solo con autorización y saldo disponible, configura ELEVENLABS_API_KEY en el entorno privado de la terminal. No añadas claves a los archivos. `node doblaje.mjs pablo 1` solicita una frase pendiente y consume créditos. Sustituye `pablo` por `juan`, `maxim`, `gabri` o `switchboy` y el número por el máximo de frases que quieras autorizar. No repite las ya descargadas en `local-media/sustituciones/`. Si se interrumpe, ejecuta `node doblaje.mjs` sin argumentos y recarga index.html. No compartas cambios locales del doblaje sin autorización.

La utilidad anterior `audio-pablo.mjs` se conserva para importar el catálogo antiguo y MP3 autorizados, no para calcular la cobertura de 0.5.1. Las sustituciones de local.js tienen prioridad.
