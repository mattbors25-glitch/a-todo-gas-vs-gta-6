#!/bin/sh
# ./build.sh original.mp4   -> reel_caida_kick_twitch.mp4
set -e
cd "$(dirname "$0")"; mkdir -p src; rm -f src/*.jpg o/*.jpg
ffmpeg -v error -y -i "$1" -q:v 3 src/%04d.jpg &
python3 audio.py "$1" & wait
node render.js src
ffmpeg -v error -y -framerate 30 -i o/f%04d.jpg -i mezcla.wav -vf "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" -af "loudnorm=I=-14:TP=-1.5:LRA=9,aresample=48000" -c:v libx264 -crf 18 -preset medium -maxrate 16M -bufsize 24M -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 256k -shortest -movflags +faststart reel_caida_kick_twitch.mp4
