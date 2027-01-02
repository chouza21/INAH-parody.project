import { charla } from './dialogue_loader.mjs';
import { spritePuerta07 } from '../../src/sprites07.mjs';
import { esVisitanteAnomalia07 } from '../../src/visitantes07.mjs';

const noop = () => {};
const displayColors = ['amarillo', 'verde', 'gris', 'naranja'];

class Element {
  #children = [];
  #classes = new Set();
  classList = { add: name => this.#classes.add(name), contains: name => this.#classes.has(name) };
  className = '';
  hidden = false;
  scrollTop = 0;
  clientHeight = 0;
  parentElement = { scrollTop: 0 };

  get children() { return this.#children.filter(child => child instanceof Element); }
  get textContent() { return this.#children.map(child => child instanceof Element ? child.textContent : child).join(''); }
  set textContent(value) { this.replaceChildren(String(value)); }
  replaceChildren(...children) { this.#children = children; }
  append(child) { this.#children.push(child); }
  removeAttribute(name) { if (name === 'src') delete this.src; }
  // Layout, attributes and scroll positioning are owned by the native UI.
  before() {}
  setAttribute() {}
  toggleAttribute() {}
  scrollIntoView() {}
}

// The paranormal portrait module draws procedurally. Run it against a canvas
// sink: its text/rules still run unchanged but no pixels leave Node.
const gradient = () => ({ addColorStop: noop });
class Canvas extends Element {
  getContext() {
    return {
      createLinearGradient: gradient, createRadialGradient: gradient,
      beginPath: noop, closePath: noop, moveTo: noop, lineTo: noop, quadraticCurveTo: noop,
      fill: noop, fillRect: noop, strokeRect: noop, save: noop, restore: noop,
      scale: noop, translate: noop, rotate: noop,
    };
  }
  toDataURL() { return 'data:,'; }
}

function withDocument(document, run) {
  // All charla entry points and callbacks are synchronous. Keep browser globals
  // out of the rest of the worker (and out of future host instances).
  const previous = Object.getOwnPropertyDescriptor(globalThis, 'document');
  Object.defineProperty(globalThis, 'document', { value: document, configurable: true });
  try { return run(); }
  finally {
    if (previous) Object.defineProperty(globalThis, 'document', previous);
    else delete globalThis.document;
  }
}

function option(element) {
  const display = element.textContent;
  const numbered = /^([1-9]|·)　(.*)$/su.exec(display);
  const has = name => element.classList.contains(name);
  return {
    label: numbered?.[2] ?? display,
    display,
    number: !numbered || numbered[1] === '·' ? null : Number(numbered[1]),
    selected: has('sel'), more: has('mas'), important: has('importante'),
    color: displayColors.find(has) ?? '',
  };
}

export function dialogueHost(state, hooks = {}) {
  const elements = Object.fromEntries(['talk', 'hud', 'channel', 'who', 'line', 'options', 'portrait']
    .map(id => [id, new Element()]));
  elements.talk.hidden = true;
  elements.options.before = element => { elements[element.id] = element; };
  const document = {
    createElement: tag => tag === 'canvas' ? new Canvas() : new Element(),
    getElementById: id => elements[id] ?? null,
  };
  let requestedSave = false;
  let speaker = null;
  let vozId = null;
  let pageExpresion = null;
  let portrait = null;
  // charla 0.8 speak(text, id, vozId) and f.expresion from mostrar()/lines.
  const sound = {
    speak: (_line, id, lineVozId) => { speaker = id; vozId = lineVozId ?? null; pageExpresion = null; },
    stopVoice: () => { speaker = null; vozId = null; pageExpresion = null; },
  };
  // Mirrors charla.retrato() + figuras.puerta(): the runtime key names the
  // exported peephole PNG id-key.png (or id-default.png).
  function resolverRetrato(id, key, replica) {
    if (esVisitanteAnomalia07(id)) return { id, key: 'default', special: true };
    let k = key;
    if (id === 'gojo' && state.dia >= 6) k = 'serio';
    if (id === 'juan' && state.salida) k = 'juanHerido';
    const porDefecto = id === 'doble' ? 'juan' : id;
    k = spritePuerta07(id, state, k, replica) ?? porDefecto;
    if (k === 'switchboy' && state.seis?.viaje && !state.seis.ritual) k = 'switchVuelta';
    return { id, key: k === porDefecto ? 'default' : k, special: false };
  }
  const models = {
    puerta: (id, key, replica = false) => {
      portrait = resolverRetrato(id, key, replica);
      // Viego's porch passes f.expresion as the mirilla expression key.
      if (id === 'viego' && typeof key === 'string' && key) pageExpresion = key;
    },
    salida: () => { portrait = null; },
    // charla calls habla(voz, true, f.expresion) for each spoken resident line.
    habla: (_id, saying, expresion) => { if (saying === true) pageExpresion = expresion ?? null; },
    place: noop,
  };
  const talk = withDocument(document, () => charla(state, null, () => { requestedSave = true; }, models, sound));
  // Native views register their callbacks (peephole photo, gallery, phone
  // anomaly) the same way the browser views did through talk.*07 setters.
  if (typeof hooks.fotoPuerta07 === 'function') talk.fotoPuerta07(hooks.fotoPuerta07);
  if (typeof hooks.llamada07 === 'function') talk.llamada07(hooks.llamada07);
  if (typeof hooks.galeria07 === 'function') talk.galeria07(hooks.galeria07);

  // social08 adapter (charla 0.8): the bridge only records the events the
  // original script proposes; it does not apply any relationship/game rules.
  // iniciar accepts an event with >=2 distinct non-identity participants,
  // escuchar() passes the full escena object and responder() passes
  // {k, participantes, lineas}. hablar() records the current page's speaker
  // and expression; cerrar() clears. view.social mirrors this record.
  const identity = new Set(['yo', 'protagonista', 'relato']);
  let socialRecord = null;
  const participantsOf = evento => {
    const listed = Array.isArray(evento?.participantes) ? evento.participantes : [];
    const raw = listed.length ? listed
      : Array.isArray(evento?.lineas) ? evento.lineas.map(line => line?.id) : [];
    return [...new Set(raw.filter(id => typeof id === 'string' && id && !identity.has(id)))];
  };
  const socialAdapter = {
    get activa() { return !!socialRecord; },
    iniciar(evento) {
      const participantes = participantsOf(evento);
      if (participantes.length < 2) return false;
      socialRecord = {
        k: evento?.k ?? null,
        participantes,
        lineas: Array.isArray(evento?.lineas) ? evento.lineas : [],
        lugar: evento?.lugar ?? null,
        encuadre: evento?.encuadre ?? null,
        musica: evento?.musica ?? null,
        speaker: null,
        expresion: null,
      };
      return true;
    },
    hablar(id, expresion) {
      if (!socialRecord) return false;
      socialRecord.speaker = typeof id === 'string' ? id : null;
      socialRecord.expresion = expresion ?? null;
      pageExpresion = expresion ?? null;
      return true;
    },
    cerrar() {
      socialRecord = null;
      return true;
    },
  };
  withDocument(document, () => { talk.social08(socialAdapter); });

  function run(action) {
    requestedSave = false;
    return withDocument(document, () => {
      action(talk);
      const open = talk.abierta;
      const pending = open && talk.pendiente;
      const options = elements.options;
      // retrato() returns before modelos.puerta() for vigia/plano/arqueologo.
      const className = open ? elements.talk.className : '';
      let visible = portrait;
      if (open && visible === null && className === 'porche' && talk.voz === 'arqueologo') {
        visible = { id: 'arqueologo', key: 'arqueologo', special: false };
      } else if (open && visible === null && className === 'porche' &&
        talk.voz && esVisitanteAnomalia07(talk.voz)) {
        visible = { id: talk.voz, key: 'default', special: true };
      }
      const social = open && socialRecord ? {
        k: socialRecord.k,
        participantes: [...socialRecord.participantes],
        lugar: socialRecord.lugar,
        encuadre: socialRecord.encuadre,
        musica: socialRecord.musica,
        speaker: socialRecord.speaker,
        expresion: socialRecord.expresion,
      } : null;
      return {
        // 'casa social08' keeps the native casa layout; view.social carries
        // the multi-speaker camera scene state.
        open, pending, mode: className === 'casa social08' ? 'casa' : className,
        title: open ? elements.who.textContent : '',
        channel: open ? elements.channel.textContent : '',
        text: open ? elements.line.textContent : '',
        options: open && !pending ? options.children.map(option) : [],
        hint: !open ? '' : pending ? options.textContent : elements.avisoCharla.textContent,
        id: open ? talk.voz : null, speaker: open ? speaker : null,
        vozId: open ? vozId : null, expresion: open ? pageExpresion : null,
        save: requestedSave,
        portrait: open && visible ? { ...visible } : null,
        musica: open ? (talk.musica08 ?? null) : null,
        social,
      };
    });
  }

  return {
    open(channel, id) {
      return run(talk => {
        if (talk.abierta) return;
        switch (channel) {
          case 'door':
            if (state.visita && !state.bloqueada() && !state.persecucion.activa) talk.visita(state.visita, true);
            break;
          case 'resident': talk.visita(id); break;
          case 'bulletin': talk.noticiasTV(); break;
          case 'phone': talk.telefono(); break;
          case 'inventory': talk.inventario(); break;
        }
      });
    },
    key(code) { return run(talk => { if (talk.abierta) talk.key(code); }); },
    close() { return run(talk => { if (talk.abierta) talk.cerrar(); }); },
    listen() { return run(talk => { if (!talk.abierta) talk.escuchar(); }); },
  };
}
