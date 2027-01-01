import * as T from 'three';
import { personas } from './dialogos.js';
import { accionNotasPablo07, accionInformeEscritorio07, accionCalibrarEscritorio07 } from './investigacion07.mjs';
import { notasPablo07 } from './dialogosPablo07.mjs';
import { switchFoto07 } from './social07.mjs';
import { reaccionFotoVisitante07 } from './visitantes07.mjs';

const nombres = {
  AP01: 'Cuadro alterado', AP02: 'Estantería vacía', AP03: 'Televisión invertida', AP04: 'Reloj detenido',
  AP05: 'Fotografía familiar', AP06: 'Silla imposible', AP07: 'Reflejo extraño', AN01: 'Figura en la ventana',
  AN02: 'Pasos en el dormitorio', AN03: 'Llamada desconocida', AN04: 'Televisión sin señal',
  AN05: 'Puerta cerrada', AN06: 'Silueta en el pasillo', AN07: 'Voz en la habitación',
  cuadroYorick: 'Cuadro rojo', vigia: 'La Vigía', plano: 'El Hombre del Plano',
};
const nombre = id => nombres[id] ?? personas[id]?.nombre ?? id;
const diagnostico = {
  humano: 'Sin anomalías: humano', impostor: 'Anomalía compatible con Wendigo: impostor',
  especial: 'Presencia sobrenatural diferente',
};
function detalle(foto) {
  if (!foto.clara) return 'Imagen borrosa · Acércate más';
  return diagnostico[foto.resultado] ?? (foto.evidencia ? 'Evidencia paranormal' : 'Sin evidencia útil para calibrar');
}
const progreso = s => `${Math.min(3, s.evidenciasFoto07().length)}/3 evidencias`;
export function inventarioInvestigacion07(s) {
  const notas = s.notasPabloDisponibles07() ? '\nBusca las notas de Pablo junto al cuerpo o en el escritorio del dormitorio principal.' : '';
  if (!s.tieneCamara07()) return notas;
  return `\n\nCámara ${s.camaraCalibrada07() ? 'modificada' : 'fotográfica'} · F para fotografiar · G para ver fotos · ${progreso(s)}` + notas +
    (s.investigacion07.notas ? '\nNotas de Pablo · Escritorio del dormitorio principal' : '');
}

// Capturar en el mismo turno del renderizado: WebGL descarta el búfer entre fotogramas.
function capturar(renderer, scene, cam, puerta) {
  if (!puerta) renderer.render(scene, cam);
  const fuente = puerta ? document.getElementById('portrait') : renderer.domElement;
  const ancho = fuente.naturalWidth || fuente.width, alto = fuente.naturalHeight || fuente.height;
  if (!ancho || !alto) return '';
  const lienzo = document.createElement('canvas');
  lienzo.width = Math.round(288 * ancho / Math.max(ancho, alto));
  lienzo.height = Math.round(288 * alto / Math.max(ancho, alto));
  lienzo.getContext('2d').drawImage(fuente, 0, 0, lienzo.width, lienzo.height);
  return lienzo.toDataURL('image/jpeg', .64);
}

function reaccionPuerta(id) {
  switch (id) {
    case 'vigia': return 'No parpadea. Ni siquiera cuando salta el flash.';
    case 'plano': return 'Se aparta de la mirilla. El plano sigue en el mismo sitio.';
    case 'yorick': return 'El cristal vibra. Algo ha golpeado la puerta desde fuera.';
    case 'doble': return 'La sonrisa de Juan sigue ahí, inmóvil, incluso cuando vuelve a hablar.';
    case 'monoco': return 'Desaparece. Un instante después, vuelve a asomarse.';
    case 'gojo': return 'Inclina la cabeza y espera en silencio.';
    default: return 'El visitante mira la cámara, desconcertado. Parece molesto.';
  }
}

export function investigacionVista07({state: s, scene, cam, renderer, talk, models, player, tag, aim, notice, save,
  objetivoFoto, miniatura = puerta => capturar(renderer, scene, cam, puerta)}) {
  const ray = new T.Raycaster();
  ray.firstHitOnly = true;
  ray.far = 9;
  function residente() {
    ray.setFromCamera({x: 0, y: 0}, cam);
    const hit = ray.intersectObjects(scene.children, true)[0];
    if (!hit) return null;
    const id = s.casa.find(id => models.models[id]?.root === hit.object && s.apto(id));
    return id ? {tipo: 'residente', id, clara: hit.distance <= 6} : null;
  }
  function foto(objetivo) {
    if (!objetivo) return null;
    const registro = s.fotografiar07(objetivo, miniatura(objetivo.tipo === 'visitante'));
    if (!registro) return null;
    save();
    const {foto, nueva} = registro;
    const repetida = foto.evidencia && !nueva && !foto.resultado;
    return `${nombre(foto.id)} · ${repetida ? 'Evidencia repetida' : detalle(foto)} · ${progreso(s)}`;
  }
  talk.fotoPuerta07(id => {
    if (!s.tieneCamara07() || id !== s.visita || s.decisiva()) return null;
    const aviso = foto({tipo: 'visitante', id, clara: true});
    return {aviso, lineas: reaccionFotoVisitante07(id) ?? [{id: 'relato', text: reaccionPuerta(id)}]};
  });

  function galeria(i = s.fotos07().length - 1) {
    const fotos = s.fotos07(), f = fotos[i], opciones = [];
    if (i > 0) opciones.push(['Anterior', () => galeria(i - 1)]);
    if (i < fotos.length - 1) opciones.push(['Siguiente', () => galeria(i + 1)]);
    const canal = `EVIDENCIAS   /   ${progreso(s)}`;
    if (!f) return talk.panel07(canal, 'Álbum vacío', 'Apunta al fenómeno y pulsa F. En la mirilla, selecciona «Fotografiar al visitante» y pulsa Enter.');
    talk.panel07(canal, `${i + 1} de ${fotos.length}   ·   ${nombre(f.id)}`,
      `${f.noche ? 'Noche' : 'Día'} ${f.dia}   /   ${detalle(f)}`, opciones);
    if (f.imagen?.startsWith('data:image/jpeg;base64,') && typeof document !== 'undefined') {
      const img = document.createElement('img');
      img.alt = nombre(f.id);
      img.src = f.imagen;
      img.style.cssText = 'display:block;margin:0 auto 1em;max-height:22vh;max-width:95%;border:5px solid #e8dfcb;box-shadow:0 3px 12px #0008';
      document.getElementById('line').prepend(img);
    }
  }
  function leer(accion) {
    player.keys.clear();
    talk.escena07(accion.titulo, accion.lineas, accion.confirmar);
  }
  function escritorio() {
    const opciones = [];
    const notas = accionNotasPablo07(s), informe = accionInformeEscritorio07(s), calibrar = accionCalibrarEscritorio07(s);
    if (notas) opciones.push(['Recoger la cámara y las notas de Pablo', () => leer(notas)]);
    if (informe) opciones.push(['Analizar el colmillo de Juan', () => leer(informe)]);
    if (calibrar) opciones.push(['Modificar la cámara', () => leer(calibrar)]);
    if (s.tieneCamara07()) opciones.push(['Revisar fotografías', () => galeria()]);
    if (s.informeConocido07()) opciones.push(['Releer el informe', () => leer({titulo:'INFORME SOBRE EL COLMILLO', lineas:notasPablo07.informe})]);
    if (s.investigacion07.notas) opciones.push(['Consultar instrucciones', () => leer({titulo:'CALIBRACIÓN', lineas:notasPablo07.instrucciones})]);
    let pista = 'No hay material de investigación.';
    if (notas) pista = 'Entre sus papeles hay una cámara y unas instrucciones.';
    else if (s.camaraCalibrada07()) pista = 'Cámara modificada. Fotografía a un habitante para comprobar su naturaleza.';
    else if (s.investigacion07.notas && !s.informeConocido07()) pista = 'Hace falta el colmillo de Juan para completar el informe.';
    else if (s.tieneCamara07()) pista = s.evidenciasFoto07().length < 3 ? 'Busca tres fenómenos diferentes. F para fotografiar.' :
      calibrar ? 'Ya puedes ajustar la cámara.' : 'Lleva las tres fotografías a Pablo.';
    talk.panel07('ESCRITORIO   /   INVESTIGACIÓN', progreso(s), pista, opciones);
  }
  // Carpeta en la cómoda del dormitorio principal, delante del cuadro de Yorick.
  const carpeta = new T.Mesh(new T.BoxGeometry(.43, .048, .36), new T.MeshLambertMaterial({color:0xc2a06c}));
  carpeta.position.set(-4.91, .958, -1.73);
  carpeta.rotation.y = -.14;
  scene.add(carpeta);
  const etiqueta = () => s.notasPabloDisponibles07() ? 'Escritorio · Notas de Pablo' : 'Escritorio · Investigación';
  tag(carpeta, etiqueta, escritorio);
  const hoja = new T.Mesh(new T.BoxGeometry(.32, .009, .3), new T.MeshLambertMaterial({color:0xeee7d3}));
  hoja.position.y = .029;
  hoja.rotation.y = .2;
  carpeta.add(hoja);
  tag(hoja, etiqueta, escritorio);

  function tecla(e) {
    if (e.repeat || talk.abierta || s.persecucion.activa || s.final) return false;
    if (e.code === 'KeyE' && s.notasPabloDisponibles07() && aim()?.label() === 'Examinar a Pablo') {
      leer(accionNotasPablo07(s));
      return true;
    }
    if (!s.tieneCamara07()) return false;
    if (e.code === 'KeyG') {
      player.keys.clear();
      galeria();
      return true;
    }
    if (e.code !== 'KeyF') return false;
    const objetivo = objetivoFoto() ?? residente();
    const aviso = foto(objetivo);
    notice(aviso || `No hay nada enfocado · ${progreso(s)}`);
    if (aviso && objetivo.id === 'switchboy' && !s.noche && !s.vistos.SW706) {
      leer({titulo: aviso, lineas: switchFoto07, confirmar: () => s.completar('SW706')});
    }
    return true;
  }
  // El mismo lote se puede recoger del suelo o, si desaparece el cuerpo, del escritorio.
  const lote = new T.Group();
  lote.name = 'Material de Pablo';
  function pieza(geo, color, x, y, z) {
    const m = new T.Mesh(geo, new T.MeshLambertMaterial({color}));
    m.position.set(x, y, z);
    lote.add(m);
    tag(m, () => 'Recoger cámara y notas de Pablo', () => {
      const notas = accionNotasPablo07(s);
      if (notas) leer(notas);
    });
    return m;
  }
  pieza(new T.BoxGeometry(.37, .024, .28), 0xdec89e, 0, .016, 0).rotation.y = .3;
  pieza(new T.BoxGeometry(.31, .012, .24), 0xfff5df, .03, .04, 0);
  const aparato = pieza(new T.BoxGeometry(.21, .08, .13), 0x45464c, -.06, .09, 0);
  const lente = pieza(new T.CylinderGeometry(.051, .059, .063, 16), 0x171621, -.04, .16, 0);
  const cristal = pieza(new T.CylinderGeometry(.035, .035, .01, 16), 0x53779a, -.04, .194, 0);
  function actualizar() {
    if (!s.notasPabloDisponibles07() || s.seis.entregados.includes('pablo')) {
      lote.removeFromParent();
      return;
    }
    if (lote.parent) return;
    const suelo = s.muertes.find(m => m.id === 'pablo')?.suelo;
    const cuerpo = scene.children.find(obj => obj.userData.difunto === 'pablo');
    const referencia = cuerpo?.children.includes(models.models.pablo?.root) ? models.models.pablo.root : cuerpo;
    if (suelo) lote.position.set(suelo[0], 0, suelo[1]);
    else if (referencia) referencia.getWorldPosition(lote.position);
    else return;
    lote.position.y = 0;
    lote.position.z += lote.position.z < 0 ? .55 : -.55;
    if (s.tieneCamara07()) lote.remove(aparato, lente, cristal);
    scene.add(lote);
    lote.updateMatrixWorld(true);
  }
  return {tecla, actualizar, galeria};
}
