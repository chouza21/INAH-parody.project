import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { test } from 'node:test';
import { build } from 'esbuild';
import { chromium } from 'playwright-core';

// Vista aislada: no importa main, no abre el juego y no usa assets de campaña.
test('la pérdida de ajedrez ocupa el viewport y espera el ended real en Chromium', async () => {
  const clip = execFileSync('ffmpeg', ['-v', 'error', '-f', 'lavfi', '-i', 'testsrc2=s=160x90:r=25', '-t', '2.2', '-an', '-c:v', 'libvpx-vp9', '-f', 'webm', 'pipe:1']);
  const { outputFiles } = await build({ stdin: { contents: `
    import { levyVista09 } from './src/levyVista09.js';
    window.levyMedia09 = { edit: ${JSON.stringify(`data:video/webm;base64,${clip.toString('base64')}`)} };
    window.gameKeys = 0;
    window.onkeydown = () => ++window.gameKeys;
    window.vista = levyVista09({ notice: (s) => window.aviso = s });
    document.querySelector('#perder').onclick = () => vista.edit((status) => window.resultado = status);
  `, resolveDir: new URL('.', import.meta.url).pathname }, bundle: true, write: false });
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM || '/usr/bin/chromium', args: ['--no-sandbox'] });
  try {
    const page = await browser.newPage({ offline: true, viewport: { width: 731, height: 439 } });
    await page.setContent('<button id="perder">Perder partida</button>');
    await page.addScriptTag({ content: outputFiles[0].text });
    await page.getByRole('button', { name: 'Perder partida' }).click();
    await page.waitForFunction(() => document.querySelector('video')?.currentTime > .1);
    const panel = page.locator('#levy-edit09'), video = panel.locator('video');
    assert.deepEqual(await panel.boundingBox(), { x: 0, y: 0, width: 731, height: 439 });
    assert.ok(await video.evaluate((v) => !v.controls && !v.paused && !v.error));
    await video.evaluate((v) => { v.currentTime = v.duration - .01; });
    await page.waitForFunction(() => {
      const v = document.querySelector('video');
      return v && !v.seeking && v.currentTime < 1.6;
    });
    await page.keyboard.press('Escape');
    await page.keyboard.press('Space');
    assert.deepEqual(await page.evaluate(() => [vista.bloquea(), gameKeys, window.resultado ?? null]), [true, 0, null]);
    await page.waitForFunction(() => window.resultado === 'ended');
    assert.ok(await panel.count() === 0);
    assert.equal(await page.evaluate(() => vista.bloquea()), false);
    await page.evaluate(() => {
      window.resultado = null;
      window.levyMedia09.edit = 'data:video/webm,invalid';
    });
    await page.getByRole('button', { name: 'Perder partida' }).click();
    await page.waitForFunction(() => window.resultado === 'fallback');
    assert.equal(await page.evaluate(() => vista.bloquea()), false);
  } finally { await browser.close(); }
});
