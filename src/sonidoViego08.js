import { frecuencia07 } from './sonido07.js';

// Partituras originales para La Casa: coro de cuerdas apagadas y vals de salón.
const tau = 2 * Math.PI;
const muestras = t => Math.round(t * frecuencia07);
const hz = n => 440 * 2 ** ((n - 69) / 12);

function compositor(duracion) {
  const pcm = new Float32Array(muestras(duracion));
  function voz(at, dur, midi, vol, arco = false, cents = 0) {
    const inicio = muestras(at), largo = muestras(dur);
    const f = hz(midi + cents / 100);
    for (let i = 0; i < largo && inicio + i < pcm.length; i++) {
      const t = i / frecuencia07;
      const ataque = arco ? .18 : .008, salida = arco ? .34 : .18;
      const env = Math.min(1, t / ataque, Math.max(0, (dur - t) / salida));
      const x = tau * f * t + (arco ? .12 * Math.sin(tau * 5.1 * t) : 0);
      const onda = arco
        ? .71 * Math.sin(x) + .21 * Math.sin(2 * x) + .08 * Math.sin(3 * x)
        : Math.exp(-1.35 * t) * (.8 * Math.sin(x) + .22 * Math.exp(-3.2 * t) * Math.sin(2.005 * x)
          + .12 * Math.exp(-5.3 * t) * Math.sin(3.018 * x));
      pcm[inicio + i] += vol * env * onda;
    }
  }
  function cerrar(cola = .13) {
    for (let i = 0; i < pcm.length; i++) {
      const eco = i > muestras(.183) ? pcm[i - muestras(.183)] : 0;
      const borde = Math.min(1, i / muestras(.025), (pcm.length - 1 - i) / muestras(cola));
      pcm[i] = borde ? Math.tanh(pcm[i] + .10 * eco) * borde : 0;
    }
    return pcm;
  }
  return { voz, cerrar };
}

function temaViego() {
  const pulso = .62, compas = 5 * pulso;
  const { voz, cerrar } = compositor(compas * 8);
  const armonias = [
    [35, 54, 57, 62], [36, 55, 59, 64], [31, 54, 57, 62], [42, 52, 55, 61],
    [35, 53, 57, 62], [33, 55, 60, 64], [40, 55, 58, 64], [42, 54, 57, 61],
  ];
  const frases = [
    [[.35, 66, 1.18], [2, 62, .7], [3.4, 60, 1.43]],
    [[.75, 59, 2.45], [3.85, 64, .93]],
    [[0, 62, 1.55], [2, 69, .8], [2.85, 67, 1.9]],
    [[.35, 61, 2.65], [3.5, 58, 1.33]],
    [[.35, 65, 1.35], [2.25, 62, .7], [3.35, 59, 1.5]],
    [[.65, 60, 1.95], [3, 64, .7], [3.8, 67, .95]],
    [[.2, 70, 1.5], [2, 64, .85], [3.02, 62, 1.75]],
    [[.45, 61, 1.05], [2, 57, 1.05], [3.4, 59, 1.6]],
  ];
  for (const [i, [bajo, ...altas]] of armonias.entries()) {
    const t = compas * i;
    voz(t, compas, bajo, .21, true);
    voz(t + 1.8 * pulso, compas - 1.8 * pulso, bajo + 12, .10, true, -4);
    altas.forEach((m, j) => voz(t + .06 * j, compas - .06 * j, m, .083, true, 3 * j - 3));
    for (const [entrada, midi, dur] of frases[i]) {
      voz(t + entrada * pulso, dur * pulso, midi, .19, true);
      if (i % 2 === 0) voz(t + entrada * pulso + .025, dur * pulso, midi - 12, .055);
    }
  }
  return cerrar();
}

function temaRomantico() {
  const pulso = .47, compas = 3 * pulso;
  const { voz, cerrar } = compositor(4 * compas + .65);
  const armonias = [[51, 58, 62, 65], [48, 58, 63, 67], [46, 56, 61, 65], [51, 58, 63, 67]];
  armonias.forEach(([bajo, ...altas], i) => {
    const t = compas * i;
    voz(t, .88, bajo, .21);
    for (const j of [1, 2]) altas.forEach((m, k) => voz(t + j * pulso + k * .018, .78, m, .082));
  });
  for (const [p, m, d] of [[.25, 70, .8], [1.2, 74, .5], [2.1, 77, 1], [3.4, 75, 1.4],
    [5.1, 79, .55], [6.15, 73, .78], [7, 77, .70], [8, 80, 1.15], [9.18, 79, .52],
    [9.8, 75, 2.6]]) {
    voz(p * pulso, d * pulso, m, .19, true, 2);
    voz(p * pulso + .018, d * pulso + .24, m, .14);
  }
  return cerrar(.42);
}

const partituras = { viego: temaViego, viegoRomantico: temaRomantico };
export const temaOriginalViego08 = key => Object.hasOwn(partituras, key);
export const componerViego08 = key => temaOriginalViego08(key) ? partituras[key]() : undefined;
