# Monta (y comprime a subir/AAAA-MM/) cada reel de cola.txt con voz. Varias copias a la vez: el mkdir evita duplicados.
cd /home/user/Jubilometro
comprime() { local d=$1 f=$2 m=${2:0:7}; mkdir $d/.comp 2>/dev/null || return 0; mkdir -p reels/v3/subir/$m; local o=reels/v3/subir/$m/$f.mp4 tmp=$(mktemp -d)
  local dur=$(ffprobe -v error </dev/null -show_entries format=duration -of csv=p=0 $d/reel.mp4); local vb=$(echo "9.2*8000/$dur-128" | bc -l | cut -d. -f1)
  (cd $tmp && nice ffmpeg -nostdin -loglevel error -y -i /home/user/Jubilometro/$d/reel.mp4 -c:v libx264 -b:v ${vb}k -pass 1 -an -f mp4 /dev/null && nice ffmpeg -nostdin -loglevel error -y -i /home/user/Jubilometro/$d/reel.mp4 -c:v libx264 -b:v ${vb}k -pass 2 -c:a aac -b:a 128k -movflags +faststart /home/user/Jubilometro/$o); rm -rf $tmp
  echo "LISTO $f $(du -k $o | cut -f1)KB $(printf %.1f $dur)s"
  git add -A reels/v3 >/dev/null 2>&1; git commit -qm "Reel $f ($(basename $d))" >/dev/null 2>&1; git push -q >/dev/null 2>&1 </dev/null; rmdir $d/.comp; }
while true; do hay=0
  while read d f; do [ -z "$d" ] && continue; d=reels/v3/$d; id=$(basename $d); s=$(dirname $d)
    m=${f:0:7}; o=reels/v3/subir/$m/$f.mp4
    if [ -f $d/.hecho ]; then # hecho por otra cola: solo falta comprimirlo
      [ -f $o ] || pgrep -f "render.mjs $d" >/dev/null || ! ffprobe -v error </dev/null $d/reel.mp4 >/dev/null 2>&1 || comprime $d $f
      continue; fi; hay=1
    [ -f $s/audio/$id.mp3 ] || continue
    mkdir $d/.lock 2>/dev/null || continue
    while [ $(pgrep -fc "node herramientas/reels/render.mjs") -ge 2 ]; do sleep 30; done
    echo "== $1 $id $(date +%T)"; cp $s/audio/$id.mp3 $d/voz-original.mp3
    NODE_PATH=$(npm root -g) nice -n 10 node herramientas/reels/render.mjs $d </dev/null 2>&1 | grep -E "reel.mp4|rror|No encuentro" | tail -2
    if ffprobe -v error </dev/null $d/reel.mp4 >/dev/null 2>&1; then touch $d/.hecho; comprime $d $f; fi
    rmdir $d/.lock
  done < reels/v3/cola.txt
  [ $hay = 0 ] && break
  sleep 60
done
echo "FIN $1"
