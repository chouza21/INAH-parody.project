import { personas } from '../../src/dialogos.js';
import { notasPablo07 } from '../../src/dialogosPablo07.mjs';
import { frases } from '../../src/frases.mjs';
import { accionCalibrarEscritorio07, accionInformeEscritorio07, accionNotasPablo07 } from '../../src/investigacion07.mjs';
import { switchFoto07 } from '../../src/social07.mjs';
import { reaccionFotoVisitante07 } from '../../src/visitantes07.mjs';

// Presentation from investigacionVista07.js; the live partida owns achievements,
// thumbnail budget, eligibility, diagnosis and evidence uniqueness.
const names = {
  AP01: 'Cuadro alterado', AP02: 'Estantería vacía', AP03: 'Televisión invertida', AP04: 'Reloj detenido',
  AP05: 'Fotografía familiar', AP06: 'Silla imposible', AP07: 'Reflejo extraño', AN01: 'Figura en la ventana',
  AN02: 'Pasos en el dormitorio', AN03: 'Llamada desconocida', AN04: 'Televisión sin señal',
  AN05: 'Puerta cerrada', AN06: 'Silueta en el pasillo', AN07: 'Voz en la habitación',
  cuadroYorick: 'Cuadro rojo', vigia: 'La Vigía', plano: 'El Hombre del Plano',
};
const own = (map, key) => Object.hasOwn(map, key) ? map[key] : undefined;
const name = id => own(names, id) ?? own(personas, id)?.nombre ?? id;
const diagnosis = {
  humano: 'Sin anomalías: humano', impostor: 'Anomalía compatible con Wendigo: impostor',
  especial: 'Presencia sobrenatural diferente',
};
function detail(photo) {
  if (!photo.clara) return 'Imagen borrosa · Acércate más';
  return own(diagnosis, photo.resultado) ?? (photo.evidencia ? 'Evidencia paranormal' : 'Sin evidencia útil para calibrar');
}
const reactions = {
  vigia: 'No parpadea. Ni siquiera cuando salta el flash.',
  plano: 'Se aparta de la mirilla. El plano sigue en el mismo sitio.',
  yorick: 'El cristal vibra. Algo ha golpeado la puerta desde fuera.',
  doble: 'La sonrisa de Juan sigue ahí, inmóvil, incluso cuando vuelve a hablar.',
  monoco: 'Desaparece. Un instante después, vuelve a asomarse.',
  gojo: 'Inclina la cabeza y espera en silencio.',
};
const types = new Set(['residente', 'anomalia', 'cuadro', 'visitante']);
const actionLabels = {
  notes: 'Recoger la cámara y las notas de Pablo', analyze: 'Analizar el colmillo de Juan',
  calibrate: 'Modificar la cámara', gallery: 'Revisar fotografías', report: 'Releer el informe',
  instructions: 'Consultar instrucciones',
};

export const validInvestigationType = kind => types.has(kind);
export const validInvestigationId = id => typeof id === 'string' && /^[A-Za-z0-9_]{1,48}$/.test(id);
export const validInvestigationAction = id => typeof id === 'string' &&
  (id === 'switchboy_photo' || id !== 'gallery' && Object.hasOwn(actionLabels, id));
export const validInvestigationIndex = index => Number.isSafeInteger(index) && index >= 0;
export function validInvestigationImage(image) {
  if (image === '') return true;
  if (typeof image !== 'string' || image.length > 24000 || !/^data:image\/jpeg;base64,[A-Za-z0-9+/]+={0,2}$/.test(image)) return false;
  const encoded = image.slice('data:image/jpeg;base64,'.length);
  const bytes = Buffer.from(encoded, 'base64');
  return bytes.length >= 4 && bytes.toString('base64') === encoded &&
    bytes.readUInt16BE(0) === 0xffd8 && bytes.readUInt16BE(bytes.length - 2) === 0xffd9;
}

// The engine creates a fresh host when replacing its live partida. Native hit
// detection is the authority for target IDs; this adapter rechecks rule eligibility.
export function investigationHost(state) {
  let pending = null;
  const allowed = () => !state.final && !state.persecucion.activa;
  const progress = () => `${Math.min(3, state.evidenciasFoto07().length)}/3 evidencias`;
  const status = () => {
    const camera = state.tieneCamara07();
    const calibrated = state.camaraCalibrada07();
    const notes_available = state.notasPabloDisponibles07();
    const inventory = (camera ? `\n\nCámara ${calibrated ? 'modificada' : 'fotográfica'} · F para fotografiar · G para ver fotos · ${progress()}` : '') +
      (notes_available ? '\nBusca las notas de Pablo junto al cuerpo o en el escritorio del dormitorio principal.' : '') +
      (camera && state.investigacion07.notas ? '\nNotas de Pablo · Escritorio del dormitorio principal' : '');
    return { camera, calibrated, notes_available, evidence_count: state.evidenciasFoto07().length, progress: progress(), inventory };
  };
  const availableActions = () => ({
    notes: accionNotasPablo07(state), analyze: accionInformeEscritorio07(state), calibrate: accionCalibrarEscritorio07(state),
    gallery: state.tieneCamara07(),
    report: state.informeConocido07() && { titulo: 'INFORME SOBRE EL COLMILLO', lineas: notasPablo07.informe },
    instructions: state.investigacion07.notas && { titulo: 'CALIBRACIÓN', lineas: notasPablo07.instrucciones },
  });
  const scene = (id, title, source) => ({ id, title, pages: frases(null, source).map(line => ({ ...line })) });
  const queue = (id, run) => { pending = { id, run, day: state.dia, night: state.noche }; };
  const ignored = () => ({ photo: null, new_evidence: false, notice: `No hay nada enfocado · ${progress()}`, scene: null, save: false });

  return {
    status,
    capture({ tipo, id, clara, imagen = '' } = {}) {
      if (!allowed() || !state.tieneCamara07() || !validInvestigationType(tipo) || !validInvestigationId(id) ||
          typeof clara !== 'boolean' || !validInvestigationImage(imagen)) return ignored();
      if (tipo === 'visitante' && (!clara || !imagen || !state.noche || id !== state.visita || state.decisiva() || state.bloqueada())) return ignored();
      const registered = state.fotografiar07({ tipo, id, clara }, imagen);
      if (!registered) return ignored();
      const { foto, nueva } = registered;
      const repeat = foto.evidencia && !nueva && !foto.resultado;
      const notice = `${name(foto.id)} · ${repeat ? 'Evidencia repetida' : detail(foto)} · ${progress()}`;
      let reaction = null;
      if (tipo === 'visitante') {
        reaction = scene('visitor_photo', notice, reaccionFotoVisitante07(id) ?? [{
          id: 'relato', text: own(reactions, id) ?? 'El visitante mira la cámara, desconcertado. Parece molesto.',
        }]);
      } else if (tipo === 'residente' && id === 'switchboy' && !state.noche && !state.vistos.SW706) {
        reaction = scene('switchboy_photo', notice, switchFoto07);
        queue('switchboy_photo', () => {
          if (state.vistos.SW706) return false;
          state.completar('SW706');
          return true;
        });
      }
      return { photo: { ...foto }, new_evidence: nueva, notice, scene: reaction, save: true };
    },
    gallery({ index = state.fotos07().length - 1 } = {}) {
      if (!allowed() || !state.tieneCamara07()) return null;
      const photos = state.fotos07(), count = photos.length;
      const channel = `EVIDENCIAS   /   ${progress()}`;
      if (count === 0 && index === -1) return { index, count, channel, title: 'Álbum vacío',
        text: 'Apunta al fenómeno y pulsa F. En la mirilla, selecciona «Fotografiar al visitante» y pulsa Enter.', photo: null };
      if (!validInvestigationIndex(index) || index >= count) return null;
      const photo = photos[index];
      return { index, count, channel, title: `${index + 1} de ${count}   ·   ${name(photo.id)}`,
        text: `${photo.noche ? 'Noche' : 'Día'} ${photo.dia}   /   ${detail(photo)}`, photo: { ...photo } };
    },
    desk() {
      if (!allowed()) return null;
      const actions = availableActions();
      let text = 'No hay material de investigación.';
      if (actions.notes) text = 'Entre sus papeles hay una cámara y unas instrucciones.';
      else if (state.camaraCalibrada07()) text = 'Cámara modificada. Fotografía a un habitante para comprobar su naturaleza.';
      else if (state.investigacion07.notas && !state.informeConocido07()) text = 'Hace falta el colmillo de Juan para completar el informe.';
      else if (actions.gallery) text = state.evidenciasFoto07().length < 3 ? 'Busca tres fenómenos diferentes. F para fotografiar.' :
        actions.calibrate ? 'Ya puedes ajustar la cámara.' : 'Lleva las tres fotografías a Pablo.';
      return { channel: 'ESCRITORIO   /   INVESTIGACIÓN', title: progress(), text,
        options: Object.keys(actions).filter(id => actions[id]).map(id => ({ id, label: actionLabels[id] })) };
    },
    action({ id } = {}) {
      pending = null;
      if (!allowed() || !validInvestigationAction(id)) return null;
      const action = own(availableActions(), id);
      if (!action) return null;
      if (action.confirmar) queue(id, action.confirmar);
      return scene(id, action.titulo, action.lineas);
    },
    confirm({ id } = {}) {
      if (pending?.id !== id || !pending) return false;
      const { run, day, night } = pending;
      pending = null;
      return allowed() && day === state.dia && night === state.noche && run() === true;
    },
    cancel() { pending = null; return null; },
  };
}
