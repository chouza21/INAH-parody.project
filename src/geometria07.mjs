export function moverPunto07(x,z,px,pz,dx,dz,yaw) {
  const c=Math.cos(yaw), s=Math.sin(yaw), a=x-px, b=z-pz;
  return [px+dx+c*a+s*b, pz+dz-s*a+c*b];
}
export function moverCaja07([x,z,w,d],[px,pz],dx,dz,yaw) {
  const c=Math.abs(Math.cos(yaw)),s=Math.abs(Math.sin(yaw));
  const margen=.24;
  w-=margen; d-=margen;
  return [...moverPunto07(x,z,px,pz,dx,dz,yaw), w*c+d*s+margen,w*s+d*c+margen];
}
