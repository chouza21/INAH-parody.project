import { cambiar, temaOriginal } from "./musica.js";
import { tile } from "./arquitectura.js";
export class AudioCasa {
  constructor() {
    const clave = "lacasa.audio";
    let guardado;
    try {
      guardado = JSON.parse(localStorage.getItem(clave));
    } catch {}
    this.ajustes = {};
    const menu = globalThis.document?.getElementById("menu");
    for (const [id, nombre, inicial] of [
      ["voz", "Voces", 100],
      ["musica", "Música", 24],
    ]) {
      const previo = guardado?.[id];
      const canal = (this.ajustes[id] = {
        volumen: Number.isFinite(previo?.volumen)
          ? Math.min(100, Math.max(0, previo.volumen))
          : inicial,
        silencio: previo?.silencio === true,
      });
      if (!menu) continue;
      const fila = document.createElement("div");
      fila.style.cssText =
        "display:flex;flex-wrap:wrap;gap:12px;margin:10px 0;accent-color:#dcbb84";
      const nivel = document.createElement("input");
      nivel.type = "range";
      nivel.value = canal.volumen;
      const mute = document.createElement("input");
      mute.type = "checkbox";
      mute.checked = canal.silencio;
      nivel.oninput = mute.oninput = () => {
        canal.volumen = Number(nivel.value);
        canal.silencio = mute.checked;
        this.aplicar();
        try {
          localStorage.setItem(clave, JSON.stringify(this.ajustes));
        } catch {}
      };
      const etiqueta = document.createElement("label");
      etiqueta.append(nombre + " ", nivel);
      const silencio = document.createElement("label");
      silencio.append(mute, " Silenciar " + nombre.toLowerCase());
      fila.append(etiqueta, silencio);
      menu.append(fila);
    }
  }
  aplicar() {
    const nivel = (c) => (c.silencio ? 0 : c.volumen / 100);
    if (this.volVoz) this.volVoz.gain.value = nivel(this.ajustes.voz);
    if (this.musicGain) this.musicGain.gain.value = nivel(this.ajustes.musica);
    const duck = this.speaking?.node && !this.ajustes.voz.silencio && this.ajustes.voz.volumen > 0 ? 0.45 : 1;
    if (this.musicDuck) this.musicDuck.gain.value = duck;
    if (this.pista) this.pista.volume = nivel(this.ajustes.musica) * duck;
  }
  tema(key) {
    if (!this.ctx || key === this.escena) return;
    this.escena = key;
    this.pista?.pause();
    this.pista = null;
    const temaLevy = (key === "levyPuerta09" || key === "levyCasa09") && window.levyMedia09?.theme;
    const local = temaLevy || (key && !temaOriginal(key) && window.temasCasa?.includes(key));
    cambiar(this, local ? null : key);
    if (!local) return;
    this.pista = (key === "persecucion" && this.pistaAcecho) || new Audio(
      temaLevy || (window.audioOST?.[key] ?? `local-media/musica/${key}.mp3`),
    );
    if (key === "levyCasa09" && temaLevy) this.pista.currentTime = 8.58;
    if (key === "persecucion" && this.pistaAcecho) this.pista.currentTime = 0;
    this.pista.loop = true;
    this.aplicar();
    this.sincronizar();
  }
  sincronizar() {
    if (!this.pista) return;
    if (this.ctx.state === "running") this.pista.play().catch(() => {});
    else this.pista.pause();
  }
  start() {
    if (this.ctx) {
      this.ctx.resume();
      return;
    }
    if (window.temasCasa?.includes("persecucion")) {
      this.pistaAcecho = new Audio(window.audioOST?.persecucion ?? "local-media/musica/persecucion.mp3");
      this.pistaAcecho.preload = "auto";
    }
    let c = (this.ctx = new AudioContext()),
      buf = (this.buf = c.createBuffer(1, c.sampleRate * 3, c.sampleRate)),
      d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    c.onstatechange = () => this.sincronizar();
    this.bus = c.createGain();
    this.bus.gain.value = 0.56;
    this.meter = c.createAnalyser();
    this.bus.connect(this.meter).connect(c.destination);
    this.voiceMeter = c.createAnalyser();
    this.volVoz = c.createGain();
    this.voiceMeter.connect(this.volVoz).connect(this.bus);
    this.aplicar();
    this.cache = new Map();
    this.hum = this.source(54, 0.01);
    this.wind = this.source(0, 0.04, 320);
    this.pan = c.createStereoPanner();
    this.golpes = c.createAnalyser();
    this.distancia = c.createGain();
    this.pan.connect(this.distancia).connect(this.golpes).connect(this.bus);
    this.bosque = 0;
    this.tick = 0;
    this.wood = 12;
  }
  source(hz, vol, filter = 0, time = 0, len = 0, end = 0, out = this.bus) {
    let c = this.ctx,
      n = hz ? c.createOscillator() : c.createBufferSource(),
      g = c.createGain(),
      t = c.currentTime + time;
    if (hz) {
      n.frequency.setValueAtTime(hz, t);
      if (end) n.frequency.exponentialRampToValueAtTime(end, t + len);
    } else {
      n.buffer = this.buf;
      n.loop = true;
    }
    if (filter) {
      let f = c.createBiquadFilter();
      f.frequency.value = filter;
      n.connect(f).connect(g);
    } else n.connect(g);
    g.connect(out);
    g.gain.setValueAtTime(vol, t);
    n.start(t);
    if (len) {
      g.gain.exponentialRampToValueAtTime(0.00001, t + len);
      n.stop(t + len);
    }
    return g.gain;
  }
  stopVoice() {
    let old = this.speaking;
    this.speaking = null;
    old?.node?.stop();
    if (old) this.aplicar();
  }
  async speak(text, id, vozId) {
    this.stopVoice();
    const voces = window.locuciones ?? {};
    const propia = id + "|" + text;
    const soloPropia = [
      "yorick",
      "vendedor",
      "repartidor",
      "inspector",
      "persona",
      "jugador",
      "relato",
      "pablo",
      "viego",
    ].includes(id);
    const key = vozId && voces[vozId] ? vozId : soloPropia || voces[propia] ? propia : text;
    const encoded = voces[key];
    if (!encoded || !this.ctx) return;
    let token = (this.speaking = { text, id, key });
    try {
      if (!this.cache.has(key))
        this.cache.set(
          key,
          this.ctx.decodeAudioData(
            Uint8Array.from(atob(encoded), (c) => c.charCodeAt(0)).buffer,
          ),
        );
      let buf = await this.cache.get(key);
      if (this.speaking !== token) return;
      let node = (token.node = this.ctx.createBufferSource());
      node.buffer = buf;
      node.connect(this.voiceMeter);
      node.onended = () => {
        node.disconnect();
        if (this.speaking === token) { this.speaking = null; this.aplicar(); }
      };
      node.start();
      this.aplicar();
    } catch (e) {
      if (this.speaking === token) { this.speaking = null; this.aplicar(); }
      console.error(e);
    }
  }
  ambienteHellmari082(activo, pausado = false) {
    const src = window.sfx082?.hellmari_encounter;
    if (!src || !this.ctx) return;
    if (!activo || pausado) {
      this.cue082?.pause();
      if (!activo && this.cue082?.currentTime) this.cue082.currentTime = 0;
      return;
    }
    if (!this.cue082) {
      this.cue082 = new Audio(src);
      this.cue082.volume = .65;
      this.cue082.loop = true;
    }
    if (this.cue082.paused) this.cue082.play().catch(() => {});
  }
  fx(key) {
    if (!this.ctx) return;
    let a = this.source.bind(this);
    if (key === "teleRota") {
      a(62,.13,0,0,.15,36); a(0,.35,500,.16,.34); a(0,.26,4100,.25,.28);
    } else if (key === "ecoRitual") {
      a(0,.15,170,0,.17); a(0,.29,230,.39,.2);
    } else if (key === "arrastre") {
      for (let i=0;i<5;i++) {
        const t=i*.18;
        a(0,.27,140+58*i,t,.33);
        a(49+i*9,.11,0,t,.22,31+i*3);
      }
      a(115,.19,0,.79,.38,26);
      a(0,.14,2600,.54,.42);
    } else if (key === "balas" || key === "carga") {
      for (let i=0;i<(key === "balas" ? 5 : 2);i++) {
        const t=i*.086;
        a(940+197*i,.105,0,t,.091,730+130*i);
        a(0,.09,2200,t,.05);
      }
    } else if (key === "hellmari081") {
      a(0,.35,2250,0,.7); a(415,.20,0,.025,.42,110);
      a(87,.24,0,0,.55,30); a(0,.10,330,.52,.45);
    } else if (key === "disparo" || key === "atrapado") {
      a(0,.58, key === "disparo" ? 1900 : 490,0,.21);
      a(101,.32,0,0,.31,28);
      a(0,.16,220,.18,.4);
    } else if (key === "door") {
      a(112, 0.14, 0, 0, 0.26, 46);
      a(0, 0.13, 720, 0, 0.32);
    } else if (key === "can") {
      a(1650, 0.052, 0, 0, 0.063, 790);
      a(0, 0.175, 6400, 0.045, 0.56);
      for (let i = 0; i < 3; i++) a(254, 0.075, 0, 0.52 + i * 0.23, 0.17, 83);
    } else {
      a(key ? 142 : 91, 0.116, 0, 0, 0.16, 39);
      a(0, 0.16, key ? 2400 : 710, 0, 0.19);
    }
  }
  llamar() {
    for (let t of [0, 0.28, 0.69]) {
      this.source(124, 0.54, 0, t, 0.33, 54, this.pan);
      this.source(0, 0.39, 1150, t, 0.106, 0, this.pan);
      this.source(246, 0.135, 0, t, 0.182, 162, this.pan);
    }
  }
  update(dt, x, z, noche, yaw) {
    if (!this.ctx) return;
    let dist = (a, b) => Math.hypot(x - a, z - b);
    this.hum.value = 0.072 / (1 + dist(3.1, 1.6) ** 2);
    this.distancia.gain.value = 1 / (1 + 0.095 * dist(0, 5.8));
    this.pan.pan.value = Math.max(
      -1,
      Math.min(
        1,
        (-x * Math.cos(yaw) - (5.8 - z) * Math.sin(yaw)) /
          Math.max(0.1, dist(0, 5.8)),
      ),
    );
    if (noche && (this.bosque -= dt) <= 0) {
      this.bosque = 12 + Math.random() * 19;
      for (let i = 0; i < 5; i++)
        this.source(3180, 0.004, 0, 0.082 * i, 0.056, 3580);
    }
    this.wind.value =
      (noche ? 0.125 + 0.035 * Math.sin(this.ctx.currentTime) : 0.047) /
      (1 + (6 - Math.abs(z)) * 0.8);
    if ((this.tick -= dt) <= 0) {
      this.tick = 1;
      this.source(0, 0.186 / (1 + dist(-1.5, 1.7) ** 2), 3680, 0, 0.049);
    }
    if ((this.wood -= dt) <= 0) {
      this.wood = noche ? 8 + Math.random() * 17 : 18 + Math.random() * 25;
      if (!tile(x, z)) this.source(349, 0.013, 0, 0, 0.58, 187);
    }
  }
}
