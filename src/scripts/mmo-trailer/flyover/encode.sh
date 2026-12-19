#!/bin/bash
# Cuts the video from the 750 drawn frames and the sound (make.sh runs it).
#   flyover/encode.sh final | draft
set -euo pipefail
cd "$(dirname "$0")/../../../.."
name=${1:-final}; tmp=tmp/mmo-trailer/flyover
n=$(find "$tmp/$name" -name '*.jpg' | wc -l); if [ "$n" -ne 750 ]; then echo "$n frames in $tmp/$name, not 750"; exit 1; fi
input=(-framerate 30 -i "$tmp/$name/%05d.jpg" -i "$tmp/sound.wav")
tags=(-color_primaries bt709 -color_trc bt709 -colorspace bt709 -color_range tv)
colour='scale=in_range=pc:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709'
if [ "$name" = draft ]; then
  ffmpeg -v error -y "${input[@]}" -vf "$colour,format=yuv420p" -c:v libx264 -crf 20 "${tags[@]}" -c:a aac -b:a 192k -t 25 -movflags +faststart "$tmp/draft.mp4"
  ls -l "$tmp/draft.mp4"; exit
fi
ffmpeg -v error -y "${input[@]}" -vf "$colour,format=yuv422p10le" -c:v prores_ks -profile:v 3 "${tags[@]}" -c:a pcm_s24le -t 25 "$tmp/wildshard-flyover-master.mov"
# two passes, to stay under 29 MB
h264=(-vf "$colour,format=yuv420p" -c:v libx264 -profile:v high -preset slower -b:v 8600k -maxrate 16000k -bufsize 20000k -passlogfile "$tmp/x264")
ffmpeg -v error -y "${input[@]}" "${h264[@]}" -pass 1 -an -t 25 -f null /dev/null
ffmpeg -v error -y "${input[@]}" "${h264[@]}" -pass 2 "${tags[@]}" -c:a aac -b:a 256k -t 25 -movflags +faststart "$tmp/wildshard-flyover.mp4"
rm -f "$tmp/x264-0.log" "$tmp/x264-0.log.mbtree"
ls -l "$tmp/wildshard-flyover.mp4" "$tmp/wildshard-flyover-master.mov"
