import { Chess } from 'chess.js';

// La variante empieza con ambos ejércitos en sus dos filas habituales.
export const FEN_LEVY09 = 'qqqqkqqq/qqqqqqqq/8/8/8/8/PPPPPPPP/RNBQKBNR w KQ - 0 1';
const rival = color => color === 'w' ? 'b' : 'w';
const jugada = ({ from, to, promotion, san, color, piece, captured }) => ({
  from, to, ...(promotion ? { promotion } : {}), san, color, piece, ...(captured ? { captured } : {}),
});

function motivoTablas(chess) {
  if (chess.isInsufficientMaterial()) return 'insufficient-material';
  if (chess.isThreefoldRepetition()) return 'threefold-repetition';
  if (chess.isDrawByFiftyMoves()) return 'fifty-move-rule';
  return null;
}

function resultado(chess, moves) {
  if (!moves.length && chess.isCheck()) {
    const winner = rival(chess.turn());
    return { result: winner === 'w' ? 'win' : 'loss', reason: 'checkmate', winner };
  }
  const reason = moves.length ? motivoTablas(chess) : 'stalemate';
  return reason ? { result: 'draw', reason, winner: null } : null;
}

/** Partida en memoria. win/loss siempre describen el resultado de las blancas. */
export function crearPartidaLevy09(fen = FEN_LEVY09) {
  const chess = new Chess(fen);
  let moves, outcome;
  function actualizar() {
    moves = chess.moves({ verbose: true });
    outcome = resultado(chess, moves);
  }
  actualizar();
  return {
    snapshot: () => ({ fen: chess.fen(), board: chess.board(), turn: chess.turn(), check: chess.isCheck(),
      outcome: outcome && { ...outcome } }),
    legalMoves: from => outcome ? [] : moves.filter(m => !from || m.from === from).map(jugada),
    play(move) {
      if (outcome || !move) return null;
      const valid = moves.find(m => m.from === move.from && m.to === move.to && m.promotion === move.promotion);
      if (!valid) return null;
      const played = chess.move(valid);
      actualizar();
      return jugada(played);
    },
    suggest: async options => outcome ? null : buscar(chess, moves, options),
  };
}

const MATE = 1_000_000;
const VALOR = { p: 100, n: 320, b: 335, r: 500, q: 950, k: 0 };
const VECINAS = [-17, -16, -15, -1, 1, 15, 16, 17];
const distancia = (a, b) => Math.max(Math.abs((a & 7) - (b & 7)), Math.abs((a >> 4) - (b >> 4)));
const centro = s => 7 - Math.abs(3.5 - (s & 7)) - Math.abs(3.5 - (s >> 4));
const casilla = s => 'abcdefgh'[s & 7] + (8 - (s >> 4));
const clave = (from, to, p = '') => from + to + p;

// Adaptador de búsqueda para chess.js 1.4.0, fijado exactamente. La API pública
// genera SAN y FEN por cada jugada; en el árbol basta el movimiento legal 0x88.
// La partida real solo usa la API pública y el árbol trabaja sobre una copia.
function arbol(source) {
  const chess = new Chess(source.fen({ forceEnpassantSquare: true }));
  chess._positionCount = new Map(source._positionCount);
  return {
    chess,
    moves: () => chess._moves(),
    push(move) {
      const hash = chess._hash;
      chess._makeMove(move);
      chess._incPositionCount();
      return hash;
    },
    pop(parentHash) {
      const hash = chess._hash;
      chess._undoMove();
      chess._decPositionCount(hash);
      // También cubre derechos, captura al paso y repeticiones en cada rama.
      if (chess._hash !== parentHash) throw new Error('Búsqueda Levy: posición incoherente');
    },
  };
}

function evaluar(chess, check, mobility) {
  const peso = { w: 0, b: 0 }, posicion = { w: 0, b: 0 };
  for (let fila = 0; fila < 128; fila += 16) {
    for (let col = 0; col < 8; col++) {
      const s = fila + col;
      const pieza = chess._board[s];
      if (!pieza || pieza.type === 'k') continue;
      const { color, type } = pieza;
      peso[color] += VALOR[type];
      if (type === 'p') posicion[color] += 9 * (color === 'w' ? 6 - (s >> 4) : (s >> 4) - 1);
      posicion[color] += centro(s) * (type === 'n' || type === 'b' ? 9 : 4);
      if (type === 'q' || type === 'r') posicion[color] += 7 * (7 - distancia(s, chess._kings[rival(color)]));
    }
  }
  const presion = color => {
    const enemigo = rival(color), rey = chess._kings[enemigo];
    let ataque = 0;
    for (const delta of VECINAS) {
      const s = rey + delta;
      if (s & 0x88) continue;
      if (chess.isAttacked(casilla(s), color)) ataque += 15;
    }
    if (peso[color] - peso[enemigo] > 400) {
      ataque += 12 * (7 - centro(rey));
      if (peso[color] + peso[enemigo] < 1800) ataque += 10 * (7 - distancia(chess._kings[color], rey));
    }
    return ataque;
  };
  const score = peso.w - peso.b + posicion.w - posicion.b + presion('w') - presion('b');
  return (chess.turn() === 'w' ? score : -score) + Math.min(42, mobility) - (check ? 42 : 0);
}

const prioridad = m => (m.captured ? 12 * VALOR[m.captured] - VALOR[m.piece] : 0) +
  (m.promotion ? VALOR[m.promotion] : 0) + 4 * (centro(m.to) - centro(m.from));
const limite = (n, defecto, min, max) => Number.isFinite(n) ? Math.min(max, Math.max(min, Math.floor(n))) : defecto;
const ceder = () => new Promise(resolve => setTimeout(resolve, 0));

// Resuelve con profundidad iterativa y negamax; una profundidad incompleta nunca
// sustituye a la última completa. Mate firmado en medias jugadas (+ gana el turno).
async function buscar(source, legal, opciones = {}) {
  const maxDepth = limite(opciones.maxDepth, 7, 1, 24);
  const maxNodes = limite(opciones.maxNodes, 30_000, 1, 250_000);
  const timeMs = limite(opciones.timeMs, 480, 1, 5000);
  const sliceMs = limite(opciones.sliceMs, 7, 1, 16);
  const { signal } = opciones;
  if (signal?.aborted) return null;
  const { chess, moves, push, pop } = arbol(source);
  const normales = new Map(legal.map(m => [clave(m.from, m.to, m.promotion), m]));
  const root = moves().map(m => ({ m, publicMove: normales.get(clave(casilla(m.from), casilla(m.to), m.promotion)) }));
  const ordenRaiz = e => prioridad(e.m) + (/[+#]$/.test(e.publicMove.san) ? 250 : 0);
  root.sort((a, b) => ordenRaiz(b) - ordenRaiz(a));
  const fin = performance.now() + timeMs;
  let pausa = performance.now() + sliceMs, nodes = 0;
  let best = root[0], complete = 0, bestScore = 0;
  const CORTE = Symbol('presupuesto Levy');
  await ceder();

  function* visitar(depth, ply, alpha, beta) {
    if (signal?.aborted || nodes >= maxNodes || performance.now() >= fin) throw CORTE;
    if (performance.now() >= pausa) {
      yield;
      if (signal?.aborted || performance.now() >= fin) throw CORTE;
    }
    nodes++;
    const legal = moves(), check = chess.isCheck();
    if (!legal.length) return check ? -MATE + ply : 0;
    if (motivoTablas(chess)) return 0;
    if (!depth) return evaluar(chess, check, legal.length);
    for (const m of legal.sort((a, b) => prioridad(b) - prioridad(a))) {
      const prev = push(m);
      let score;
      try { score = -(yield* visitar(depth - 1, ply + 1, -beta, -alpha)); }
      finally { pop(prev); }
      if (score >= beta) return score;
      alpha = Math.max(alpha, score);
    }
    return alpha;
  }

  function* iterar() {
    for (let depth = 1; depth <= maxDepth; depth++) {
      let alpha = -Infinity, candidate = best;
      for (const e of root) {
        const prev = push(e.m);
        let score;
        try { score = -(yield* visitar(depth - 1, 1, -Infinity, -alpha)); }
        finally { pop(prev); }
        if (score > alpha) { alpha = score; candidate = e; }
      }
      best = candidate;
      bestScore = alpha;
      complete = depth;
      if (Math.abs(bestScore) >= MATE - depth) break;
      root.splice(root.indexOf(best), 1);
      root.unshift(best);
    }
  }

  const search = iterar();
  try {
    while (!search.next().done) {
      await ceder();
      pausa = performance.now() + sliceMs;
    }
  } catch (error) {
    if (error !== CORTE) throw error;
  }
  if (signal?.aborted) return null;
  return { move: jugada(best.publicMove), depth: complete, nodes,
    mateInPlies: complete && Math.abs(bestScore) >= MATE - complete
      ? Math.sign(bestScore) * (MATE - Math.abs(bestScore)) : null };
}
