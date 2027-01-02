# La Casa · Sprites de la 0.8

`local-media/sprites08.js` añade diez claves a `window.recortes` sin sustituir el banco previo. Contiene WebP integrados con transparencia; no necesita Drive ni incluye los archivos originales o sus metadatos.

| Clave en orden | Fuente en `INAH-project/images` | Imagen |
| --- | --- | --- |
| `viego1` | `Viego/Viego 1` | Primer plano serio. |
| `viego1B` | `Viego/Viego 1B` | Variante sonriente. |
| `viego2` | `Viego/Viego 2` | Primer plano en tres cuartos. |
| `viego3` | `Viego/Viego 3` | Figura entera con espada y aura; se eliminó el fondo negro. |
| `viego4` | `Viego/Viego 4` | Figura con la espada al hombro. |
| `viego4B` | `Viego/Viego 4B` | Variante acorazada de la misma pose. |
| `viego5` | `Viego/Viego 5` | Figura acorazada en guardia. |
| `isolde08` | `Viego/Isolde.jpg` | Recuerdo de Isolde y Viego; conserva a ambos y las velas, con borde difuminado. |
| `maximSinKatana08` | `Maxim/IMG-20261031-WA0012.jpg` | Foto sin katana, de pie con los brazos cruzados y encuadre hasta la cintura. No es un reemplazo de `maximAura` pose por pose. |
| `switchSinCascos08` | `SwitchBoy/IMG-20261230-WA0076.jpg` | Selfie sin cascos y con el pulgar alzado; recorte de torso, no pose sentada. Las fuentes sentado o con la sudadera gris muestran cascos y no se han renombrado como si no los llevaran. |

Se excluyó `Viego 6`. Se contrastaron por MD5 los originales descargados con el inventario de Drive, se compararon hojas de contacto de originales, recortes activos y salidas, y se decodificó cada WebP final para confirmar dimensiones, transparencia y ausencia de EXIF/XMP/ICC. Los originales se conservan fuera del repositorio.

Verificación aislada: `CHROMIUM=/usr/bin/brave node --test test/sprites08.test.mjs` valida el orden y pinta los diez WebP en un lienzo sin red, sin arrancar una partida. La selección de poses dentro del juego corresponde a la integración, no al banco.
