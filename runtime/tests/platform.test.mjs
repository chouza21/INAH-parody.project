import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { CanvasTexture } from 'three';
import { setupPlatform, NativeRenderer } from '../platform.mjs';

const html = `<style>#hide { content: '<div id="notMarkup">'; }</style>
<section id="panel" class="one  two" hidden style="opacity: 0; top: 56%">
  <div id="options"></div><img id="portrait" alt="Mirilla" />
  <div id="line">Status</div>
  <div id="revolver061"><span></span><progress max="1" value="0" hidden></progress></div>
  <input type='range' value='18'><br><input type='checkbox'>
</section>`;

function fixture(t, options = {}) {
  const saveDirectory = mkdtempSync(join(tmpdir(), 'lacasa-platform-'));
  const platform = setupPlatform({ html, saveDirectory, ...options });
  t.after(() => { platform.close(); rmSync(saveDirectory, { recursive: true, force: true }); });
  return platform;
}

test('original markup is normalized and dynamic DOM is projected in order', t => {
  const p = fixture(t);
  const panel = document.getElementById('panel');
  const options = document.getElementById('options');
  const extra = document.createElement('div');
  extra.id = 'avisoCharla';
  options.before(extra);
  extra.textContent = 'Aviso';
  const first = document.createElement('div');
  const label = document.createElement('b');
  label.textContent = 'Elegir';
  first.append('1　', label);
  first.classList.add('importante', 'sel');
  options.replaceChildren(first);
  panel.classList.toggle('one', false);
  panel.style.opacity = 0.4;
  panel.querySelector('input[type="range"]').value = 33;
  const revolver = document.getElementById('revolver061');
  revolver.querySelector('span').textContent = '2 / 6';
  revolver.querySelector('progress').value = 0.25;
  revolver.querySelector('progress').hidden = false;
  const { nodes } = p.readUI();
  assert.equal(document.getElementById('notMarkup'), null);
  assert.equal(panel.querySelector('input[type="range"]').value, '33');
  assert.deepEqual(nodes.panel.classes, ['two']);
  assert.deepEqual(nodes.panel.style, { opacity: '0.4', top: '56%' });
  assert.equal(nodes.panel.hidden, true);
  assert.equal(nodes.avisoCharla.text, 'Aviso');
  assert.deepEqual(nodes.options.items, [{ text: '1　Elegir', classes: ['importante', 'sel'] }]);
  assert.equal(nodes.revolver061.text, '2 / 6');
  assert.equal(nodes.revolver061.progress, 0.25);
  assert.equal(nodes.revolver061.progressHidden, false);
});

test('native canvases remain readable through Three textures and images', async t => {
  fixture(t);
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 8;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#e03124';
  ctx.fillRect(0, 0, 8, 8);
  const tex = new CanvasTexture(canvas);
  assert.equal(tex.image, canvas);
  assert.equal(tex.image.toBuffer('image/png').subarray(1, 4).toString(), 'PNG');
  const image = new Image();
  image.src = canvas.toDataURL();
  await image.decode();
  ctx.drawImage(image, 0, 0, 8, 8);
  assert.deepEqual([image.width, image.height], [8, 8]);
  assert.deepEqual([...ctx.getImageData(4, 4, 1, 1).data], [224, 49, 36, 255]);
});

test('dialogue PageDown-style scrolling publishes a virtual line offset', t => {
  const p = fixture(t);
  const line = document.getElementById('line');
  line.scrollTop += line.clientHeight * 0.8;
  assert.ok(p.readUI().nodes.line.scrollTop > 0);
  line.scrollTop -= line.clientHeight * 1.6;
  assert.equal(p.readUI().nodes.line.scrollTop, 0);
});

test('the original renderer class enables and clears the native dizziness shader flag', t => {
  const p = fixture(t);
  const renderer = new NativeRenderer();
  renderer.render({}, {});
  renderer.domElement.classList.add('mareo063');
  assert.equal(p.readUI().effects.dizzy, true);
  renderer.domElement.classList.remove('mareo063');
  assert.equal(p.readUI().effects.dizzy, false);
});

test('frame clock, renderer output and pointer lock follow platform events', async t => {
  const renders = [];
  const p = fixture(t, { captureView: (scene, camera, renderer) => {
    renders.push([scene, camera, renderer]);
    return { meshes: [], geometries: { [scene]: {} } };
  } });
  const renderer = new NativeRenderer();
  renderer.setSize(800, 450);
  assert.deepEqual([renderer.domElement.width, renderer.domElement.height], [800, 450]);
  let changes = 0;
  document.onpointerlockchange = () => ++changes;
  window.onblur = () => document.exitPointerLock();
  await renderer.domElement.requestPointerLock();
  assert.equal(p.readUI().locked, true);
  p.input({ kind: 'focus_lost' });
  assert.equal(p.readUI().locked, false);
  assert.equal(changes, 2);
  requestAnimationFrame(now => {
    assert.equal(now, 50);
    assert.equal(performance.now(), 50);
    renderer.render('one', 'camera1');
    renderer.render('two', 'camera2');
    requestAnimationFrame(next => assert.equal(next, 60));
  });
  p.advance(0.05, 801, 451);
  assert.deepEqual([innerWidth, innerHeight], [801, 451]);
  assert.deepEqual(renders, [['one', 'camera1', renderer], ['two', 'camera2', renderer]]);
  assert.deepEqual(Object.keys(p.takeView().geometries), ['one', 'two']);
  p.advance(0.01);
  assert.equal(p.takeView(), null);
});

test('storage is persisted and reload is delegated rather than mutating the document', t => {
  const p = fixture(t);
  localStorage.setItem('test', 12);
  location.reload();
  assert.equal(p.reloadRequested, true);
  p.close();
  const next = setupPlatform({ html, saveDirectory: p.saveDirectory });
  t.after(() => next.close());
  assert.equal(localStorage.getItem('test'), '12');
  assert.equal(next.reloadRequested, false);
  localStorage.removeItem('test');
  assert.equal(localStorage.getItem('test'), null);
});
