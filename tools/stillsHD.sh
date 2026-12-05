#!/bin/bash
# usage: stillsHD.sh prefix frame... -> renders at 2x (2160x3840) and saves a supersampled 1080x1920 png
cd ~/mvk; P=$1; shift; B=$(ls /opt/pw-browsers/chromium_headless_shell-*/*/chrome-headless-shell | head -1)
for N in "$@"; do npx remotion still src/index.ts StoryVideo out/${P}_$N.png --frame $N --scale=2 --gl=swiftshader --browser-executable=$B --log=error >/tmp/still_$N.log 2>&1 || { echo FAIL $N; tail -5 /tmp/still_$N.log; }; done
