import * as T from 'three';
import { fridge as crearNevera } from './nevera.js';
import {
  actions,
  block,
  box,
  brass,
  cream,
  dark,
  iron,
  movible,
  mueblesMovibles,
  scene,
  solids,
  tag,
  wood,
} from './taller.js';
import { opcionesMuebleObra07, transformacionMuebleObra07 } from './obra07.mjs';

// El frigorífico original crea la bisagra, la luz y las latas aparte del armazón.
// Conservamos sus acciones y coordenadas locales incluso al reponer existencias.
export function fridge(...args) {
  const inicio = scene.children.length;
  let door;
  const nevera = (mueblesMovibles.nevera = movible(() => {
    door = crearNevera(...args);
  }));
  const { grupo } = nevera;
  for (const obj of scene.children.slice(inicio)) {
    if (obj === grupo) continue;
    grupo.add(obj);
    if (obj.isGroup) nevera.piezas.push(...obj.children);
  }
  return {
    get angle() {
      return door.angle;
    },
    stock: door.stock,
    sync() {
      door.sync();
      for (const partes of door.stock.values()) if (partes[0].parent !== grupo) grupo.add(...partes);
    },
    hits(x, z, a) {
      return door.hits(x - grupo.position.x, z - grupo.position.z, a);
    },
    update(dt, x, z) {
      door.update(dt, x - grupo.position.x, z - grupo.position.z);
    },
  };
}

function prepararEscaleras(talk) {
  const grupo = new T.Group();
  grupo.position.z = -6.45; // Al fondo del pasillo, más allá de la puerta del segundo dormitorio.
  const pieza = (x, y, z, w, h, d, c) => box(x, y, z, w, h, d, c, null, 0, grupo);
  // Replanteo contra el tabique del pasillo: no se abre una salida al exterior.
  for (let i = 0; i < 6; i++) {
    pieza(1.114, 0.45 + i * 0.21, 1.09 + i * 0.17, 0.01, 0.018, 0.17, '#8e3927');
    pieza(1.114, 0.555 + i * 0.21, 1.175 + i * 0.17, 0.01, 0.21, 0.018, '#8e3927');
  }
  for (let i = 0; i < 3; i++)
    pieza(1.065, 0.76, 1.94 + i * 0.104, 0.065, 1.52, 0.092, wood).rotation.z = -0.035;
  pieza(1.09, 1.71, 1.31, 0.013, 0.46, 0.61, '#304d69');
  for (let z of [1.08, 1.54]) pieza(1.08, 1.71, z, 0.01, 0.34, 0.008, cream);
  for (let i = 0; i < 8; i++) pieza(1.08, 1.55 + i * 0.046, 1.31, 0.01, 0.006, 0.46, cream);
  pieza(1.013, 0.129, 1.48, 0.21, 0.23, 0.47, '#923a24');
  pieza(1.013, 0.215, 1.48, 0.22, 0.036, 0.48, iron);
  pieza(1.013, 0.267, 1.48, 0.036, 0.045, 0.18, dark);
  pieza(1.014, 0.06, 1.15, 0.095, 0.102, 0.091, brass);
  pieza(1.014, 0.018, 1.04, 0.023, 0.006, 0.17, brass);
  for (const obj of grupo.children)
    tag(
      obj,
      () => 'Examinar los preparativos de Isma',
      () =>
        talk.panel07(
          'Reforma / Pasillo',
          'Las herramientas de Isma',
          'Una cinta métrica, unas tablas y el plano de dos habitaciones. La línea roja señala por dónde subirán las escaleras. Todavía no hay segundo piso.',
          [],
        ),
    );
  return grupo;
}

export function obraVista07({ state, player, door, talk, models, renderer, sound, notice, save }) {
  const {
    mesaCocina: mesa,
    silla,
    nevera,
    sofa,
    cuadroPasillo: cuadro,
    televisor: tele,
  } = mueblesMovibles;
  const muebles = { mesa, silla, nevera, sofa, cuadro, tele };
  const preparativos = prepararEscaleras(talk);
  const materiales = [1.01, preparativos.position.z + 1.53, 0.35, 0.81];
  const colocar = (id) => muebles[id].mover(...transformacionMuebleObra07(state, id));
  const sombras = () => {
    renderer.shadowMap.needsUpdate = true;
  };
  function actualizar() {
    if (state.preparativosObra07() !== !!preparativos.parent) {
      if (preparativos.parent) {
        preparativos.removeFromParent();
        solids.splice(solids.indexOf(materiales), 1);
      } else {
        scene.add(preparativos);
        preparativos.updateMatrixWorld(true);
        solids.push(materiales);
      }
      sombras();
    }
  }
  function confirmar(id) {
    talk.cerrar();
    if (!state.moverObra07(id)) return;
    colocar(id);
    const asiento = id === 'silla' || id === 'sofa';
    if (asiento) models.place();
    const { x, z } = player;
    if (block(x, z) || door.hits(x, z) || (asiento && models.hits(x, z))) {
      state.obra07.movida = false;
      colocar(id);
      if (asiento) models.place();
      return notice('Apártate un poco para poder moverlo.');
    }
    sombras();
    sound.fx('arrastre');
    save();
    notice('Listo. Vuelve con Isma para confirmar el trabajo.');
  }
  for (const [id, mueble] of Object.entries(muebles)) {
    colocar(id);
    // La zona invisible de noticias también forma parte del televisor.
    for (const obj of id === 'tele' ? tele.grupo.children.filter((o) => o.isMesh) : mueble.piezas) {
      const anterior = actions.get(obj);
      const pendiente = () =>
        state.obra07.aceptada && !state.obra07.movida && state.misionObra07()?.id === id;
      tag(
        obj,
        () => (pendiente() ? state.misionObra07().instruccion : anterior?.label() || ''),
        () => {
          const opcion = opcionesMuebleObra07(state, id, () => confirmar(id))[0];
          if (!opcion) return anterior?.act();
          const items = [[opcion[0], opcion[3].fin]];
          if (anterior?.label())
            items.push([
              anterior.label(),
              () => {
                talk.cerrar();
                anterior.act();
              },
            ]);
          talk.panel07(
            'Encargo de Isma',
            state.misionObra07().instruccion,
            'Pulsa Enter para confirmar el cambio.',
            items,
          );
        },
      );
    }
  }
  actualizar();
  // La animación de rotura de 0.6.2 escribe coordenadas absolutas desde el soporte.
  function tick() {
    const { x, z } = tele.grupo.position;
    if (
      state.novedades062.roturaOida &&
      state.muebleMovidoObra07('tele') &&
      Math.abs(x - (0.17 * z) / 0.13) < 1e-8
    ) {
      tele.mover(x - 0.03, z);
      sombras();
    }
  }
  return { actualizar, tick, preparativos };
}