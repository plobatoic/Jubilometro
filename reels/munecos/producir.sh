#!/bin/bash
# Produce las semanas indicadas: voz (Kokoro) + render, 3 vídeos a la vez; guarda y sube cada semana.
# Uso: bash reels/munecos/producir.sh 02 03 ... 
cd "$(dirname "$0")/../.."
for s in "$@"; do
  S=reels/semana-$s; echo "== semana $s $(date +%H:%M)"
  /home/user/tts-jubilometro/bin/python reels/munecos/voz/locutar.py $S 2>&1 | grep -E "^ok|REVISAR|Error"
  for a in $S/audio/*.mp3; do id=$(basename $a .mp3); [ -f $S/$id.mp4 ] && continue
    node reels/munecos/render.cjs $S/guiones.json $id $a $S/$id.mp4 2>&1 | grep -E "^ok|Error" &
    while [ $(jobs -r | wc -l) -ge 3 ]; do sleep 2; done
  done; wait
  node reels/munecos/estado.js >/dev/null
  git add -A reels/semana-$s reels/ESTADO.md && git commit -qm "Semana $s: reels terminados con voz y vídeo

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01KzuJZBGdfBjgYNnPV4xuUB" && for i in 1 2 3 4; do git push -q origin claude/serene-volta-d76awa && break; sleep $((i*5)); done
  echo "== semana $s lista: $(ls $S/*.mp4 | wc -l) vídeos"
done
echo "== FIN $(date +%H:%M)"
