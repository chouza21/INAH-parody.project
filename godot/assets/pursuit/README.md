# Pursuit assets (generated)

Regenerate from the repository root (never hand-edit):

```sh
node godot/tools/export_pursuit_assets.mjs          # writes this folder
node godot/tools/export_pursuit_assets.mjs --check  # byte-compares it
```

Everything is sampled from `figuraAcecho()` in `src/figuras.js` and from the triangles of
`godot/assets/house.glb`; `pursuit.json` is the catalog read by `godot/scripts/acecho.gd`
(static helpers are shared with `godot/scripts/terror.gd`).

- `textures`: recorte key → file. `astolfo.webp`, `gabri.webp`, `isma.webp`, `pasillo.webp`
  (pablo), `switchAura.webp` (switchboy during a chase) and `switchboy.webp` (switchboy body) are
  the original base64 WebP payloads, byte-identical. `astolfo_terror.png` is the 384x512
  `saturate(.23) brightness(.42)` + red eye-glow canvas drawn by `figuraAcecho('astolfo', false,
  false)` for the death cinematic.
- `figures[id].plain|body|terror`: `texture`, `width`, `height` (1.77), `frente` (the local head
  point used for aiming/`ve()`), `color` (`ffffff` or the `635756` caido tint).
- `materials`: `alpha_scissor` (0.23), `plain`, `body`, `double_sided`.
- `vision`: 116x116 height map over [-5.8, 5.8) at 0.1 m (`origin`, `step`, `n`, `ceiling` 250 cm,
  `heights` = base64 of 13456 bytes, row-major z then x, centimetres of the tallest house surface
  below the ceiling in that cell; 0 = none). `acecho.gd` marches sight rays over it to replace the
  browser's `ray.intersectObjects(scene.children, true)` occlusion test. Regenerate it together
  with `house.glb`.
