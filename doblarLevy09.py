#!/usr/bin/env python3
"""Sintetiza sólo a Levy en inglés, con la cuenta local del proyecto."""
import argparse
import base64
from concurrent.futures import ThreadPoolExecutor
import hashlib
import json
from pathlib import Path
import re
import subprocess
import sys
from threading import Event

from dotenv import dotenv_values
import requests

ROOT = Path(__file__).resolve().parent
VOICE = 'pwH3ANE1NzIpmEwV2lq6'
MODEL = 'eleven_multilingual_v2'
LANG = 'en'
CACHE = Path.home() / '.cache/inah/vozLevy09'
OUTPUT = ROOT / 'local-media/vozLevy09.js'
FFMPEG = ['ffmpeg', '-nostdin', '-v', 'error', '-i', 'pipe:0']


def manifest():
    js = """
    import {levyPuerta09, levyDentro09, levyAmbiente09} from './src/bancoLevy09.mjs';
    const all = [...levyPuerta09, ...Object.values(levyDentro09).flat(), ...levyAmbiente09];
    console.log(JSON.stringify(all.filter(x => x.id === 'levy').map(x => ({id:x.id, clave:x.vozId, text:x.textEn}))));
    """
    rows = json.loads(subprocess.check_output(['node', '--input-type=module', '-e', js], cwd=ROOT))
    if not rows or len(set(x['clave'] for x in rows)) != len(rows) or not all(x['text'].strip() for x in rows):
        raise SystemExit('Manifiesto de voz vacío o incoherente')
    return rows


def valid(data):
    if not data.startswith(b'OggS') or b'OpusHead' not in data[:200]:
        return False
    p = subprocess.run([*FFMPEG, '-f', 's16le', 'pipe:1'], input=data, capture_output=True)
    return p.returncode == 0 and len(p.stdout) >= 4800 and any(p.stdout)


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('--probe', action='store_true', help='valida sólo una línea real y deja el resultado en caché')
    args = p.parse_args()
    if not re.fullmatch(r'[a-zA-Z0-9]{20}', VOICE):
        raise SystemExit('ID de voz inválido')
    rows = manifest()
    key = dotenv_values(Path.home() / '.hermes/.env').get('ELEVENLABS_API_KEY')
    stop = Event()
    CACHE.mkdir(parents=True, mode=0o700, exist_ok=True)

    def generate(text):
        digest = hashlib.sha256(f'elevenlabs|{VOICE}|{MODEL}|{LANG}|opus24-mono-40kbps|{text}'.encode()).hexdigest()
        dest = CACHE / (digest + '.ogg')
        if dest.exists():
            cached = dest.read_bytes()
            if valid(cached):
                return (cached, True)
        if stop.is_set():
            return (None, False)
        if not key:
            stop.set()
            print('No hay clave local de ElevenLabs configurada.', flush=True)
            return (None, False)
        try:
            r = requests.post(f'https://api.elevenlabs.io/v1/text-to-speech/{VOICE}',
                              headers={'xi-api-key': key},
                              json={'text': text, 'model_id': MODEL, 'language_code': LANG}, timeout=(10, 55))
        except requests.RequestException:
            stop.set()
            print('Transporte de ElevenLabs interrumpido.', flush=True)
            return (None, False)
        if not r.ok or not r.headers.get('Content-Type', '').startswith('audio/'):
            try:
                code = r.json().get('detail', {}).get('status', '')
            except (ValueError, AttributeError):
                code = ''
            code = code if isinstance(code, str) and re.fullmatch('[a-zA-Z0-9_]{1,60}', code) else 'sin código'
            stop.set()
            print(f'ElevenLabs: HTTP {r.status_code} ({code}). Lote interrumpido.', flush=True)
            return (None, False)
        p = subprocess.run([*FFMPEG, '-af', 'loudnorm=I=-17:TP=-2:LRA=9', '-ac', '1', '-ar', '24000',
                            '-c:a', 'libopus', '-b:a', '40k', '-f', 'ogg', 'pipe:1'], input=r.content, capture_output=True)
        if p.returncode or not valid(p.stdout):
            stop.set()
            print('ElevenLabs devolvió un clip no válido.', flush=True)
            return (None, False)
        temp = dest.with_suffix('.tmp')
        temp.write_bytes(p.stdout)
        temp.replace(dest)
        return (p.stdout, False)

    unique = tuple(dict.fromkeys(row['text'] for row in rows))
    probe = unique[0]
    audio = {probe: generate(probe)}
    if not audio[probe][0]:
        return 2
    print('Prueba inglesa: PCM no silencioso; ' + ('caché' if audio[probe][1] else 'clip nuevo'), flush=True)
    if args.probe:
        return 0
    with ThreadPoolExecutor(max_workers=2) as pool:
        for n, (text, result) in enumerate(zip(unique[1:], pool.map(generate, unique[1:])), 2):
            audio[text] = result
            if n % 10 == 0:
                print(f'Locuciones comprobadas: {n}/{len(unique)}', flush=True)
    complete = sum(bool(clip) for clip, _ in audio.values())
    reused = sum(reused for _, reused in audio.values())
    print(f'{len(rows)} claves asignadas; {complete}/{len(unique)} clips válidos ({complete-reused} nuevos, {reused} de caché)')
    if complete != len(unique):
        return 2
    output = {row['clave']: base64.b64encode(audio[row['text']][0]).decode('ascii') for row in rows}
    tmp = OUTPUT.with_suffix('.tmp')
    tmp.write_text('// Voz inglesa sintetizada por ElevenLabs.\n'
                   'Object.assign(window.locuciones ||= {},' + json.dumps(output, separators=(',', ':')) + ');\n', encoding='utf-8')
    tmp.replace(OUTPUT)
    return 0


if __name__ == '__main__':
    sys.exit(main())
