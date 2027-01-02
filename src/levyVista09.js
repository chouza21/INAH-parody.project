import * as T from 'three';

const ORBITA = 2.35, COLAPSO = .72, RESPLANDOR = .22;
const editarCSS = 'position:fixed;inset:0;z-index:2147483647;background:#000;overflow:hidden;isolation:isolate;';
const eventos = ['keydown', 'keyup', 'pointerdown', 'pointerup', 'mousedown', 'mouseup', 'mousemove', 'click', 'dblclick', 'wheel', 'contextmenu'];
const perfilar = (perfil) => new T.LatheGeometry(perfil.map(([r, y]) => new T.Vector2(r, y)), 24);

export const ventanaSalonLevy09 = (ventanas = []) => ventanas.find(
  ({ x, z, sign }) => x === -3.6 && z === 5.84 && sign === -1,
);

function cristalRoto({ cristal, sign }) {
  const rotura = new T.Group();
  rotura.name = 'levy-ventana09:lounge';
  cristal.getWorldPosition(rotura.position);
  rotura.rotation.y = sign < 0 ? Math.PI : 0;
  const w = 1.07, h = .755;
  // La ventana está pintada sobre el muro: un fondo oscuro sustituye el paisaje
  // donde falta vidrio, conservando el marco, cortinas, luz y colisión originales.
  const fondo = new T.Mesh(new T.PlaneGeometry(2 * w, 2 * h), new T.MeshBasicMaterial({ color: 0x151b26 }));
  fondo.position.z = .002;
  rotura.add(fondo);
  const borde = [[-w,h],[-.38,h],[.42,h],[w,h],[w,.08],[w,-h],[.34,-h],[-.45,-h],[-w,-h],[-w,.16]];
  const hueco = [[-.48,.22],[-.39,.58],[-.16,.31],[.51,.59],[.34,.12],[.72,-.26],[.22,-.31],[.03,-.57],[-.33,-.36],[-.71,.05]];
  const puntos = [], uvs = [], aristas = [];
  const cara = (...vertices) => vertices.forEach(([x,y]) => { puntos.push(x,y,.014); uvs.push(.5+x/(2*w),.5+y/(2*h)); });
  const linea = ([x,y],[a,b]) => aristas.push(x,y,.019,a,b,.019);
  borde.forEach((v, i) => {
    const j = (i + 1) % borde.length;
    cara(v, hueco[i], borde[j]);
    cara(hueco[i], hueco[j], borde[j]);
    linea(hueco[i], hueco[j]);
    linea(hueco[i], v);
  });
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.Float32BufferAttribute(puntos, 3));
  geo.setAttribute('uv', new T.Float32BufferAttribute(uvs, 2));
  rotura.add(new T.Mesh(geo, cristal.material));
  const lineas = new T.BufferGeometry();
  lineas.setAttribute('position', new T.Float32BufferAttribute(aristas, 3));
  rotura.add(new T.LineSegments(lineas, new T.LineBasicMaterial({ color: 0xb5c9d7, transparent: true, opacity: .8 })));
  rotura.traverse((m) => { m.raycast = () => {}; });
  return rotura;
}

function ajedrez() {
  const lote = new T.Group();
  lote.name = 'levy-ajedrez09';
  const base = [[0, -.18], [.105, -.18], [.112, -.159], [.104, -.137], [.08, -.124], [.071, -.099], [.055, -.088], [.039, .035], [.059, .048], [.059, .068]];
  const piezas = [
    ['peón', [[.03, .074], [.046, .085], [.055, .115], [.049, .146], [.028, .162], [0, .169]]],
    ['torre', [[.075, .075], [.09, .106], [.09, .154], [.061, .154], [.061, .101], [0, .101]]],
    ['alfil', [[.035, .077], [.059, .106], [.054, .139], [.024, .176], [.017, .194], [0, .204]]],
    ['reina', [[.043, .088], [.075, .15], [.058, .164], [.032, .139], [.028, .169], [.042, .185], [.029, .21], [0, .218]]],
    ['rey', [[.045, .088], [.066, .14], [.043, .157], [0, .157]]],
    ['peón', [[.03, .074], [.046, .085], [.055, .115], [.049, .146], [.028, .162], [0, .169]]],
  ];
  const colores = [
    new T.MeshStandardMaterial({ color: 0xe9c9a0, roughness: .27, metalness: .23, emissive: 0x4e2c17, emissiveIntensity: .55 }),
    new T.MeshStandardMaterial({ color: 0x673c5d, roughness: .31, metalness: .31, emissive: 0x392239, emissiveIntensity: .75 }),
  ];
  piezas.forEach(([nombre, perfil], i) => {
    const pieza = new T.Group();
    pieza.name = nombre;
    const poner = (geo, x = 0, y = 0, z = 0) => {
      const malla = new T.Mesh(geo, colores[i % 2]);
      malla.raycast = () => {};
      malla.position.set(x, y, z);
      pieza.add(malla);
    };
    poner(perfilar([...base, ...perfil]));
    if (nombre === 'rey') {
      poner(new T.BoxGeometry(.033, .101, .025), 0, .2);
      poner(new T.BoxGeometry(.09, .026, .025), 0, .21);
    } else if (nombre === 'torre') {
      for (let j = 0; j < 4; j++) {
        const a = j * Math.PI / 2;
        poner(new T.BoxGeometry(.053, .045, .053), .065 * Math.cos(a), .164, .065 * Math.sin(a));
      }
    }
    lote.add(pieza);
  });
  return lote;
}

const soltar = (grupo) => {
  grupo.removeFromParent();
  const mats = new Set();
  grupo.traverse((m) => { if (m.isMesh) { m.geometry.dispose(); mats.add(m.material); } });
  mats.forEach((m) => m.dispose());
};

// La vista nunca modifica el estado narrativo ni el transform del jugador.
export function levyVista09({ scene, cam, player, sound, notice, state, ventanas, win = globalThis.window } = {}) {
  const doc = win.document;
  let fase = '', secuencia = null, volver = null, fundido = null;
  const objetivo = new T.Vector3(), mirar = new T.Vector3();
  const salon = ventanaSalonLevy09(ventanas);
  let rotura, rota;

  function sincronizarVentana(sonar = false) {
    if (!salon) return false;
    const siguiente = state?.levy09?.ventana === true;
    if (rota === siguiente) return false;
    const nuevaRotura = rota === false && siguiente;
    rota = siguiente;
    if (rota && !rotura) {
      rotura = cristalRoto(salon);
      scene.add(rotura);
    }
    if (rotura) rotura.visible = rota;
    salon.cristal.visible = !rota;
    if (sonar && nuevaRotura && win.levyMedia09?.break && win.Audio) {
      const efecto = new win.Audio(win.levyMedia09.break);
      efecto.volume = .65;
      efecto.play().catch(() => {});
    }
    return true;
  }

  function atajar(e) {
    const continuar = fase === 'edit' && e.target === fundido?.continuar;
    e.stopImmediatePropagation();
    if (!continuar) e.preventDefault();
    // El click del botón no llega a su destino tras detener la captura.
    if (continuar && (e.type === 'click' || (e.type === 'keydown' && ['Enter', 'Space', 'NumpadEnter'].includes(e.code)))) {
      e.preventDefault();
      fundido.play();
    }
  }
  function bloquear(next, done) {
    if (fase) return false;
    fase = next;
    volver = done;
    player?.keys?.clear();
    sound?.stopVoice?.();
    sound?.tema?.(null);
    eventos.forEach((tipo) => win.addEventListener(tipo, atajar, { capture: true, passive: false }));
    return true;
  }
  function terminar(resultado) {
    fundido?.limpiar();
    fundido = null;
    if (secuencia?.piezas.parent) soltar(secuencia.piezas);
    secuencia = null;
    eventos.forEach((tipo) => win.removeEventListener(tipo, atajar, true));
    player?.keys?.clear();
    const done = volver;
    volver = null;
    fase = '';
    if (resultado === 'fallback') notice?.('No se pudo reproducir el vídeo de Levy.');
    done?.(resultado);
  }

  function posar() {
    const { t, target, piezas, camera } = secuencia;
    if (target.isObject3D) target.getWorldPosition(objetivo);
    else objetivo.copy(target);
    piezas.position.copy(objetivo);
    const c = T.MathUtils.clamp((t - ORBITA) / COLAPSO, 0, 1);
    const radio = (.54 + .23 * Math.min(1, t / ORBITA)) * (1 - c * c * (3 - 2 * c));
    const giro = 1.15 * t + 1.30 * t * t;
    piezas.children.forEach((m, i) => {
      const a = i * 2 * Math.PI / piezas.children.length + giro;
      m.position.set(Math.cos(a) * radio, Math.sin(a * 2 + i) * radio * .48 + radio * .22, Math.sin(a) * radio);
      m.rotation.set(.16 * Math.sin(a), -a + Math.PI / 2, -.24 * Math.sin(t + i));
      m.scale.setScalar(1 - .84 * c * c);
    });
    if (camera) {
      mirar.copy(objetivo);
      mirar.y += .1;
      camera.lookAt(mirar);
      if (camera.isPerspectiveCamera) {
        camera.fov = Math.max(cam.fov, T.MathUtils.clamp(T.MathUtils.radToDeg(2 * Math.atan(1.05 / camera.position.distanceTo(mirar))), 50, 106));
        camera.updateProjectionMatrix();
      }
      camera.updateMatrixWorld();
    }
  }
  function rescate({ target, impact, done } = {}) {
    if (!target || (!target.isObject3D && ![target.x, target.y, target.z].every(Number.isFinite)) || typeof impact !== 'function') return false;
    if (!bloquear('orbita', done)) return false;
    const camera = cam?.clone();
    if (camera) {
      cam.getWorldPosition(camera.position);
      camera.clearViewOffset?.();
    }
    secuencia = { t: 0, target, impact, piezas: ajedrez(), camera };
    scene.add(secuencia.piezas);
    posar();
    return true;
  }
  function tick(dt) {
    if (fase === 'exhibicion') {
      secuencia.t += dt;
      if (secuencia.target.isObject3D) secuencia.target.getWorldPosition(objetivo);
      else objetivo.copy(secuencia.target);
      secuencia.piezas.position.copy(objetivo);
      const giro = 1.4 * secuencia.t + 1.1 * secuencia.t * secuencia.t;
      const radio = .58 + .22 * Math.min(1, secuencia.t / 2.4);
      secuencia.piezas.children.forEach((m, i) => {
        const a = i * 2 * Math.PI / secuencia.piezas.children.length + giro;
        m.position.set(Math.cos(a) * radio, Math.sin(a * 2 + i) * radio * .35 + .26, Math.sin(a) * radio);
        m.rotation.y = -a + Math.PI / 2;
        m.scale.setScalar(.86);
      });
      if (secuencia.t >= 3.4) terminar('ended');
      return;
    }
    if (fase !== 'orbita' || !Number.isFinite(dt) || dt <= 0) return;
    secuencia.t += dt;
    if (!secuencia.golpe) {
      posar();
      if (secuencia.t >= ORBITA + COLAPSO) {
        secuencia.golpe = true;
        try { secuencia.impact(); }
        catch (error) { terminar('fallback'); throw error; }
        soltar(secuencia.piezas);
        secuencia.luz = new T.PointLight(0xffbb75, 12, 4, 2);
        secuencia.luz.position.copy(objetivo);
        scene.add(secuencia.luz);
      }
    }
    if (secuencia.luz) {
      secuencia.luz.intensity = 12 * Math.max(0, 1 - (secuencia.t - ORBITA - COLAPSO) / RESPLANDOR);
      if (secuencia.t >= ORBITA + COLAPSO + RESPLANDOR) {
        secuencia.luz.removeFromParent();
        secuencia = null;
        abrirEdit();
      }
    }
  }

  function abrirEdit() {
    fase = 'edit';
    const src = win.levyMedia09?.edit;
    if (!src) return terminar('fallback');
    const panel = doc.createElement('div'), video = doc.createElement('video'), continuar = doc.createElement('button');
    panel.id = 'levy-edit09';
    panel.style.cssText = editarCSS;
    video.style.cssText = 'display:block;width:100%;height:100%;object-fit:contain;pointer-events:none;';
    video.controls = false;
    video.loop = false;
    video.playsInline = true;
    video.disablePictureInPicture = true;
    video.disableRemotePlayback = true;
    video.setAttribute('controlslist', 'nodownload nofullscreen noremoteplayback');
    video.setAttribute('tabindex', '-1');
    continuar.textContent = 'Reproducir vídeo';
    continuar.style.cssText = 'position:absolute;inset:50% auto auto 50%;transform:translate(-50%,-50%);padding:1em;cursor:pointer;';
    continuar.hidden = true;
    panel.append(video, continuar);
    const eventosVideo = new AbortController();
    const on = (tipo, fn) => video.addEventListener(tipo, fn, { signal: eventosVideo.signal });
    let timer, posicion = 0, esperandoAvance = 0, enPlay = false;
    function vigilar() {
      win.clearTimeout(timer);
      timer = win.setTimeout(() => {
        // No castigar a quien deja la pestaña oculta ni al diálogo de autoplay.
        if (doc.hidden || !continuar.hidden) esperandoAvance = 0;
        else if (++esperandoAvance >= 15) return terminar('fallback');
        vigilar();
      }, 1000);
    }
    function play() {
      if (enPlay) return;
      enPlay = true;
      continuar.hidden = true;
      esperandoAvance = 0;
      function fallo(error) {
        enPlay = false;
        if (fundido?.continuar !== continuar) return;
        if (error?.name === 'NotAllowedError') {
          continuar.hidden = false;
          if (doc.pointerLockElement) doc.exitPointerLock();
          continuar.focus();
        } else terminar('fallback');
      }
      try { Promise.resolve(video.play()).then(() => { enPlay = false; }, fallo); }
      catch (error) { fallo(error); }
    }
    on('ended', () => { if (video.ended && !video.seeking) terminar('ended'); });
    on('error', () => terminar('fallback'));
    on('timeupdate', () => {
      if (!video.seeking && video.currentTime > posicion) {
        posicion = video.currentTime;
        esperandoAvance = 0;
      }
    });
    on('seeking', () => { if (Math.abs(video.currentTime - posicion) > .3) video.currentTime = posicion; });
    on('pause', () => { if (!video.ended && !video.error && !doc.hidden && continuar.hidden) play(); });
    doc.addEventListener?.('visibilitychange', () => {
      if (!doc.hidden && video.paused && !video.ended && continuar.hidden) play();
    }, { signal: eventosVideo.signal });
    fundido = { continuar, play, limpiar() {
      eventosVideo.abort();
      win.clearTimeout(timer);
      video.pause();
      video.removeAttribute('src');
      video.load();
      panel.remove();
    } };
    const canal = sound?.ajustes?.musica;
    video.muted = !!canal?.silencio;
    if (canal) video.volume = T.MathUtils.clamp(canal.volumen / 100, 0, 1);
    doc.body.append(panel);
    video.src = src;
    vigilar();
    play();
  }
  function exhibicion({ target, done } = {}) {
    if (!target || !bloquear('exhibicion', done)) return false;
    const piezas = ajedrez();
    secuencia = { t: 0, target, piezas };
    scene.add(piezas);
    return true;
  }
  function edit(done) {
    if (!bloquear('edit', done)) return false;
    abrirEdit();
    return true;
  }
  sincronizarVentana();
  return { rescate, exhibicion, edit, tick, sincronizarVentana, bloquea: () => !!fase, get camara() { return secuencia?.camera ?? null; } };
}
