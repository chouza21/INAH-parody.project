# La Casa · Previa de sprites 0.7

Primera entrega visual sobre el juego 0.6.3. No activa el aislamiento de Pablo, las nuevas cinemáticas ni otras mecánicas de la 0.7.

| Clave | Fuente: INAH-project / images | Uso |
| --- | --- | --- |
| `cascosCompleto07` | `SwitchBoy/20261230_224056.jpg` | Recorte sentado rehecho, con la zapatilla conservada y sin la pata del asiento de la foto. Sustituye `cascos` en las tres posiciones del juego. |
| `gabriVuelta07` | `Gabri/1798675885749.jpg` | Mirilla al regresar de trabajar; Gabri conserva su foto de presentación y el sprite de obra en sus otros contextos. |
| `ismaSonrisa07` | `Isma/20260716_133905.jpg` | Primer plano cuando responde en la mirilla. No sustituye el retrato inicial. |
| `pabloAislado07` | `Pablo/1798675869141.jpg` | Variante fría y provisional de la foto formal, montada en la cama del dormitorio secundario. Disponible con la pose `aislado`, que todavía no está asignada a ninguna rutina. |
| `switchAura` | `SwitchBoy/20261230_222125.jpg` | Pose de aura ya existente. Se reutiliza en su persecución activa con sus propios puntos para los ojos; no sustituye el cadáver. |

`local-media/sprites07.js` contiene únicamente los cuatro WebP con transparencia; no lleva las fotos originales ni requiere red. `node --test sprites07.test.mjs` comprueba su carga y selección. `CHROMIUM=/usr/bin/brave node figuras.test.mjs` carga la escena aislada, no una partida, y comprueba la geometría, los recortes y el pintado de la mirilla.

No se encontraron fuentes identificadas como La Vigía o el Hombre del Plano en la carpeta de imágenes del proyecto. No se asignaron fotos de otros personajes a esos papeles.
