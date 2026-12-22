#!/usr/bin/env bash
# ./mix.sh voice-file [output.mp4]   voice + key-moment effects + rendered picture
set -e; cd "$(dirname "$0")"; V="$1"; O="${2:-out/reel.mp4}"; T=$(python3 -c "import json;print(json.load(open('web/story.json'))['total'])")
python3 sfx.py
# voice to a fixed level, effects dip a little under the words and come back up in the gaps. FX=1.8 ./mix.sh ... makes them louder, FX=1 softer
ffmpeg -y -v error -i out/video_1080.mp4 -i "$V" -i out/sfx.wav -filter_complex "[1]loudnorm=I=-16:TP=-2:LRA=9,aresample=44100,aformat=channel_layouts=stereo,apad=whole_dur=$T,asplit[v][k];[2]volume=${FX:-1.4}[s];[s][k]sidechaincompress=threshold=.05:ratio=2:attack=15:release=220[d];[v][d]amix=2:normalize=0,alimiter=limit=.8:level=0,loudnorm=I=-14.5:TP=-1.2:LRA=12,aresample=44100[a]" -map 0:v -map "[a]" -c:v ${VC:-libx264 -preset fast -crf 25 -pix_fmt yuv420p} -c:a aac -b:a 192k -movflags +faststart -t "$T" "$O"
ffprobe -v error -show_entries format=duration,size:stream=codec_name,width,height -of compact "$O"
