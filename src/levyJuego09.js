const titulos={general:'¿Cómo llevas el reto de Sarwagya?',sobreEl:'Hablar sobre él',iq:'¿De verdad tienes 6967 de CI?',noticias:'¿Qué hacemos con lo que dijeron en las noticias?',yorick:'Ha muerto alguien. ¿Y ahora qué?',hellmari:'¿Qué crees que era lo que llamó a la puerta?',maxim:'Quiero ver tu partida contra Maxim'};
const claves={general:'saludo',sobreEl:'sobreEl',iq:'iq',noticias:'noticias3',yorick:'yorick',hellmari:'hellmari8',maxim:'maxim'};
const linea=(id,text)=>({id,text,literal:true});
export function levyJuego09({state:s, talk, models, player, sound, notice, save, acecho, vista, tablero, banco}) {
  const {puerta:entrada, dentro:temas, ambiente:jugadas}=banco;
  let espera=6, ultima=-1, bloqueada=false;
  const abrir=(lineas,opciones=[],salir=true)=>talk.dialogo09('levy',false,lineas,opciones,salir);
  function puerta() {
    if(s.visita!=='levy') return;
    function admitir(si) {
      if(!s.resolver(si)) return;
      vista.sincronizarVentana(!si);
      models.place(); talk.cerrar();
      if(!si) notice('¡Cristales rotos en el salón! Levy ya está dentro.');
      save();
    }
    talk.dialogo09('levy',true,entrada,[['Dejar entrar',()=>admitir(true)],['Negar la entrada',()=>admitir(false)]],false);
  }
  function disponibleAyuda() { const a=acecho.actual(); return !!(a&&s.apto('levy')&&(!a.levyAyuda||a.levyAyuda==='ayuda')); }
  function residente() {
    if (!s.apto('levy') || s.soloDescanso082()) return;
    if (acecho.actual()) {
      if (!disponibleAyuda()) return;
      abrir([], [['Pedirle ayuda',pedirAyuda]], false);
      return;
    }
    if (s.temasLevy09().includes('maxim') && temas.maxim?.length) return exhibicion();
    menu(temas.saludo??[]);
  }
  function menu(lineas) {
    const opciones=s.temasLevy09().filter(k=>temas[claves[k]]?.length).map(k=>[titulos[k],()=>{
      if(k==='maxim') return exhibicion();
      if(k==='sobreEl') { s.levy09.presentado=true; save(); }
      menu(temas[claves[k]]);
    }]);
    if (s.levy09.ventana) opciones.push(['La ventana rota',()=>menu(temas.ventana??[])]);
    if (s.levy09.gracias) opciones.push(['Gracias, Levy',()=>menu(temas.elogio??[])]);
    opciones.push(['¿Necesitas algo?',()=>menu(temas.peticion??[])],['Jugar al ajedrez',jugar]);
    abrir(lineas,opciones);
  }
  function terminarBloqueo() {
    bloqueada=false;
    document.querySelector('#hud').hidden=talk.abierta || !document.pointerLockElement;
    player.sync();
  }
  function bloquear() {
    bloqueada=true;
    player.keys.clear();
    document.querySelector('#hud').hidden=true;
    sound.tema(null);
  }
  function jugar() {
    bloquear(); talk.cerrar();
    let cerrado = false;
    tablero({
      ai: { maxDepth: 10, timeMs: 1400, maxNodes: 160000 },
      onClose: (outcome) => {
        if (cerrado) return;
        cerrado = true;
        if (outcome?.result === 'loss') {
          vista.edit(() => {
            terminarBloqueo();
            menu(temas.despedida ?? [linea('levy', 'No pasa nada. La próxima vez cambia el orden de las jugadas.')]);
          });
        } else {
          terminarBloqueo();
          if (outcome) menu(temas.saludo ?? []);
        }
      },
    });
  }
  function exhibicion() {
    s.levy09.maxim=true;
    save();
    abrir(temas.maxim??[],[['Ver el desenlace',()=>{
      bloquear(); talk.cerrar();
      document.querySelector('#hud').hidden=true;
      const objetivo=models.models.maxim?.root;
      const terminarExhibicion=()=>{
        terminarBloqueo();
        menu(temas.maximFinal??[linea('maxim','Por lo menos esta vez vi el mate antes de que moviera.')]);
      };
      if (objetivo && vista.exhibicion) vista.exhibicion({target:objetivo,done:terminarExhibicion});
      else terminarExhibicion();
    }]],false);
  }
  function pedirAyuda() {
    const a=acecho.actual();
    const respuesta=a?.levyAyuda || s.levyAyuda09();
    if(!respuesta) return talk.cerrar();
    save();
    if(respuesta==='ocupado') return abrir(temas.ayudaNo??[linea('levy','Ahora mismo no puedo. Estoy demasiado ocupado mentalmente con la partida.')],[['Volver a la persecución',()=>talk.cerrar()]], false);
    abrir(temas.ayudaSi??[linea('levy','De acuerdo. Dame un segundo y lo inmovilizo.')],[['Ver qué pasa',()=>{
      bloquear(); talk.cerrar();
      document.querySelector('#hud').hidden=true;
      vista.rescate({
        target: acecho.sprite,
        impact: () => {
          if (acecho.actual() !== a) return;
          s.muerte(a.id, 'levy09');
          acecho.retirar();
        },
        done: () => {
          s.levy09.gracias = true;
          save();
          terminarBloqueo();
          abrir([linea('protagonista','Gracias, Levy. Me has salvado.'),linea('levy','No ha sido nada. Bueno, sí ha sido bastante. Pero no me lo repitas.')],[['Seguir',()=>talk.cerrar()]], false);
        },
      });
    }]],false);
  }
  return {puerta,residente,disponibleAyuda,bloquea:()=>bloqueada || !!vista.bloquea?.(),tick(dt){vista.tick?.(dt);},sincronizarVentana:(sonar=false)=>vista.sincronizarVentana?.(sonar),
    ambiente(dt) {
      if(!s.noche||!s.apto('levy')||s.visita||s.persecucion.activa||s.soloDescanso082()||s.hellmariSilencia081?.()||sound.speaking||!jugadas?.length) return;
      const p=models.models.levy?.root?.position;
      if(!p || Math.hypot(p.x-player.x,p.z-player.z)>3.8) return;
      if((espera-=dt)>0) return;
      const pos=(ultima+1+Math.floor(Math.random()*Math.max(1,jugadas.length-1)))%jugadas.length;
      ultima=pos;
      const f=jugadas[pos];
      notice(`Levy (murmura): ${f.text}`);
      sound.speak(f.text,'levy',f.vozId);
      espera=12+Math.random()*18;
    },
  };
}
