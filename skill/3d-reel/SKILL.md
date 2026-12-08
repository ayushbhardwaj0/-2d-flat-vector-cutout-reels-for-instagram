---
name: 3d-reel
description: Makes the user's 9:16 Hindi mythology reels (सनातन रहस्य) in their approved 3D toon style - topics, Puran-Paper-style scripts, character sheets, and the final reel from their MP3 + SRT with karaoke captions, title boxes, mood music, thumbnail and title/description/tags.
---

# 3D Reel (सनातन रहस्य · @sanatan_rahasya2)

The user's complete pipeline for Hindi mythology reels for Instagram Reels and YouTube Shorts (9:16, 1080x1920, 30 fps) in the **real 3D cel-shaded toon style**. The style was first set by the Kedarnath reference reel and then upgraded from the user's Puran Paper reference reels. Every rule below came from the user's own feedback (Nov-Dec 2026).

## Talking to the user
- Reply in **short, simple Hindi** (Hinglish is fine if they write Hinglish).
- The user is non-technical: no code talk, one-line progress updates.
- After delivering a video, add one honest line about what did not come out well, or say that everything went fine.
- When unsure (which deity form, who speaks, which weapon), ask one short Hindi question.

## The code lives on GitHub (always start here)
```bash
rm -rf ~/mvk && git clone --depth 1 https://github.com/ayushbhardwaj0/-2d-flat-vector-cutout-reels-for-instagram ~/mvk && cd ~/mvk && npm install
```
- If the clone fails because the repo is private, call `add_repo` (owner `ayushbhardwaj0`, repo `-2d-flat-vector-cutout-reels-for-instagram`, access `push`) and clone again.
- The full technical rulebook is `~/mvk/skill/mythology-viral-kit/SKILL.md` (rules 17-42, sections "Real 3D toon" and "Procedure"). Read it before building. When a rule there and a rule here differ, **the newer, higher-numbered rule wins**. For example, rule 15 "no music" is replaced by rules 35-37 "mood music in every reel".
- Approved character pictures are in `~/mvk/skill/mythology-viral-kit/reference/`. Look at them before using those characters.
- **After every improvement** (a new character, set or rule), update the code and the rulebook, commit, and `git push origin HEAD:main`, so the next chat gets it automatically. Use `git -c push.negotiate=true push -q origin HEAD:main`.

## Workflow, step by step
1. **Topics.** When asked, give viral topic ideas: deep, little-known Sanatan mysteries, plus topics tied to upcoming festivals. Each topic gets a direct-question hook.
2. **Script.** Use the Puran Paper blueprint (rulebook rule 26 and rule 40):
   - **0-2.5 s:** cold open on the climax (a cry plus the shock line).
   - **Twist**, then **"क्यों?"**, then escalation, then the question again with a promise.
   - **Story**, then the climax revisited.
   - **"यही था जवाब:"**, then the scripture source with a modern payoff (temple, festival).
   - **CTA:** "अपने उस दोस्त के साथ शेयर कीजिए जिसे … पसंद है… सनातन रहस्य को फ़ॉलो कर लीजिए… कमेंट में लिखिए …" plus the deity chant.
   - Lines are 3-8 words. Format for ElevenLabs v3: English emotion tags in [ ], a separate box for each speaker. Folk beliefs are said as "मान्यता है…".
3. **Characters.** Before building any new deity or being:
   - Search the web for its form: colour, arms, weapons, vahan, attire.
   - Build it in `src/toon/people.tsx`.
   - Show an **HD character sheet** (a full shot plus a close-up for each character, rendered with `tools/stillsHD.sh`). **Wait for approval.** Fix whatever the user points out and show it again.
   - Once approved, save the design: the reference image, a rule in the rulebook, and a memory note.
   - **Unknown temple or deity:** if a temple, place or deity in the script is one you are not sure how it really looks, tell the user in Hindi and ask them to send a Google image of it. Study that image carefully (shape, colours, key features), build it to match, then render. Temples are built recognisably like the real one (see `src/toon/badri.tsx`: painted facade textures + 3D roof/stairs/crowd).
4. **Build the reel** when the user sends the **MP3 + SRT**. Follow the rulebook "Procedure":
   - Timing comes from the silences in the audio.
   - Write a scene plan table first.
   - Write `src/data.ts` and `src/scenes.tsx`.
   - Check stills on a contact sheet.
   - Render with `--gl=swiftshader --concurrency 2 --crf 16`.
   - Do the music mix.
   - Deliver a high-quality MP4 that downloads easily on a phone.
5. **Packaging.** Make a bright thumbnail with the hook in Puran Paper word tiles (`ThumbTitle`, rule 50): one tile per word, colours alternating yellow-white-yellow-white, 2 rows at the top or at the bottom (whichever does not hide a face), always inside the safe zone (y 160-720) so nothing is hidden in the Instagram grid or under the Reels buttons; the title and thumbnail must say the same promise. Write the title, description and tags. Ask: "ship it, or change it?"

## Look and camera
- **Colour grade:** bright, clear daylight (blue sky, white 3D clouds, everything visible), 5% less than full bright. The canvas filter is `saturate(1.12) contrast(1.06) brightness(0.95)`. Go dark or red only for anger or night moments.
- **Sky:** use realistic `SKY[time]` and white `<Clouds/>`. Never draw stripe or ray beams in the sky. Use the sky-dive camera 2-3 times per reel: circle through the clouds and come down into a close-up.
- **Cuts:** cut every **~2.5-3 s**, and keep the camera moving inside every shot with a gentle hand-held float. Mix shot types: drone, extreme close-up, over-the-shoulder, aerial, god-ray, storm.
- **First shot:** always the **climax seen from the front**, with the face and action clear and an Impact flash on the shock word. Never open from behind.
- **Framing:** medium shots, so characters never look too big on a phone; crowns are never cut. Two-character confrontations are left vs right. Full body only in wide shots.
- **Environment follows the script:** Kailash when the story is on Kailash, a forest when it is in a forest, and so on.
  - Swarg and Vaikunth are bright divine realms.
  - Anger, curse or tandav means a stylised storm: `StormSky`, `Lightning`, `Rain`, embers.
  - Blessings get falling petals.
  - Every grass or forest scene gets realistic flying birds.
- **Bodies:** slim, natural, straight arms, never crooked. Multi-armed deities get arms in pairs. Necks are always visible. Animals look real.
- **Faces:** rishis always have long beards, and their lips stay visible between moustache and beard. Brahma always sits on a lotus. Vishnu's Sudarshan spins flat on his finger.

## Text on screen
- **Karaoke captions:**
  - Placed low at ~77% of the frame height (`top 722` of 960), never near a close-up's mouth.
  - Exactly the SRT words.
  - Hind 700, 28 px, white with a thick dark outline; the active word is yellow `#FFD23A`.
- **Title boxes:**
  - At the top, below the iPhone notch (`top 132`), at most **4 boxes** on screen.
  - Key-word box colours carry meaning:

    | Colour | Used for |
    |---|---|
    | **Yellow** | default |
    | **Blue** | Vishnu, Krishna, Ram, divine weapons |
    | **Purple** | sages, maya, mystery |
    | **Red** | asura, death, curse, anger |

  - Small joining words stay white. Force a colour with `{y:|b:|p:|r:word}`.
- **Small white pills with a bullet** for:
  - names ("• युधिष्ठिर")
  - time jumps ("• 36 वर्ष बाद")
  - places
  - scripture sources ("• स्कंद पुराण • काशीखंड 31.149"), always shown when the answer is revealed
- **End card:** chant boxes plus a follow pill for `@sanatan_rahasya2`.

## Sound and music
- **Lip-sync** for speaking characters. Narration keeps mouths closed.
- **No whoosh on cuts and no shimmer "tong".** The temple bell is fine for divine moments.
- **Mood music in every reel,** softly under the voice: ducked to ~20% (music at about −17 dB with sidechain compression, `loudnorm -14`), so the voice is always clear.
  - Made in code, because music sites are blocked: `tools/make_music.py` and `tools/score.py '[[mood,s,e],...]' TOTAL out.wav`.
  - Moods: `rahasya` (hook, mystery), `utsav` (celebration), `krodh` (damru-led anger, 150 bpm), `yuddh` (war), `karuna` (sorrow), `dhyan` (peace), `darshan` (divine appearance).
  - Always include **tabla**.
  - Use the 25-instrument library `tools/instruments.py`, choosing instruments that fit each scene.
- **Never** any electronic, beam-like, hum, drone, riser, wobble or synth-shankh tone. Acoustic Indian instruments only.

## Approved characters (do not change without the user's approval)
`SHIVA`, `SADASHIVA` (camphor-white, five faces), `PARVATI`, and the Shiv-Parvati simhasan scene, `GANESHA`, `SHANI` (Rajput upturned moustache), `INDRA` (lotus held upright). The details are in rulebook rules 30-32 and 41-42; the pictures are in `reference/`. Older approved looks are in `people.tsx`: Brahma, rishis, Vishnu, Yama, Vidura, Pandavas and others.
