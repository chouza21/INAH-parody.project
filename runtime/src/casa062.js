import { mueblesMovibles, tag } from './taller.js';
import { muebles062 } from './historia062.js';

export function casa062(s, player, tv, notice, sound, save, redraw) {
  const n=s.novedades062;
  const piezas = [mueblesMovibles.mesa, mueblesMovibles.mesita, mueblesMovibles.silla];
  let ajuste=null, golpe=null;
  function preparar() {
    piezas.forEach((pieza,i)=>{
      const m=muebles062[i];
      if(n.movidos.includes(i)) pieza.mover(m.dx,m.dz);
      pieza.piezas.forEach(obj=>tag(obj,
        ()=>n.pedido?.i===i && !ajuste ? 'Mover '+m.nombre : '',
        ()=>mover(i)));
    });
    if(n.tele && n.roturaOida) mueblesMovibles.televisor.mover(.17,.13);
  }
  function mover(i) {
    if(ajuste || s.persecucion.activa || n.pedido?.i!==i) return;
    const m=muebles062[i], pieza=piezas[i];
    const tropieza = pieza.volumenes.some(([,,w,d],k)=>{
      const [x,z]=pieza.origenes[k];
      return Math.abs(player.x-x-m.dx)<w && Math.abs(player.z-z-m.dz)<d;
    });
    if(tropieza) return notice('Apártate un poco para poder moverlo.');
    ajuste={i,t:0};
    player.keys.clear();
    sound.fx('arrastre');
  }
  function paso(dt) {
    if (ajuste) {
      const {i}=ajuste, m=muebles062[i];
      const t=Math.min(1,(ajuste.t+=dt)/.55), f=t*t*(3-2*t);
      piezas[i].mover(m.dx*f,m.dz*f);
      redraw();
      if (t===1) {
        s.moverMueble(i);
        ajuste=null;
        notice(n.movidos.length===3?'Tres peticiones completadas. Habla con Isma.':'Petición completada. '+n.movidos.length+'/3');
        save();
      }
    }
    if(n.tele && !n.roturaOida && !s.persecucion.activa) {
      n.roturaOida=true;
      golpe=0;
      sound.fx('teleRota');
      notice('Un golpe seco en el salón. La televisión se apaga.');
      save();
    }
    if(golpe!==null) {
      golpe += dt;
      const f=Math.min(1,golpe/.19);
      mueblesMovibles.televisor.mover(f*.17,f*.13);
      redraw();
      if(f===1) golpe=null;
    }
    if(n.eco && !n.eco.observado && s.dia>=n.eco.primeraNoche && s.noche && !s.persecucion.activa) {
      n.eco.observado=s.dia;
      sound.fx('ecoRitual');
      notice('Dos golpes. El segundo ha sonado dentro de la casa.');
      save();
    }
  }
  preparar();
  return { paso, get cambiando(){return !!ajuste}, piezas };
}
