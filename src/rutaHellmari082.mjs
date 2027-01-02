// Malla fina de la planta, sin radios de colisión de los otros personajes.
const PASO = .14, N = 85, CENTRO = (N - 1) / 2;
const vecinos = [[1,0],[0,1],[-1,0],[0,-1],[1,1],[-1,1],[-1,-1],[1,-1]];
const xy = k => [(k%N-CENTRO)*PASO,(Math.floor(k/N)-CENTRO)*PASO];
const dentro = (i,j) => i >= 0 && i < N && j >= 0 && j < N;
export const distanciaHellmari082 = (a,b) => Math.hypot(a[0]-b[0],a[1]-b[1]);
export function tramoHellmari082(a,b,muro) {
  const n=Math.max(1,Math.ceil(distanciaHellmari082(a,b)/.035));
  for(let i=1;i<=n;i++) if(muro(a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n)) return false;
  return true;
}
export function rutaHellmari082(a,b,muro) {
  if(tramoHellmari082(a,b,muro)) return [b];
  const padres=new Int16Array(N*N).fill(-2), cola=new Int16Array(N*N);
  const ax=Math.round(a[0]/PASO)+CENTRO, ay=Math.round(a[1]/PASO)+CENTRO;
  let fin=0;
  for(let j=ay-2;j<=ay+2;j++) for(let i=ax-2;i<=ax+2;i++) {
    if(!dentro(i,j)) continue;
    const k=j*N+i;
    if(tramoHellmari082(a,xy(k),muro)) { padres[k]=-1; cola[fin++]=k; }
  }
  for(let h=0;h<fin;h++) {
    const k=cola[h], desde=xy(k), i=k%N, j=Math.floor(k/N);
    if(distanciaHellmari082(desde,b)<.36 && tramoHellmari082(desde,b,muro)) {
      const cruda=[b];
      for(let t=k;t!==-1;t=padres[t]) cruda.push(xy(t));
      cruda.reverse();
      // Escoge el punto más lejano que se pueda alcanzar de una vez sin cortar paredes.
      const recta=[];
      let ancla=a;
      for(let cursor=0;cursor<cruda.length;) {
        let t=cruda.length-1;
        while(t>cursor && !tramoHellmari082(ancla,cruda[t],muro)) t--;
        ancla=cruda[t]; recta.push(ancla); cursor=t+1;
      }
      return recta;
    }
    for(const [di,dj] of vecinos) {
      const ni=i+di,nj=j+dj,v=nj*N+ni;
      if(!dentro(ni,nj) || padres[v]!==-2 || !tramoHellmari082(desde,xy(v),muro)) continue;
      padres[v]=k; cola[fin++]=v;
    }
  }
  return [];
}
