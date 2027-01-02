import { bancoSocial08, escenasPablo08 } from './bancoSocial08.mjs';
import { opcionAjedrez08 } from './maxim08.mjs';
import { planCafe08, opcionesCafe08 } from './cafe08.mjs';
import { socialesViego08, completarSocialViego08 } from './viego08.mjs';

const M='maxim', I='isma', J='juan', S='switchboy', P='pablo', G='gabri';
const hablantes = lineas => [...new Set(lineas.map(l=>l.id))]
  .filter(id=>!['relato','protagonista','yo','narrador','nota'].includes(id));
const está = (s,id) => s.apto(id) && !s.temporal?.(id) && s.persecucion?.activa?.id!==id;
const ficha = (k,lineas,meta={})=>({k,lineas,participantes:hablantes(lineas),...meta});
const acontecimientosCafe = s => {
  if (!s.cafe08) return [];
  const c=s.cafe08, grupos=[];
  if (c.roboGabri && !c.disputa && está(s,G) && está(s,S)) {
    const plan=planCafe08(s,S);
    if (plan) grupos.push(ficha('cafe08:disputa',plan.inicio,{lugar:'cocina',prioridad:5}));
  }
  for (const id of [S,P]) for (const [,lineas,k] of opcionesCafe08(s,id))
    if (['cafe08:inversion','cafe08:historia'].includes(k)) grupos.push(ficha(k,lineas(),{lugar:'cocina',prioridad:2}));
  return grupos;
};

export function candidatosSocial08(s) {
  if (s.noche || s.final) return [];
  const ajedrez=opcionAjedrez08(s,M);
  return [
    ...bancoSocial08.filter(r=>!r.requiere || r.requiere(s)),
    ...escenasPablo08(s).filter(r=>!r.requiere || r.requiere(s)),
    ...acontecimientosCafe(s),
    ...(s.viego08 ? socialesViego08(s).map(r=>({...r,lugar:'salon'})) : []),
    ...(ajedrez ? [ficha(ajedrez[2],ajedrez[1](),{lugar:'cocina',encuadre:'ajedrez',prioridad:3})] : []),
  ].map(r=>({...r,participantes:r.participantes ?? hablantes(r.lineas),lugar:typeof r.lugar==='function'?r.lugar(s):r.lugar}))
   .filter(r=>r.participantes.length>=2 && !s.vistos[r.k] && r.participantes.every(id=>está(s,id)) &&
     (!(r.participantes.includes(P) && s.pabloAislado07?.()) || r.lugar==='investigacion') &&
     (!r.frolop || s.seis.frolop<s.dia));
}

const cocina = new Set(['MI05','GI01','GI02','JG01','23.3','20.3','JA09','JA37','16.3','16.4','16.5','cafe08:disputa','cafe08:inversion','cafe08:historia','21.2','evento:mueble','torcido']);
const salon = new Set(['JI01','JI02','JS01','JM01','JA01','JA08','JA13','JA31','JA34']);
const bebidas = new Set(['JM03','MF05']);
export function enmarcarSocial08(s,r) {
  if (!r) return null;
  const k=typeof r.k==='string' ? r.k : '';
  let lugar = r.lugar ?? null, encuadre=r.encuadre ?? (k.startsWith('ajedrez08:')?'ajedrez':undefined);
  const participantes=r.participantes ?? hablantes(r.lineas ?? []);
  if (!lugar) {
    if (k.startsWith('gagTV062:')||salon.has(k)||k.startsWith('VG')||k.startsWith('tele')) lugar='salon';
    else if (bebidas.has(k)) lugar=participantes.includes(I)?'cocina':'despensa';
    else if (k==='GP13') lugar=s.maxim08?.cuarto && !s.pabloAislado07?.()?'cocina':'investigacion';
    else if (k==='PM02'||k==='P08') lugar='pasillo';
    else if (k.startsWith('ajedrez08:')) {lugar='cocina';encuadre='ajedrez';}
    else if (cocina.has(k)||/^GP(01|02|03|06|10|11|12)$/.test(k)) lugar=participantes.includes('astolfo')?'salon':'cocina';
    else if (k.startsWith('GP') && s.pabloAislado07?.()) lugar='investigacion';
  }
  return {...r,participantes,lugar,encuadre};
}
export function participanteSocial08(s,r) {
  const e=enmarcarSocial08(s,r);
  return e.participantes.every(id=>está(s,id)) &&
    (!(e.participantes.includes(P) && s.pabloAislado07?.()) || e.lugar==='investigacion');
}
export function prioridadSocial08(k,r) {
  if (k==='18.1') return 9;
  if (k.startsWith('gagTV062:')) return 7;
  if (['GP13','GP14','GP15','MI07'].includes(k)) return 6;
  if (/^MF\d\d$/.test(k)) return 1;
  return r?.prioridad ?? 0;
}

export function antecedentesSocial08(s) {
  const {tv,testigos}=s.seis;
  if (tv===s.dia && testigos?.includes(J)) s.cambiarRelacion08?.(J,S,-6,`tv:${tv}`);
}

const dueloAmigo={
  [P]:'Creía que tendríamos tiempo para terminar aquella conversación. Le voy a echar de menos.',
  [I]:'Buah, rey. Me cuesta creer que ya no voy a volver a oír su voz.',
  [M]:'Era de los pocos que no me molestaban. No es justo, joder.',
  [J]:'Todavía me sale hacerle sitio cuando me siento.',
  [S]:'Tenía una partida guardada para seguir jugando juntos. Ahí se queda.',
  [G]:'Todavía tengo un meme suyo pendiente de enviar. No sé si borrarlo.',
};
export function tonoDuelo08(s,id,difunto) {
  const afinidad=s.relacion08?.(id,difunto)??0;
  if (afinidad>=10) return dueloAmigo[id]??'Le voy a echar de menos.';
  if (afinidad<=-10) return id===M ? 'No nos llevábamos bien. Eso no significa que quisiera que acabara así, joder.' : 'No nos llevábamos bien. Pero no quería que acabara así.';
}

export function resolverSocial08(s,k) {
  const aplicar=(de,a,delta,clave=k)=>s.cambiarRelacion08?.(de,a,delta,clave) === true;
  const r=(k.startsWith('social08:pablo') ? escenasPablo08(s) : bancoSocial08).find(e=>e.k===k);
  let cambiado=false;
  if (k==='18.1' || /^MF\d\d$/.test(k) || r?.frolop) {
    // La primera broma aparte de la presentación molesta un poco; la tercera y siguientes, más.
    const actual=s.relacion08?.(M,I)??0;
    const previos=['18.1', ...Object.keys(s.vistos).filter(e=>/^MF\d\d$/.test(e)),
      ...bancoSocial08.filter(e=>e.frolop).map(e=>e.k)]
      .filter(e=>e!==k && !!s.vistos[e]).length;
    cambiado=aplicar(M,I,k==='18.1'||(previos<2 && actual>-2)?-1:-3);
  }
  for (const [de,a,delta] of r?.efectos ?? []) cambiado=aplicar(de,a,delta)||cambiado;
  if (['GP01','GP03','GP12','cafe08:historia'].includes(k)) cambiado=aplicar(P,G,-3,'social08:roboCervezas')||cambiado;
  if (k==='torcido' && s.seis.torcido && está(s,P) && está(s,G)) cambiado=aplicar(P,G,-3,'social08:sillaTorcida')||cambiado;
  if (k.startsWith('ajedrez08:')) cambiado=!!s.avanzarAjedrez08?.(Number(k.split(':')[1]))||cambiado;
  if (k==='cafe08:disputa' && !s.cafe08?.disputa && s.cafe08?.roboGabri) {
    const plan=planCafe08(s,S);
    if(plan && hablantes(plan.inicio).includes(G)) {plan.onInicio(); cambiado=true;}
  }
  if (k.startsWith('VG')) completarSocialViego08(s,k);
  return cambiado;
}
