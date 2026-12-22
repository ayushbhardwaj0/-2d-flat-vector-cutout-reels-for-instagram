#!/usr/bin/env bash
# redraw every character part (only needed after editing art/*.py)
set -e; cd "$(dirname "$0")"
python3 art/shiva.py & for x in parv indra agni; do python3 art/cast.py $x & done; wait
for x in varun asur asurb misc; do python3 art/cast.py $x & done; wait
python3 - <<'P'
import json,glob
M={}
for f in sorted(glob.glob('web/parts/_*.json')): M.update(json.load(open(f)))
json.dump(M,open('web/parts/meta.json','w')); print(len(M),'parts')
P
