import { tile } from "./arquitectura.js";
export class AudioCasa {
  start() {
    if (this.ctx) {
      this.ctx.resume();
      return;
    }
    let c = (this.ctx = new AudioContext()),
      buf = (this.buf = c.createBuffer(1, c.sampleRate * 3, c.sampleRate)),
      d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    this.bus = c.createGain();
    this.bus.gain.value = 0.56;
    this.meter = c.createAnalyser();
    this.bus.connect(this.meter).connect(c.destination);
    this.hum = this.source(54, 0.01);
    this.wind = this.source(0, 0.04, 320);
    this.tick = 0;
    this.wood = 12;
  }
  source(hz, vol, filter = 0, time = 0, len = 0, end = 0) {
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
    g.connect(this.bus);
    g.gain.setValueAtTime(vol, t);
    n.start(t);
    if (len) {
      g.gain.exponentialRampToValueAtTime(0.00001, t + len);
      n.stop(t + len);
    }
    return g.gain;
  }
  fx(key) {
    if (!this.ctx) return;
    let a = this.source.bind(this);
    if (key === "door") {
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
  update(dt, x, z) {
    if (!this.ctx) return;
    let dist = (a, b) => Math.hypot(x - a, z - b);
    this.hum.value = 0.072 / (1 + dist(3.1, 1.6) ** 2);
    this.wind.value = 0.047 / (1 + (6 - Math.abs(z)) * 0.8);
    if ((this.tick -= dt) <= 0) {
      this.tick = 1;
      this.source(0, 0.186 / (1 + dist(-1.5, 1.7) ** 2), 3680, 0, 0.049);
    }
    if ((this.wood -= dt) <= 0) {
      this.wood = 18 + Math.random() * 25;
      if (!tile(x, z)) this.source(349, 0.013, 0, 0, 0.58, 187);
    }
  }
}
