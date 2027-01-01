import * as T from 'three';
import { scene, fixed, solids, decoracion07 as deco, mueblesMovibles, tag, paint } from './taller.js';
import { llamadaAnonima07, ecoJuan07, pintarFigura07, dibujoPlano07 } from './visitantes07.mjs';

const etiquetas = {
  AP01: ['Observar el cuadro', 'No recuerdas que este cuadro fuese así.'],
  AP02: ['Revisar la estantería', 'No queda ni un solo libro.'],
  AP03: ['Examinar la televisión invertida', 'Estás bastante seguro de que ayer no estaba así.'],
  AP04: ['Comprobar el reloj', 'Se oye el tictac, pero las agujas no avanzan.'],
  AP05: ['Mirar la fotografía', 'Ha vuelto a mirar al objetivo.'],
  AP06: ['Examinar la silla', '¿Quién se sentaría aquí para mirar la pared?'],
  AP07: ['Observar el reflejo', 'Al volver a mirar, estás solo.'],
  AN02: ['Escuchar los pasos', 'Se han callado. No hay nadie en tu habitación.'],
  AN03: ['Contestar la llamada', ''],
  AN04: ['Examinar las interferencias', 'La señal no viene del canal de noticias.'],
  AN05: ['Abrir la puerta', 'No hay nadie dentro.'],
  AN06: ['Observar la silueta', 'Ni siquiera se mueve.'],
  AN07: ['Seguir la voz', 'La voz de Juan venía de una habitación vacía.'],
  AN01: ['Examinar la ventana', 'Ya no hay nadie al otro lado del cristal.'],
};
function figura(nombre, ancho, alto, x, y, z, angulo = 0) {
  const map = paint((g, n) => pintarFigura07(g, n, n, nombre));
  const m = new T.Mesh(
    new T.PlaneGeometry(ancho, alto),
    new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false }),
  );
  m.position.set(x, y, z);
  m.rotation.y = angulo;
  m.raycast = () => {};
  return m;
}

function retrato(variante, foto) {
  return paint((g, n) => {
    if (foto) {
      const img = g.createImageData(n, n);
      img.data.set(foto.image.data);
      g.putImageData(img, 0, 0);
      for (const x of [111, 145]) {
        g.fillStyle = '#efe4bc';
        g.fillRect(x - 9, 163, 19, 11);
        g.fillStyle = '#271919';
        g.fillRect(x + 3, 163, 7, 11);
      }
      return;
    }
    const cielo = g.createLinearGradient(0, 0, 0, n);
    cielo.addColorStop(0, '#e6cd98');
    cielo.addColorStop(1, '#655347');
    g.fillStyle = cielo;
    g.fillRect(0, 0, n, n);
    for (let i = 0; i < 4; i++) {
      g.fillStyle = ['#a69b83', '#747a6c', '#435650', '#293939'][i];
      for (let x = 0; x < n; x++) g.fillRect(x, 230 + i * 56 + Math.sin(x * 0.012 + i * 2) * 56, 1, n);
    }
    const cuantos = { ninguna: 0, una: 1, dos: 2, cuatro: 4, vigila: 4 }[variante] ?? 3;
    for (let i = 0; i < cuantos; i++) {
      const mira = variante === 'vigila' && i === 3;
      const x = ((i + 0.5) * n) / cuantos,
        y = mira ? 96 : 156 + (i % 2) * 64;
      g.fillStyle = mira ? '#10131c' : '#3a2920';
      g.beginPath();
      g.ellipse(x, y, 51, 70, 0, 0, 7);
      g.fill();
      g.fillRect(x - 59, y + 65, 118, n);
      if (!mira) {
        g.fillStyle = '#bd9676';
        g.beginPath();
        g.ellipse(x, y + 15, 41, 54, 0, 0, 7);
        g.fill();
      }
      for (const d of [-17, 17]) {
        g.fillStyle = mira ? '#f7f3d9' : '#503727';
        g.fillRect(x + d - 8, y + 9, 16, mira ? 14 : 6);
        if (mira) {
          g.fillStyle = '#12131a';
          g.fillRect(x + d - 3, y + 10, 6, 12);
        }
      }
    }
  });
}
// La silla sin encargo comparte la malla estática de la cocina: separar antes de batch().
function sillaCocina(player) {
  const x = 2.336,
    z = 3.976;
  const base = solids.find((v) => v[0] === x && v[1] === z);
  const grupo = new T.Group();
  grupo.add(
    ...fixed.children.filter(
      (m) => Math.abs(m.position.x - x) < 0.25 && Math.abs(m.position.z - z) < 0.25 && m.position.y < 1,
    ),
  );
  scene.add(grupo);
  let movida = false;
  return (si) => {
    if (movida === si) return true;
    const [a, b] = si ? [4.46, 5.5] : [x, z];
    if (Math.abs(player.x - a) < 0.49 && Math.abs(player.z - b) < 0.49) return false;
    base[0] = a;
    base[1] = b;
    grupo.position.set(a - x, 0, b - z);
    grupo.updateMatrixWorld(true);
    movida = si;
    return true;
  };
}

const habitaciones = {
  principal: { x: -1.2, z: -2.38, w: 1.24, dentro: (p) => p.x < -1.2 && p.z < -1.1, nombre: 'tu dormitorio' },
  secundario: {
    x: 1.2,
    z: -3.56,
    w: 1.24,
    dentro: (p) => p.x > 1.2 && p.z < -2,
    nombre: 'el dormitorio de invitados',
  },
  bano: { x: 1.2, z: -0.38, w: 1.08, dentro: (p) => p.x > 1.2 && p.z > -2 && p.z < 1, nombre: 'el baño' },
};
function hoja() {
  const grupo = new T.Group();
  function pieza(x, y, z, w, h, d, color) {
    const m = new T.Mesh(new T.BoxGeometry(w, h, d), new T.MeshLambertMaterial({ color }));
    m.position.set(x, y, z);
    grupo.add(m);
  }
  pieza(0, 1.08, 0, 0.07, 2.13, 1, '#553025');
  for (const y of [0.56, 1.59]) for (const z of [-0.21, 0.21]) pieza(0, y, z, 0.086, 0.87, 0.36, '#724632');
  pieza(0, 1, 0.39, 0.17, 0.055, 0.14, '#bf9658');
  return grupo;
}
function ruido(sound, player, x, z, tipo) {
  if (!sound.ctx) return;
  const salida = sound.ctx.createStereoPanner();
  salida.connect(sound.bus);
  const dx = x - player.x,
    dz = z - player.z,
    dist = Math.hypot(dx, dz);
  salida.pan.value = (dx * Math.cos(player.yaw) - dz * Math.sin(player.yaw)) / Math.max(0.1, dist);
  const volumen = 1 / (1 + dist * 0.21);
  if (tipo === 'eco') {
    sound.source(0, 0.15 * volumen, 930, 0, 1.4, 0, salida);
    sound.source(0, 0.09 * volumen, 1450, 0.35, 0.8, 0, salida);
    return salida;
  }
  if (tipo === 'telefono') {
    for (let i = 0; i < 6; i++)
      for (const f of [850, 1220]) sound.source(f, 0.058 * volumen, 0, 0.08 * i, 0.22, f * 0.97, salida);
  } else {
    sound.source(0, 0.35 * volumen, 320, 0, 0.29, 0, salida);
    sound.source(101, 0.16 * volumen, 0, 0.038, 0.21, 39, salida);
  }
}

// Las zonas sólo están en la escena mientras exista evidencia; ocultarlas con
// visible=false dejaría colisiones de rayo invisibles sobre los muebles normales.
export function anomaliasVista07({
  state: s,
  player,
  cam,
  tv,
  mirror,
  models,
  sound,
  talk,
  actualizarCuadro,
  save,
  notice,
  invalidar,
}) {
  const ray = new T.Raycaster(),
    zonas = new Map(),
    blancos = new Map();
  ray.firstHitOnly = true;
  ray.far = 11;
  function zona(key, x, y, z, w, h, d, parent = scene) {
    const m = new T.Mesh(new T.BoxGeometry(w, h, d), new T.MeshBasicMaterial({ visible: false }));
    m.position.set(x, y, z);
    blancos.set(m, key);
    zonas.set(key, { m, parent });
    tag(
      m,
      () => (s.anomaliaActiva07(key)?.examinada ? '' : etiquetas[key][0]),
      () => examinar(key),
    );
    return m;
  }
  function presencia(m, parent, si) {
    if (si && !m.parent) {
      parent.add(m);
      m.updateMatrixWorld(true);
    } else if (!si && m.parent) m.removeFromParent();
  }
  // El cuadro movible sustituye al primero de la hilera original del pasillo.
  for (const m of [...fixed.children])
    if (m.position.z === -0.58 && m.position.y === 1.58 && m.position.x < 0) m.removeFromParent();
  const normal = deco.cuadro.material.map,
    original = deco.foto.material.map,
    variantes = new Map();
  const silla = sillaCocina(player);
  const reflejo = figura('espectro', 0.5, 0.92, 3.18, 1.76, -1.759);
  reflejo.material.opacity = 0.68;
  zona('AP01', -1.05, 1.52, -0.65, 0.018, 0.5, 0.71, deco.cuadro.parent);
  zona('AP02', -4.2, 1.16, -0.31, 2.7, 2.1, 0.02);
  zona('AP03', -2.2, 0.98, 1.68, 0.016, 0.84, 1.21, mueblesMovibles.televisor.grupo);
  zona('AP04', -1.48, 1.92, 1.719, 0.016, 0.62, 0.62);
  zona('AP05', -5.06, 1.556, -0.339, 0.48, 0.36, 0.016);
  zona('AP06', 4.46, 0.54, 5.5, 0.52, 1.06, 0.53);
  zona('AP07', 3.04, 1.77, -1.75, 1.18, 0.97, 0.01);
  const ventana = deco.ventanas.find((v) => v.x < 0 && v.z > 0);
  const vigia = figura('vigia', 0.73, 1.44, ventana.x + 0.25, 1.54, ventana.z - 0.069, Math.PI);
  zona('AN01', ventana.x, 1.55, ventana.z - 0.118, 1.43, 1.5, 0.015);
  const puerta = hoja(),
    colision = [0, 0, 0.29, 0.86];
  const sombras = figura('espectro', 0.94, 1.98, 0, 1, -5.43);
  const luces = deco.luzPasillo.map((m) => [m, m.intensity]);
  const bombillas = fixed.children.filter(
    (m) => m.position.x === 0 && m.position.y === 2.305 && [4.46, -1.93].includes(m.position.z),
  );
  scene.add(...bombillas);
  for (const key of ['AN02', 'AN05', 'AN07']) zona(key, -1.2, 1.1, -2.38, 0.21, 2.18, 1.23);
  zona('AN03', 0.968, 1.4, 5.19, 0.18, 0.55, 0.35);
  zona('AN04', -2.2, 0.98, 1.68, 0.016, 0.84, 1.21, mueblesMovibles.televisor.grupo);
  zona('AN06', 0, 1, -5.43, 0.88, 2, 0.02);
  talk.llamada07(() => examinar('AN03'));
  function examinar(key) {
    if (!s.examinarAnomalia07(key)) return false;
    actualizar();
    save();
    if (key === 'AN03') talk.escena07('LÍNEA EXTERIOR  /  Sin identificar', [llamadaAnonima07]);
    else notice(etiquetas[key][1]);
    if (key === 'AN05') sound.fx('door');
    return true;
  }
  function objetivoFoto() {
    ray.setFromCamera({ x: 0, y: 0 }, cam);
    const hit = ray.intersectObjects(scene.children, true)[0];
    const o = hit?.object;
    if (o && o === actualizarCuadro.malla && s.noche && s.estados.astolfo === 'muerto')
      return { tipo: 'cuadro', id: 'cuadroYorick', clara: true };
    let id = blancos.get(o);
    // La E vuelve al mueble de inmediato. La foto sigue siendo posible hasta
    // que el cuadro, pantalla, etc. vuelva físicamente a la normalidad.
    if (!id && o) {
      const p = hit.distance;
      for (const { key, examinada } of s.anomaliasActivas07()) {
        if (!examinada) continue;
        const { m, parent } = zonas.get(key);
        m.updateMatrix();
        m.matrixWorld.multiplyMatrices(parent.matrixWorld, m.matrix);
        if (ray.intersectObject(m)[0]?.distance <= p) {
          id = key;
          break;
        }
      }
    }
    return id && s.anomaliaActiva07(id) ? { tipo: 'anomalia', id, clara: true } : null;
  }
  let anterior = '';
  function actualizar() {
    const activos = s
      .anomaliasActivas07()
      .filter((a) => !['AN02', 'AN04', 'AN05', 'AN06', 'AN07'].includes(a.key) || a.sala || a.resta);
    const firma =
      activos.map((a) => [a.key, a.variante, a.examinada, a.sala, !!a.resta].join(':')).join('|') || '-';
    if (firma === anterior) return;
    anterior = firma;
    const hay = (key) => activos.find((a) => a.key === key);
    if (!silla(!!hay('AP06'))) anterior = '';
    const variante = hay('AP01')?.variante;
    if (variante && !variantes.has(variante)) variantes.set(variante, retrato(variante));
    deco.cuadro.material.map = variantes.get(variante) ?? normal;
    if (hay('AP05') && !variantes.has('foto')) variantes.set('foto', retrato(null, original));
    deco.foto.material.map = hay('AP05') ? variantes.get('foto') : original;
    for (const libro of deco.libros) presencia(libro, fixed, !hay('AP02'));
    tv.anomalia07(hay('AP03') ? 'invertida' : hay('AN04') ? modoTV(hay('AN04')) : null);
    for (const [m, potencia] of luces) m.intensity = hay('AN06') ? 0 : potencia;
    for (const m of bombillas) m.visible = !hay('AN06');
    presencia(sombras, scene, hay('AN06'));
    const indice = solids.indexOf(colision);
    if (indice !== -1) solids.splice(indice, 1);
    for (const { key, sala } of activos)
      if (sala) {
        const { x, z, w } = habitaciones[sala];
        const { m } = zonas.get(key);
        m.position.set(x, 1.1, z);
        m.scale.z = w / 1.23;
        m.updateMatrixWorld(true);
        if (key === 'AN05') {
          puerta.position.set(x, 0, z);
          puerta.scale.z = w;
          puerta.updateMatrixWorld(true);
          Object.assign(colision, [x, z, 0.29, w / 2 + 0.24]);
          solids.push(colision);
        }
      }
    presencia(puerta, scene, hay('AN05'));
    presencia(reflejo, scene, hay('AP07'));
    presencia(vigia, scene, hay('AN01'));
    for (const [key, { m, parent }] of zonas) presencia(m, parent, hay(key) && !hay(key).examinada);
    invalidar();
  }
  let segundo = -1;
  function reloj() {
    const ahora = Math.floor(s.tiempo);
    if (ahora === segundo || s.anomaliaActiva07('AP04')) return;
    segundo = ahora;
    deco.reloj.forEach((m, i) => {
      const a = (ahora * Math.PI) / (i ? 360 : 30) - (i ? Math.PI / 2 : 0),
        r = i ? 0.061 : 0.08;
      m.rotation.x = a + (i ? Math.PI / 2 : 0);
      m.position.set(-1.45, 1.92 + r * Math.cos(a), 1.719 + r * Math.sin(a));
      m.updateMatrixWorld();
    });
    if (Math.hypot(player.x + 1.45, player.z - 1.719) < 5) invalidar();
  }
  const modoTV = (a) => (a.variante === 'casa' && a.resta < 5 && a.resta > 2 ? 'casa' : 'estatica');
  function vacia(sala) {
    const { dentro } = habitaciones[sala];
    return (
      !Object.values(models.models).some(
        ({ root }) => root?.parent && root.visible !== false && dentro(root.position),
      ) && !scene.children.some((o) => o.userData.difunto && dentro(o.position))
    );
  }
  let pulso = 0,
    ultimo;
  function nocturna(a, dt) {
    if (ultimo !== a) {
      ultimo = a;
      pulso = 0;
    }
    const { key } = a;
    if (key === 'AN03') {
      if ((pulso -= dt) <= 0) {
        pulso = 3;
        ruido(sound, player, 1, 5.19, 'telefono');
      }
      return;
    }
    if (key === 'AN04') {
      const p = tv.mesh.getWorldPosition(new T.Vector3());
      if (!a.resta && player.x < -1.25 && player.z > -1.1 && p.distanceTo(cam.position) < 4) {
        s.iniciarAnomalia07(key, 7);
        sound.source(0, 0.1, 3600, 0, 0.85);
      }
      if (a.resta && tv.anomalia !== modoTV(a)) {
        tv.anomalia07(modoTV(a));
        invalidar();
      }
      return;
    }
    if (key === 'AN06') {
      if (!a.resta && Math.abs(player.x) < 1.1 && player.z > -3.3) s.iniciarAnomalia07(key, 6);
      return;
    }
    if (!['AN02', 'AN05', 'AN07'].includes(key)) return;
    if (!a.sala) {
      const posibles = key === 'AN02' ? ['principal'] : Object.keys(habitaciones);
      const sala = posibles.find((k) => {
        const h = habitaciones[k];
        return (
          !h.dentro(player) &&
          vacia(k) &&
          (key !== 'AN05' || Math.abs(player.x - h.x) > 0.31 || Math.abs(player.z - h.z) > 0.9)
        );
      });
      if (!sala) return;
      if (key === 'AN05') a.sala = sala;
      else s.iniciarAnomalia07(key, key === 'AN02' ? 18 : 15, sala);
      if (key === 'AN07') {
        const texto = ecoJuan07[a.variante] ?? ecoJuan07.saludo;
        const { x, z, nombre } = habitaciones[sala];
        ruido(sound, player, x * 2, z, 'eco');
        sound.speak(texto, 'juan');
        notice(`Desde ${nombre}: «${texto}»`);
      }
    }
    const h = habitaciones[a.sala];
    if (!vacia(a.sala)) return s.agotarAnomalia07(key);
    if (h.dentro(player)) return examinar(key);
    if (key === 'AN02' && (pulso -= dt) <= 0) {
      pulso = 0.58;
      ruido(sound, player, -2.9, -3.3, 'pasos');
    }
  }
  function tick(dt) {
    if (talk.abierta) return;
    s.ofrecerVisitante07();
    for (const a of s.anomaliasActivas07()) {
      if (a.resta && s.avanzarAnomalia07(a.key, dt)) continue;
      if (s.noche && a.key !== 'AN01') nocturna(a, dt);
    }
    actualizar();
    reloj();
    const a = s.anomaliaActiva07('AP07');
    if (a) {
      const centro = mirror.position.clone().project(cam);
      const mira =
        player.x > 1.2 &&
        player.z < 1 &&
        player.z > -2 &&
        centro.z < 1 &&
        centro.z > -1 &&
        Math.abs(centro.x) < 0.8 &&
        Math.abs(centro.y) < 0.85;
      if (mira && a.mirada === 2) examinar('AP07');
      else if (mira) a.mirada = 1;
      else if (a.mirada === 1) a.mirada = 2;
    }
  }
  function tecla(e) {
    if (
      e.code !== 'KeyP' ||
      e.repeat ||
      !s.visitantes07?.planoRecibido ||
      talk.abierta ||
      s.persecucion?.activa ||
      s.final ||
      s.terror07?.muerte
    )
      return false;
    player.keys.clear();
    talk.panel07('DOCUMENTOS  /  Cabaña', 'El plano', 'Mi casa no tiene dos plantas.');
    const img = document.createElement('img');
    img.src = dibujoPlano07();
    img.alt = 'El plano de la cabaña incluye una escalera hacia una segunda planta sin verificar.';
    img.style.cssText = 'display:block;width:100%;max-height:47vh;object-fit:contain;margin:.75em auto 0';
    document.getElementById('line').append(img);
    return true;
  }
  return { actualizar, tick, objetivoFoto, tecla };
}
