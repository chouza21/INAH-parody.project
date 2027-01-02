#!/usr/bin/env python3
"""Convierte un manifiesto de diálogos 0.7 a un banco de voces Ogg.

El manifiesto es un JSON con objetos {id,text}. Se usa el registro de voces
exportado del Drive del proyecto y la cuenta de ElevenLabs configurada en local.
No se guardan las credenciales ni se sustituye ninguna voz por otro proveedor.
"""
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from threading import Event
import argparse, base64, hashlib, json, os, re, subprocess, sys, time

from dotenv import dotenv_values
import requests

p=argparse.ArgumentParser(description=__doc__)
p.add_argument('manifest',type=Path); p.add_argument('voices',type=Path)
p.add_argument('output',type=Path)
p.add_argument('--cache',type=Path,default=Path.home()/'.cache/inah/voz07')
p.add_argument('--voz',action='append',default=[],metavar='ID=VOICE',help='Asigna o sustituye una voz del registro para este lote')
a=p.parse_args()
voices=dict(re.findall(r'^([^:\r\n]+):\s*([a-zA-Z0-9]{20})\s*$',a.voices.read_text(encoding="utf-8-sig"),re.M)); voices['isma']=voices.get('isma', voices.get('ismael'))
for asignacion in a.voz:
    if '=' not in asignacion: sys.exit('--voz espera ID=VOICE')
    speaker, voice = asignacion.split('=',1)
    if not re.fullmatch(r'[a-zA-Z0-9]{20}', voice): sys.exit('ID de voz no válido: '+speaker)
    voices[speaker]=voice
# Voz estándar del protagonista empleada en la 0.6.1/0.6.2.
voices['protagonista']='pNInz6obpgDQGcFmaJgB'
sin_asignar={'astolfo','Voz desconocida','vigia','plano'}
lineas=json.loads(a.manifest.read_text(encoding='utf-8-sig'))
pendientes={x['id'] for x in lineas if x.get('text','').strip()}-sin_asignar
faltan=pendientes-{k for k,v in voices.items() if v}
if faltan: sys.exit('Faltan voces asignadas en el registro: '+', '.join(sorted(faltan)))
rows=list(dict.fromkeys((x.get('clave') or f"{x['id']}|{x['text']}", x['id'], x['text']) for x in lineas if x['id'] in pendientes and x.get('text','').strip()))
key=dotenv_values(Path.home()/'.hermes/.env').get('ELEVENLABS_API_KEY')
if not key: sys.exit('Falta ELEVENLABS_API_KEY en el entorno privado de Hermes')
a.cache.mkdir(parents=True,exist_ok=True)
stop=Event()
model='eleven_multilingual_v2'

def gen(k):
    clave,speaker,text=k; voice=voices[speaker]
    h=hashlib.sha256(f'{voice}|{model}|es|{text}'.encode()).hexdigest()
    clip=a.cache/(h+'.ogg')
    if clip.is_file():
        data=clip.read_bytes()
        if data.startswith(b'OggS'): return data
    if stop.is_set(): return
    for retry in range(3):
        try:
            r=requests.post(f'https://api.elevenlabs.io/v1/text-to-speech/{voice}',headers={'xi-api-key':key},json={'text':text,'model_id':model,'language_code':'es'},timeout=(10,45))
        except requests.RequestException:
            if retry<2: time.sleep(2**retry); continue
            stop.set(); print('Transporte de ElevenLabs interrumpido',flush=True); return
        if r.ok and r.headers.get('Content-Type','').startswith('audio/'):
            try:
                output=subprocess.check_output(['ffmpeg','-nostdin','-v','error','-i','pipe:0','-af','loudnorm=I=-17:TP=-2:LRA=9','-ac','1','-ar','24000','-c:a','libopus','-b:a','40k','-f','ogg','pipe:1'],input=r.content)
                assert output.startswith(b'OggS') and len(output)>800
            except (subprocess.CalledProcessError,AssertionError):
                stop.set(); print(speaker,'clip no válido',flush=True); return
            temp=clip.with_suffix('.tmp'); temp.write_bytes(output); temp.replace(clip); return output
        try: code=r.json().get('detail',{}).get('status')
        except (ValueError,AttributeError): code=None
        if r.status_code==429 and code!='quota_exceeded' and retry<2:
            time.sleep(2**(retry+1)); continue
        stop.set(); print(speaker,r.status_code,code or 'sin código',flush=True); return

with ThreadPoolExecutor(max_workers=2) as pool:
    generated={}
    for i,(fila,blob) in enumerate(zip(rows,pool.map(gen,rows)),1):
        clave,speaker,text=fila
        if blob: generated[clave]=base64.b64encode(blob).decode()
        if i%20==0: print('Voicing:',i,'/',len(rows),flush=True)
print('Clips confirmados:',len(generated),'de',len(rows))
if len(generated)!=len(rows): sys.exit(2)
result='Object.assign(window.locuciones,'+json.dumps(generated,ensure_ascii=False,separators=(',',':'))+');\n'
out=a.output.with_suffix('.tmp'); out.write_text(result); out.replace(a.output)
