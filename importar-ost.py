"""Import the project's authorized local OST files. No downloads."""
import argparse
import json
from pathlib import Path
import re
import subprocess
import tempfile
import unicodedata


def normalizar(nombre):
    nombre = unicodedata.normalize('NFKD', nombre.casefold())
    return ' '.join(re.findall(r'[a-z0-9]+', ''.join(c for c in nombre if not unicodedata.combining(c))))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('carpeta', type=Path, help='Carpeta OSTs con los audios autorizados')
    carpeta = parser.parse_args().carpeta.resolve(strict=True)
    if not carpeta.is_dir():
        parser.error('La ruta debe ser una carpeta.')
    nombres = {'dia': 'dia', 'noche': 'noche', 'final': 'final malo astolfo', 'monoco': 'monoco', 'persecucion': 'persecucion'}
    nombres.update({id: f'presentacion {id}' for id in ('astolfo','gabri','isma','juan','pablo','switchboy')})
    formatos = {'.mp3','.wav','.ogg','.opus','.flac','.m4a','.aac','.aiff','.webm','.mp4'}
    archivos = [p for p in carpeta.rglob('*') if p.is_file() and p.suffix.lower() in formatos]
    pistas = {}
    for id, nombre in nombres.items():
        candidatos = [p for p in archivos if normalizar(p.stem) == nombre]
        if id not in ('dia','noche','final','monoco','persecucion') and not candidatos:
            candidatos = [p for p in archivos if normalizar(p.stem) == id]
        if len(candidatos) != 1:
            parser.error(f'{nombre}: se necesita exactamente un audio, encontrados {len(candidatos)}.')
        pistas[id] = candidatos[0]

    media = Path(__file__).resolve().parent / 'local-media'
    with tempfile.TemporaryDirectory(prefix='.ost-', dir=media) as tmp:
        staging = Path(tmp)
        for id, origen in pistas.items():
            destino = staging / f'{id}.mp3'
            corte = ['-ss','96','-t','42'] if id == 'persecucion' else []
            subprocess.run(['ffmpeg','-nostdin','-v','error','-i',str(origen),*corte,'-map','0:a:0',
                            '-map_metadata','-1','-map_chapters','-1','-c:a','libmp3lame','-q:a','2',str(destino)], check=True)
            if not destino.stat().st_size:
                raise ValueError(f'Audio vacío: {origen.name}')
        manifest = staging / 'ost.js'
        manifest.write_text('window.temasCasa = [...new Set([...(window.temasCasa ?? []), ...' + json.dumps(list(pistas)) + '])];\n', encoding='utf-8')
        destino = media / 'musica'
        destino.mkdir(exist_ok=True)
        for id in pistas:
            file = f'{id}.mp3'
            (staging / file).replace(destino / file)
        manifest.replace(media / 'ost.js')
    print('Pistas integradas:', ', '.join(pistas))


if __name__ == '__main__':
    main()
