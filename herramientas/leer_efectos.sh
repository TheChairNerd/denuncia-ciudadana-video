#!/bin/bash
# Abre la pagina del video y guarda la lista de efectos de sonido en temporal/dom.html
cd "$(dirname "$0")/.." || exit 1; mkdir -p temporal
CH=${CHROME:-$(ls -d ~/.cache/hyperframes/chrome/chrome-headless-shell/*/*/chrome-headless-shell* 2>/dev/null | grep -E 'shell(\.exe)?$' | head -1)}
RUTA=$(pwd -W 2>/dev/null || pwd); RUTA=${RUTA// /%20}
timeout 25 "$CH" --headless --disable-gpu --allow-file-access-from-files --virtual-time-budget=3000 --enable-logging=stderr --v=0 --dump-dom "file:///${RUTA#/}/video/index.html" 2>temporal/dom.err > temporal/dom.html
grep -iE "console.*(error|uncaught)" temporal/dom.err | head; grep -c 'id="sfx"' temporal/dom.html
