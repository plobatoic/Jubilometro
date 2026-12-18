#!/usr/bin/env bash
# Monta un reel «Érase una vez… tu pensión» a partir de su carpeta (guion.txt + voz.mp3).
# Uso: bash reels/v3/nostalgia/montar.sh reels/v3/nostalgia/<NN-tema>
set -euo pipefail
AQUI="$(cd "$(dirname "$0")" && pwd)"
D="$(cd "$1" && pwd)"
python3 "$AQUI/alinear.py" "$D"
node "$AQUI/render.mjs" "$D"
python3 "$AQUI/musica.py" "$D"
cd "$D"
DUR=$(ffprobe -v error -show_entries format=duration -of csv=p=0 imagen.mp4)
VB=$(python3 -c "print(int(9.2*8000/$DUR-128))")
VF="noise=alls=7:allf=t,rgbashift=rh=2:bh=-2,eq=saturation=1.04"   # grano y color de tele antigua
LOG=$(mktemp -d)/p
ffmpeg -loglevel error -y -i imagen.mp4 -vf "$VF" -c:v libx264 -preset slow -b:v ${VB}k -pass 1 -passlogfile "$LOG" -pix_fmt yuv420p -an -f null /dev/null
ffmpeg -loglevel error -y -i imagen.mp4 -i mezcla.wav -vf "$VF" -c:v libx264 -preset slow -b:v ${VB}k -pass 2 -passlogfile "$LOG" -pix_fmt yuv420p \
  -af "volume=-0.45dB" -c:a aac -b:a 128k -shortest -movflags +faststart reel.mp4
ffmpeg -hide_banner -i reel.mp4 -af ebur128=peak=true -f null - 2>&1 | grep -E "I:|Peak:" | tail -2
ls -la reel.mp4
