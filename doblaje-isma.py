import base64
import hashlib
import json
import subprocess
import sys
import time
from concurrent.futures import ThreadPoolExecutor
from threading import Event, local

from pathlib import Path
from dotenv import dotenv_values
import requests

VOICE = 'Aco2zHt3sz52xlzIZYPt'
MODEL = 'eleven_multilingual_v2'
dst = Path(__file__).resolve().parent / 'local-media/voces.js'
pending = dst.with_name('voces-provisionales.json')
cache = dst.parent / f'dub-isma-{VOICE}-{MODEL}-es'
cache.mkdir(exist_ok=True)
key = dotenv_values(Path.home() / '.hermes/.env').get('ELEVENLABS_API_KEY')
if not key:
    raise SystemExit('No está configurada la clave local de ElevenLabs')
stop = Event()
tls = local()

def tts(k):
    p = cache / (hashlib.sha256(k.encode()).hexdigest() + '.ogg')
    if p.exists():
        return p
    if not hasattr(tls, 'session'):
        tls.session = requests.Session()
        tls.session.headers['xi-api-key'] = key
    for attempt in range(3):
        if stop.is_set():
            return None
        try:
            r = tls.session.post(f'https://api.elevenlabs.io/v1/text-to-speech/{VOICE}',
                json={'text': k.split('|', 1)[1], 'model_id': MODEL, 'language_code': 'es'},
                timeout=(10, 40), allow_redirects=False)
        except requests.RequestException as error:
            status, code = type(error).__name__, 503
        else:
            code = r.status_code
            if r.ok and r.headers.get('Content-Type', '').startswith('audio/'):
                clip = subprocess.check_output(['ffmpeg', '-nostdin', '-v', 'error', '-i', 'pipe:0',
                    '-map','0:a:0','-af','highpass=f=70,loudnorm=I=-17:TP=-2:LRA=9', '-ac','1','-ar','24000',
                    '-c:a','libopus','-b:a','44k','-f','ogg','pipe:1'], input=r.content)
                if len(clip) < 800 or not clip.startswith(b'OggS'):
                    raise RuntimeError('ElevenLabs no devolvió un clip utilizable')
                part = p.with_suffix('.part')
                part.write_bytes(clip)
                part.replace(p)
                return p
            try:
                detail = r.json().get('detail', {})
                status = detail.get('status', 'sin código de error') if isinstance(detail, dict) else 'sin código de error'
            except ValueError:
                status = 'respuesta sin audio'
        if attempt == 2 or code not in (429, 500, 502, 503, 504) or 'quota' in status:
            stop.set()
            print('ElevenLabs:', code, status, flush=True)
            return None
        time.sleep(2**(attempt+1))
    return None

def main():
    start_bytes = dst.read_bytes()
    bank = json.loads(start_bytes.decode('utf-8').split('=', 1)[1].strip().rstrip(';'))
    provisional = json.loads(pending.read_text(encoding='utf-8'))
    rows_to_record = [r for r in provisional if r['id'] == 'isma']
    if not rows_to_record:
        print('No hay frases pendientes de Isma')
        return 0
    assert all(r['voice'] == VOICE for r in rows_to_record), 'El ID de Isma no coincide'
    todo = sorted({'isma|'+r['text'] for r in rows_to_record})
    if '--audit-cache' in sys.argv:
        cached = [cache / (hashlib.sha256(k.encode()).hexdigest() + '.ogg') for k in todo]
        present = [p for p in cached if p.is_file()]
        for p in present:
            subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-i', str(p), '-f', 'null', '-'], check=True)
        print(f'{len(present)} clips válidos en caché; {len(todo)-len(present)} pendientes en ElevenLabs')
        return 0
    greeting = 'isma|¿Qué tal, rey?'
    smoke = greeting if greeting in todo else todo[0]
    print(f'{len(todo)} frases, {sum(len(k[5:]) for k in todo)} caracteres', flush=True)
    if not tts(smoke):
        return 2
    print('Voz de Isma accesible; primera frase válida', flush=True)
    if '--smoke' in sys.argv:
        return 0
    rows = {}
    with ThreadPoolExecutor(max_workers=2) as pool:
        for k, p in zip(todo, pool.map(tts, todo)):
            if p:
                rows[k] = p
            if len(rows) and len(rows) % 30 == 0 and p:
                print(f'{len(rows)}/{len(todo)}', flush=True)
    if len(rows) != len(todo):
        print(f'Quedan {len(todo) - len(rows)} frases; banco sin cambios', flush=True)
        return 2
    manifest_path = dst.with_name('voces-isma.json')
    if manifest_path.exists():
        manifest = json.loads(manifest_path.read_text(encoding='utf-8'))
        assert (manifest['voice'], manifest['model'], manifest['language']) == (VOICE, MODEL, 'es')
    else:
        manifest = {'voice': VOICE, 'model': MODEL, 'language': 'es', 'clips': {}}
    clips = manifest['clips']
    assert isinstance(clips, dict), 'Formato de hashes de Isma incorrecto'
    for k, p in rows.items():
        clip = p.read_bytes()
        pcm = subprocess.check_output(['ffmpeg','-nostdin','-v','error','-i','pipe:0','-f','s16le','pipe:1'], input=clip)
        if len(pcm) < 4800 or max(memoryview(pcm).cast('h')) < 128:
            raise RuntimeError(f'Clip vacío/silencioso: {k}')
        bank[k] = base64.b64encode(clip).decode('ascii')
        clips[k] = hashlib.sha256(clip).hexdigest()
    assert dst.read_bytes() == start_bytes, 'El banco cambió durante el doblaje'
    assert json.loads(pending.read_text(encoding='utf-8')) == provisional, 'Cambió la lista de pendientes'
    files = [(dst, 'window.locuciones='+json.dumps(bank, ensure_ascii=False)+';\n'),
             (manifest_path, json.dumps(manifest, ensure_ascii=False, indent=2)+'\n'),
             (pending, json.dumps([r for r in provisional if r['id'] != 'isma'], ensure_ascii=False, indent=2)+'\n')]
    for path, data in files:
        part = path.with_suffix(path.suffix+'.tmp')
        part.write_text(data, encoding='utf-8')
        part.replace(path)
    print(f'{len(rows)} locuciones de Isma comprobadas e integradas', flush=True)
    return 0

if __name__ == '__main__':
    sys.exit(main())
