import { tile } from "./arquitectura.js";
export class Player {
  constructor(cam, block, sound) {
    this.cam = cam;
    this.block = block;
    this.sound = sound;
    this.keys = new Set();
    this.reset();
  }
  reset() {
    this.x = -2.51;
    this.z = -2.62;
    this.yaw = 1.003;
    this.pitch = -0.276;
    this.step = 0;
    this.terminalRoll = 0;
    this.sync();
  }
  sync() {
    this.cam.position.set(this.x, 1.64, this.z);
    this.cam.rotation.set(this.pitch, this.yaw, this.terminalRoll ?? 0, "YXZ");
    this.cam.updateMatrixWorld();
  }
  look(x, y) {
    this.yaw -= x * 0.002;
    this.pitch = Math.max(-1.45, Math.min(1.45, this.pitch - y * 0.002));
    this.sync();
  }
  update(dt) {
    let key = (k) => +this.keys.has(k),
      a = key("KeyD") - key("KeyA"),
      b = key("KeyS") - key("KeyW"),
      c = Math.cos(this.yaw),
      s = Math.sin(this.yaw),
      v =
        ((key("ShiftLeft") || key("ShiftRight") ? 2.78 : 1.62) * dt) /
        Math.max(1, Math.hypot(a, b));
    let x = this.x,
      z = this.z;
    let dx = v * (c * a + s * b),
      dz = v * (-s * a + c * b);
    if (!this.block(x + dx, z)) this.x += dx;
    if (!this.block(this.x, z + dz)) this.z += dz;
    this.step += Math.hypot(x - this.x, z - this.z);
    if (this.step > 0.72) {
      this.sound.fx(tile(this.x, this.z));
      this.step = 0;
    }
    this.sync();
  }
}
