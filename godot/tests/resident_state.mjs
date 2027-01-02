// Real partida snapshots in the shape consumed by residents.gd.
import { partida } from '../../src/estado.mjs';

const pin = (save, day = save.dia ?? 1) => ({
  anomalias07: save.noche ? { dia: day, noche: day } : { dia: day },
  ...save,
});

const snapshots = Object.fromEntries(Object.entries({
  sofa: pin({ dia: 2, casa: ['juan'], llegada: { juan: 1 } }),
  sofa_moved: pin({ dia: 2, casa: ['juan'], llegada: { juan: 1 }, obra07: { informadas: 4 } }),
  floor: pin({ dia: 2, casa: ['juan'], llegada: { juan: 1 }, estados: { juan: 'inconsciente' } }),
  formal: pin({ dia: 7, casa: ['pablo'], llegada: { pablo: 1 } }),
  chase: pin({ dia: 7, casa: ['pablo'], llegada: { pablo: 1 }, persecucion: { activa: { id: 'pablo' } } }),
  body: pin({ dia: 7, noche: true, estados: { pablo: 'muerto' }, muertes: [{ id: 'pablo', causa: 'persecucion', suelo: [-0.5, 1.4] }] }, 7),
  viego_pasillo: pin({
    dia: 6, casa: ['viego'], llegada: { viego: 1 }, estados: { viego: 'alojado' },
    viego08: { primera: 1, entrada: 2 },
  }, 6),
  viego_estanteria: pin({
    dia: 6, casa: ['viego'], llegada: { viego: 1 }, estados: { viego: 'alojado' },
    viego08: { primera: 1, entrada: 1 },
  }, 6),
  viego_alt: pin({
    dia: 7, casa: ['viego'], llegada: { viego: 1 }, estados: { viego: 'alojado' },
    viego08: { primera: 1, entrada: 1 },
  }, 7),
  maxim_cuarto: pin({
    dia: 5, casa: ['maxim'], llegada: { maxim: 1 }, estados: { maxim: 'alojado' },
    maxim08: { cuarto: 1 },
  }, 5),
  switch_maxima: pin({
    dia: 10, casa: ['switchboy', 'pablo'], llegada: { switchboy: 1, pablo: 1 },
    estados: { switchboy: 'alojado', pablo: 'alojado' }, capuchinos: [],
    cafe08: { financiada: true, pos: 'cafeSilla', diaMax: 10, tomas: 3, diaToma: 10 },
  }, 10),
  switch_elevada: pin({
    dia: 10, casa: ['switchboy', 'pablo'], llegada: { switchboy: 1, pablo: 1 },
    estados: { switchboy: 'alojado', pablo: 'alojado' }, capuchinos: [],
    cafe08: { financiada: true, pos: 'cafeTele', diaMax: 0, tomas: 3, diaToma: 10 },
  }, 10),
  switch_siesta: pin({
    dia: 10, casa: ['switchboy', 'pablo'], llegada: { switchboy: 1, pablo: 1 },
    estados: { switchboy: 'alojado', pablo: 'alojado' }, capuchinos: [],
    cafe08: { financiada: true, diaMax: 0, diaToma: 1 },
  }, 10),
}).map(([name, save]) => {
  const game = partida(JSON.stringify(save), () => 0.4);
  return [name, { ...game, poses: Object.fromEntries(game.casa.map(id => [id, game.postura(id) ?? null])) }];
}));

// Chair plan overrides are presentation-only, like the worker silla_planos op.
for (const [name, override] of Object.entries({
  pablo_silla: { pablo: 'pabloSilla08' },
  pablo_suelo: { pablo: 'pabloSuelo08' },
  cafe_caida: { switchboy: 'cafeCaida', pablo: 'pabloRestos08' },
})) {
  const save = name === 'cafe_caida' ? pin({
    dia: 4, casa: ['switchboy', 'pablo'], llegada: { switchboy: 1, pablo: 1 },
    estados: { switchboy: 'alojado', pablo: 'alojado' }, capuchinos: [],
  }, 4) : pin({
    dia: 4, casa: ['pablo'], llegada: { pablo: 1 }, estados: { pablo: 'alojado' },
    silla08: { estado: 'rota' },
  }, 4);
  const game = partida(JSON.stringify(save), () => 0.4);
  game.planoSilla08 = override;
  snapshots[name] = { ...game, poses: Object.fromEntries(game.casa.map(id => [id, game.postura(id) ?? null])) };
}

for (const [name, save] of Object.entries({
  gift_maxim: pin({
    dia: 2, casa: ['maxim'], llegada: { maxim: 1 }, estados: { maxim: 'alojado' },
    objetos: { katana: 'yo' }, regalos08: { maxim: 2 },
  }, 2),
  gift_switchboy: pin({
    dia: 4, casa: ['switchboy'], llegada: { switchboy: 1 }, estados: { switchboy: 'alojado' },
    regalos08: { switchboy: 4 },
  }, 4),
})) {
  const game = partida(JSON.stringify(save), () => 0.4);
  snapshots[name] = { ...game, poses: Object.fromEntries(game.casa.map(id => [id, game.postura(id) ?? null])) };
}

console.log(JSON.stringify(snapshots));
