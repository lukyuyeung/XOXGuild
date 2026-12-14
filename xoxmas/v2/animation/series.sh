#!/bin/bash
set -eu
root=$(cd "$(dirname "$0")/.." && pwd)
scratch=$(mktemp -d)
cd "$scratch"
convert "$root/xox.png" -resize '512x160!' -depth 8 RGBA:logo.bin
g++ -Ofast -march=native "$root/animation/reactor.cpp" -o render
g++ -Ofast -march=native -DSIZE_PX=368 "$root/animation/reactor.cpp" -o motion
for i in {0..6}; do
 ./render 1 fixed "$i" | ffmpeg -loglevel error -y -f rawvideo -pixel_format rgb24 -s 1080x1080 -i - -frames:v 1 -quality 95 "$root/invite-$i.webp"
done
for i in {0..6}; do
 ./motion 48 fixed "$i" | ffmpeg -loglevel error -y -f rawvideo -pixel_format rgb24 -s 368x368 -framerate 24 -i - -c:v libwebp_anim -lossless 0 -quality 86 -loop 0 "$root/flow-$i.webp"
done
