import {paranaturalLibre07} from './visitantes07.mjs';

const ID = 'arqueologo';
const positivo = n => Number.isSafeInteger(n) && n > 0 ? n : 0;
const linea = (id,text) => ({id,text,literal:true});
const A = (...frases) => frases.map(text=>linea(ID,text));
const yo = text => [linea('protagonista',text)];
const peticiones = {
  2: 'Es una baratija. Dame dos dólares.',
  20: 'Es bastante valioso. Dame veinte dólares como mínimo.',
  100: 'Es súper épicamente ultra hiper máximamente valioso. Quiero cien dólares.',
};
export const esArqueologo08 = id => id === ID;

export function extensionArqueologo08(raw) {
  const a = raw?.arqueologo08;
  const negociada = Object.hasOwn(peticiones,a?.peticion) && [2,20,100].includes(a?.oferta);
  return {
    arqueologo08: {
      dia: positivo(a?.dia),
      peticion: negociada ? Number(a.peticion) : 0,
      oferta: negociada ? a.oferta : 0,
      resultado: ['venta','rechazo'].includes(a?.resultado) ? a.resultado : null,
    },
    ofrecerArqueologo08() {
      const regalo = this.regalos08?.pablo;
      if (!regalo || this.dia < regalo+3 || this.objetos?.restos !== 'yo' || this.arqueologo08.resultado ||
          !this.noche || this.visita || !paranaturalLibre07(this) || this.debeSalir?.() ||
          this.tiempo < Math.max(4,this.siguiente ?? 0)) return null;
      this.arqueologo08.dia ||= this.dia;
      this.visita = ID;
      this.estados[ID] = 'visitante';
      this.atendida = false;
      return ID;
    },
    negociarArqueologo08(peticion,rng = Math.random) {
      const a = this.arqueologo08;
      if (this.visita !== ID || a.resultado || this.objetos?.restos !== 'yo') return null;
      if (a.oferta) return a.oferta;
      if (![2,20,100].includes(peticion)) return null;
      a.peticion = peticion;
      a.oferta = peticion === 2 ? 20 : rng() < (peticion === 20 ? .5 : .25) ? peticion : 2;
      return a.oferta;
    },
    resolverArqueologo08(aceptar = false) {
      const a = this.arqueologo08;
      if (this.visita !== ID || a.resultado || (aceptar && (!a.oferta || this.objetos?.restos !== 'yo'))) return false;
      a.resultado = aceptar ? 'venta' : 'rechazo';
      if (aceptar) {
        this.dinero += a.oferta;
        this.objetos.restos = ID;
      }
      this.estados[ID] = 'ausente';
      this.visita = null;
      this.atendida = !this.pendientes.length;
      this.siguiente = this.tiempo+3.2;
      return true;
    },
  };
}

function replica({peticion,oferta}) {
  if (peticion === 2) return A('Amigo, dos dólares me parece muy poco para una cosa así.','Deberías cobrarme como mínimo veinte.');
  if (peticion === 20) return oferta === 20
    ? A('Eh, me parece correcto.')
    : A('Mmm, no me parece correcto, amigo.','Te doy dos dólares.');
  return oferta === 100 ? A('Mmm.','Me parece correcto.') : A('Mmm, no me convences, tío.','No me convences.','Dos dólares.');
}

export function escenaArqueologo08(s,id) {
  if (id !== ID || s.visita !== ID || !s.arqueologo08 || s.arqueologo08.resultado) return null;
  const base = {id,porche:true,exclusivo:true};
  if (s.arqueologo08.oferta) return {
    ...base,
    inicio: replica(s.arqueologo08),
    opciones: [
      [`Aceptar la oferta de $${s.arqueologo08.oferta}`,()=>[...yo('Hecho.'),...A('Un placer hacer negocios contigo.')],null,
        {salir:true,fin:()=>s.resolverArqueologo08(true)}],
      ['Rechazar la oferta',()=>[...yo('Me quedo con los restos.'),...A('Bueno. Cuídalos, amigo.')],null,
        {salir:true,fin:()=>s.resolverArqueologo08()}],
    ],
  };
  return {
    ...base,
    inicio: [...A('¡Buah, huelo el tesoro!'),...yo('¿Qué?'),
      ...A('Sé que tienes algo extremadamente interesante ahí dentro.','¿A cuánto me lo venderías?')],
    opciones: Object.entries(peticiones).map(([monto,texto])=>[
      `Pedir $${monto}`,()=>yo(texto),`arqueologo08:pedir:${monto}`,
      {fin:()=>s.negociarArqueologo08(Number(monto)),seguir:()=>escenaArqueologo08(s,ID)},
    ]),
  };
}
