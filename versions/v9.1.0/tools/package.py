"""Run from the version directory after building and testing."""
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile

archive = 'Head-Shot-Arena-v9.1.0.zip'
with ZipFile(archive, 'w', ZIP_DEFLATED) as z:
    for src in sorted(Path('dist').rglob('*')):
        if src.is_file():
            z.write(src, src.relative_to('dist'))
    z.write('AUDIO-CREDITS.md')
    z.writestr('PLAY.txt', Path('README.md').read_text().split('## 개발')[0])
    for slug, name in [('boss', '인페르노'), ('titan', '몰튼 타이탄')]:
        url = f'index.html#{slug}'
        z.writestr(f'{slug}-start.html', f'<!doctype html><meta charset="utf-8"><meta http-equiv="refresh" content="0;url={url}"><a href="{url}">{name} 연습</a>')
with ZipFile(archive) as z:
    assert not z.testzip()
    for src in Path('dist').rglob('*'):
        if src.is_file():
            assert z.read(str(src.relative_to('dist'))) == src.read_bytes()
    assert b'index.html#titan' in z.read('titan-start.html')
