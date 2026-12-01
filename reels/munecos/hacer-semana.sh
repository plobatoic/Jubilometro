#!/bin/sh
# Renderiza todos los episodios de una semana que ya tengan audio.
# Uso: sh reels/munecos/hacer-semana.sh reels/semana-02
set -e; S="$1"; D=$(dirname "$0")
for a in "$S"/audio/*.mp3; do id=$(basename "$a" .mp3); node "$D/render.cjs" "$S/guiones.json" "$id" "$a" "$S/$id.mp4"; done
