// Partituras originales sintetizadas en PCM, sin muestras ni temas preexistentes.
export const frecuencia07 = 22050;
const tau = 2 * Math.PI;
const hz = (raiz, semitonos) => raiz * 2 ** (semitonos / 12);
const muestra = segundos => Math.round(segundos * frecuencia07);

function compositor(duracion, semilla) {
  const pcm = new Float32Array(muestra(duracion));
  function voz(at, len, f, vol, tipo = 'seno', final = f) {
    const inicio = muestra(at), n = muestra(len);
    let fase = 0, grave = 0, textura = 0;
    for (let i=0; i<n && inicio+i<pcm.length; i++) {
      const p=i/n, t=i/frecuencia07;
      fase += (tau/frecuencia07) * (f+(final-f)*p);
      let onda, e = Math.min(1,t/.016)*(1-p)**2;
      switch (tipo) {
        case 'arco': {
          const x=fase + .09*Math.sin(tau*5.7*t);
          onda=.67*Math.sin(x)+.24*Math.sin(x*2.013)+.13*Math.sin(x*3+.4*Math.sin(5.1*x));
          e=Math.min(1,p*8)*(1-p)**.85;
          break;
        }
        case 'acero':
          onda=.52*Math.sin(fase)+.27*Math.sin(fase*2.71)*Math.exp(-2*p)+.21*Math.sin(fase*4.04)*Math.exp(-5*p);
          break;
        case 'chip': {
          const x = fase + .24*Math.sin(tau*8*t);
          onda=.53*Math.sin(x)+.27*Math.sin(3*x)+.12*Math.sin(5*x)+.08*Math.sin(7*x);
          onda=Math.round(onda*10)/10;
          break;
        }
        case 'madera':
          onda=.7*Math.sin(fase)+.22*Math.sin(1.51*fase)*Math.exp(-4*p)+.12*Math.sin(3.21*fase)*Math.exp(-8*p);
          e=Math.min(1,t/.004)*Math.exp(-7*p)*(1-p);
          break;
        case 'aire':
        case 'ruido': {
          semilla=(Math.imul(1664525,semilla)+1013904223)|0;
          const b=semilla/2147483648;
          grave += .018*(b-grave);
          textura += Math.min(.95,tau*f/frecuencia07)*(b-textura);
          onda=1.5*(textura-grave);
          if (tipo==='aire') e=Math.sin(Math.PI*p)**1.5;
          break;
        }
        default:
          onda=.84*Math.sin(fase)+.16*Math.sin(2.01*fase);
      }
      pcm[inicio+i] += vol*e*onda;
    }
  }
  function cerrar() {
    const margen=muestra(.026);
    for (let i=0;i<pcm.length;i++) {
      const x=pcm[i];
      pcm[i]=(x/(1+.38*Math.abs(x)))*Math.min(1,i/margen,(pcm.length-1-i)/margen);
    }
    return pcm;
  }
  return {voz,cerrar};
}

const partituras = {
  // Ocho compases de 11/16 (3+3+2+3); peso y registros cambian sin romper el pulso.
  persecucion07() {
    const paso=.161, {voz,cerrar}=compositor(88*paso, 721);
    const bajo=[0,-1,3,-4,-1,6,2,-3];
    const figuras=[[0,6,10],[2,5,8],[0,3,7,9],[1,5,8],[0,4,8,10],[1,3,6,9],[0,7,10],[2,5,8]];
    const saltos=[[0,1,-5],[6,-3,-5],[-1,4,2,7],[0,-5,1],[0,6,-1,7],[4,-2,7,3],[1,6,-1],[0,-6,1]];
    for (let b=0;b<8;b++) {
      const t=b*11*paso, f=hz(57,bajo[b]);
      voz(t,11*paso,f,.15,'arco',f*.96);
      voz(t+.04,10.6*paso,f*2.117,.12,'arco',f*2.036);
      for (const [j,i] of [0,3,6,8].entries()) {
        voz(t+i*paso,.26,j===1?98:126,j===0?.34:.24,'madera',j%2?47:54);
        voz(t+i*paso+.01,.095,950+(i%3)*510,.17,'ruido');
      }
      figuras[b].forEach((i,j)=>{
        const n=hz(146,saltos[b][j]);
        voz(t+i*paso,.21,n,b>=3&&b<=5?.29:.21,'arco',n*(j%2?.91:1.04));
      });
      if (b%2 || b===4) voz(t+.68,.83,2900,.17,'aire');
    }
    return cerrar();
  },
  // Una masa grave se descuelga lentamente; el metal sólo aparece al precipitarse.
  'muerte07-astolfo'() {
    const {voz,cerrar}=compositor(19.2, 107);
    const caidas=[[0,71,55],[3,67,48],[6.4,64,43],[10.8,73,43],[13.2,52,37],[16.8,57,38]];
    for (const [t,f,fin] of caidas) {
      const lar=Math.min(5.4,19.18-t);
      voz(t,lar,f,.31,'arco',fin);
      voz(t+.08,lar-.1,f*2.086,.16,'arco',fin*1.94);
      voz(t+.09,.48,116,.19,'madera',45);
    }
    for (const [t,f] of [[4.5,422],[9,329],[11.52,467],[12.25,388],[15,539],[17.1,285]])
      voz(t,1.56,f,.135,'acero',f*.83);
    voz(8.15,5.2,1420,.19,'aire');
    voz(15.6,3.55,700,.2,'aire');
    return cerrar();
  },
  // Un péndulo, respuestas mal sincronizadas y un reloj que se acelera hasta apagarse.
  'muerte07-pablo'() {
    const {voz,cerrar}=compositor(23.6, 707);
    const respuesta=[0,5,-2,1,-4,7,2,-7,4,-1,6,1];
    for (let i=0,t=.05;t<21.8;i++) {
      const pulso=Math.max(.225,.88-t*.030);
      voz(t,.19,i%2?450:330,i%2?.12:.17,'madera');
      voz(t+.021,.094,1600,.095,'ruido');
      if (i%2===0) {
        const n=hz(167,respuesta[(i/2)%respuesta.length]);
        voz(t+pulso*.38,pulso*1.65,n,.16,'reloj');
        if (t>7) voz(t+pulso*.78,pulso*1.59,n*.705,.17,'acero');
      }
      t+=pulso;
    }
    for (const [t,f] of [[0,113],[4.4,107],[9.2,124],[14,111],[17.4,97],[21,66]])
      voz(t,Math.min(4.4,23.58-t),f,.22,'arco',f*.91);
    return cerrar();
  },
  // Un pulso de consola averiada: huecos, arpegios quebrados y un tono que pierde reloj.
  'muerte07-switchboy'() {
    const {voz,cerrar}=compositor(17.6, 808);
    for (const [i,base] of [0,-5,5,-1,6,2,-3,-6].entries()) {
      const t=i*2.2, f=hz(103,base);
      voz(t,1.64,f,.24,'arco',f*.93);
      voz(t+.03,.42,f*.66,.23,'madera',41);
      const cortes=i<3?[.12,.47,1.13,1.44]:i===6?[.7,1.72]:[.06,.22,.59,.63,1.08,1.59];
      cortes.forEach((g,j)=>{
        const p=hz(f*2,[0,13,-1,6,2,-6][j]);
        voz(t+g,j%3===0?.19:.115,p,.22,'chip',p*(j%2?1.13:.76));
        if (i>=2) voz(t+g+.014,.07,1900,.14,'ruido');
      });
    }
    voz(13.45,1.3,559,.19,'chip',82);
    return cerrar();
  },
  // La reforma: golpes secos y pares resonantes, cada vez más juntos, bajo una viga que cede.
  'muerte07-isma'() {
    const {voz,cerrar}=compositor(21, 909);
    const golpes=[[0,145],[.29,201],[2.5,155],[4.2,123],[4.54,211],[7.2,165],[9.4,128],[11.1,135],[11.46,200],[11.98,107],[13.25,126],[14.09,175],[14.78,143],[16.6,111],[17.03,138],[17.4,95],[18.35,81]];
    for (const [t,f] of golpes) {
      voz(t,.45,f,.31,'madera',f*.63);
      voz(t+.005,.32,f*2.42,.09,'acero');
      voz(t+.003,.23,1200,.145,'ruido');
    }
    for (const [t,f] of [[0,92],[4.12,82],[7.1,94],[11,75],[15.2,70],[17.9,62]]) {
      const len=Math.min(4.5,20.98-t);
      voz(t,len,f,.25,'arco',f*.89);
      voz(t+.08,len-.1,f*1.42,.15,'arco',f*1.33);
    }
    voz(14.4,5.2,630,.22,'aire');
    return cerrar();
  },
};

export const temaOriginal07 = id => Object.hasOwn(partituras,id);
export const componer07 = id => temaOriginal07(id) ? partituras[id]() : undefined;
