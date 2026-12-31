"""Ejecutar tras npm run build. Exporta una copia autónoma y un ZIP con fuentes."""
from pathlib import Path
import base64,json,re,subprocess,zipfile
root=Path(__file__).resolve().parent
out=root.parent/'dist'
out.mkdir(exist_ok=True)
page=(root/'index.html').read_text('utf8')
titulo=re.search(r'<title>La casa · (\d+\.\d+\.\d+)</title>',page)
if not titulo:
    raise ValueError('Falta la versión de La Casa en index.html')
version=titulo[1]
musica=root/'local-media/musica'
pistas={p.stem:'data:audio/mpeg;base64,'+base64.b64encode(p.read_bytes()).decode('ascii')
        for p in musica.glob('*.mp3')}
def insertar(m):
    src=(root/m[1]).read_text('utf8')
    if m[1]=='local-media/ost.js':
        src+='\nwindow.audioOST = '+json.dumps(pistas)+';'
    return '<script>'+re.sub('</script',lambda _:r'<\/script',src,flags=re.I)+'</script>'
page=re.sub(r'<script src="([^"]+)"></script>',insertar,page)
assert '<script src=' not in page
(out/f'La Casa {version}.html').write_text(page,'utf8')
archive=out/f'LaCasa-{version}.zip'
archivos=subprocess.check_output(['git','ls-files','-z','--cached'],cwd=root).decode().split('\0')
with zipfile.ZipFile(archive,'w',zipfile.ZIP_DEFLATED) as z:
    for archivo in sorted(set(filter(None,archivos))):
        f=root/archivo
        if f.is_file(): z.write(f,f'LaCasa-{version}/{archivo}')
with zipfile.ZipFile(archive) as z:
    assert z.testzip() is None
    print('ZIP:',len(z.namelist()),'archivos, CRC correcto',archive.stat().st_size)
    print('HTML:',len(page),'caracteres')