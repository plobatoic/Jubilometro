# Voz de cada reel de cola.txt que no la tenga (de uno en uno). Relee la cola cada vuelta.
cd /home/user/Jubilometro
while true; do hay=0
  while read d f; do [ -z "$d" ] && continue; id=$(basename $d); s=reels/v3/$(dirname $d)
    [ -f $s/audio/$id.mp3 ] && continue; hay=1
    while pgrep -f locutar_qwen >/dev/null; do sleep 20; done
    node reels/v3/preparar-voz.mjs $s > /dev/null </dev/null; echo "voz $id $(date +%T)"
    /home/user/tts-qwen/bin/python reels/munecos/voz/locutar_qwen.py $s $id </dev/null 2>&1 | grep -E "^ok|REVISAR|rror"
  done < reels/v3/cola.txt
  [ $hay = 0 ] && sleep 120
done
