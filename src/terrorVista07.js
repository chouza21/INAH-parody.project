import { prepararMuerte07, terminarMuerte07, reproducirMuerte07, pantallaMuerte07,
  gabriAtasco07, olorBano07 } from './terror07.mjs';

const nombres = {protagonista:'Tú', astolfo:'Astolfo', pablo:'Pablo', isma:'Isma', switchboy:'Switchboy'};
const ataquesKatana08 = new Set(['astolfo-ultimatum','astolfo-noche','switchboy','isma']);
const perdidaKatana08 = 'Has sobrevivido. Katana de Maxim perdida.';
const limitar = x => Math.max(0, Math.min(1,x));
function curva(x) { const u=limitar(x); return u*u*(3-2*u); }

// Golpes, arrastres y ruido filtrado en el mismo bus de efectos de la casa.
function efecto(sound, clave) {
  if (!sound.ctx) return;
  const a=sound.source.bind(sound);
  switch(clave) {
    case 'puerta07': a(95,.14,0,0,.4,35); a(0,.1,860,.15,.25); break;
    case 'respiracion07': a(0,.14,820,0,.7); a(0,.19,450,.72,1.3); break;
    case 'crujido07': a(223,.055,0,0,.42,94); a(0,.12,520,.18,.46); break;
    case 'impacto07': a(103,.24,0,0,.55,26); a(0,.28,480,0,.63); break;
    case 'pasos07': for(let i=0;i<5;i++) a(105,.14,0,i*.29,.18,42); break;
    case 'pulso07': a(64,.16,0,0,.26,40); a(53,.13,0,.26,.23,34); break;
    case 'reloj07': for(let i=0;i<11;i++) a(1210,.04,0,i*.32-i*i*.011,.04,540); break;
    case 'interferencia07':
      for(let i=0;i<5;i++) {a(0,.075,3500,i*.09,.08);a(820,.026,0,i*.09,.06,110+i*87)}
      break;
    case 'reforma07': for(let i=0;i<3;i++){a(0,.2,650,i*.23,.21);a(164,.14,0,i*.23,.18,54)} break;
    case 'atasco07': for(let i=0;i<7;i++) a(83+i%3*37,.08,0,i*.17,.19,202+i%4*51); break;
    case 'destello08': a(0,.23,1200,0,.37); a(704,.18,0,.05,.22,214); break;
  }
}

function rotulos() {
  const el=(css,parent)=>{
    const n=document.createElement('div');n.style.cssText=css;parent?.append(n);return n;
  };
  const capa=el('position:fixed;inset:0;pointer-events:none;background:radial-gradient(ellipse,transparent 30%,#060403bc)');
  capa.hidden=true;
  document.getElementById('menu').before(capa);
  const negro=el('position:absolute;inset:0;background:#030202;opacity:0',capa);
  const reloj=el('position:absolute;right:6%;top:9%;font:clamp(16px,3vw,34px) monospace;letter-spacing:.1em;color:#e5c597;text-shadow:0 2px 6px black',capa);
  const caja=el('position:absolute;inset:auto 0 0;padding:7vh 8vw 8vh;text-align:center;background:linear-gradient(transparent,#070504e8);text-shadow:0 2px 5px #000',capa);
  const quien=el('font:600 clamp(12px,1.5vw,16px) sans-serif;letter-spacing:.22em;text-transform:uppercase;color:#e2af7d;margin-bottom:.6em',caja);
  const frase=el('font:clamp(18px,2.4vw,31px)/1.32 Georgia,serif;max-width:50em;margin:auto',caja);
  const eleccion=el('position:absolute;inset:auto 0 23vh;text-align:center;padding:1rem;background:#080704eb;color:#ffe4ad;font:600 clamp(14px,2vw,24px) sans-serif;text-shadow:0 2px 6px black',capa);
  eleccion.hidden=true;
  eleccion.role='status';
  eleccion.textContent='[K] Usar la katana de Maxim (un solo uso) · [Enter] No usarla';
  const destello=el('position:absolute;inset:0;background:linear-gradient(125deg,transparent 42%,#b4d2ec 48%,#fff5ce 51%,transparent 57%);opacity:0',capa);
  return {capa,negro,reloj,caja,quien,frase,eleccion,destello};
}

function dirigir(g,cam,actor,ui,reducir) {
  const astolfo=g.id==='astolfo', pablo=g.id==='pablo', switchboy=g.id==='switchboy';
  const giro=astolfo && g.duracion>20;
  const temblor=reducir ? .12 : 1;
  return t=>{
    const u=curva((t-g.accion)/(g.fundido-g.accion));
    const fin=curva((t-g.fundido)/(g.duracion-g.fundido-.35));
    const pulso=Math.sin(16*t)*temblor;
    let x=0,y=1.59+.012*temblor*Math.sin(t*1.76),z=2.62,dist=2.3,lado=0,inclinacion=0,oscuro=.06,altura=1.3;
    if (!actor) {
      const caer=curva((t-4)/4);
      cam.position.set(2.64+.26*caer,1.62-1.42*caer,3.38+.2*u);
      cam.lookAt(3.13,.97-.73*u,1.9);
      inclinacion=caer*1.23+temblor*.06*Math.sin(t*2);
      oscuro=.1+.46*u+.15*Math.sin(t*2);
    } else {
      if (astolfo) {
        // Contraplano en el eje del pasillo: corre hacia el dormitorio y mira atrás.
        z=giro ? 4.65-.55*curva(t/1.1) : 2.4;
        if(t>=g.accion) z=.85-3.23*u;
        dist=2.55-2.22*u;
        x=-.68*u+.08*pulso*u;
        y+=.09*u*Math.sin(13*t)*temblor;
        inclinacion=.088*pulso*u;
        oscuro+=.47*u;
      } else if (pablo) {
        y-=.97*u;dist+=.3*u;
        inclinacion=u*(.26+.1*Math.sin(t*2)*temblor);
        altura-=.36*u;
        oscuro+=u*(.24+.12*Math.sin(t*3)*temblor);
        const minutos=Math.floor(180+u*1152);
        ui.reloj.textContent=String(Math.floor(minutos/60)).padStart(2,'0')+':'+String(minutos%60).padStart(2,'0');
      } else if (switchboy) {
        lado=.68*(1-u);dist=2.96-1.82*u;
        const caer=curva((u-.39)/.61);
        y-=1.4*caer; altura-=.81*caer; inclinacion=1.34*caer;
        oscuro+=.36*(1-curva(t/2))+.28*u+.17*temblor*u*Math.sin(11*t);
      } else {
        z+=1.86*u;dist-=1.77*u; x-=.57*u;
        altura-=.38*u;inclinacion=-.17*u;
        oscuro+=.38*u;
        ui.capa.style.boxShadow=`inset 0 0 12vw ${u*34}vw #090605`;
      }
      const correr=astolfo && t>=g.accion;
      actor.position.set(x+lado,.885+(correr?.035*pulso:0),z+(correr?dist:-dist));
      actor.rotation.y=Math.atan2(-lado,z-actor.position.z);
      cam.position.set(x,y,z);
      cam.lookAt(x+lado*.62,altura,actor.position.z);
      if (giro && t<2.35) cam.rotateY(Math.PI*(1-curva((t-.72)/1.63)));
    }
    cam.rotateZ(inclinacion);
    cam.updateMatrixWorld();
    ui.negro.style.opacity=String(Math.max(fin,limitar(oscuro),1-curva(t/.75)));
    ui.caja.style.opacity=String(1-fin);
    ui.reloj.style.opacity=String(1-fin);
  };
}

function dirigirRescate08(cam,actor,ui,reducir) {
  return t=>{
    const llegada=curva(t/.75), retirada=curva((t-.97)/1.95);
    const z=.55+1.15*llegada-3.8*retirada;
    actor.position.set(.13+1.82*retirada,.885,z);
    actor.rotation.y=retirada*2.7;
    cam.position.set(0,1.59,2.72);
    cam.lookAt(.13+retirada*.46,1.24,z);
    cam.updateMatrixWorld();
    ui.destello.style.opacity=String((reducir?.15:.79)*curva((t-.56)/.17)*(1-curva((t-.75)/.48)));
    ui.negro.style.opacity=String(Math.max(.12,.79*(1-curva(t/.5)),curva((t-3.1)/.8)));
    ui.caja.style.opacity=String(1-curva((t-3.64)/.26));
  };
}

export function terrorVista07({state:s,player,cam,models,scene,acecho,sound,talk,notice,save,acabar}) {
  const ui=rotulos();
  let pelicula=null, actor=null, clave=null, espera=null, tiempo=0, dentro=false;
  const hud=document.getElementById('hud');
  const bloquea=()=>!talk.abierta && (s.final==='giro' || s.final==='cinematica07' ||
    (s.final==='fin' && s.capitulo063?.muerte==='intoxicacion' && !s.terror07.muerte));
  const reducir=()=>globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  function limpiarPelicula() {
    if(actor){actor.removeFromParent();actor.geometry.dispose();actor.material.dispose()}
    actor=null;pelicula=null;espera=null;
    ui.capa.hidden=true;ui.eleccion.hidden=true;ui.destello.style.opacity='0';
    sound.stopVoice();sound.tema(null);
  }

  function rescatar() {
    espera=null;
    ui.eleccion.hidden=true;ui.reloj.textContent='';
    ui.frase.textContent='';ui.quien.textContent='';
    ui.capa.style.boxShadow='';
    s.regalos08.rescate={dia:s.dia,clave};
    sound.stopVoice();sound.tema(null);
    // Guardar juntos el consumo y la variante. Al recargar se reanuda el rescate,
    // no el desenlace mortal original con el inventario ya vacío.
    save();
    pelicula=reproducirMuerte07({id:'rescate08',duracion:3.9,fundido:3.9,pistas:[],
      efectos:[[.71,'destello08'],[1.13,'pasos07']],
      lineas:[{t:1.75,id:'protagonista',text:'Se ha ido.'},{t:2.55,id:'relato',text:perdidaKatana08}]},{
      fotograma:dirigirRescate08(cam,actor,ui,reducir()),
      pista:()=>{},fx:k=>efecto(sound,k),
      voz({id,text}) {
        ui.quien.textContent=nombres[id] ?? '';
        ui.frase.textContent=text;
        if(id!=='relato') sound.speak(text,id);
      },
      terminar() {
        limpiarPelicula();
        if(clave==='astolfo-ultimatum' && s.apto('astolfo')) s.retirar('astolfo','expulsado');
        s.regalos08.rescate=null;
        s.final=null;s.finPersecucion=false;s.terror07.muerte=null;
        hud.hidden=false;
        models.place();player.sync();save();notice(perdidaKatana08);
      },
    });
    pelicula.paso(0);
  }

  function iniciar(g) {
    clave=s.terror07.muerte?.clave;
    player.keys.clear();
    sound.stopVoice();sound.tema(null);
    document.getElementById('black').style.opacity=0;
    hud.hidden=true;
    ui.capa.hidden=false;
    if(cam.view?.enabled)cam.clearViewOffset();
    if(g.id!=='intoxicacion') {
      for(const m of Object.values(models.models)) m.root?.removeFromParent();
      actor=acecho.figuraAcecho(g.id,false,g.id!=='astolfo').root;
      scene.add(actor);
    }
    const compatible=ataquesKatana08.has(clave);
    if(compatible && s.regalos08?.rescate?.clave===clave && s.regalos08.rescate.dia===s.dia &&
        s.regalos08.katanaUsada===s.dia) return rescatar();
    tiempo=0;
    espera=compatible && !s.terror07.muerte.katanaRechazada && s.tieneKatana08?.()
      ? g.accion+Math.min(1.05,(g.fundido-g.accion)*.35) : null;
    save();
    pelicula=reproducirMuerte07(g,{
      fotograma:dirigir(g,cam,actor,ui,reducir()),
      pista:k=>sound.tema(k),fx:k=>efecto(sound,k),
      voz({id,text},espacio) {
        ui.quien.textContent=nombres[id];ui.frase.textContent=text;
        Promise.resolve(sound.speak(text,id)).then(()=>{
          const actual=sound.speaking;
          if(actual?.id!==id || actual.text!==text || !actual.node?.buffer) return;
          actual.node.playbackRate.value=Math.max(1,actual.node.buffer.duration/Math.max(.4,espacio-.08));
        });
      },
      terminar() {
        limpiarPelicula();
        terminarMuerte07(s);save();acabar();
      },
    });
  }
  function tecla(e) {
    if(e.repeat || ui.eleccion.hidden) return false;
    if(e.code==='KeyK' && s.consumirKatana08()) {rescatar();return true}
    if(e.code!=='Enter' && e.code!=='NumpadEnter') return false;
    s.terror07.muerte.katanaRechazada=true;
    espera=null;ui.eleccion.hidden=true;
    save();
    return true;
  }
  function tick(dt) {
    if(talk.abierta)return false;
    if(bloquea()) {
      if(!pelicula){
        const g=prepararMuerte07(s);
        if(!g)return false;
        iniciar(g);
      }
      const paso=espera===null ? dt : Math.min(dt,Math.max(0,espera-tiempo));
      tiempo+=paso;
      if(paso>0) pelicula.paso(paso);
      if(espera!==null && tiempo>=espera && ui.eleccion.hidden) {
        ui.eleccion.hidden=false;
        sound.stopVoice();
      }
      return true;
    }
    const gabri=s.terror07.gabri;
    if(!gabri || s.final)return false;
    if(!s.apto('gabri')){acecho.finGabri07();return false}
    player.keys.clear();
    cam.lookAt(gabri.x,1.36,gabri.z);cam.updateMatrixWorld();
    talk.escena07('En casa / Noche '+s.dia,gabriAtasco07,acecho.finGabri07);
    return true;
  }
  function actualizar() {
    const ahora=s.bano07() && player.x>1.34 && player.z>-2 && player.z<1;
    if(ahora && !dentro){notice(olorBano07);efecto(sound,'atasco07')}
    dentro=ahora;
  }
  return {tick,tecla,actualizar,bloquea,pantalla:()=>pantallaMuerte07(s)};
}
