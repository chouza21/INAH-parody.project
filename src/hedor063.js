import * as T from 'three';
import { scene } from './taller.js';

export function hedor063() {
  const grupo = new T.Group();
  grupo.name = 'Hedor del váter';
  const flor = document.createElement('canvas');
  flor.width = flor.height = 64;
  const g = flor.getContext('2d');
  const nube = g.createRadialGradient(32,32,1,32,32,30);
  nube.addColorStop(0,'rgba(169,189,86,.68)');
  nube.addColorStop(.42,'rgba(137,160,63,.41)');
  nube.addColorStop(1,'rgba(133,155,48,0)');
  g.fillStyle=nube;
  g.fillRect(0,0,64,64);
  const mapa=new T.CanvasTexture(flor);
  mapa.colorSpace=T.SRGBColorSpace;
  const motas=Array.from({length:14},(_,i)=>{
    const nube=new T.Sprite(new T.SpriteMaterial({map:mapa,opacity:0,depthWrite:false}));
    grupo.add(nube);
    return nube;
  });
  function animar(t,visible) {
    if (!visible) { grupo.removeFromParent(); return; }
    if (!grupo.parent) scene.add(grupo);
    motas.forEach((p,i)=>{
      const a=i*2.399963, f=(t*(.33+i%4*.018)+i/14)%1;
      p.position.set(4.01+Math.sin(a+f*5)*(.08+.17*f),.56+f*1.04,.31+Math.cos(a+f*6)*(.09+.2*f));
      p.scale.setScalar(.14+.46*f);
      p.material.opacity=Math.sin(Math.PI*f)*.68;
    });
  }
  return animar;
}
