// Real partida snapshots in the shape consumed by residents.gd.
import { partida } from '../../src/estado.mjs';

const snapshots = Object.fromEntries(Object.entries({
  sofa: { dia: 2, casa: ['juan'], llegada: { juan: 1 } },
  sofa_moved: { dia: 2, casa: ['juan'], llegada: { juan: 1 }, obra07: { informadas: 4 } },
  floor: { dia: 2, casa: ['juan'], llegada: { juan: 1 }, estados: { juan: 'inconsciente' } },
  formal: { dia: 7, casa: ['pablo'], llegada: { pablo: 1 } },
  chase: { dia: 7, casa: ['pablo'], llegada: { pablo: 1 }, persecucion: { activa: { id: 'pablo' } } },
  body: { dia: 7, noche: true, estados: { pablo: 'muerto' }, muertes: [{ id: 'pablo', causa: 'persecucion', suelo: [-0.5, 1.4] }] },
}).map(([name, save]) => {
  const game = partida(JSON.stringify(save), () => 0.4);
  return [name, { ...game, poses: Object.fromEntries(game.casa.map(id => [id, game.postura(id) ?? null])) }];
}));
console.log(JSON.stringify(snapshots));
