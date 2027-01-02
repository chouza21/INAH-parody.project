const S = 'switchboy';
const especiales = new Map([
  [1,'Tío, te la dejo a un dólar.'], [2,'Dos dólares. Pero solamente porque me caes bien.'],
  [3,'Tres dólares. Venga, cómpramela.'], [14,'¡Catorce dólares!'],
  [89,'Ochenta y nueve dólares. Creo que es un número bastante gracioso.'],
  [217,'¿Doscientos diecisiete dólares? ¿Te parece bien?'],
  [500,'Quinientos dólares. Es una edición extremadamente exclusiva.'],
  [732,'Buah, tío, te la puedo dejar a setecientos treinta y dos dólares.'],
  [743,'¡Setecientos cuarenta y tres dólares! Ofertaza.'],
  [1000,'Mil dólares. Es que ahora vale más.'],
]);
const unidades = ['','un','dos','tres','cuatro','cinco','seis','siete','ocho','nueve'];
const diez = ['diez','once','doce','trece','catorce','quince','dieciséis','diecisiete','dieciocho','diecinueve'];
const veinte = ['veinte','veintiún','veintidós','veintitrés','veinticuatro','veinticinco','veintiséis','veintisiete','veintiocho','veintinueve'];
const decenas = ['','','','treinta','cuarenta','cincuenta','sesenta','setenta','ochenta','noventa'];
const centenas = ['','ciento','doscientos','trescientos','cuatrocientos','quinientos','seiscientos','setecientos','ochocientos','novecientos'];
function letras(precio) {
  if (precio === 1000) return 'mil';
  if (precio === 100) return 'cien';
  const n = precio%100;
  const unidad = unidades[n%10];
  const final = n<10 ? unidad : n<20 ? diez[n-10] : n<30 ? veinte[n-20] : decenas[Math.floor(n/10)]+(unidad?' y '+unidad:'');
  return [centenas[Math.floor(precio/100)],final].filter(Boolean).join(' ');
}
const valores = new Set([...especiales.keys(),17,42,69,150,210,333,777,999]);
// Permutación fija: 607 es coprimo con 1000. El catálogo no depende del azar de la partida.
for (let i=0; valores.size<500; i++) valores.add(1+((i*607+101)%1000));
const plantillas = [
  n=>`Tío, te la dejo a ${n}.`, n=>`¡${n[0].toUpperCase()+n.slice(1)}! Ofertaza.`,
  n=>`Venga, por ${n} es tuya.`, n=>`¿Qué me dices de ${n}?`, n=>`Ahora mismo cuesta ${n}, tío.`,
  n=>`¡${n[0].toUpperCase()+n.slice(1)}! No me preguntes cómo lo he calculado.`,
];
export const catalogoPrecios08 = Object.freeze([...valores].sort((a,b)=>a-b).map(precio=>Object.freeze({
  precio, id:S, literal:true,
  text:especiales.get(precio) ?? plantillas[precio%plantillas.length](`${letras(precio)} dólares`),
})));
const porPrecio = new Map(catalogoPrecios08.map(p=>[p.precio,p]));
const puedeVender = s=>s.objetos.switch===S && s.apto(S) && !s.debeSalir?.();
const conPrecioAleatorio = (s,id,fuera)=>!fuera && id===S && puedeVender(s) && s.cafeina08?.() === 'maxima';
const entero = n=>Number.isSafeInteger(n) && n>0 ? n : 0;

export function extensionPrecios08(s={}) {
  const previo = s?.precio08 ?? {}, o = previo.oferta;
  const oferta = entero(o?.clave) && entero(o?.dia) && porPrecio.has(o?.precio) ? {clave:o.clave,dia:o.dia,precio:o.precio} : null;
  return {
    precio08:{serie:Math.max(entero(previo.serie),oferta?.clave??0),oferta},
    negociarSwitch08(rng=Math.random) {
      if (!conPrecioAleatorio(this,S,false)) return null;
      const p=catalogoPrecios08[Math.min(499,Math.max(0,Math.floor(rng()*500)))];
      const ticket={clave:++this.precio08.serie,dia:this.dia,precio:p.precio};
      this.precio08.oferta=ticket;
      return {...ticket};
    },
    cancelarSwitch08(clave) {
      if (this.precio08.oferta?.clave !== clave) return false;
      this.precio08.oferta=null;
      return true;
    },
    comprarSwitch08(clave) {
      const ticket=this.precio08.oferta;
      if (!ticket || ticket.clave!==clave || ticket.dia!==this.dia || !puedeVender(this) || this.dinero<ticket.precio) return false;
      this.dinero-=ticket.precio;
      this.objetos.switch='yo';
      this.cambiarRelacion08?.(S,'yo',8,'compraSwitch08');
      this.cancelarSwitch08(clave);
      return true;
    },
  };
}
const comprar = {id:S,literal:true,text:'Trato hecho, tío. Es tuya.'};
export const lineasPrecios08 = Object.freeze([...catalogoPrecios08,comprar]);
export function opcionesPrecios08(s,id,fuera=false,rng=Math.random) {
  if (!conPrecioAleatorio(s,id,fuera)) return [];
  return [['Negociar el precio de la Nintendo Switch',()=>[],'precio08:negociar',{importante:true,seguir:()=>{
    const o=s.negociarSwitch08(rng), opciones=[];
    if (o && s.dinero>=o.precio)
      opciones.push([`Comprar Nintendo Switch · $${o.precio}`,()=>[comprar],'precio08:comprar',{
        importante:true,salir:true,fin:()=>s.comprarSwitch08(o.clave),
      }]);
    opciones.push(['Rechazar la oferta',()=>[],'precio08:rechazo',{salir:true,fin:()=>o&&s.cancelarSwitch08(o.clave)}]);
    return {id:S,porche:false,exclusivo:true,inicio:o?[porPrecio.get(o.precio)]:[],opciones,
      precioOferta:o?.precio,aviso:o&&s.dinero<o.precio?'No tienes dinero suficiente para esta oferta.':''};
  }}]];
}
export function planPrecios08(s,id,fuera,p) {
  const opciones=opcionesPrecios08(s,id,fuera);
  if (!p || !opciones.length) return p;
  return {...p,ocultarPrecioBase:true,opciones:[...p.opciones.filter(o=>!['comprar','venta'].includes(o[2])),...opciones]};
}
