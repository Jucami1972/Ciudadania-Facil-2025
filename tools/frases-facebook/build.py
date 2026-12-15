"""Arma index.html (un solo archivo, sin dependencias externas) a partir de src.html.

Uso: python3 build.py <carpeta-con-fonts.css-hti.min.js-jszip.min.js>
"""
import pathlib
import sys

here = pathlib.Path(__file__).parent
deps = pathlib.Path(sys.argv[1])
src = (here / 'src.html').read_text()
libs = (deps / 'hti.min.js').read_text() + '\n' + (deps / 'jszip.min.js').read_text()
assert '</script' not in libs.lower()
out = (src.replace('/*FONTS*/', (deps / 'fonts.css').read_text())
          .replace('/*LIBS*/', libs)
          .replace('/*FRASES*/', (here / 'frases.js').read_text()))
(here / 'index.html').write_text(out)
print('index.html', len(out.encode()) // 1024, 'KB')
