import { BoxGeometry, CylinderGeometry, Group, Mesh, MeshLambertMaterial, Vector3 } from 'three';
import { enmarcarSocial08 } from './social08.mjs';
import { transformacionMuebleObra07 } from './obra07.mjs';

// Encuadres dentro de la casa: los puntos son apoyos, no centros de textura.
const espacios = {
  salon: {
    cam: [-2.57,1.52,4.27], mira: [-4.33,1.14,2.44],
    plazas: [[-4.39,3.8],[-4.45,0.94],[-3.63,0.78],[-2.81,0.72],[-4.25,4.68]],
    isma: {pose:'tercero', base:[-5.01,.525,1.68], yaw:Math.PI/2, ancla:'tercero'},
    astolfo: {pose:'butaca', base:[-2.45,.522,-.28], yaw:-Math.PI/2},
    sofa: {pose:'calvo', base:[-4.9,.525,2.41], yaw:Math.PI/2, ancla:'calvo'},
  },
  cocina: {
    cam: [4.67,1.57,3.24], mira: [2.78,1.15,4.26],
    plazas: [[2.20,3.1],[3.58,4.94],[3.39,5.48],[1.78,3.33],[2.98,2.72]],
    isma: {pose:'tabique', base:[2.53,.81,5.32], yaw:2.33},
  },
  pasillo: {
    cam: [.03,1.58,-.16], mira: [-.04,1.12,-4.06],
    plazas: [[-.55,-4.28],[.48,-4.17],[.01,-5.24],[-.50,-5.59],[.5,-5.59]],
  },
  recibidor: {
    cam: [.03,1.53,1.67], mira: [.03,1.11,4.18],
    plazas: [[-.49,4.10],[.48,4.07],[0,5.28],[-.48,5.62],[.41,5.55]],
  },
  despensa: {
    cam: [4.97,1.43,1.24], mira: [5.04,1.02,2.42],
    plazas: [[4.83,2.38],[5.30,2.51]],
  },
  investigacion: {
    cam: [1.71,1.54,-3.22], mira: [3.39,1.13,-3.88],
    plazas: [[2.87,-3.17],[3.56,-4.39],[4.03,-3.58],[3.43,-4.93]],
    astolfo: {pose:'cama', base:[4.54,.681,-4.58], yaw:0},
  },
};
// Recortes de pie, independientes de la actividad que tenían antes de hablar.
const dePie = {
  maxim:{pose:'muro'}, pablo:{pose:'pasillo'}, switchboy:{pose:'aura'},
  gabri:{pose:'obra'}, juan:{pose:'fregadero', width:.74}, gojo:{pose:'bodega'}, viego:{pose:'pasillo'},
};

function tableroSocial08() {
  const g=new Group();
  g.name='Tablero social 08';
  g.position.set(2.59,.817,4.647);
  const marcos=new MeshLambertMaterial({color:0x502e20});
  const colores=[0xe8c999,0x603e2a,0xe8dfcf,0x292124].map(color=>new MeshLambertMaterial({color}));
  const pieza=(geo,mat,x,y,z)=>{const mesh=new Mesh(geo,mat);mesh.position.set(x,y,z);g.add(mesh);};
  pieza(new BoxGeometry(.292,.014,.292),marcos,0,0,0);
  const cuadrito=new BoxGeometry(.034,.004,.034);
  for(let f=0;f<8;f++) for(let c=0;c<8;c++) pieza(cuadrito,colores[(f+c)%2],(c-3.5)*.034,.009,(f-3.5)*.034);
  const peon=new CylinderGeometry(.007,.011,.024,8), alta=new CylinderGeometry(.011,.013,.043,8);
  for(const [f,c,t] of [[0,0,1],[0,2,1],[0,4,1],[1,1,0],[1,3,0],[2,4,0],[3,5,0],[7,2,1],[7,4,1],[7,7,1],[6,0,0],[6,2,0],[5,4,0],[4,2,0]])
    pieza(t?alta:peon,colores[f<4?2:3],(c-3.5)*.034,t ? .033 : .023,(f-3.5)*.034);
  return g;
}

export function cuadroSocial08(s, evento) {
  if (!evento) return null;
  evento=enmarcarSocial08(s,evento);
  const ids = [...new Set(evento.participantes ?? [])].filter(id => !['yo','protagonista','relato'].includes(id));
  if (ids.length < 2 || !ids.every(id => s.apto(id) && !s.temporal?.(id) && s.persecucion?.activa?.id!==id)) return null;
  if (ids.includes('pablo') && s.pabloAislado07?.() && evento.lugar!=='investigacion') return null;
  // El sofá es el tema de este evento. Los demás encuadres de salón se quedan de pie.
  const sofa = evento.encuadre==='sofa';
  const sitio=(e,id)=>id==='maxim' ? (sofa ? e.sofa : null) : e[id];
  const compatible = lugar => {
    const e=espacios[lugar];
    if (!e || !ids.every(id => sitio(e,id) || dePie[id])) return false;
    return ids.filter(id=>!sitio(e,id)).length <= e.plazas.length;
  };
  const eleccion = ['salon','cocina','pasillo','recibidor'].filter(compatible);
  let semilla = s.dia || 1;
  for (const c of evento.k ?? '') semilla = (Math.imul(31,semilla)+c.codePointAt(0))>>>0;
  const lugar = evento.lugar ?? eleccion[semilla % eleccion.length];
  if (!compatible(lugar)) return null;
  let e=espacios[lugar];
  // Astolfo ocupa su butaca real; cambia el encuadre para mostrar también el extremo norte.
  if (lugar==='salon' && ids.includes('astolfo')) e={...e,cam:[-3.1,1.54,2.98],mira:[-3.42,1.12,.60],plazas:[[-4.89,.83],[-3.94,.39],[-2.97,.70],[-4.55,1.14],[-2.08,.82]]};
  else if (lugar==='salon' && sofa && ids.includes('maxim')) e={...e,cam:[-2.79,1.51,2.53],mira:[-4.66,1.04,2.49],plazas:[[-4.0,1.19],[-4.02,3.62],[-4.46,4.23]]};
  else if (lugar==='salon' && !ids.includes('isma')) e={...e,cam:[-2.68,1.51,3.93],mira:[-4.42,1.13,2.51],plazas:[[-4.51,3.72],[-4.45,1.11],[-3.33,.98],[-4.97,4.49],[-3.46,4.98]]};
  if (lugar==='cocina' && evento.encuadre==='ajedrez') e={...e,cam:[4.31,1.75,4.60],mira:[2.52,1.16,4.58],plazas:[[2.24,3.37],[3.27,5.22],[2.02,5.40]]};
  if (lugar==='cocina' && ids.includes('isma')) {
    if (['rota','apanada'].includes(s.silla08?.estado)) {
      // Desde el lado opuesto, la mesa oculta el borde inferior del recorte de busto.
      e={...e,cam:[4.16,1.69,5.42],mira:[2.72,1.12,4.2],plazas:[[2.03,5.31],[3.20,3.19],[2.58,2.77],[4.09,3.39]],isma:{pose:'tabique',base:[2.336,.81,4.04],yaw:.91}};
    } else if (typeof s.muebleMovidoObra07==='function') {
      const [x,z]=transformacionMuebleObra07(s,'silla');
      e={...e,isma:{...e.isma,base:[2.53+x,.81,5.32+z]}};
    }
  }
  if (lugar==='investigacion' && s.pabloAislado07?.() && ids.includes('pablo'))
    e={...e,cam:[2.13,1.53,-3.18],mira:[4.02,1.15,-3.91],pablo:{pose:'aislado',base:[4.67,.67,-4.43],yaw:-.80}};
  let n=0;
  const poses={};
  for (const id of ids) {
    const fija=id==='maxim' && sofa ? e.sofa : id!=='maxim' ? e[id] : null;
    if (fija) poses[id]={...fija};
    else {
      const [x,z]=e.plazas[n++];
      poses[id]={...dePie[id], base:[x,.024,z], yaw:Math.atan2(e.cam[0]-x,e.cam[2]-z)};
    }
  }
  return {lugar,poses,cam:e.cam,mira:e.mira,encuadre:evento.encuadre};
}

export function escenaSocial08(state, modelos, jugadorCam) {
  const cam=jugadorCam.clone();
  let cuadro=null, tablero, hablante;
  const ocultos=[];
  return {
    iniciar(evento) {
      if (cuadro || typeof modelos.social08!=='function') return false;
      const nuevo=cuadroSocial08(state,evento);
      if (!nuevo || !Object.keys(nuevo.poses).every(id=>modelos.models[id]?.root?.parent)) return false;
      cam.position.set(...nuevo.cam);
      cam.lookAt(new Vector3(...nuevo.mira));
      cam.updateMatrixWorld(true);
      cuadro=nuevo;
      modelos.social08(cuadro.poses);
      for (const [id,{root,estado}] of Object.entries(modelos.models)) {
        if (cuadro.poses[id] || !root?.visible || !root.parent || !state.apto(id) || estado==='muerto' || estado==='inconsciente') continue;
        if (Object.values(cuadro.poses).some(({base:[x,,z]})=>Math.hypot(root.position.x-x,root.position.z-z)<.76)) {
          root.visible=false;
          ocultos.push(root);
        }
      }
      if (cuadro.encuadre==='ajedrez') {
        tablero ??= tableroSocial08();
        modelos.models[Object.keys(cuadro.poses)[0]].root.parent.add(tablero);
      }
      return true;
    },
    hablar(id, expresion) {
      if (!cuadro) return false;
      if (hablante && hablante!==id) modelos.habla?.(hablante,false);
      hablante=cuadro.poses[id] ? id : null;
      if (hablante) modelos.habla?.(hablante,true,expresion);
      return true;
    },
    cerrar() {
      if (!cuadro) return false;
      cuadro=null;
      hablante=null;
      tablero?.removeFromParent();
      for (const root of ocultos.splice(0)) root.visible=true;
      modelos.social08(null);
      return true;
    },
    get activa(){return !!cuadro;},
    get lugar(){return cuadro?.lugar ?? null;},
    get camara() {
      if (!cuadro) return jugadorCam;
      const aspect=jugadorCam.aspect;
      const fov=aspect<1.6 ? 2*Math.atan(Math.tan(Math.PI/5.6)*1.6/aspect)*180/Math.PI : 64.3;
      if (cam.aspect!==aspect || cam.fov!==fov) {
        Object.assign(cam,{aspect,fov});
        cam.updateProjectionMatrix();
      }
      return cam;
    },
  };
}
