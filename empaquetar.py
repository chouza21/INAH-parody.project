"""Ejecutar tras npm run build. Exporta una copia autónoma y un ZIP con fuentes."""
from pathlib import Path
import base64,json,re,subprocess,zipfile
root=Path(__file__).resolve().parent
out=root.parent/'dist'
out.mkdir(exist_ok=True)
archivos=set(subprocess.check_output(['git','ls-files','--cached','-z'],cwd=root).decode().split('\0'))
archivos.discard('')
def sin_enlaces(nombre):
    ruta=root
    for parte in Path(nombre).parts:
        ruta=ruta/parte
        if ruta.is_symlink():
            raise ValueError(f'Enlace simbólico no permitido: {ruta}')
    return ruta

def entrada(nombre):
    if nombre not in archivos:
        raise ValueError(f'Archivo no registrado en Git: {nombre}')
    ruta=sin_enlaces(nombre)
    if not ruta.is_file():
        raise ValueError(f'Falta el archivo: {nombre}')
    return ruta

for archivo in archivos:
    entrada(archivo)
page=entrada('index.html').read_text('utf8')
titulo=re.search(r'<title>La casa · ([0-9]+\.[0-9]+(?:\.[0-9]+)?(?:-alpha\.[0-9]+)?)</title>',page)
if not titulo:
    raise ValueError('Falta la versión de La Casa en index.html')
version=titulo[1]
musica=sin_enlaces('local-media/musica')
# Mantener el orden del directorio al serializar la banda sonora.
mp3=[entrada(p.relative_to(root).as_posix()) for p in musica.glob('*.mp3')]
pistas={p.stem:'data:audio/mpeg;base64,'+base64.b64encode(p.read_bytes()).decode('ascii')
        for p in mp3}
def insertar(m):
    src=entrada(m[1]).read_text('utf8')
    if m[1]=='local-media/ost.js':
        src+='\nwindow.audioOST = '+json.dumps(pistas)+';'
    return '<script>'+re.sub('</script',lambda _:r'<\/script',src,flags=re.I)+'</script>'
page=re.sub(r'<link rel="stylesheet" href="([^"]+)">',
            lambda m:'<style>'+entrada(m[1]).read_text('utf8')+'</style>',page)
page=re.sub(r'<script src="([^"]+)"></script>',insertar,page)
assert '<script src=' not in page
(out/f'La Casa {version}.html').write_text(page,'utf8')
archive=out/f'LaCasa-{version}.zip'
with zipfile.ZipFile(archive,'w',zipfile.ZIP_DEFLATED) as z:
    for archivo in sorted(archivos):
        z.write(entrada(archivo),f'LaCasa-{version}/{archivo}')
with zipfile.ZipFile(archive) as z:
    assert z.testzip() is None
    assert z.namelist()==[f'LaCasa-{version}/{a}' for a in sorted(archivos)]
    print('ZIP:',len(z.namelist()),'archivos, CRC correcto',archive.stat().st_size)
    print('HTML:',len(page),'caracteres')