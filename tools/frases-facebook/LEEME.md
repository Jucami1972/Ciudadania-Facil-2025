# Fábrica de frases

Herramienta para crear imágenes de frases en español para Facebook, diseñadas solo con HTML/CSS y exportadas a PNG (1080×1080 o 1080×1350).

- `index.html`: la herramienta lista para usar (un solo archivo, funciona sin internet). Ábrela en cualquier navegador.
- `src.html` + `frases.js`: el código fuente y el banco de frases originales.
- `build.py`: arma `index.html` incrustando las fuentes (Google Fonts, licencia OFL), html-to-image y JSZip.
- `lote-AAAA-MM-DD/`: lotes ya exportados, con `textos-AAAA-MM-DD.txt` (el texto de cada publicación).

Cada imagen trae su texto para publicar: gancho, una idea corta, una pregunta para conversar, tu firma y 3 hashtags. Se puede pedir otro, editarlo, copiarlo o copiar todos los del lote; el .zip del lote también los incluye.

No publica nada ni se conecta a ningún servicio: tú descargas y publicas a mano.
