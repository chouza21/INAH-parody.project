"""Ejecutar tras npm run build. Exporta una copia autónoma y un ZIP con fuentes."""
from pathlib import Path
import re,zipfile
root=Path(__file__).resolve().parent
out=root.parent/'dist'
out.mkdir(exist_ok=True)
page=(root/'index.html').read_text('utf8')
def insertar(m):
    src=(root/m[1]).read_text('utf8')
    return '<script>'+re.sub('</script',lambda _:r'<\/script',src,flags=re.I)+'</script>'
page=re.sub(r'<script src="([^"]+)"></script>',insertar,page)
assert '<script src=' not in page
(out/'La Casa 0.5.1.html').write_text(page,'utf8')
archive=out/'LaCasa-0.5.1.zip'
with zipfile.ZipFile(archive,'w',zipfile.ZIP_DEFLATED) as z:
    for item in root.iterdir():
        if item.name in ('node_modules','.git','__pycache__','dist','.env') or item.name.startswith('.env.'):continue
        for f in (item.rglob('*') if item.is_dir() else [item]):
            if f.is_file() and f.suffix not in ('.pyc','.log') and '__pycache__' not in f.parts:
                z.write(f,'LaCasa-0.5.1/'+f.relative_to(root).as_posix())
with zipfile.ZipFile(archive) as z:
    assert z.testzip() is None
    print('ZIP:',len(z.namelist()),'archivos, CRC correcto',archive.stat().st_size)
    print('HTML:',len(page),'caracteres')