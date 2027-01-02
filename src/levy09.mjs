export const precioVentanaLevy09 = 60;
export function extensionLevy09(raw) {
  const previo = raw?.levy09;
  return {
    levy09: {ventana:previo?.ventana===true, maxim:previo?.maxim===true, libro:previo?.libro===true, presentado:previo?.presentado===true || previo?.libro===true, gracias:previo?.gracias===true},
    resolverLevy09(acepta) {
      if (this.visita!=='levy' || this.casa.includes('levy')) return false;
      this.casa.push('levy');
      this.estados.levy='alojado';
      this.llegada.levy=this.dia;
      this.levy09.ventana=!acepta;
      return true;
    },
    repararVentanaLevy09() {
      if (!this.levy09.ventana || !this.apto('isma') || this.dinero<precioVentanaLevy09) return false;
      this.dinero-=precioVentanaLevy09;
      this.levy09.ventana=false;
      return true;
    },
    temasLevy09() {
      if (!this.apto('levy')) return [];
      return ['general', ...(this.levy09.presentado?['iq']:['sobreEl']), ...(this.vistos.boletin?['noticias']:[]),
        ...(this.muertes.some(m=>m.dia<=this.dia)?['yorick']:[]), ...(this.hellmari081.puertaDia?['hellmari']:[]),
        ...(this.apto('maxim')&&!this.levy09.maxim?['maxim']:[])];
    },
    levyAyuda09(rng=Math.random) {
      const a=this.persecucion.activa;
      if (!this.noche || !this.apto('levy') || !a || a.levyAyuda || !this.apto(a.id) || this.naturaleza[a.id] !== 'impostor') return null;
      a.levyAyuda = rng() < .5 ? 'ayuda' : 'ocupado';
      return a.levyAyuda;
    },
  };
}
