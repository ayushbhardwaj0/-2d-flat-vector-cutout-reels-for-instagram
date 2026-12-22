#!/usr/bin/env bash
# ./mix.sh voice-file [output.mp4]   voice + score + effects + rendered picture
set -e; cd "$(dirname "$0")"; V="$1"; O="${2:-out/reel.mp4}"; T=$(python3 -c "import json;print(json.load(open('web/story.json'))['total'])")
python3 score.py & S=$!; python3 sfx.py; wait $S
# duck.py keeps the background under the words (lowest while a character speaks). NARR= TALK= GAP= (dB), FX= and MUSIC= change it
python3 duck.py
ffmpeg -y -v error -i out/video_1080.mp4 -i "$V" -i out/bed.wav -filter_complex "[1]loudnorm=I=-16:TP=-2:LRA=9,aresample=44100,aformat=channel_layouts=stereo,apad=whole_dur=$T[v];[2]aresample=44100[d];[v][d]amix=2:normalize=0,volume=${GAIN:-2.2}dB,alimiter=limit=.86:level=0[a]" -map 0:v -map "[a]" -c:v ${VC:-libx264 -preset fast -crf 25 -pix_fmt yuv420p} -c:a aac -b:a 192k -movflags +faststart -t "$T" "$O"
ffprobe -v error -show_entries format=duration,size:stream=codec_name,width,height -of compact "$O"
