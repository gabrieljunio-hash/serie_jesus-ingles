#!/bin/sh
# ./fazer.sh ep01  -> som + render em paralelo + junta tudo em saida/
set -e; EP=$1; cd "$(dirname "$0")"
python3 motor/render.py $EP info; python3 motor/som.py $EP
python3 motor/render.py $EP video 0 2 & A=$!; python3 motor/render.py $EP video 1 2 & B=$!; wait $A; wait $B
printf "file '_${EP}_0.mp4'\nfile '_${EP}_1.mp4'\n" > saida/_lista.txt
ffmpeg -y -v error -f concat -i saida/_lista.txt -i episodios/$EP/mix.wav -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart saida/$EP.mp4
rm saida/_*
