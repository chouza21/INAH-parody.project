import { registrarMuerteNocturna07 } from './terror07.mjs';

export const reglas061 = Object.freeze({ intervalo: 5, probabilidad: .01, agotado: .03, umbral: 60, primeraNoche: 4, aceleracion: 45, inicial: .31, maxima: 2.98, alcance: .44, precio: 12, pack: 2 });
export const grito = 'mierda, tengo que ir a por el revolver';

export function guardarPersecucion(s) {
  const p = s?.persecucion;
  return {
    municion: Number.isSafeInteger(s?.municion) ? Math.max(0, s.municion) : 2,
    pedidoMunicion: Number.isSafeInteger(s?.pedidoMunicion) ? Math.max(0, s.pedidoMunicion) : 0,
    revolver: s?.revolver === true,
    finPersecucion: s?.finPersecucion === true,
    persecucion: { noche: p?.noche ?? 0, reloj: p?.reloj ?? 0, diaReloj: p?.diaReloj ?? 0, pendiente: p?.pendiente ?? null, activa: p?.activa ?? null },
    pedirMunicion() {
      if (this.pedidoMunicion || this.dinero < reglas061.precio) return false;
      this.dinero -= reglas061.precio;
      this.pedidoMunicion = this.dia + 1;
      return true;
    },
  };
}
export function turno(s, dt, rng = Math.random, visible = () => false, pausado = false) {
  const p = s.persecucion;
  if (pausado || !s.noche || s.dia < reglas061.primeraNoche || s.final || p.noche === s.dia || p.activa) return null;
  if (p.diaReloj !== s.dia) { p.reloj = 0; p.pendiente = null; p.diaReloj = s.dia; }
  const candidatos = s.casa.filter(id => s.apto(id) && s.naturaleza[id] === 'impostor');
  if (!candidatos.includes(p.pendiente?.id)) p.pendiente = null;
  if (!candidatos.length) { p.reloj = 0; return null; }
  if (!p.pendiente) {
    p.reloj += dt;
    if (p.reloj + 1e-8 < reglas061.intervalo) return null;
    p.reloj = Math.max(0, p.reloj - reglas061.intervalo);
    if (rng() >= (s.energia < reglas061.umbral ? reglas061.agotado : reglas061.probabilidad)) return null;
    p.pendiente = { id: candidatos[Math.min(candidatos.length - 1, Math.floor(rng() * candidatos.length))] };
  }
  const id = p.pendiente.id;
  if (visible(id)) return null;
  p.noche = s.dia;
  p.pendiente = null;
  return id;
}
const residentes07 = new Set(['astolfo', 'gabri', 'pablo', 'switchboy', 'isma']);
export const reglas07 = Object.freeze({ primeraNoche:5, probabilidad:.25, espera:5, alcance:.56 });

export function puedeAcechar07(s, id) {
  return residentes07.has(id) && s.apto(id) && s.naturaleza[id] === 'impostor' &&
    (id !== 'pablo' || s.pabloPuedeAcechar07?.() === true) && !s.bloqueoAcecho07?.(id);
}

export function prioridadAcecho07(s) {
  return !!(s.soloDescanso082?.() || (s.noche && s.pendientePuerta082?.()) || s.visita || s.pendientes?.length || s.capitulo063?.desmayo === s.dia || s.bloqueada?.() ||
    s.debeSalir?.() || s.escena || s.terror07?.gabri);
}

// Cada ronda vuelve a tirar por cada impostor apto. Solo un éxito se reserva.
export function turno07(s, dt, rng = Math.random, visible = () => false, pausado = false) {
  const p = s.persecucion;
  if (pausado || !s.noche || s.dia < reglas07.primeraNoche || s.final || p.activa ||
      p.noche === s.dia || prioridadAcecho07(s)) return null;
  if (p.diaReloj !== s.dia) {
    p.diaReloj = s.dia;
    p.reloj = 0;
    p.pendiente = null;
  }
  if (p.pendiente && !puedeAcechar07(s,p.pendiente.id)) p.pendiente = null;
  if (!p.pendiente) {
    const candidatos = [...new Set(s.casa)].filter(id => puedeAcechar07(s,id));
    if (!candidatos.length) { p.reloj = 0; return null; }
    p.reloj += Math.max(0, dt);
    while (!p.pendiente && p.reloj + 1e-8 >= reglas07.espera) {
      p.reloj = Math.max(0,p.reloj - reglas07.espera);
      const exitos = candidatos.filter(() => rng() < reglas07.probabilidad);
      if (exitos.length) p.pendiente = {id: exitos.length === 1 ? exitos[0] : exitos[Math.min(exitos.length - 1,Math.floor(rng()*exitos.length))]};
    }
  }
  const id = p.pendiente?.id;
  if (!id || visible(id)) return null;
  p.pendiente = null;
  p.noche = s.dia;
  return id;
}

// Toda la ronda (incluido el tiempo a cubierto) viaja en el guardado.
const ronda07 = [[0, 3.4], [0, -.38], [0, -3.55], [2, -3.55], [0, -2.38]];
export function marcha07(a, dt, jugador, detectado) {
  a.t = (a.t || 0) + dt;
  const [x,z] = jugador;
  const refugio = x < -1.65 && z < -1.45 && !(a.x < -1.2 && a.z < -1.1);
  a.oculto = !detectado && refugio ? (a.oculto || 0) + dt : 0;
  if (a.oculto >= 2.5 || (a.t > 35 && a.fase !== 'seguir' && !detectado)) return {retirar:true};
  if (a.t < 2) return {velocidad:0};
  if (detectado && a.fase !== 'seguir') {
    a.fase = 'seguir';
    a.alerta = a.t;
  }
  if (a.fase === 'seguir') return {meta:jugador, velocidad:Math.min(2.56, .86 + (a.t-(a.alerta||0))*.069)};
  a.fase = 'paseo';
  a.punto ??= a.z > 1 ? 2 : 0;
  const meta = ronda07[a.punto];
  if (Math.hypot(meta[0]-a.x,meta[1]-a.z)<.22) a.punto=(a.punto+1)%ronda07.length;
  return {meta,velocidad:.79};
}

export function velocidad(t) {
  const f = Math.max(0, Math.min(1, t / reglas061.aceleracion));
  return reglas061.inicial + (reglas061.maxima - reglas061.inicial) * f ** 1.28;
}
export function iniciarCarga(s, rng = Math.random) {
  const a = s.persecucion.activa;
  if (s.final || !s.revolver || !s.municion || !a || (a.id==='gabri' && a.v!==7) || a.carga || a.lista) return false;
  if (a.v===7) {
    a.carga = {total:1.15, falta:1.15, caera:false};
    return true;
  }
  const total = 6 + 6 * rng();
  a.carga = { total, falta: total, caera: !a.cayeron && rng() < .5 };
  return true;
}
export function avanzarCarga(s, dt) {
  const a = s.persecucion.activa;
  if (!a?.carga) return null;
  a.carga.falta -= dt;
  if (a.carga.falta > 1e-8) return null;
  if (a.carga.caera) {
    a.carga = null;
    a.cayeron = true;
    return 'caida';
  }
  a.carga = null;
  a.lista = true;
  return 'lista';
}
export function disparar(s, id) {
  const a = s.persecucion.activa;
  if (s.final || !s.revolver || !a?.lista || a.id !== id || (id==='gabri' && a.v!==7) || !s.apto(id) || !s.municion) return false;
  if (a.v===7 && (!s.noche || prioridadAcecho07(s) || !puedeAcechar07(s,id))) return false;
  s.municion--;
  s.muerte(id, 'persecucion');
  s.muertes.at(-1).suelo = [a.x, a.z];
  s.persecucion.activa = null;
  return true;
}
export function contacto07(s, distancia, despejado = true) {
  const a = s.persecucion.activa;
  if (!a || a.v!==7 || !s.noche || s.final || prioridadAcecho07(s) || !despejado || distancia > reglas07.alcance || !puedeAcechar07(s,a.id)) return null;
  const registrado = a.id==='gabri' ? s.avisarGabri07?.(a.x,a.z) : registrarMuerteNocturna07(s,a.id);
  if (!registrado) return null;
  s.persecucion.activa = null;
  return a;
}
export function tocar(s, distancia, despejado = true) {
  if (!s.persecucion.activa || s.persecucion.activa.id==='gabri' || s.final || distancia > reglas061.alcance || !despejado) return false;
  s.final = 'fin';
  s.finPersecucion = true;
  s.persecucion.activa = null;
  return true;
}

// Cuadrícula del interior. Solo vecinos ortogonales; no corta esquinas.
const PASO = .22, N = 57, MITAD = (N - 1) / 2;
const pos = i => [(i % N - MITAD) * PASO, (Math.floor(i / N) - MITAD) * PASO];
const celda = ([x,z]) => {
  const i = Math.round(x / PASO) + MITAD, j = Math.round(z / PASO) + MITAD;
  return i < 0 || j < 0 || i >= N || j >= N ? -1 : j * N + i;
};
export function tramo(a,b,bloqueado) {
  const n = Math.max(1,Math.ceil(Math.hypot(b[0]-a[0], b[1]-a[1])/.085));
  for(let i=1;i<=n;i++) if(bloqueado(a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n)) return false;
  return true;
}
export function ruta(a,b,bloqueado) {
  if (tramo(a,b,bloqueado)) return [b];
  const ini=celda(a), fin=celda(b);
  if(ini<0 || fin<0) return [];
  const padres = new Int16Array(N*N).fill(-2), cola = [];
  for(let i=-1;i<=1;i++) for(let j=-1;j<=1;j++) {
    const k=ini+j*N+i;
    if(k<0 || k>=N*N || !tramo(a,pos(k),bloqueado)) continue;
    padres[k] = -1; cola.push(k);
  }
  for(let h=0;h<cola.length;h++) {
    const x=cola[h], p=pos(x);
    if(Math.hypot(p[0]-b[0],p[1]-b[1])<.37 && tramo(p,b,bloqueado)) {
      const salida=[b]; for(let k=x;k>=0;k=padres[k]) salida.push(pos(k));
      return salida.reverse();
    }
    for(const k of [x%N ? x-1 : -1,x%N<N-1 ? x+1 : -1,x-N,x+N]) {
      if(k<0 || k>=N*N || padres[k]!==-2 || !tramo(p,pos(k),bloqueado)) continue;
      cola.push(k); padres[k]=x;
    }
  }
  return [];
}