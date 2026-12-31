# Audio · La Casa 0.6.3

El tema de persecución proviene de `INAH-project/OSTs/persecución.mp4` y se incluye en el paquete sin conexión. Solo entra al mirar directamente al atacante y se detiene al caer este. La versión 0.6.2 usa los segundos 96–138 del archivo autorizado para que el tema entre sin la introducción larga. El arrastre, la rotura de la tele, el eco del ritual, la caída de balas y el disparo son efectos Web Audio. La frase del protagonista se grabó con la voz estándar de ElevenLabs Adam; no usa la voz de un huésped.

Para jugar no necesitas cuentas ni conexión. Esc permite ajustar las voces y música por separado. `python importar-ost.py /ruta/a/OSTs` importa los once archivos de audio autorizados y registra las pistas locales para día, noche, final malo de Astolfo, Monoco y las seis presentaciones. Los temas sintetizados previos siguen como recurso alternativo cuando no hay pista local. El sonido ambiente no depende de la música.

## Auditoría 0.6.3

`node auditar062.mjs --verificar` revisa los diálogos de los seis residentes con voz asignada y del protagonista. La 0.6.2 incorporó 62 clips faltantes o nuevos en `local-media/voz062.js`. La 0.6.3 añade 30 locuciones en `local-media/voz063.js`: 28 de Isma y 2 de Gabri. La persecución de Gabri no activa el tema de terror. El presentador del boletín no tiene voz asignada.

## Diálogos de la versión 0.6

El banco `src/banco06.js` reúne 287 secuencias y 903 líneas, incluidas las acotaciones. Para los seis personajes con voz asignada hay 817 intervenciones: 754 clips nuevos en `local-media/voz06.js` y 25 clips únicos recuperados del banco anterior. El doble utiliza la voz de Juan. Las líneas de personajes sin voz asignada pueden aparecer solo como texto. Comprueba el guion y la cobertura con `node banco06.test.mjs --voces`.

## Sustituir doblaje provisional

`local-media/voces.js` contiene las voces empaquetadas. Juan, Pablo, Gabri, Switchboy, Maxim e Isma usan ElevenLabs. Las pausas («…») se muestran sin audio. `local-media/voces-provisionales.json` registra las frases con voz asignada pendientes de doblar. Para comprobar los bancos: `node voces.test.mjs`.

Los 181 clips de Isma se empaquetan con la voz `Aco2zHt3sz52xlzIZYPt`; `local-media/voces-isma.json` registra sus hashes. Para futuras frases de Isma, usa `python doblaje-isma.py` desde el proyecto con FFmpeg, `requests` y `python-dotenv`. El script reutiliza los clips de su caché y no modifica el banco hasta tener el lote completo. Comprueba el resultado con `node voces.test.mjs --isma-completo`.

Desde esta carpeta, con Node 22.15 o posterior, `node doblaje.mjs` muestra lo pendiente y reconstruye `local-media/local.js` desde los MP3 locales sin usar Internet. No borra el audio base.

Solo con autorización y saldo disponible, configura ELEVENLABS_API_KEY en el entorno privado de la terminal. No añadas claves a los archivos. `node doblaje.mjs pablo 1` solicita una frase pendiente y consume créditos. Sustituye `pablo` por el identificador de un personaje con frases pendientes y el número por el máximo de frases que quieras autorizar. No repite las ya descargadas en `local-media/sustituciones/`. Si se interrumpe, ejecuta `node doblaje.mjs` sin argumentos y recarga index.html. No compartas cambios locales del doblaje sin autorización.

La utilidad anterior `audio-pablo.mjs` se conserva para importar el catálogo antiguo y MP3 autorizados, no para calcular la cobertura de 0.5.1. Las sustituciones de local.js tienen prioridad.