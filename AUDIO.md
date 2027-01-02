# Audio · La Casa 0.8

La 0.7 usa un tema de persecución original y cuatro variantes de muerte sintetizadas por `src/sonido07.js`. Los efectos de pasos, puertas, crujidos, interferencias, golpes en cristales y respiración forman parte de la nueva ambientación; el encuentro no letal de Gabri no activa el tema hostil. La voz reduce temporalmente la música. Las pistas autorizadas de las versiones anteriores se conservan; no se consultó ni descargó música nueva de Drive para esta actualización.

La 0.8 añade `local-media/voz08.js` con 919 clips de ElevenLabs: los 500 precios del catálogo de la Nintendo Switch (con la voz de Switchboy), los diálogos nuevos de cafeína, silla, amistades, Maxim, Pablo, regalos, investigación y la versión de crisis de Gabri. `src/sonidoViego08.js` añade su tema solemne y una señal romántica breve, ambas originales y reproducidas con el control de música independiente.

La voz de Viego (Diego) se incorporó después con el identificador de ElevenLabs `aQwZYy0RdZAS8eGEmr9K` en `local-media/vozViego08.js`: 256 clips para las 256 líneas de Viego del banco, con sus identificadores estables `VG…` y los 256 clips decodificados con señal. Las líneas del protagonista y de otros personajes dentro de las escenas de Viego conservan sus voces anteriores; el arqueólogo sigue sin voz asignada.

## Doblaje 0.7

`manifestar07.mjs` recoge las líneas nuevas y descarta las que tienen una grabación previa. `local-media/voz07.js` incorpora 287 clips nuevos de ElevenLabs para 296 claves de voz asignadas (9 reutilizan audio anterior). Astolfo, la voz anónima, la Vigía y el Hombre del Plano no tienen identificador asignado en el registro: no se les ha atribuido otra voz de ElevenLabs. Sus líneas nuevas sin grabación se muestran como subtítulos. `node --test doblaje07.test.mjs` comprueba la cobertura y decodifica cada clip nuevo con FFmpeg para verificar su señal. El manifiesto y `doblar07.py` permiten rehacer el banco usando el registro del proyecto y la caché, sin adjuntar credenciales.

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
### Hellmari (0.8.2)

`local-media/sfx082.js` contiene `hellmari_encounter.mp3`, entregado por Gabriel en `INAH-project/SFXs`. MD5 `8d47a20928b0c04bd59f6cdcd656b217`, 5,256 s. Se conservan los bytes originales para reproducirlo en bucle sin conexión durante el encuentro de la mirilla y durante la persecución, hasta que te alcanza.
La reacción del protagonista usa su voz habitual de ElevenLabs, con clave estable `082:protagonista:alucinando` en `local-media/voz082.js`.