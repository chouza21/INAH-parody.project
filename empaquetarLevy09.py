#!/usr/bin/env python3
"""Empaqueta únicamente los seis medios locales suministrados para Levy."""
import argparse
import base64
import io
import json
from pathlib import Path
import subprocess
from tempfile import TemporaryDirectory

from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageOps

ROOT = Path(__file__).resolve().parent


def ffmpeg(source, out, *opts):
    subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-i', str(source), *opts, str(out)], check=True)
    return out.read_bytes()


def jpeg(source):
    with Image.open(source) as image:
        return ImageOps.exif_transpose(image).convert('RGB')


def webp(image):
    out = io.BytesIO()
    image.save(out, 'WEBP', quality=89, method=6, exact=True)
    return out.getvalue()


def sprite(source):
    image = jpeg(source)
    # El fondo ya es negro en el JPG; sólo se elimina el negro conectado al borde.
    channels = image.split()
    value = ImageChops.lighter(ImageChops.lighter(channels[0], channels[1]), channels[2])
    mask = ImageOps.expand(value.point(lambda p: 255 if p > 22 else 0), border=1, fill=0)
    ImageDraw.floodfill(mask, (0, 0), 128)
    mask = mask.crop((1, 1, image.width + 1, image.height + 1)).point(lambda p: 0 if p == 128 else 255)
    # El torso no tiene huecos: el borde inferior del JPG atraviesa la camisa
    # negra, por lo que un flood fill sin este cierre perforaría el estampado.
    box = mask.getbbox()
    if box is None:
        raise ValueError(f'No se encontró la silueta en {source.name}')
    draw = ImageDraw.Draw(mask)
    for y in range(box[1], box[3]):
        span = mask.crop((box[0], y, box[2], y + 1)).getbbox()
        if span:
            draw.line((box[0] + span[0], y, box[0] + span[2] - 1, y), fill=255)
    # Límite del recorte original alrededor de la cabeza; elimina bloques claros
    # del JPEG que sobresalen del pelo, las gafas y las orejas.
    head = Image.new('L', image.size)
    ImageDraw.Draw(head).polygon([
        (249, 4), (276, 5), (294, 14), (309, 31), (318, 61), (319, 104),
        (324, 121), (324, 137), (319, 157), (309, 167), (309, 182), (300, 203),
        (300, 232), (499, 245), (499, 430), (0, 430), (0, 245), (211, 240),
        (211, 202), (195, 176), (191, 157), (181, 147), (180, 122), (191, 108),
        (192, 78), (195, 51), (201, 30), (211, 17), (229, 8),
    ], fill=255)
    mask = ImageChops.darker(mask, head).filter(ImageFilter.MedianFilter(3)).filter(ImageFilter.GaussianBlur(0.7))
    image.putalpha(mask)
    return image.crop(mask.getbbox())


def data_uri(mime, data):
    return f'data:{mime};base64,{base64.b64encode(data).decode("ascii")}'


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('source', type=Path, help='carpeta con los JPG, MP3 y MP4 suministrados')
    args = p.parse_args()
    s = args.source
    # Un archivo temporal seekable conserva los índices de duración/seek.
    # No se corta material ni se altera la tasa de fotogramas del clip.
    with TemporaryDirectory(prefix='levy09-') as name:
        stage = Path(name)
        theme = ffmpeg(s / 'levy_theme.mp3', stage / 'theme.mp3', '-map', '0:a:0',
                       '-map_metadata', '-1', '-c:a', 'libmp3lame', '-b:a', '128k')
        glass = ffmpeg(s / 'window_break.mp3', stage / 'break.mp3', '-map', '0:a:0',
                       '-map_metadata', '-1', '-c:a', 'copy')
        edit = ffmpeg(s / 'levy_edit.mp4', stage / 'edit.mp4', '-map', '0:v:0', '-map', '0:a:0',
                      '-map_metadata', '-1', '-vf', 'scale=720:-2', '-c:v', 'libx264', '-preset', 'fast',
                      '-crf', '23', '-pix_fmt', 'yuv420p', '-c:a', 'copy', '-movflags', '+faststart')
    payload = {
        'theme': data_uri('audio/mpeg', theme),
        'edit': data_uri('video/mp4', edit),
        'break': data_uri('audio/mpeg', glass),
        'portrait': data_uri('image/webp', webp(ImageOps.contain(jpeg(s / '1.jpg'), (500, 500)))),
        'sprite': data_uri('image/webp', webp(sprite(s / '2.jpg'))),
        'doorPortrait': data_uri('image/webp', webp(ImageOps.contain(jpeg(s / '3.jpg'), (660, 880)))),
    }
    out = ROOT / 'local-media/mediaLevy09.js'
    tmp = out.with_suffix('.tmp')
    tmp.write_text('// Medios locales suministrados para Levy; sin dependencias de red.\n'
                   'window.levyMedia09 = Object.freeze(' + json.dumps(payload, separators=(',', ':')) + ');\n', encoding='utf-8')
    tmp.replace(out)
    print(f'{out.name}: {out.stat().st_size} bytes, {len(payload)} recursos')


if __name__ == '__main__':
    main()
