import * as T from "three";
import { scene } from "./taller.js";
import { noticias } from "./dialogos.js";
import { point } from "./luces.js";
export function television() {
  const c = document.createElement("canvas");
  c.width = 640;
  c.height = 480;
  const g = c.getContext("2d"),
    texture = new T.CanvasTexture(c);
  texture.colorSpace = T.SRGBColorSpace;
  const mesh = new T.Mesh(
    new T.PlaneGeometry(0.794, 0.616),
    new T.MeshBasicMaterial({ map: texture }),
  );
  mesh.rotation.y = -Math.PI / 2;
  mesh.position.set(-2.151, 0.984, 1.775);
  scene.add(mesh);
  point(-2.34, 1, 1.78, 0x78cfff, 0.62, 1.88);
  return {
    mesh,
    dia: null,
    update(day) {
      if (this.dia === day) return;
      this.dia = day;
      const [titulo] = noticias[Math.min(day - 1, noticias.length - 1)];
      let grad = g.createLinearGradient(0, 0, 0, 390);
      grad.addColorStop(0, "#1c4155");
      grad.addColorStop(1, "#b4dad0");
      g.fillStyle = grad;
      g.fillRect(0, 0, 640, 480);
      g.fillStyle = "#eee2be";
      g.beginPath();
      g.arc(470, 162, 63, 0, Math.PI * 2);
      g.fill();
      for (let j = 0; j < 3; j++) {
        g.fillStyle = ["#486578", "#274452", "#112b38"][j];
        for (let i = -1; i < 40; i++) {
          let x = i * 18,
            y = 130 + Math.sin(i * 42 + day * 8 + j) * 39 + j * 57;
          for (let p = 0; p < 6; p++) {
            let k = y + p * 34;
            g.beginPath();
            g.moveTo(x, k);
            g.lineTo(x - 25, k + 76);
            g.lineTo(x + 25, k + 76);
            g.fill();
          }
        }
      }
      function rect(x, y, w, h, col) {
        g.fillStyle = col;
        g.fillRect(x, y, w, h);
      }
      function text(t, x, y, size, max) {
        g.fillStyle = "#fff9e6";
        g.font = "bold " + size + "px sans-serif";
        g.fillText(t, x, y, max);
      }
      rect(0, 0, 640, 75, "#0e2939");
      rect(4, 4, 91, 67, "#b7422f");
      text("6", 30, 59, 61, 68);
      text("NOTICIAS", 111, 54, 46, 290);
      text("DÍA " + day, 484, 52, 39, 129);
      rect(0, 336, 640, 144, "#132f46");
      rect(0, 336, 640, 9, "#feac58");
      text(titulo, 23, 403, 48, 594);
      text("INFORMATIVO   /   COMARCA", 24, 453, 27, 580);
      for (let y = 0; y < 480; y += 5) rect(0, y, 640, 2, "#0a111c35");
      texture.needsUpdate = true;
    },
  };
}
