import { createCanvas, Image } from '@napi-rs/canvas';
import { mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Only the DOM surface used by the local game's markup and scripts. In particular,
// document-created drawing canvases are native objects, not wrappers, so both Skia
// drawImage and the Three texture exporter see their original pixels.
class Events {
  #listeners = new Map();
  addEventListener(type, fn) {
    if (!this.#listeners.has(type)) this.#listeners.set(type, new Set());
    this.#listeners.get(type).add(fn);
  }
  removeEventListener(type, fn) { this.#listeners.get(type)?.delete(fn); }
  dispatchEvent(event) {
    for (const fn of this.#listeners.get(event.type) ?? []) fn.call(this, event);
    this[`on${event.type}`]?.(event);
    return !event.defaultPrevented;
  }
}

const classTokens = value => String(value).trim().split(/\s+/).filter(Boolean);
const cssName = name => name.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
function makeStyle() {
  const declarations = {};
  return new Proxy(declarations, {
    get(target, key) { return target[key] ?? ''; },
    set(target, key, value) {
      if (key === 'cssText') {
        for (const name of Object.keys(target)) delete target[name];
        for (const rule of value.split(';')) {
          const i = rule.indexOf(':');
          if (i !== -1) target[cssName(rule.slice(0, i).trim())] = rule.slice(i + 1).trim();
        }
      } else if (value === '' || value == null) delete target[key];
      else target[key] = String(value);
      return true;
    },
  });
}

class Element extends Events {
  constructor(tagName) {
    super();
    this.tagName = tagName.toUpperCase();
    this.parentElement = null;
    this.content = [];
    this.attributes = new Map();
    this.style = makeStyle();
    const update = (add, remove) => {
      const classes = new Set(classTokens(this.className));
      for (const token of add) classes.add(token);
      for (const token of remove) classes.delete(token);
      this.className = [...classes].join(' ');
    };
    this.classList = {
      add: (...tokens) => update(tokens, []),
      remove: (...tokens) => update([], tokens),
      contains: token => classTokens(this.className).includes(token),
      toggle: (token, force = !this.classList.contains(token)) => {
        update(force ? [token] : [], force ? [] : [token]);
        return !!force;
      },
    };
  }
  get id() { return this.getAttribute('id') ?? ''; }
  set id(value) { this.setAttribute('id', value); }
  get className() { return this.getAttribute('class') ?? ''; }
  set className(value) { this.setAttribute('class', value); }
  get hidden() { return this.hasAttribute('hidden'); }
  set hidden(value) { this.toggleAttribute('hidden', value); }
  get disabled() { return this.hasAttribute('disabled'); }
  set disabled(value) { this.toggleAttribute('disabled', value); }
  get type() { return this.getAttribute('type') ?? ''; }
  set type(value) { this.setAttribute('type', value); }
  get value() {
    const value = this._value ?? this.getAttribute('value') ?? '';
    return this.tagName === 'PROGRESS' ? Number(value) : value;
  }
  set value(value) { this._value = String(value); }
  get checked() { return this._checked ?? this.hasAttribute('checked'); }
  set checked(value) { this._checked = !!value; }
  get src() { return this.getAttribute('src') ?? ''; }
  set src(value) { this.setAttribute('src', value); }
  get scrollTop() { return this._scrollTop ?? 0; }
  set scrollTop(value) { this._scrollTop = Math.max(0, Number(value) || 0); }
  // The actual dialogue is laid out and clamped by the native UI. Give
  // charla.js its page-sized step without estimating font wrapping in Node.
  get clientHeight() { return this.id === 'line' ? Math.round(innerHeight * 0.38) : 0; }
  get children() { return this.content.filter(node => node instanceof Element); }
  get textContent() { return this.content.map(node => node instanceof Element ? node.textContent : node).join(''); }
  set textContent(value) { this.replaceChildren(value == null ? '' : String(value)); }
  setAttribute(name, val) {
    const value = String(val);
    this.attributes.set(name, value);
    if (name === 'style') this.style.cssText = value;
  }
  getAttribute(name) { return this.attributes.get(name) ?? null; }
  hasAttribute(name) { return this.attributes.has(name); }
  removeAttribute(name) {
    this.attributes.delete(name);
    if (name === 'style') this.style.cssText = '';
  }
  toggleAttribute(name, force = !this.hasAttribute(name)) {
    if (force) { if (!this.hasAttribute(name)) this.setAttribute(name, ''); }
    else this.removeAttribute(name);
    return !!force;
  }
  #insert(index, nodes) {
    for (let node of nodes) {
      if (node instanceof Element) {
        const parent = node.parentElement;
        if (parent) {
          const old = parent.content.indexOf(node);
          parent.content.splice(old, 1);
          if (parent === this && old < index) --index;
        }
        node.parentElement = this;
      } else node = String(node);
      this.content.splice(index++, 0, node);
    }
  }
  append(...nodes) { this.#insert(this.content.length, nodes); }
  prepend(...nodes) { this.#insert(0, nodes); }
  before(...nodes) {
    const parent = this.parentElement;
    if (parent) parent.#insert(parent.content.indexOf(this), nodes);
  }
  replaceChildren(...nodes) {
    for (const child of this.children) child.parentElement = null;
    this.content = [];
    this.append(...nodes);
  }
  * descendants() {
    for (const child of this.children) {
      yield child;
      yield* child.descendants();
    }
  }
  querySelectorAll(selector) {
    const match = /^(\w+)?(?:#([\w-]+))?(?:\.([\w-]+))?(?:\[([\w-]+)(?:=["']?([^\]"']+)["']?)?\])?$/.exec(selector);
    if (!match || !selector) throw new Error(`Unsupported DOM selector: ${selector}`);
    const [, tag, id, cls, attr, value] = match;
    return [...this.descendants()].filter(node =>
      (!tag || node.tagName === tag.toUpperCase()) && (!id || node.id === id) &&
      (!cls || node.classList.contains(cls)) && (!attr ||
        (value === undefined ? node.hasAttribute(attr) : node.getAttribute(attr) === value)));
  }
  querySelector(selector) { return this.querySelectorAll(selector)[0] ?? null; }
  scrollIntoView() { /* No layout engine; native UI handles selection and scrolling. */ }
  click() { if (!this.disabled) this.dispatchEvent({ type: 'click', button: 0 }); }
}

const voidTags = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr']);
const headTags = new Set(['html', 'head', 'body', 'meta', 'title', 'link']);
const entity = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: '\u00a0' };
const decode = text => text.replace(/&(#x[\da-f]+|#\d+|[a-z]+);/gi, (whole, token) => {
  if (token[0] !== '#') return entity[token] ?? whole;
  const n = token[1].toLowerCase() === 'x' ? parseInt(token.slice(2), 16) : Number(token.slice(1));
  return n > 0 && n <= 0x10ffff ? String.fromCodePoint(n) : '\ufffd';
});
function markupBody(html) {
  const body = new Element('body');
  const stack = [body];
  const source = html.replace(/<!--[\s\S]*?-->|<(style|script|title)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, '');
  for (const token of source.matchAll(/<![^>]*>|<\/?[a-z](?:[^<>"']|"[^"]*"|'[^']*')*>|[^<]+|</gi)) {
    const raw = token[0];
    if (raw.startsWith('<!')) continue;
    const tag = /^<(\/?)([\w:-]+)/.exec(raw);
    const parent = stack.at(-1);
    if (!tag) { parent.append(decode(raw)); continue; }
    const name = tag[2].toLowerCase();
    if (headTags.has(name)) continue;
    if (tag[1]) {
      const i = stack.findLastIndex(node => node.tagName === name.toUpperCase());
      if (i > 0) stack.length = i;
      continue;
    }
    const node = new Element(name);
    for (const attr of raw.slice(tag[0].length, -1).matchAll(/([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g)) {
      node.setAttribute(attr[1].toLowerCase(), decode(attr[2] ?? attr[3] ?? attr[4] ?? ''));
    }
    parent.append(node);
    if (!voidTags.has(name) && !raw.endsWith('/>')) stack.push(node);
  }
  return body;
}

function fileStorage(directory) {
  mkdirSync(directory, { recursive: true });
  const file = join(directory, 'localStorage.json');
  const pending = `${file}.tmp`;
  let entries = new Map();
  try { entries = new Map(Object.entries(JSON.parse(readFileSync(file, 'utf8')))); }
  catch (err) { if (err.code !== 'ENOENT') throw err; }
  const commit = next => {
    writeFileSync(pending, JSON.stringify(Object.fromEntries(next)), { mode: 0o600 });
    renameSync(pending, file);
    entries = next;
  };
  return {
    getItem: key => entries.get(String(key)) ?? null,
    setItem(key, value) {
      key = String(key);
      value = String(value);
      if (entries.get(key) !== value) commit(new Map(entries).set(key, value));
    },
    removeItem(key) {
      const next = new Map(entries);
      if (next.delete(String(key))) commit(next);
    },
  };
}

let currentPlatform;

export class NativeRenderer {
  constructor() {
    if (!currentPlatform) throw new Error('setupPlatform must run before NativeRenderer');
    this.platform = currentPlatform;
    this.domElement = new Element('canvas');
    this.domElement.requestPointerLock = async () => this.platform.lock(this.domElement);
    this.shadowMap = {};
  }
  setSize(width, height) {
    this.domElement.width = width;
    this.domElement.height = height;
  }
  render(scene, camera) { this.platform.render(scene, camera, this); }
}

export function setupPlatform({ html, saveDirectory, href = 'file:///index.html', captureView }) {
  if (currentPlatform) throw new Error('A gameplay document is already installed in this isolate');
  const body = markupBody(html);
  const storage = fileStorage(saveDirectory);
  const document = Object.assign(new Events(), {
    body,
    getElementById(id) {
      for (const node of body.descendants()) if (node.id === id) return node;
      return null;
    },
    createElement: tag => tag.toLowerCase() === 'canvas' ? createCanvas(300, 150) : new Element(tag),
    querySelector: selector => body.querySelector(selector),
    querySelectorAll: selector => body.querySelectorAll(selector),
    pointerLockElement: null,
    exitPointerLock: () => platform.lock(null),
  });
  const window = new Events();
  const url = new URL(href);
  url.search = '?qa'; // Original source uses this to expose its internal state for the bridge.
  let clock = 0, nextFrame = 0, view = null, reloadRequested = false, lastPortrait, closed = false;
  const raf = new Map();
  const setGlobal = (key, value) => Object.defineProperty(globalThis, key,
    { value, writable: true, enumerable: true, configurable: true });
  const previous = new Map();
  const install = (key, value) => {
    previous.set(key, Object.getOwnPropertyDescriptor(globalThis, key));
    setGlobal(key, value);
  };
  const platform = {
    saveDirectory,
    get reloadRequested() { return reloadRequested; },
    lock(node) {
      if (document.pointerLockElement === node) return;
      document.pointerLockElement = node;
      document.dispatchEvent({ type: 'pointerlockchange' });
    },
    resize(width = globalThis.innerWidth, height = globalThis.innerHeight) {
      if (width === globalThis.innerWidth && height === globalThis.innerHeight) return;
      globalThis.innerWidth = width;
      globalThis.innerHeight = height;
      window.dispatchEvent({ type: 'resize' });
    },
    advance(delta, width, height) {
      platform.resize(width, height);
      clock += delta * 1000;
      for (const id of [...raf.keys()]) {
        const fn = raf.get(id);
        raf.delete(id);
        fn?.(clock);
      }
    },
    input(event) {
      switch (event.kind) {
        case 'button': {
          if (!['start', 'retryDay', 'again', 'reset'].includes(event.id)) return;
          const button = document.getElementById(event.id);
          for (let node = button; node; node = node.parentElement) if (node.hidden) return;
          button?.click();
          break;
        }
        case 'key': window.dispatchEvent({ type: event.down ? 'keydown' : 'keyup', code: event.code, repeat: !!event.repeat }); break;
        case 'mouse': document.dispatchEvent({ type: 'mousemove', movementX: event.dx, movementY: event.dy }); break;
        case 'mouse_button': platform.renderer?.domElement.dispatchEvent({ type: 'mousedown', button: event.button }); break;
        case 'focus_lost': window.dispatchEvent({ type: 'blur' }); break;
        case 'audio': {
          const index = ['voz', 'musica'].indexOf(event.channel);
          const menu = document.getElementById('menu');
          if (index < 0 || !menu) return;
          const slider = menu.querySelectorAll('input[type="range"]')[index];
          const mute = menu.querySelectorAll('input[type="checkbox"]')[index];
          if (!slider || !mute) return;
          slider.value = Math.max(0, Math.min(100, event.volume));
          mute.checked = !!event.muted;
          slider.dispatchEvent({ type: 'input' }); // Original AudioCasa callback applies & stores both values.
          break;
        }
      }
    },
    render(scene, camera, renderer) {
      platform.renderer = renderer;
      const next = captureView?.(scene, camera, renderer);
      if (next == null) return;
      // Initial frame(0) and the request-driven frame can both render before the
      // first response. The newest poses still need both frames' definitions.
      if (view) {
        for (const key of ['geometries', 'materials', 'textures']) {
          if (view[key] || next[key]) next[key] = { ...view[key], ...next[key] };
        }
      }
      view = next;
    },
    takeView() {
      const latest = view;
      view = null;
      return latest;
    },
    readUI(audioSettings = {}) {
      const nodes = {};
      const item = node => ({ text: node.textContent, classes: classTokens(node.className) });
      for (const node of body.descendants()) {
        const { id } = node;
        if (!id) continue;
        const info = nodes[id] = {
          ...item(node), hidden: node.hidden, disabled: node.disabled, style: { ...node.style },
          src: node.src, value: node.value, items: [],
        };
        if (id === 'options' || id === 'line') info.items = node.children.map(item);
        if (id === 'line') info.scrollTop = node.scrollTop;
        if (id === 'portrait') {
          if (node.src === lastPortrait) delete info.src;
          else lastPortrait = node.src;
        }
        if (id === 'revolver061') {
          const progress = node.querySelector('progress');
          info.text = node.querySelector('span')?.textContent ?? '';
          if (progress) Object.assign(info, { progress: progress.value, progressHidden: progress.hidden });
        }
      }
      const dizzy = platform.renderer?.domElement.classList.contains('mareo063') ?? false;
      return { locked: !!document.pointerLockElement, nodes, audioSettings, effects: { dizzy } };
    },
    close() {
      if (closed) return;
      closed = true;
      raf.clear();
      for (const [key, descriptor] of previous) {
        if (descriptor) Object.defineProperty(globalThis, key, descriptor);
        else delete globalThis[key];
      }
      currentPlatform = undefined;
    },
  };
  for (const name of ['resize', 'blur', 'keydown', 'keyup']) {
    Object.defineProperty(window, `on${name}`, {
      get: () => globalThis[`on${name}`], set: value => { globalThis[`on${name}`] = value; },
    });
  }
  for (const key of ['onresize', 'onblur', 'onkeydown', 'onkeyup', 'qa']) install(key, undefined);
  for (const [name, value] of Object.entries({
    window: globalThis, document, Image, localStorage: storage, location: url,
    innerWidth: 1280, innerHeight: 720,
    confirm: () => true, // A native reset request represents the user's confirmation.
    matchMedia: () => ({ matches: false }),
    addEventListener: window.addEventListener.bind(window),
    removeEventListener: window.removeEventListener.bind(window),
    dispatchEvent: window.dispatchEvent.bind(window),
    requestAnimationFrame: fn => { raf.set(++nextFrame, fn); return nextFrame; },
    cancelAnimationFrame: id => raf.delete(id),
    performance: Object.create(globalThis.performance, { now: { value: () => clock } }),
  })) install(name, value);
  url.reload = () => { reloadRequested = true; };
  currentPlatform = platform;
  return platform;
}
