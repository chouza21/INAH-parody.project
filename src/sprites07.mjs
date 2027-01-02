// Variantes artísticas de la 0.7. No alteran los roles ni el calendario.
const mirilla07 = {
  gabriVuelta07: { ancho: 606, offset: 75, top: 21 },
  ismaSonrisa07: { ancho: 568, offset: 0, top: -19 },
  viego2: { ancho: 1215, offset: 165, top: 80 },
};

export function spritePuerta07(id, estado, anterior, replica = false) {
  if (anterior) return anterior;
  if (id === 'gabri' && estado.seis?.trabajo && !estado.seis.despido)
    return 'gabriVuelta07';
  if (id === 'isma' && replica) return 'ismaSonrisa07';
}

export function encuadrePuerta07(key) {
  return mirilla07[key];
}

export function auraPersecucion07(id, caido) {
  // El segundo punto queda sobre el borde del flequillo visto de perfil.
  if (id === 'switchboy' && !caido)
    return ['switchAura', [[.26,.116],[.33,.131]]];
}

export const posePabloAislado07 = {
  map: 'pabloAislado07', base: [4.67,.67,-4.43], width: .56, yaw: 0, cabeza: .33,
};
