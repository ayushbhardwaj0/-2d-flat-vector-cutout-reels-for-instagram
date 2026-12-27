---
name: mythology-2-5d
description: Makes 9:16 Hindi mythology reels (1080x1920 MP4) in a 2.5D style - puffy jewelled 2D cut-out puppets (Mahadev, Parvati, Brahma, Vishnu, Lakshmi, Saraswati, Dattatreya, Mata Anasuya, infants, rishis, sadhus, Indra, Agni, Varun, asuras, Halahal demon) moving inside a real 3D world with crane, low-angle and zoom cameras, gradient Hindi pop titles and shock rings. Everything is drawn by code. Use when the user sends an MP3 + SRT or a story and asks for the 2.5D / 3D cut-out / नीलकंठ style reel. Not for the flat 2D or 3D toon styles (mythology-viral-kit, 3d-reel).
---

# Mythology 2.5D reels (नई 2.5D वाली skill)

Characters are flat jointed puppets with embossed shading. The world (mountains, ocean, temple, planets, city) is real three.js 3D. Look at `examples/neelkanth_sheet.jpg` first: it shows the look to match.

The user is non-technical. Reply in short, simple Hindi. Do not ask technical questions.

## 1. Setup: always start from the latest version on GitHub
The code and the newest guide live in the user's repo `ayushbhardwaj0/-2d-flat-vector-cutout-reels-for-instagram`, folder `skill/mythology-2-5d`. In a cloud session attach it with `add_repo` first (access `push` if the skill will be updated), then:
```
git clone --depth 1 https://github.com/ayushbhardwaj0/-2d-flat-vector-cutout-reels-for-instagram /home/user/reels-repo
cd /home/user/reels-repo/skill/mythology-2-5d && ./setup.sh     # prints "ready"
```
If a clone is already there, `git pull` in it. Then read the repo's `SKILL.md`; where it differs from an installed copy, the repo's one wins. Make each reel in a copy of the folder, so the worked example stays intact.

Needs node, python3, ffmpeg and Playwright Chromium. No GPU needed.

## 2. Plan from the voice
**Character sheet first (user's rule, 23 Dec 2026).** Before every reel, draw all the characters of the story (full body, plus the main faces and moods), put them on one labelled image, send it and stop. Make scenes and render only after the user says OK.

1. The voice is the user's own MP3 + SRT. SRT times drive the shots; total = voice length + about 0.5 s.
2. `voice.py` is a free computer voice for demos only. Its model comes from huggingface.co (`rhasspy/piper-voices`, `hi/hi_IN/pratham/medium`), saved as `voice/pratham.onnx` and `voice/pratham.onnx.json`; it needs `pip install piper-tts`. Run `python3 voice.py pratham`, which writes `voice/voice_pratham.wav`.
3. Cut the story into shots of 1.5-4 s. Never hold one framing longer than 4 s without a clear camera move.
4. Check the story against a real source. Tell the user which parts are folk tradition and not in the scripture shown on screen. Never invent a verse or a chapter number.

### When the user asks for a script
The user makes the voice in ElevenLabs from it. Offer 4-5 topics first (Ramayan, Mahabharat, Purans; check the panchang for events in the next days), write only the chosen one. 60-90 s, about 180-210 Hindi words, simple spoken Hindi, `...` for pauses. Order the user chose (22 Dec 2026):
1. A shocking true-to-the-story opening line, then a second line that makes it stranger.
2. "क्यों?" and "जवाब थोड़ी ही देर में।"
3. **Say where the story comes from, in the voice** (user's rule): "शिव पुराण के अनुसार...", "महाभारत के ... पर्व में...", or "लोककथा के अनुसार...". Search first; name a scripture only when a source confirms that this episode is in it, otherwise call it लोककथा. If one part is scripture and another folk tradition, say so separately. Also show it as a small on-screen tag for 3-4 s when it is spoken.
4. The story in short lines with 2-4 spoken dialogues, one twist, then the answer to the question.
5. A link to today (temple, festival, custom), who to send it to, follow, and a जय.

## 3. Files to change for a new reel
- `web/story.json` - `total` seconds, `mark` (the user's Instagram handle `@sanatan_rahasya2`, always; shown small all through and as a label in the last 3 s), `tags` as `[text, start, end]` (small label under the title: the story's source when it is spoken, or a character's name), `music`, `quiet`, `sfx` (see section 4), `lines` as `[start, end, text]` (demo voice only).
- `web/story.js` - the shots. It ships as the worked example "Neelkanth"; rewrite the `S.push({...})` blocks, keep the imports.

Everything else is the engine; change it only to add a character, a world or an effect.

### Shot format
```js
S.push({t0:0,t1:3.2,in:'zoom',out:'whipY',make(){const s=mk();W.kailash(s.bg,'violet');const P=mkShiva(s.fg,{halo:'halo_shiva'});
 return{...s,up(t,p){drive(t,[[0,[0,3,14],[0,8,0],40,0],[3.2,[0,7,24],[0,6,0],34,0]]);P.std(t);P.expr('open','calm','closed',false,t)}}},
 titles:()=>[title([['महादेव','blue']],.3,1.6)]});
```
- `t` is seconds inside the shot; `title(words,t0,t1)` uses whole-video seconds. Shots must touch: each `t1` = next `t0`, last `t1` = `total`.
- `s.bg` = 3D world (blurred by depth of field), `s.fg` = characters and effects.
- `drive(t,[[time,[camX,camY,camZ],[lookX,lookY,lookZ],fov,roll],...])` moves the camera smoothly with slight hand sway.
- Transitions: `whipX whipY zoom flashG flashB beam curtain none end`.
- Story transitions (`web/trans.js`), both pictures alive: `portal swirl tear smoke eye flower cloth warp rings burn`, as `in` of the new shot, with `out:'none'` before it. **Read `CINEMA.md` before planning any reel**: which transition, close-up, camera move, light and sound fits which moment. The user asked for this level on 26 Dec 2026.
- `p` per frame: `dof` blur, `sh=shake(t,amount)`, `bloom`, `gr=[r,g,b]`, `vig`, `zm`.
- Title colours are the names defined in `web/titles.js`. 1-4 words, on the spoken word.

### Characters
1 world unit = 100 art units. A figure is about 9 units tall, feet at y=0, face near y=8.
- `mkShiva(scene,opts)` - Mahadev with four arms, trishul, cup, snake; `P.neel.visible=true` shows the blue throat; `P.std(t)` is his idle.
- `K.human(name,scene,order,{halo,scarf,skirtOnly,items})` for `parv` (with `skirtOnly:true`), `indra`, `agni`, `varun`, `asur`, `asurb`. Call `P.idle(t,{lean,stance,walk,walkSp})` every frame.
- `P.arms[0|1].pose(shoulderDeg,elbowDeg,'open'|'fist')`; `reach(P,P.arms[0],x,y)` puts a hand on a point (call after `pose`); `P.look(x,y)`; `P.expr(eyes,brows,mouth,thirdEye,t)`.
- Moods that exist: read the part names in `web/parts/meta.json` (for example devas have brows `fear`, mouths `closed shout scared`).
- Effects: `K.glow ring flame puffs motes shadow`. Worlds: `W.kailash(bg,'violet'|'dusk'|'green') ocean mandara snake space planet rocks temple city ashram(bg,'day'|'gold'|'night'|'storm') girnar banyan(bg,x,z,'day'|'night') room(bg,warm)`. `W.ashram(bg,mode,{huts:false})` gives an empty forest.

More people from `web/people3.js`: `hanu(s,order,x,z,scale)` (gada, tail, halo; `go(t,{eye,brow,mouth,nam})`), `ghost(...)` (a thirsty preta: `go(t,{eye:'open|wide',brow:'sad|fear|angry',mouth:'closed|open|scared',shake,arms,look})`), `tulsi`, `baba` (old man, shawl and stick), `boy` (in bed: `cover pray e b`), `stream` (poured water), `dark` (silhouette).

People from `web/people4.js` (first argument is the scene, call `P.go(t,{...})` every frame): `vrin(s.fg,order,x,z)` Tulsi devi (`eye brow mouth nam wind arms look`), `ganesh(s.fg,order,x,z,{seat:true})` (`med` meditating, `talk`, `nomodak`; ears flap, trunk sways), `shank` danav king Shankhachud, `plant(s.fg,order,x,z,scale,altar)` tulsi on its altar (each leaf clump moves, the lamp burns), `leaves(scene,n)` loose tulsi leaves, `prop(scene,'diya'|'patra'|'bhog'|...)`. Places from `web/worlds2.js`: `ganga(s.bg,'day'|'gold'|'storm'|'dusk')` river bank, `aangan(s.bg,'dusk')` home courtyard, plus `lampFire` (a flame that flickers) and `wings` (birds, butterflies).

People from `web/people5.js` (king and temple stories; call `P.go(t,{...})` every frame): `raja(s.fg,order,x,z)` crowned king (`eye brow mouth look arms nam shake crouch`, `cry:1` = running tears), `puj(...)` white-bearded priest with a burning thali (`P.stone(y)` turns him to stone up to height y, `frozen:1` stops him, `noth` hides the thali), `chhaya(...)` a goddess as a dancing shadow only, never with a face (`e` 0..1 = energy). `P.u.uSil.value=1` makes any person a flat silhouette in the colour `P.u.uDkC`. Places from `web/worlds3.js`: `nilachal(s.bg,'dusk'|'night'|'day',{ry,x,z,people,lamps})` Kamakhya temple built from photographs, `dwar(s.bg)` hall with great doors (`s.bg.userData.open` 0..1, `.hot`), `bhitar(s.bg)` inner room of light (no idol), `chhed(s.fg)` looking through a hole in the wall.

People from `web/people6.js` (Kali story, 27 Dec 2026): `kali(s.fg,order,x,z)` = Maa Kali, **black skin, eight arms, a weapon in every hand** (user's request; never blue): `eye` open/half/wide/angry/rage, `brow` soft/angry/fear/sad, `mouth`, `third:1`, `rage:0..1` (hair whips), `cry:1`, `fan:[[upper,fore]x3]` for the weapon arms, `bare:1` hides the two front weapons. `kaliLap(...)` + `P.go2(t,{kid:{...}})` = seated with the swaddled child, front hands hold it. `daruk(...)` demon, `bal(s,order,x,z,scale)` crying infant (`cry:1`, `third:0..1`). Any figure gets eight arms with `K.human(k,s,o,{eight:true,items:items({b0..b5,l,r})})`; extra weapons `khadga parashu bhala dhanush dhal`. Place `shmashan(s.bg,'fire'|'calm'|'dawn',{pyres})` in `web/worlds4.js`. Camera ~32 away so the axe and bow stay in frame.

**Light and life.** `K.lamps([[x,y,z,power],...],t)` warm lamps that light the stone near them; `K.sunShadow(...)` soft real shadows; `K.LIT.uCut.value.set(x,z,radius,height)` in `up` hides a building above that height with a golden edge (raise the height = the temple is rebuilt); `p.hold=seconds` freezes the whole world, petals and fire included; `p.split` 0..1 golden lights and blue shadows (default 1, use .5 by day). Lamps blow out easily at dusk: keep power under 1.

**Lips follow the real voice.** `python3 lips.py voice.mp3` writes `web/lip.json`; its header shows the two lines for `story.js`. Use it instead of `say(t)` whenever the reel has the user's MP3.

**A real place** (temple, ghat): ask the user for photographs, or find some, before drawing it, and show them the result from several sides.

**Covers are made at 2160x3840.** Render the still with `node still.js x 2160 t`, with film grain and colour fringe off (`p.ca=0`, grain in `web/post.js` near 0 in the cover copy), and take the text screenshot with `deviceScaleFactor:2`. At 1080 the user saw rough edges. Cover text: solid bright yellow letters with a **thin** black stroke; the one red line may have a thin white stroke; moderate size, never over a face, all of it between 13% and 88% of the height (the Instagram grid crops the rest). The same cover serves Instagram and YouTube. Page template: `cover/cover.html`, `cover/shot2.js`.

**Ordinary gods have fair, clean skin (user's rule, 27 Dec 2026).** Any group of devas (`indra agni varun`) keeps simple fair skin; never red, teal or mixed colours. Only a special god who is named in the story (Chandra Dev, Surya Dev) gets a skin colour of their own: draw that one separately in `art/cast.py`.

**More tools (Kali reel).** `K.firewall(scene,dark,light,{order,wd})` one wide burning wall (`u.k` 0..1 height) - use it instead of a row of `K.flame`. `P.eyeDk` in `people6.js`: keep only the eyes lit while the face is black. `cry(seconds,pitch)` in `sfx.py` is a small child crying: keep it .12-.34. `markEnd` in story.json hides the page tag before a loop ending. A roar uses the open downturned mouth `cry` with angry brows; `shout` looks like a smile on a goddess. Put a `prop(...,'diya')` under every `lampFire`.

**Hands never touch a deity's face or body** in a two-shot unless the story needs it.

**Naming the source (user's rule).** Whenever the voice names a Purana or granth, show the unrolling paper with its name written on it: `scroll(s.fg,'ब्रह्मवैवर्त','पुराण',['गणपति खंड',...])` from `web/scroll.js`, `Q.go(t)` every frame, no separate title. Never a blank book prop.

**Lips and brows never vanish.** Every face needs the moods the shot asks for (goddess mouths: `closed open shout scared smile`); `P.expr` falls back to a drawn mood if one is missing. Before rendering, look at a close-up of each speaker both talking and silent.

**Everything must be alive (user's rule).** Nothing in a shot stands frozen: plants sway leaf by leaf, lamps really burn, water flows, cloth and hair move in the wind, ears, trunk and chakra move, people breathe and blink. Add birds, butterflies, petals or leaves where they fit.

`cutvoice.py in.mp3 out.wav [--echo 28.2-30.2,33.5-39.9]` shortens long pauses, speeds the voice up 5%, puts an echo on the listed seconds of the original (ghosts, voices from the sky), and writes `voice/map.json` with old and new line times. Use the new times for `lines` in story.json.

Ready people, all from `web/lib.js` (import what you need):
- `god(scene,'brahma'|'vishnu'|'shiva'|'datta',order,x,z)` - call `P.go(t,{talk:true|false})` every frame. Dattatreya has three faces and six hands with their items.
- `devi(scene,'anas'|'laks'|'saras'|'parv',order,x,z,{halo})` - `idle`, `pose`, `expr(eyes,'soft'|'fear',mouth,0,t)`. Sitting: `{skirt:'anas_seat',hy:1.5}`.
- `nam(P,k)` joined palms (pranam) for `anas laks saras parv indra agni varun`; `say(t)` talking mouth for spoken lines; `items({r:'kamandal'})` puts something in a hand (`l`,`r`), `upright(arm)` keeps it straight (call after `pose`).
- `K.human('atri'|'sad1'|'sad2'|'sad3',...)` rishi and sadhus, brows `calm angry`. `babies(s)` or `K.baby('babyb'|'babyv'|'babys',...)` infants, `cradle(s)`, `tula(s,order)` scales, `beam(scene)` light beam.
- Items: `chakra shankh kamandal damruh trishul padma veda mala bowl milk paduka jhula_b jhula_f tula_beam tula_pan`. Halos: `halo_red halo_blue halo_deva halo_parv halo_shiva`.
- Three gods need a camera about 33 away (x spacing 4.4) to fit in the frame; one figure waist-up needs 13-15; a face 9-11.

### New character
Draw it in `art/cast2.py` (newest examples) or like `deva()` or `asura()` in `art/cast.py` (parts: head, eyes_*, pupil_*, brows_*, mouth_*, torso, uarm, farm_open, farm_fist, thigh, shin, skirt), add it to the table at the bottom and to `build_parts.sh`, then run `./build_parts.sh`. The neck must always visibly join head and body.

**Goddesses and gentle women** (user's correction, 22 Dec 2026: the first Parvati "looked like a rakshas"): never draw them with `body.head()`. Use `art/devi.py`: `skin=use(SKIN)`, `hair_back`, `head`, `face_set`, as `parvati()` in `art/cast.py` does. Soft V chin, bright warm skin with soft shading, big lotus eyes, thin brows, small nose, small smiling lips, hair close to the face with flowers. Always look at a close-up of the face before rendering. **Her toes always show below the sari** (user's request, 27 Dec 2026): call `devi.feet(p,skin)` in the skirt part before the cloth is drawn; `devi_body()` and `parvati()` already do it.

**Gods and rishis are gentle too** (user's request, 22 Dec 2026): use `devi.soft_head()` and `devi.soft_faces()` for every deity and kind rishi (soft oval face, thin brows, small smile), as `vis_head()` in `art/cast2.py` does. Mahadev has both forms: `P.expr('open','calm','closed',false,t)` is peaceful, `P.expr('angry','angry','shout',true,t)` is the fierce one for tandav and anger. Only asuras, and people who must look stern in the story (the testing sadhus), use the harder `body.head()` faces. Choose the expression by scene.

## 4. Sound design
Reference the user chose (three reels of one mythology page, measured 22 Dec 2026). Match the method, never reuse their audio:
- **Film music runs through the whole reel and changes with every scene.** It is the main layer; weather and foley are small extras.
- **The words come first (user's request, 22 Dec 2026).** `duck.py` holds music and effects about 15 dB under the narrator and lowest, almost 20 dB, while a character speaks; they rise only between lines, and stay moderate there. Put every character's spoken line in `talk` as `[start, end]` in `web/story.json`; `lines` covers the narrator. Whole reel about -14 LUFS.
- A deep hit (70-150 Hz) on each big line or reveal, placed in the gap just after the line, because hits on the words are pushed down. In fear and power scenes a soft low pulse about every 2 s.
- Near silence for 0.3-1 s just before or after the most important line, then the hit or the new music.
- Conflict = orchestra; sorrow and grace = soft strings, choir pad, flute; scripture, temple and the closing जय = sitar, bells, dhol.

**Score: `score.py`**, needs `fluidsynth` and `fluid-soundfont-gm` (setup.sh installs them). In `web/story.json`:
- `music`: `[mood, start, end, level]`, one entry per scene or feeling, cut exactly on scene changes. Moods: `hook` opening, `drive` effort or journey, `battle` conflict, `danger` demon or anger, `doom` destruction, `fear`, `sacred` scripture or temple, `build` rising tension, `tender` love, sorrow or grace, `victory` finale. Never keep one mood longer than about 8 s without a change.
- `quiet`: `[start, end, level]`, the drops before the big hits (level .03 = almost silent).

**Effects: `sfx.py`** (all sounds are listed there with their arguments), key `sfx`. A few per scene:

| Scene | Sounds |
|---|---|
| Anger, third eye, curse | `thunder` (near=1 is a sharp crack), `storm`, `rumble`, `damru`, `boom` |
| Mahadev enters, Kailash | `wind`, `damru`, `ghanta`, `tanpura` |
| Asura laughing, pride | `laugh` in a gap between spoken lines |
| Demon, danger | `roar`, `storm`, `rumble` |
| Fear | `heartbeat`, `wind`, far `thunder` (near .4) |
| Sea, churning, group effort | `ocean`, `water`, `dhol`, `manjira` |
| Fire, destruction | `fire`, `crack`, `rumble` |
| Scripture, temple, prayer | `tanpura`, `ghanta`, `page`, soft `manjira` |
| Goddess, tenderness, blessing | `ghungroo`, `tanpura`, `shimmer`, `bell` |
| Victory, जयकारा, finale | `conch`, `dhol`, `damru`, `manjira`, `ghanta`, `thunder` |

- Put loud hits and laughs in gaps between spoken lines or on a line's last word, never on its first words.
- `mix.sh` sets the voice level. `NARR=`, `TALK=`, `GAP=` (dB), `MUSIC=`, `FX=` and `GAIN=` change the balance. After every mix run `python3 tools/balance.py voice-file` (each line: at least 11 dB difference, character lines at least 16) and check with speech-to-text that the words are still understood.
- When the user sends another page's video as a sound reference: split voice and background with `tools/separate.py`, name the sounds with `tools/listen.py`, measure levels, hits and silences, tell the user in simple Hindi what that page does, then build the same feel with our own sounds. Say plainly that this is measuring, not hearing.
- Users listen on phones: `LOW` in `sfx.py` adds upper harmonics to deep sounds.
- Better weather sounds: vidIQ `vidiq_sound_effect_search` (free, `includeAudioUrls:true`, download with `curl -L`; the network must allow `mcp.vidiq.com`). Save as `sounds/<name>.wav`: `thunder_roll`=nature-distant-rolling-thunder-6244, `thunder_clap`=nature-thunder-clap-01, `thunder_storm`=nature-thunder-clap-storm-01, `wind`=nature-desert-wind-0725, `waves`=nature-rough-ocean-waves-6246, `fire`=nature-open-campfire-crackle-6250, `tremor`=boom-earthquake-sustained-tremor-3881. Without them `sfx.py` makes its own. Do not commit those files.

## 5. Check, render, deliver
```
node still.js out/s 540 1.0 4.2 7.5     # stills at those seconds
node render.js 270 9 4                  # quick moving preview, about 15 s
node render.js 1080 30 4                # final picture, about 10 s of work per second of reel, 4 workers: run in the background
node patch.js old.mp4 new.mp4 0-3.5 5.6-9  # after a small change: re-render only these seconds of a finished video
./mix.sh voice.mp3 out/reel.mp4         # voice + score + effects + picture
```
Look at a still from every shot, and at a contact sheet of the preview for the transitions, before the final render. Check: faces not covered by titles, effects or flames; heads joined by necks; hands really touching what they hold; Hindi letters joined correctly; no empty or overexposed frames. After mixing, check size 1080x1920, length and sound level.

Send the MP4 to the user, with one line on what did not work well.

### After the reel, when the user asks
- **Instagram caption:** Hinglish, 2-3 lines with the lesson of the story, the name of the granth (or "lok katha"), no false clickbait ("99% log nahi jaante"), 5-8 fitting hashtags, plus a pinned comment that asks people for their opinion.
- **YouTube:** a title (plus one alternative) with #Shorts, a short Hindi + Hinglish description with source, lesson, "जय ..." comment and subscribe line, and comma-separated tags ready to paste.
- **Topics:** only stories that really stand in a granth or a known lok katha; say openly what is confirmed and what is not. Use plain web search, not paid tools.

## 6. Rules
- Sound must be rich in this style, with a scene-following score (user's request, 22 Dec 2026): see section 4. Still no whoosh or ting on every cut or caption.
- Show deities with respect: never comic.
- Do not copy another page's characters, pictures, logo or watermark. Style and camera ideas are fine.
- Never commit the user's voice files, or any key or personal detail.

## 7. Keep GitHub up to date
The user wants every improvement to this skill saved on GitHub, so they never re-upload it. When a character, world, effect, fix or rule is added or changed:
1. Put it in `skill/mythology-2-5d` in the repo, and update this `SKILL.md` if the way of working changed.
2. Check it with a still or the 270px preview.
3. Commit only that folder and push to `main`. Never force-push. Leave the other skills in the repo alone.
4. Tell the user in one Hindi line what was updated.

Do not push finished videos, voices or one-off story files unless the user asks.
