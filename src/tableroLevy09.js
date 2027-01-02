import { crearPartidaLevy09 } from './ajedrezLevy09.mjs';

const LETRAS = 'abcdefgh';
const PIEZAS = { k: 'rey', q: 'dama', r: 'torre', b: 'alfil', n: 'caballo', p: 'peón' };
const FIGURAS = { k: '♚', q: '♛', r: '♜', b: '♝', n: '♞', p: '♟' };
const FEMENINAS = new Set(['q', 'r']);
const PROMOCIONES = { q: 'Dama', r: 'Torre', b: 'Alfil', n: 'Caballo' };
const MOTIVO = { 'stalemate': 'Rey ahogado', 'insufficient-material': 'Material insuficiente',
  'threefold-repetition': 'Triple repetición', 'fifty-move-rule': 'Regla de las cincuenta jugadas' };
const CSS = `
  :host { --levy-fondo: #15100e; --levy-texto: #fff3da; --levy-acento: #f9d189;
    --levy-clara: #ddbd92; --levy-oscura: #94664f; --levy-tamano: min(58dvh, 58vw, 38rem); }
  *, *::before, *::after { box-sizing: border-box; }
  [hidden] { display: none !important; }
  dialog { position: fixed; inset: 0; border: 0; margin: 0; padding: 0; width: 100%; height: 100%;
    max-width: none; max-height: none; background: var(--levy-fondo); color: var(--levy-texto);
    font: 1rem/1.45 Georgia, serif; overflow: auto; overscroll-behavior: contain; }
  .mesa { min-height: 100%; margin: auto; padding: clamp(.85rem, 3vw, 2rem); max-width: 62rem;
    display: grid; grid-template-columns: minmax(0, var(--levy-tamano)) minmax(13rem, 1fr);
    grid-template-areas: 'tablero cabecera' 'tablero controles'; column-gap: clamp(1.25rem, 4vw, 3rem);
    align-content: center; grid-template-rows: auto auto; }
  header { grid-area: cabecera; align-self: end; border-bottom: 1px solid #81684c; }
  .controles { grid-area: controles; padding-top: .65rem; }
  h2 { font-size: clamp(1.45rem, 4vw, 2.45rem); line-height: 1.08; margin: 0 0 .45rem; }
  p { margin: .35rem 0 .75rem; }
  .estado { color: var(--levy-acento); font-weight: bold; }
  .guia { color: #dfcdb1; }
  .tablero { grid-area: tablero; width: 100%; max-width: var(--levy-tamano); align-self: center;
    aspect-ratio: 1; display: grid; grid-template-rows: repeat(8, minmax(0, 1fr));
    border: 2px solid #ab855d; box-shadow: 0 0 0 2px #332319; }
  .fila { display: grid; grid-template-columns: repeat(8, minmax(0, 1fr)); }
  .celda { min-width: 0; min-height: 0; }
  button { font: inherit; color: inherit; cursor: pointer; }
  button:focus-visible { outline: 3px solid #fff; outline-offset: -4px; }
  .casilla { width: 100%; height: 100%; border: 0; border-radius: 0; padding: 0; position: relative;
    display: grid; place-items: center; background: var(--levy-clara); color: #1d100b;
    touch-action: manipulation; }
  .casilla.oscura { background: var(--levy-oscura); }
  .casilla[aria-pressed='true'] { box-shadow: inset 0 0 0 4px #f7de66, inset 0 0 0 6px #442a13; }
  .casilla.ultima { background: #d3a75c; }
  .casilla.jaque { background: #ab3832; }
  .casilla:focus-visible { outline: 3px dashed #fff; outline-offset: -5px; }
  .casilla:focus-visible::after { content: ''; position: absolute; inset: 3px; border: 1px solid #2c160c;
    pointer-events: none; }
  .figura { font: normal calc(var(--levy-tamano) * .098)/1 'DejaVu Sans', 'Segoe UI Symbol', sans-serif;
    z-index: 1; text-shadow: 0 1px 1px #eac89e; }
  .blanca { color: #fff7df; -webkit-text-stroke: 1px #281911; text-shadow: 0 1px 2px #281911; }
  .destino::before { content: ''; position: absolute; width: 23%; aspect-ratio: 1; border-radius: 50%;
    background: #492d1e; outline: 1px solid #ffe4ad; }
  .destino.ocupada::before { width: 86%; background: none; border: 3px solid #492d1e; }
  .coordenada { position: absolute; font: bold .68rem/1 monospace; color: #22130c;
    text-shadow: 0 0 2px #ffe4ad; pointer-events: none; }
  .rango { left: 3px; top: 3px; }
  .archivo { right: 3px; bottom: 3px; }
  .accion { background: #39291f; border: 1px solid #a7835d; min-height: 2.75rem; padding: .35rem .7rem; }
  .accion:hover { background: #544031; }
  .opciones { display: flex; flex-wrap: wrap; gap: .35rem; margin-bottom: .75rem; }
  @media (max-width: 44rem) {
    :host { --levy-tamano: min(calc(100vw - 1.7rem), 60dvh, 28rem); }
    .mesa { max-width: calc(var(--levy-tamano) + 1.7rem); padding-inline: .85rem;
      grid-template-columns: minmax(0, 1fr); grid-template-areas: 'cabecera' 'tablero' 'controles'; }
    header { border: 0; }
    .estado { min-height: 1.45em; }
  }
`;

/**
 * Abre un modal autónomo. `ai` acepta las opciones de partida.suggest().
 * onFinish(outcome) se llama una vez al terminar, con el tablero aún montado.
 * onClose(outcome | null) se llama tras retirar el modal, incluso con close().
 * result es 'win', 'loss' o 'draw' desde la perspectiva de las blancas.
 */
export function abrirTableroLevy09({ mount = document.body, fen, ai, onFinish, onClose } = {}) {
  const partida = crearPartidaLevy09(fen);
  const doc = mount.ownerDocument;
  const origen = doc.activeElement;
  const host = doc.createElement('div');
  host.className = 'levy09-overlay';
  const shadow = host.attachShadow({ mode: 'open' });
  const style = doc.createElement('style');
  style.textContent = CSS;
  const dialog = doc.createElement('dialog');
  dialog.setAttribute('aria-labelledby', 'levy09-titulo');
  dialog.innerHTML = `
    <main class="mesa">
      <header>
        <h2 id="levy09-titulo">Ajedrez contra Levy</h2>
        <p class="estado" role="status" aria-atomic="true"></p>
      </header>
      <div class="tablero" role="grid" aria-label="Tablero de ajedrez" aria-describedby="levy09-guia"></div>
      <div class="controles">
        <div class="promocion" hidden>
          <p>¿En qué pieza se convierte tu peón?</p>
          <div class="opciones" role="group" aria-label="Promoción del peón"></div>
        </div>
        <p class="guia" id="levy09-guia">Juegas con blancas. Usa las flechas para recorrer el tablero y Enter o Espacio para seleccionar y mover.</p>
        <button type="button" class="accion salir">Salir</button>
      </div>
    </main>`;
  const board = dialog.querySelector('.tablero');
  const status = dialog.querySelector('.estado');
  const promotion = dialog.querySelector('.promocion');
  const options = dialog.querySelector('.opciones');
  const exit = dialog.querySelector('.salir');
  const squares = new Map(), ctrl = new AbortController();
  let focused = 'e2', selected = null, pending = null, last = null, thinking = false;
  let closed = false, delivered = false;

  function close() {
    if (closed) return;
    closed = true;
    ctrl.abort();
    dialog.close();
    host.remove();
    if (origen?.isConnected) origen.focus?.({ preventScroll: true });
    onClose?.(partida.snapshot().outcome);
  }

  function focusSquare(sq, focus = true) {
    squares.get(focused).button.tabIndex = -1;
    focused = sq;
    const { button } = squares.get(sq);
    button.tabIndex = 0;
    if (focus) button.focus({ preventScroll: true });
  }

  function render() {
    const { board, turn, check, outcome } = partida.snapshot();
    const targets = new Set(selected ? partida.legalMoves(selected).map(m => m.to) : []);
    for (const [sq, { button, figure, fila, col }] of squares) {
      const p = board[fila][col];
      const color = p?.color === 'w' ? 'blanc' : 'negr';
      const nombre = p ? `${PIEZAS[p.type]} ${color}${FEMENINAS.has(p.type) ? 'a' : 'o'}` : 'vacía';
      const jaque = check && p?.type === 'k' && p.color === turn;
      const destino = targets.has(sq);
      figure.textContent = p ? FIGURAS[p.type] : '';
      figure.classList.toggle('blanca', p?.color === 'w');
      button.classList.toggle('ocupada', !!p);
      button.classList.toggle('destino', destino);
      button.classList.toggle('ultima', sq === last?.from || sq === last?.to);
      button.classList.toggle('jaque', jaque);
      button.setAttribute('aria-label', `${sq}, ${nombre}${jaque ? ', en jaque' : ''}${destino ? ', destino legal' : ''}`);
      button.setAttribute('aria-pressed', String(sq === selected));
    }
    const msg = outcome
      ? { win: 'Jaque mate. Has ganado.', loss: 'Has perdido por jaque mate.', draw: `Tablas. ${MOTIVO[outcome.reason]}.` }[outcome.result]
      : thinking ? 'Levy está pensando…' : check ? 'Tu turno. Estás en jaque.' : 'Tu turno.';
    const texto = last ? `${last.color === 'b' ? 'Levy' : 'Blancas'}: ${last.from} → ${last.to}. ${msg}` : msg;
    if (status.textContent !== texto) status.textContent = texto;
    exit.textContent = outcome ? (outcome.result === 'loss' ? 'Cerrar el juego de ajedrez' : 'Continuar') : 'Salir';
    return outcome;
  }

  function concluir(outcome) {
    if (closed || delivered || !outcome) return;
    delivered = true;
    exit.focus();
    onFinish?.(outcome);
  }

  async function turnoLevy() {
    if (closed || thinking) return;
    const { outcome, turn } = partida.snapshot();
    if (outcome || turn !== 'b') return;
    thinking = true;
    render();
    let sugerencia;
    try { sugerencia = await partida.suggest({ ...ai, signal: ctrl.signal }); }
    catch { /* La partida puede continuar con una jugada legal si falla la búsqueda. */ }
    if (closed) return;
    last = partida.play(sugerencia?.move) ?? partida.play(partida.legalMoves()[0]);
    thinking = false;
    concluir(render());
  }

  function limpiarPromocion() {
    pending = null;
    promotion.hidden = true;
    options.replaceChildren();
  }

  function jugar(move) {
    limpiarPromocion();
    const done = partida.play(move);
    if (!done) return;
    last = done;
    selected = null;
    focusSquare(done.to);
    const outcome = partida.snapshot().outcome;
    if (outcome) concluir(render());
    else void turnoLevy();
  }

  function activar(sq) {
    const { outcome, turn } = partida.snapshot();
    if (closed || outcome || turn !== 'w' || thinking || pending) return;
    const moves = selected ? partida.legalMoves(selected).filter(m => m.to === sq) : [];
    if (moves.length > 1) {
      pending = sq;
      for (const m of moves) {
        const button = doc.createElement('button');
        button.type = 'button';
        button.className = 'accion';
        button.textContent = PROMOCIONES[m.promotion];
        button.addEventListener('click', () => jugar(m));
        options.append(button);
      }
      promotion.hidden = false;
      options.firstElementChild.focus();
      return;
    }
    if (moves.length) { jugar(moves[0]); return; }
    selected = selected !== sq && partida.legalMoves(sq).length ? sq : null;
    render();
  }

  for (let fila = 0; fila < 8; fila++) {
    const row = doc.createElement('div');
    row.className = 'fila';
    row.setAttribute('role', 'row');
    board.append(row);
    for (let col = 0; col < 8; col++) {
      const sq = LETRAS[col] + (8 - fila);
      const cell = doc.createElement('div');
      cell.className = 'celda';
      cell.setAttribute('role', 'gridcell');
      const button = doc.createElement('button');
      button.type = 'button';
      button.className = (fila + col) % 2 ? 'casilla oscura' : 'casilla';
      button.dataset.square = sq;
      button.tabIndex = -1;
      const figure = doc.createElement('span');
      figure.className = 'figura';
      figure.setAttribute('aria-hidden', 'true');
      button.append(figure);
      function coordenada(clase, value) {
        const label = doc.createElement('span');
        label.className = `coordenada ${clase}`;
        label.setAttribute('aria-hidden', 'true');
        label.textContent = value;
        button.append(label);
      }
      if (!col) coordenada('rango', 8 - fila);
      if (fila === 7) coordenada('archivo', LETRAS[col]);
      cell.append(button);
      row.append(cell);
      squares.set(sq, { button, figure, fila, col });
      button.addEventListener('focus', () => focusSquare(sq, false));
      button.addEventListener('click', () => activar(sq));
    }
  }

  function escape() {
    if (pending) {
      const sq = pending;
      limpiarPromocion();
      focusSquare(sq);
    } else if (selected) {
      selected = null;
      render();
    } else close();
  }

  dialog.addEventListener('keydown', event => {
    event.stopPropagation();
    if (event.key === 'Escape') {
      event.preventDefault();
      if (!event.repeat) escape();
      return;
    }
    const dir = { ArrowLeft: [0,-1], ArrowRight: [0,1], ArrowUp: [-1,0], ArrowDown: [1,0] }[event.key];
    const sq = event.target.dataset?.square;
    if (sq && dir && Array.isArray(dir)) {
      event.preventDefault();
      const { fila, col } = squares.get(sq);
      const nuevaFila = fila + dir[0], nuevaCol = col + dir[1];
      if (nuevaFila >= 0 && nuevaFila < 8 && nuevaCol >= 0 && nuevaCol < 8) focusSquare(LETRAS[nuevaCol] + (8 - nuevaFila));
    } else if (event.repeat && (event.key === 'Enter' || event.key === ' ')) event.preventDefault();
  });
  dialog.addEventListener('keyup', event => event.stopPropagation());
  dialog.addEventListener('cancel', event => { event.preventDefault(); escape(); });
  dialog.addEventListener('close', close);
  exit.addEventListener('click', close);

  const outcome = render();
  focusSquare(focused, false);
  squares.get(focused).button.autofocus = true;
  shadow.append(style, dialog);
  mount.append(host);
  dialog.showModal();
  focusSquare(focused);
  queueMicrotask(() => { if (outcome) concluir(outcome); else void turnoLevy(); });
  return { element: host, close, snapshot: partida.snapshot };
}
