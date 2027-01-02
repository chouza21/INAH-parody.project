import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import vm from 'node:vm';

const sequence = ['viego1', 'viego1B', 'viego2', 'viego3', 'viego4', 'viego4B', 'viego5', 'isolde08', 'maximSinKatana08', 'switchSinCascos08'];
const url = new URL('../local-media/sprites08.js', import.meta.url);

test('registra la secuencia exacta de Viego e Isolde sin sustituir el banco previo', async () => {
  const previous = { switchboy: 'existente', maxim: 'existente', cascosCompleto07: 'existente' };
  const recortes = {...previous};
  vm.runInNewContext(await readFile(url, 'utf8'), {window: {recortes}});
  assert.deepEqual(Object.keys(recortes).slice(3), sequence);
  assert.equal(Object.keys(recortes).some(k => k.toLowerCase() === 'viego6'), false);
  for (const [k,v] of Object.entries(previous)) assert.equal(recortes[k], v);
  for (const [key, uri] of Object.entries(recortes).slice(3)) {
    assert.match(uri, /^data:image\/webp;base64,[A-Za-z0-9+/]+={0,2}$/, key);
    const bytes = Buffer.from(uri.split(',')[1], 'base64');
    assert.equal(bytes.toString('ascii', 0, 4), 'RIFF', key);
    assert.equal(bytes.toString('ascii', 8, 12), 'WEBP', key);
    assert.equal(bytes.readUInt32LE(4) + 8, bytes.length, key);
    let offset = 12;
    while (offset < bytes.length) {
      const fourcc = bytes.toString('ascii', offset, offset + 4);
      assert.ok(['VP8X', 'ALPH', 'VP8 ', 'VP8L'].includes(fourcc), `${key}: ${fourcc}`);
      const size = bytes.readUInt32LE(offset + 4);
      offset += 8 + size + (size % 2);
    }
    assert.equal(offset, bytes.length, key);
  }
});

test('Brave decodifica y pinta los diez WebP sin red', { skip: !process.env.CHROMIUM }, async () => {
  const { chromium } = await import('playwright-core');
  const { fileURLToPath } = await import('node:url');
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM, args: ['--no-sandbox'] });
  try {
    const context = await browser.newContext({ offline: true });
    const page = await context.newPage();
    const requests = [], errors = [];
    page.on('request', request => { if (/^https?:/.test(request.url())) requests.push(request.url()); });
    page.on('pageerror', error => errors.push(error.message));
    await page.addScriptTag({path: fileURLToPath(url)});
    const drawn = await page.evaluate(async () => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d', {willReadFrequently: true});
      const rendered = [];
      for (const [key, src] of Object.entries(window.recortes)) {
        const image = new Image();
        image.src = src;
        await image.decode();
        canvas.width = image.naturalWidth;
        canvas.height = image.naturalHeight;
        ctx.drawImage(image, 0, 0);
        const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
        let clear = false, opaque = false;
        for (let i = 3; i < data.length && !(clear && opaque); i += 4) {
          clear ||= data[i] === 0;
          opaque ||= data[i] === 255;
        }
        if (clear && opaque && canvas.width >= 180 && canvas.height >= 180) rendered.push(key);
      }
      return rendered;
    });
    assert.deepEqual(drawn, sequence);
    assert.deepEqual(requests, []);
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
  }
});
