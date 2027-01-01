import * as T from "three";
import { art } from "./decoracion.js";
import { scene, tag } from "./taller.js";

export function cuadro06(state, save, notice) {
  const retrato = art(-5.24, 1.31, -1.72, 0.74, Math.PI, true);
  const luz = new T.PointLight(0xff1608, 0, 1.65);
  luz.position.set(-5.24, 1.32, -2.13);
  scene.add(luz);
  const activo = () => state.noche && state.estados.astolfo === "muerto";
  tag(
    retrato,
    () => (activo() ? "Examinar cuadro" : ""),
    () => {
      if (!activo()) return;
      if (!state.invocar()) return notice("El retrato guarda silencio.");
      save();
      notice("Parece que has llamado a una presencia");
    },
  );
  retrato.material.emissiveMap = retrato.material.map;
  retrato.material.emissive.set(0xff1406);
  function actualizar() {
    const brillo = activo()
      ? 1 + 0.15 * Math.sin(performance.now() * 0.002)
      : 0;
    luz.intensity = brillo * 0.72;
    retrato.material.emissiveIntensity = brillo * 1.6;
  }
  actualizar();
  actualizar.malla=retrato;
  return actualizar;
}
