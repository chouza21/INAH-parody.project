export const supervivientes08 = Object.freeze(['juan','gabri','pablo','switchboy','maxim','isma','viego']);
const miembros = new Set([...supervivientes08,'yo']);
const normales = {
 juan:{switchboy:1,gabri:2}, gabri:{juan:4,pablo:1,maxim:0,isma:5},
 pablo:{juan:2,gabri:0,maxim:3,switchboy:-1},
 switchboy:{juan:7,gabri:3,pablo:-1,maxim:0,isma:5,viego:1},
 isma:{juan:3,gabri:5,pablo:3,switchboy:6,viego:3,'yo':2},
};
const valida=(de,a)=>miembros.has(de)&&miembros.has(a)&&de!==a;
const limite=n=>Math.min(20,Math.max(-20,n));
const par=(de,a)=>`${de}:${a}`;
export function registrarCharla08(s,id,clave,meta,lineas) {
 if (!s.apto(id) || typeof clave!=='string' || clave==='comprar' || (meta.fin&&!meta.mas) || meta.seguir || meta.salir || meta.afinidad08===false) return false;
 const dichas=lineas.filter(l=>l.id===id && /\p{L}/u.test(l.text ?? ''));
 if (!dichas.length || lineas.some(l=>supervivientes08.includes(l.id)&&l.id!==id)) return false;
 return s.cambiarRelacion08(id,'yo',meta.afinidad08 ?? 1,`charla:${clave}`);
}
export function extensionRelaciones08(raw) {
 const {valores={},aplicados=[]}=raw?.relaciones08 ?? {};
 const inicial={};
 for (const de of miembros) for (const a of miembros) {
   const k=par(de,a);
   if (de!==a && Number.isInteger(valores?.[k])) inicial[k]=limite(valores[k]);
 }
 const claves=Array.isArray(aplicados) ? [...new Set(aplicados.filter(k=>typeof k==='string' && k.length<=220))] : [];
 const vistos=new Set(claves);
 return {
  relaciones08:{valores:inicial,aplicados:claves},
  relacion08(de,a) {
    if (!valida(de,a)) return 0;
    return this.relaciones08.valores[par(de,a)] ?? normales[de]?.[a] ?? 0;
  },
  cambiarRelacion08(de,a,delta,clave) {
    if (!valida(de,a)||!Number.isInteger(delta)||!delta) return false;
    const k=typeof clave==='string' && clave.length ? `${par(de,a)}:${clave}` : null;
    if (k && (k.length>220 || vistos.has(k))) return false;
    if (k) { vistos.add(k); this.relaciones08.aplicados.push(k); }
    this.relaciones08.valores[par(de,a)]=limite(this.relacion08(de,a)+delta);
    return true;
  },
 };
}
