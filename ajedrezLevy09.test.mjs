import assert from 'node:assert/strict';
import { test } from 'node:test';
import { crearPartidaLevy09, FEN_LEVY09 } from './src/ajedrezLevy09.mjs';

test('la posición inicial conserva el ejército blanco y las quince damas de Levy', () => {
  const partida = crearPartidaLevy09();
  const { fen, board, turn, check, outcome } = partida.snapshot();
  assert.equal(fen, FEN_LEVY09);
  assert.equal(board[0][4].type, 'k');
  assert.equal(board.flat().filter(p => p?.color === 'b' && p.type === 'q').length, 15);
  assert.deepEqual(board[7].map(p => p.type), [...'rnbqkbnr']);
  assert.ok(board[6].every(p => p?.type === 'p' && p.color === 'w'));
  assert.equal(turn, 'w');
  assert.equal(check, false);
  assert.equal(outcome, null);
  assert.equal(partida.legalMoves().length, 20);
});

test('valida turnos y promociones, sin alterar la partida al rechazar una jugada', () => {
  const partida = crearPartidaLevy09('7k/P7/8/8/8/8/8/7K w - - 0 1');
  const antes = partida.snapshot();
  assert.equal(partida.play({ from: 'a7', to: 'a8' }), null);
  assert.equal(partida.play({ from: 'h8', to: 'h7' }), null);
  assert.deepEqual(partida.snapshot(), antes);
  assert.deepEqual(partida.legalMoves('a7').map(m => m.promotion).sort(), ['b', 'n', 'q', 'r']);
  assert.equal(partida.play({ from: 'a7', to: 'a8', promotion: 'n' }).promotion, 'n');
  assert.deepEqual(partida.snapshot().outcome, { result: 'draw', reason: 'insufficient-material', winner: null });
  assert.equal(partida.play({ from: 'h8', to: 'h7' }), null);
});

test('la tercera repetición cierra la partida en tablas', () => {
  const partida = crearPartidaLevy09();
  for (let i = 0; i < 2; i++) {
    for (const [from, to] of [['g1','f3'], ['a7','a6'], ['f3','g1'], ['a6','a7']]) {
      assert.ok(partida.play({ from, to }));
    }
  }
  assert.deepEqual(partida.snapshot().outcome, { result: 'draw', reason: 'threefold-repetition', winner: null });
  assert.deepEqual(partida.legalMoves(), []);
});

test('distingue ahogado, cincuenta jugadas y jaque mate', () => {
  for (const [fen, result, reason, winner] of [
    ['7k/5Q2/6K1/8/8/8/8/8 b - - 0 1', 'draw', 'stalemate', null],
    ['7k/8/5KQ1/8/8/8/8/8 w - - 100 1', 'draw', 'fifty-move-rule', null],
    ['7k/6Q1/5K2/8/8/8/8/8 b - - 100 1', 'win', 'checkmate', 'w'],
  ]) assert.deepEqual(crearPartidaLevy09(fen).snapshot().outcome, { result, reason, winner });
});

test('respeta el enroque y la captura al paso en posiciones legales', () => {
  const partida = crearPartidaLevy09('r3k2r/8/8/3pP3/8/8/8/R3K2R w KQkq d6 0 1');
  assert.ok(partida.legalMoves('e1').some(m => m.to === 'g1'));
  assert.ok(partida.legalMoves('e1').some(m => m.to === 'c1'));
  assert.equal(partida.play({ from: 'e5', to: 'd6' }).captured, 'p');
  assert.equal(partida.snapshot().board[3][3], null);
  assert.equal(partida.play({ from: 'e8', to: 'g8' }).san, 'O-O');
  assert.deepEqual(partida.snapshot().board[0][5], { square: 'f8', type: 'r', color: 'b' });
});

test('encuentra el mate forzado más corto y no inventa una prueba al cortar profundidad', async () => {
  const mate1 = crearPartidaLevy09('7k/8/5KQ1/8/8/8/8/8 w - - 0 1');
  const directa = await mate1.suggest({ maxDepth: 5, timeMs: 2000 });
  assert.equal(directa.move.san, 'Qg7#');
  assert.equal(directa.mateInPlies, 1);
  assert.equal(directa.depth, 1);

  const mate2 = crearPartidaLevy09('7k/8/5K2/4Q3/8/8/8/8 w - - 0 1');
  const corta = await mate2.suggest({ maxDepth: 2, timeMs: 2000 });
  assert.equal(corta.mateInPlies, null);
  const completa = await mate2.suggest({ maxDepth: 5, timeMs: 2000 });
  assert.equal(completa.mateInPlies, 3);
  assert.equal(completa.depth, 3);
  assert.ok(mate2.play(completa.move));
  assert.ok(mate2.legalMoves().length);
  for (const defensa of mate2.legalMoves()) {
    const rama = crearPartidaLevy09(mate2.snapshot().fen);
    assert.ok(rama.play(defensa));
    assert.equal((await rama.suggest({ maxDepth: 1, timeMs: 2000 })).mateInPlies, 1);
  }
});

test('la IA cede al bucle, respeta el presupuesto y no modifica la partida', async () => {
  const partida = crearPartidaLevy09();
  partida.play({ from: 'e2', to: 'e4' });
  const antes = partida.snapshot();
  let tick = false;
  setTimeout(() => { tick = true; }, 0);
  const value = await partida.suggest({ maxNodes: 1, maxDepth: 20, timeMs: 300 });
  assert.equal(tick, true);
  assert.equal(value.depth, 0);
  assert.equal(value.nodes, 1);
  assert.ok(partida.legalMoves().some(m => m.san === value.move.san));
  assert.deepEqual(partida.snapshot(), antes);
  const cancel = new AbortController();
  const pending = partida.suggest({ signal: cancel.signal });
  cancel.abort();
  assert.equal(await pending, null);
});

test('la IA conserva las repeticiones del historial al evaluar tablas', async () => {
  const partida = crearPartidaLevy09('k7/8/8/8/7Q/8/8/7K w - - 0 1');
  const ciclo = [['h4','g4'], ['a8','a7'], ['g4','h4'], ['a7','a8']];
  for (const [from, to] of [...ciclo, ...ciclo.slice(0, 3)]) assert.ok(partida.play({ from, to }));
  const { move } = await partida.suggest({ maxDepth: 1, timeMs: 2000 });
  assert.equal(move.san, 'Ka8');
  assert.ok(partida.play(move));
  assert.equal(partida.snapshot().outcome.reason, 'threefold-repetition');
});

test('overlay offline: foco, turnos, promoción, resultado y cierre', { skip: !process.env.LEVY09_BROWSER }, async () => {
  const { build } = await import('esbuild');
  const { chromium } = await import('playwright-core');
  const { outputFiles } = await build({ stdin: {
    contents: `import { abrirTableroLevy09 } from './src/tableroLevy09.js';
      window.abrirTableroLevy09 = abrirTableroLevy09;`,
    resolveDir: new URL('.', import.meta.url).pathname,
  }, bundle: true, write: false });
  const browser = await chromium.launch({ executablePath: process.env.LEVY09_BROWSER });
  try {
    const context = await browser.newContext({ offline: true, viewport: { width: 360, height: 640 } });
    const page = await context.newPage();
    const errores = [], peticiones = [];
    page.on('pageerror', e => errores.push(e.message));
    page.on('request', r => peticiones.push(r.url()));
    await page.setContent('<button id="open">Abrir</button>');
    await page.addScriptTag({ content: outputFiles[0].text });
    const events = () => page.evaluate(() => window.events);
    async function abrir(fen, ai) {
      await page.locator('#open').focus();
      await page.evaluate(({ fen, ai }) => {
        window.events = [];
        window.game = abrirTableroLevy09({ fen, ai, onFinish: e => events.push(['finish', e]),
          onClose: e => events.push(['close', e]) });
      }, { fen, ai });
    }
    const dialog = page.getByRole('dialog', { name: 'Ajedrez contra Levy' });
    const square = sq => page.locator(`[data-square="${sq}"]`);
    await abrir(undefined, { maxNodes: 1 });
    assert.equal(await dialog.isVisible(), true);
    assert.deepEqual(await dialog.boundingBox(), { x: 0, y: 0, width: 360, height: 640 });
    assert.equal(await dialog.locator('[data-square]').count(), 64);
    assert.equal(await square('e2').evaluate(el => el.matches(':focus')), true);
    await page.keyboard.press('Enter');
    await page.keyboard.press('ArrowUp');
    await page.keyboard.press('ArrowUp');
    assert.equal(await square('e4').evaluate(el => el.matches(':focus')), true);
    await page.keyboard.press('Enter');
    await page.waitForFunction(() => window.game.snapshot().fen.endsWith(' 2'));
    assert.match(await square('e2').getAttribute('aria-label'), /vacía/);
    assert.match(await dialog.getByRole('status').textContent(), /Levy:/);
    await page.keyboard.press('Escape');
    assert.equal(await dialog.count(), 0);
    assert.equal(await page.locator('#open').evaluate(el => el.matches(':focus')), true);
    assert.deepEqual(await events(), [['close', null]]);

    await abrir('7k/P7/8/8/8/8/8/7K w - - 0 1');
    await square('a7').click();
    await square('a8').click();
    const caballo = page.getByRole('button', { name: 'Caballo', exact: true });
    await caballo.focus();
    await page.keyboard.press('Enter');
    assert.deepEqual(await events(), [['finish', { result: 'draw', reason: 'insufficient-material', winner: null }]]);
    assert.match(await square('a8').getAttribute('aria-label'), /caballo blanco/);
    await page.getByRole('button', { name: 'Continuar' }).click();
    assert.deepEqual((await events()).map(e => e[0]), ['finish', 'close']);
    assert.equal(await dialog.count(), 0);

    await abrir('8/8/8/8/8/5kq1/8/7K b - - 0 1');
    await page.getByRole('button', { name: 'Cerrar el juego de ajedrez' }).waitFor();
    assert.deepEqual(await events(), [['finish', { result: 'loss', reason: 'checkmate', winner: 'b' }]]);
    assert.match(await dialog.getByRole('status').textContent(), /Has perdido por jaque mate/);
    await page.evaluate(() => { window.game.close(); window.game.close(); });
    assert.deepEqual((await events()).map(e => e[0]), ['finish', 'close']);
    assert.deepEqual(errores, []);
    assert.deepEqual(peticiones, []);
  } finally { await browser.close(); }
});
