import * as T from "three";
import { scene, mueblesMovibles } from "./taller.js";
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
  (mueblesMovibles.televisor?.grupo ?? scene).add(mesh);
  const luz = point(-2.34, 1, 1.78, 0x78cfff, 0.62, 1.88);
  mueblesMovibles.televisor?.grupo.add(luz);
  const normal=texture;
  const cAnom=document.createElement('canvas'); cAnom.width=320; cAnom.height=240;
  const gg=cAnom.getContext('2d');
  const alterada=new T.CanvasTexture(cAnom); alterada.colorSpace=T.SRGBColorSpace;
  return {
    mesh,
    dia: null,
    anomalia07(modo) {
      if (this.anomalia===modo) return;
      this.anomalia=modo;
      mesh.material.map=modo==='estatica'||modo==='casa'?alterada:normal;
      mesh.material.needsUpdate=true;
      normal.center.set(.5,.5); normal.rotation=modo==='invertida'?Math.PI:0;
      if (mesh.material.map!==alterada) return;
      for (let y=0;y<240;y+=2) for (let x=0;x<320;x+=4) {
        const k=(x*71+y*53+x*y*11)%105;
        gg.fillStyle=`rgb(${k+13} ${k+20} ${k+24})`; gg.fillRect(x,y,4,2);
      }
      if (modo==='casa') {
        gg.fillStyle='#192628e4'; gg.fillRect(29,25,262,190);
        gg.strokeStyle='#c0d0a6'; gg.lineWidth=2; gg.strokeRect(82,48,156,142);
        gg.beginPath(); gg.moveTo(143,48); gg.lineTo(143,171); gg.moveTo(172,48); gg.lineTo(172,171);
        gg.moveTo(82,115); gg.lineTo(142,115); gg.moveTo(172,99); gg.lineTo(238,99); gg.stroke();
        gg.fillStyle='#d5dfbc'; gg.font='12px monospace'; gg.fillText('CÁMARA 06 / ALTURA -1',86,208);
      }
      alterada.needsUpdate=true;
    },
    update(day, rota = false) {
      if (this.dia === day && this.rota === rota) return;
      this.dia = day;
      this.rota = rota;
      luz.intensity = rota ? 0 : .62;
      if (rota) {
        g.fillStyle="#141719"; g.fillRect(0,0,640,480);
        g.strokeStyle="#adb3b0";
        for (let i=0;i<18;i++) {
          const ang=i*6.283/18, x=400+Math.cos(ang)*600, y=182+Math.sin(ang)*480;
          g.lineWidth=i%3===0?2:1;
          g.beginPath(); g.moveTo(400,182); g.lineTo((x+1200)/4,(y+546)/4);
          g.lineTo((x+400)/2,(y+182)/2-12*Math.sin(i)); g.lineTo(x,y); g.stroke();
        }
        texture.needsUpdate = true;
        return;
      }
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
