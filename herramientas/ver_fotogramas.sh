#!/bin/bash
# ver_fotogramas.sh <nombre> <segundos...>  ->  temporal/<nombre>.png con todos los fotogramas pedidos
cd "$(dirname "$0")/.." || exit 1; export DO_NOT_TRACK=1
n=$1; shift; T=("$@"); D="temporal/$n"; mkdir -p "$D"; K=4
for ((k=0;k<K;k++)); do L=""; for ((i=k;i<${#T[@]};i+=K)); do L="$L,${T[i]}"; done; [ -n "$L" ] && (npx hyperframes snapshot video --at "${L#,}" --no-end -o "$D/p$k" > "$D/log$k.txt" 2>&1) & done; wait
python herramientas/hoja_de_fotogramas.py "$D" "${T[@]}"
