#!/usr/bin/env bash
# redraw every character part (only needed after editing art/*.py)
set -e; cd "$(dirname "$0")"
python3 art/shiva.py & for x in parv indra agni; do python3 art/cast.py $x & done; wait
for x in varun asur asurb misc; do python3 art/cast.py $x & done; wait
printf '%s\n' laks saras anas brahma vishnu datta items atri sad1 sad2 sad3 joins babies | xargs -P4 -I{} python3 art/cast2.py {}
python3 art/cast2.py males   # always last: gentle eyes and brows for the male gods and rishis
printf '%s\n' hanu tulsi budh pret boy | xargs -P4 -I{} python3 art/cast3.py {}
printf '%s\n' vrin gan shank plant props | xargs -P4 -I{} python3 art/cast4.py {}
printf '%s\n' king priest shadow props | xargs -P4 -I{} python3 art/cast5.py {}
printf '%s\n' kali daruk bal | xargs -P4 -I{} python3 art/cast6.py {}
python3 meta.py
