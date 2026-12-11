---
name: mythology-viral-kit
description: Builds a 9:16 Hindi mythology reel (MP4) from the user's voice MP3 + SRT in a royal 2D flat-vector cut-out style - glossy jewelled gold crowns, lip-sync, shining kundal and kavach, lightning and action sound effects - with code-made deity, rishi, Ravan, king and asur puppets, gold Hindi titles and captions. Use when the user sends an MP3 + SRT for a mythology reel.
---

# Mythology Viral Kit (Hindi mythology reels)

Turns **a Hindi voice MP3 + its SRT** into a finished vertical reel (1080x1920, 30 fps) for Instagram Reels / YouTube Shorts in a flat-vector devotional style: deity characters built from separate SVG parts (head, crown, every arm and weapon move on their own), yagya-fire / night / Kailash backgrounds with embers, snow, stars and god rays, a two-line gold scene title at the top and a short dark caption pill at the bottom with the key word in gold. Everything (code, font setup, sound effects) is inside this skill; no other skill is needed.

## Talking to the user (always)
- Reply **in Hindi**, short and simple (Hinglish is fine if the user writes Hinglish). The user is non-technical: one short line per update, no code talk.
- The only job: when the user sends the voice **MP3** and its **SRT**, build the video and give the MP4.
- **Never write a story or script yourself in this skill.** If the user sends only a topic, reply: "वीडियो बनाने के लिए Voice की MP3 और SRT फाइल जरूरी हैं।" If the MP3 or SRT is missing, ask for the missing one.
- After delivery, add exactly one line saying what did not work well in the video; if nothing, say that everything went fine.

## Rules
1. Captions show **exactly** what the SRT says, word for word. Never change, fix or add words.
2. Do not copy another page's characters, pictures or designs. This kit's characters are original; build new ones the same way.
3. No politics, no attack on any religion, no hatred, no insulting real people, no medical or financial advice in the video. Show every deity respectfully.
4. Never promise earnings, views or reach.
5. Deliver the finished MP4 file (SendUserFile).
6. **Every scene must show exactly what the voice/SRT says at that moment** - the user checks small details. Match the same character, pose (sitting / standing / meditating / fighting / lying / flying), place, time of day, action, emotion and objects. Examples: "शिव ध्यान में बैठे थे" -> Shiv seated in padmasana with calm eyes (`sit calm`), never standing; "रात" -> night background; "यज्ञ" -> yagya fire; "क्रोध" -> anger (third eye, fire light, boom); "आशीर्वाद" -> raised blessing hand. Never swap in an easier pose, a different character or a generic scene. If the needed character, pose or prop does not exist yet, build it first in `deva.tsx` / `deva2.tsx` in the same style, then use it.

7. **Arms always straight and natural.** Arms hang straight at the sides or swing as one straight limb; the elbow bends at most ~28° (`RArm` caps it with `MAX_BEND`). Never zig-zag, broken or crooked arms, never hands-on-hips with sharp elbows, never a visible gap at the shoulder or elbow. For the older `<Arm>` rig in deva.tsx/deva2.tsx keep `a2` within +-28 as well. Check arms on every contact sheet.
8. **Royal look is the default** (see "Royal style"): every crown is the glossy `RoyalMukut`, every scene includes `<RDefs />`, and night/palace/court scenes use `BgRoyalNight`.
9. **Lip-sync:** whenever a character speaks in the SRT (dialogue, not narration), put that speaker's time windows in `SPEAK` and pass `talk={mouth('<who>', t)}` to that character; the mouth then opens and closes with the voice loudness frame by frame. Narration with no on-screen speaker: mouths stay closed (blink + eye glances only).
10. **Every action has its sound, at the exact frame:** strike, arrow, laugh, roar, lightning, conch, damru, magic. See "Lip-sync, shine, weather and action". Big hits also get `shake` and a short flash.
11. **When unsure, ask the user** (in Hindi, one short question) instead of guessing: e.g. which deity form, whether a character speaks or is narrated, which weapon.

12b. **Multi-armed deities: arms come in pairs, half from each shoulder** (Vishnu 4 = 2 left + 2 right, Durga 8 = 4 + 4, Ganesh/Lakshmi/Brahma 4 = 2 + 2), in every pose including seated and reclining.
12a. **Heads always join the body through a visible neck (Heads always join the body)** - in every pose (standing, seated, reclining) the chin sits on the shoulder line and a skin-coloured neck connects head and torso; never a floating head or a gap. Check this on the contact sheet.
12. **Every character fully inside the 9:16 frame - never cut by the screen edge.** The whole figure (crown tips, all heads, all arms and weapons, trishul/bow tips) stays inside x 20..520 of the 540-wide design space, below the title (y > 135) and, for full shots, feet above y ~830. Remember the Stage push-in zooms toward the end of a scene, so keep ~25 px extra margin at the sides. Ravan: `RoyalKing heads={10}` squeezes its head spacing automatically to fit (`margin` prop, default 26) - never place him so heads go off-screen, and for a 10-head close-up use `s` <= 1.05 with `x` near 270. Many-armed deities (Durga 8 arms, Vishnu, Ganesh, Lakshmi) and long weapons: check their widest frame. Close-ups may cut the body at the bottom only (waist/legs), never the heads, crowns or side heads.

13. **Background follows the voice and text of every scene.** Read each scene's SRT words and pick the background for that exact situation: the place (where), the time of day (when) and the mood (anger, peace, sorrow, war, divine). Change the background whenever the place or time changes, even mid-story. Never reuse one background for the whole reel when the story moves. If no listed background fits, build a new one in `src/bgs.tsx` in the same style (gradient sky + layered flat silhouettes + something that moves) before using it.

14. **Animals, chariots and night scenes as the words say.** If the SRT names an animal, vahan or chariot (घोड़ा, रथ, हाथी, ऐरावत, सिंह, नंदी, गाय, हिरण/स्वर्ण मृग, नाग/शेषनाग, गरुड़), show it with the rigs in `src/animals.tsx`, moving (walk/gallop/roar/flap), with its sound. "रात" -> the night version of the background (`time="night"`: stars, moon, dark ground). Battles show waving flags (`Flag`, `Army`), arrows flying (`ArrowVolley`, `ArrowClash`) and galloping chariots (`Rath`).

15. **Sound only where it matters (user preference).** No background music bed and no whoosh on every cut (`BG_PAD` / `CUT_WHOOSH` in `Video.tsx` stay `false`). Put an SFX only on the few big story moments the voice or picture calls for: a deity appears, a key reveal/twist, a curse or anger, a strike, lightning, a roar. Roughly one sound every 8-10 s at most; never a ting on every caption or scene. When in doubt, leave it silent.
16. **Pleading / pranam = hands joined.** When the SRT says someone begs, pleads, prays or bows (गुहार, विनती, प्रार्थना, प्रणाम, हाथ जोड़े), show both hands joined in front of the chest: `RoyalKing namaste` (both arms visible, palms together). Never hide an arm behind the body in such a pose.
18. **DEFAULT LOOK = reference 3D toon style (user's choice, Dec 2026).** Every new reel is built in REAL 3D with `src/toon/` (three.js, cel-shaded, textured, shadows) instead of the 2D SVG kit, unless the user asks for the old 2D style: see "Real 3D toon". For every place and character, first search the web for how it really looks (or how the scriptures describe it), then build it in 3D. Use karaoke captions (`CAPTION_STYLE = 'karaoke'`) and tag titles (`TITLE_STYLE = 'tag'`) in data.ts for that look. Always show an asset sheet first and wait for approval.
17. **3D world when the place is a real landscape (user's chosen look).** For mountains, Himalaya, Kedarnath/pilgrimage places, valleys, meadows, rivers, snow peaks, forests and open battlefields, use a low-poly 3D world (`World3D`, see "3D worlds") with a moving camera (fly-through, drone follow, orbit, crane), and put the 2D puppets inside it with `actors`. Keep the flat 2D backgrounds for palaces, courts, temples' interiors, Lanka, Swarg, Patal, cosmos and close emotional shots. Never leave a 3D camera still: every 3D scene has a camera move.

19. **Sky must look real (3D toon reels).** Never draw "ray fan" / stripe beams (`SkyRays`) in the sky. Use `SKY[time]` from `src/toon/sky.tsx` as the Scene3D `sky` (day / morning / sunset / dusk / night), fog = `SKY_FOG[time]`, white 3D cumulus `<Clouds f time />` in every outdoor scene (SeaShrine, Battlefield, KedarExterior already include them) and a soft `<SunGlow />` instead of rays.
20. **Sky-dive shots:** in every reel use the sky-dive camera at least 2-3 times (opening, a big reveal, a character entry): `<CamRig shot={camSkyDive(f, dur, target, { endR, endH, turns })} />` starts up among the clouds looking at the horizon, circles (`turns` 0.4-0.6) while coming down, tilts down and ends on a front close-up of the character/object at `target` (face height). Scene length 4-6 s for it. Demo: `src/scenes.sky-demo.tsx`.
21a. **Sets + looks for Mahabharata stories (`src/toon/vidura.tsx`, people.tsx):** `Ashram` (hut, banyan, yagya-kund, `chest`), `StakeGround` (shool field at sunset), `Yamlok` (fire pillars, lava, `Throne`), `Buffalo` (Yama's vahan), `PalaceHall` (Hastinapur court + throne), `MaidHut` (cradle), `DeepForest`, `SoulFlow` (life-light moving between two bodies), `Tree`, `Hut`, `Stake`, `Treasure`. Looks: `YAMA, MANDAVYA, VIDURA, YUDHISHTHIRA, DHRITARASHTRA (blind: eyes always closed), KING, SOLDIER, THIEF`; items `danda, pasha, bundle, mala`. A seated (kneel) character on a `Throne` of height h sits at y = h + 3.2. Only blind characters get closed eyes; never give a sighted hero `sad` eyes that read as closed in a sheet. Example reel: `src/scenes.vidura.tsx` (+ `data.vidura.ts.txt`).
21. **Vishnu's Sudarshan chakra spins FLAT (horizontal) on the raised index finger** (item `chakra`, it auto-levels in world space with a slight tilt toward the camera); never a vertical wheel.
22. **Polished characters (people.tsx):** rim-lit 5-step skin (`skinMat`), almond kajal eyes with iris + catch-lights, arched brows, lips, cheek blush, human nose (bridge, rounded tip, nostril wings, nostrils, side shade), hands with fingers (curl around held items), folded dhoti with gold hem, kamarbandh, armlet gems, anklets, uttariya scarf for deities with a sash, detailed kirit crown and a glowing jewelled halo. Every new character gets these automatically; keep this level of detail.

23. **Story FX learned from the Puran Paper reference (use in every 3D reel):**
   - **Cold open on the climax:** the first 1-2 s show the story's biggest moment (curse, strike, kick, transformation) with `<Impact f at x y />` overlay + `shake(f, at)` added to the camera (`addV`), THEN the hook question.
   - **Name tags:** the first time a character appears, pop a `<NameTag text="विष्णु" x y px py at />` pill (add a relation when useful: "ब्रह्मा · भृगु के पिता").
   - **Anger changes the world:** krodh/curse/wrath scenes switch to `SKY.krodh` + `SKY_FOG.krodh`, `<Clouds time="krodh" />` storm clouds and rising `<Embers />`; cut to it with an `Impact` flash.
   - **Bright divine realms:** Swarg / Vaikunth / Brahmalok use `SwargLok` (floating islands, terraced gardens, golden `Pavilion`, waterfalls) from `src/toon/lok.tsx`, never a dark set.
   - **Petals:** `Petals3D` in blessing / divine / wedding scenes.
   - **Emotions:** `tears={0..1}` on Character for sorrow; `expr="shock"` (wide eyes, open mouth) with the `GASP` arm (hand on chest) for shock.
   - **Halo:** devas like Brahma use `haloStyle: 'sun'` (two rings of sharp golden/red spikes, slowly turning).
   - **Crowds:** temple / festival / ending scenes use `<Crowd rows cols dir />` of walking devotees.
   - **End card:** last scene shows `<FollowPill handle="@sanatan_rahasya2" />` (bell rings) while the CTA line plays.
   - Source pill shows "शास्त्र · <ग्रंथ>" for scripture and "मान्यता · <परंपरा>" for folk belief.
   Do NOT copy the reference's 2D paper-cutout characters or its cartoon clouds; keep our 3D toon characters and realistic sky. Demo: `src/scenes.fx-demo.tsx`.

24. **Rishis and Brahma (user's reference images, Dec 2026):**
   - Old rishi = `RISHI` (also `MANDAVYA`): long white open hair down the back + top knot with rudraksh band, long white beard (chest length, lips always visible between moustache and beard), tripundra, saffron cloth draped over the left shoulder (`chest: 'drape'`), two rudraksh malas. Meditation = `pose.sit: 1` (padmasana) with `GYAN` arms (hands resting on the knees, index finger + thumb forming a ring: `mudra: 'gyan'`), on `<LotusSeat kind="gold" />` or a mat/rock.
   - Middle-aged rishi = `RISHI_YUVA`: dark brown hair + bun, dark beard, tripundra, saffron dhoti + yellow uttariya.
   - Brahma = `BRAHMA`: four heads (three faces visible; the side faces look OUTWARD: left face to the left, right face to the right), golden crowns, white beards, four arms with `BRAHMA_ARMS` (mala, kamandal, padma, Vedas), flower garland, red drape, sun halo. ALWAYS seated in padmasana on `<LotusSeat kind="pink" />` with the `<Hamsa />` beside him; only in walking scenes show him standing with legs.

24a. **Lips + moustache must look real:** lips are extruded real shapes (`upperLip` with a cupid's bow, fuller `lowerLip`, dusky-rose colour, no cartoon line); talking parts them over a dark mouth with teeth + tongue. Beards follow the user's rishi reference: full, wavy, layered locks in 3 shades (back layer wide + front layer tapering), joined to the sideburns and the moustache, lying over the chest and tapering to a point at mid-chest for rishis (short for elders). The moustache (`moustacheHalf`) is bushy, starts UNDER the nose at the centre and drapes over the upper-lip edge to past the mouth corners, never out of the nose sides.
25. **Quality (engine):** `Scene3D` renders with soft shadows, a light cinematic grade (saturation +12%, contrast +6%) and a soft vignette. **Character / asset sheets are always HD:** render each panel with `tools/stillsHD.sh` (`--scale=2`, 2160x3840) and downsample with LANCZOS to 1080x1920, then tile 3 per row (3240 px wide) into one JPEG (quality 92). Never send small blurry tiles. (`EffectComposer`/postprocessing bloom does NOT work inside Remotion's ThreeCanvas: the frame comes out blank; keep `post=false`.)

26. **Script blueprint (Puran Paper reference, Dec 2026) — use for every new script, and build the scenes to match:**
   | time | beat | example (reference) | visuals |
   |---|---|---|---|
   | 0–1 s | **Cold-open cry**: 1–2 word exclamation by a character at the climax | "प्रभु!!" | climax shot, character gasp |
   | 1–2.5 s | **Climax act in one line**, the shock word last | "भगवान विष्णु की छाती पर… एक ऋषि ने लात मार दी!" | `Impact` + shake + flash on the shock word |
   | 2.5–7 s | **Twist**: the unexpected reaction | "और भगवान ने… उसी के पैर दबाए!" | reaction close-up |
   | ~7.5 s | **"क्यों?"** alone | "क्यों?" | quiet wide shot |
   | 8–15 s | **Escalation**: 2–3 bigger stakes, each a short punch | "इसी ऋषि पर महादेव ने त्रिशूल उठाया… ब्रह्मा भी भड़क उठे। और इस एक लात की कीमत… लक्ष्मी ने वैकुंठ छोड़ दिया।" | fast cuts, krodh sky |
   | 15–20 s | **Question again + promise** | "भगवान झुके क्यों? जवाब थोड़ी ही देर में।" | sky-dive / establishing |
   | body | **Story**: place + the central question → hero intro with NameTag → his plan in dialogue → each test = action, dialogue, reaction | "सरस्वती किनारे… सबसे बड़ा कौन? परखने गए… महर्षि भृगु।" | one scene per line |
   | end-30 s | **Climax revisited** in full, now with context + dialogue | "उस छाती पर… मार दी! प्रभु!" | same climax shot again |
   | end-20 s | **Answer**: starts with "यही था जवाब:" | "यही था जवाब: लात खाकर भी जिसे अपमान नहीं लगा, वही सबसे बड़ा माना।" | gold light |
   | end-15 s | **Source + modern payoff**: "<ग्रंथ> के अनुसार…" + link to today (temple, festival, custom) | "जिसे भक्त आज… वही श्री वेंकटेश्वर हैं।" | real place / crowd |
   | last 6 s | **CTA** (user's wording): polite share + "ऐसी ही वीडियो देखने के लिए सनातन रहस्य को फ़ॉलो कर लीजिए" + deity chant. Never "जो … का दीवाना है, उसे भेजिए". | "अपने उस दोस्त के साथ ये कहानी ज़रूर शेयर कीजिए, जिसे महाभारत पसंद है। ऐसी ही रहस्यमयी कहानियों के लिए सनातन रहस्य को फ़ॉलो कर लीजिए… और कमेंट में लिखिए… जय श्री कृष्ण!" (always end: follow → "कमेंट में लिखिए…" + the deity chant) | `FollowPill` |
   Lines are short (3–8 words), dialogue lines are separate boxes per speaker (ElevenLabs v3, English [tags], no {}), and every folk-belief point is said as "मान्यता है…".

27. **Natural bodies + living nature (user, Dec 2026):** arms are slim and natural (no body-builder arms), straight, never crooked. Animals must look real: e.g. `Dog` (ekl.tsx) has a deep chest, tucked waist, continuous jointed legs, long muzzle, erect ears, curled tail, coat shades. Every grass / forest / garden / village set has realistic flying birds (`Birds3D` in fx.tsx: green parrots with long tails + sparrows, flapping, circling low enough to cross the frame) — already built into Ashram, DeepForest, ArcheryGround, KhandsaTemple, SwargLok.

28. **Cinematic framing + motion (user, Dec 2026):** characters must not look too big on a phone: `CamRig` automatically pulls close shots back (+up to 6 units) and adds a gentle hand-held float on every shot (film/game feel); frame faces as medium close-ups (head + chest), never crowns cut off. Walking characters use `pose.walk: 1` (body bob, sway, stepping feet, arm swing) — never slide a still character. Captions are 27 px (karaoke) and tag titles 34 px so they don't dominate the screen. Shadows use plain PCF (faster than soft, same look).

29. **Caption + title-box placement (reference reel, Dec 2026):** karaoke captions sit LOW at ~77% of the height (`top: 722` of 960), never near a close-up's mouth: Hind 700, 28 px, white with a thick dark-brown outline (`WebkitTextStroke 5px #2A1A0E` + `paintOrder: stroke fill`) and a solid drop shadow, the active word yellow `#FFD23A`, no box. Top title words are separate off-white boxes (`#FBF7EE`) with a 3 px black border and a hard black offset shadow, black Hind 700 text, starting at `top: 132` (about 14% down) so the iPhone notch / Dynamic Island never hides them. Key words get YELLOW boxes (`linear-gradient(#FFE89A,#EFC45A)`) like the reference: mark them `{word}` in the title, or by default the first word and every 4+ letter word except question words (क्यों/किसने/कैसे/क्या/कौन) are yellow; short words (का, को) stay white.

30. **Lord Shiva = the approved `SHIVA` look (user-approved Dec 2026, reference: `skill/mythology-viral-kit/reference/shiva-approved.jpg`, sheet `src/scenes.shiva-sheet.tsx`).** Always use `<Character look={SHIVA} .../>` unchanged: light ash-blue skin with a dark-blue Neelkanth throat; brown jata bun wrapped in a rudraksh spiral with long brown hair down the back; a THIN crescent moon on HIS right side of the bun (screen-left), round back against the jata, horns opening outward; Ganga springing from the top of the jata; tripundra with a realistic vertical third eye in its centre; teal Vasuki coiled 3 times on the neck, hood upright beside the face (not over it) with a forked red tongue; three long rudraksh malas, rudraksh on both upper arms and wrists, gold hoop earrings; leopard-print mrigchhaal dhoti + a slim shoulder drape and a red waist sash; NO halo ring. Trishul (bronze-gold, damru tied crosswise, red ribbons) is ALWAYS in his RIGHT hand (`arms[1]`, `itemRot: [180, 0, 26]` when hanging) or planted beside him when seated. Meditation = padmasana + gyan mudra on a rock with a tiger-skin rug (`TigerRug`, `Rock`); surroundings = `Kailash` (snowy Kailash peak + Himalaya inside the frame). Do not redesign him without the user's approval.

31. **Sadashiva (Panchamukha, supreme form) = the approved `SADASHIVA` look (user-approved Dec 2026, reference `skill/mythology-viral-kit/reference/sadashiva-approved.jpg`, sheet `src/scenes.sadashiva-sheet.tsx`).** Same attire as `SHIVA`, but KARPUR-GAURAM camphor-white skin on body and all five faces (never blue), faint blue Neelkanth throat, light slate-grey tripundra with the third eye on every face, five faces (centre + two each side, side heads plain jata without moon/Ganga; moon + Ganga only on the centre head), snake coiled on the neck with no hood, ten arms (`TEN` pose: right main hand trishul+damru, others damru, agni, kapal, pasha, mala, padma, kamandal, abhaya, varada). Standing on a round stone platform or seated in padmasana on a gold lotus, Kailash behind. Do not redesign without the user's approval.

32. **Mata Parvati + the Shiv-Parvati simhasan scene (user-approved Dec 2026; references `reference/parvati-approved.jpg`, `reference/shiv-parvati-simhasan-approved.jpg`; scenes `src/scenes.parvati-sheet.tsx`, `src/scenes.shivparvati-throne.tsx`).** Use `<Character look={PARVATI} .../>` unchanged: fair skin, green blouse with puffed sleeves and gold bands, red-orange saree with gold border, wide gold-bordered pallu over the left shoulder, front pleats, gold kamarbandh; rounded gold Devi mukut with arched front crest + a round gold prabha (chakra) behind it; sindoor parting, maang-tikka, red bindi, small nath, jhumkas on the ear lobes, gold choker + long gold haar with pendant + green mala, bangles; feet with big toe + four toes, anklets, alta and a toe ring. Two arms beside Shiva: right hand abhaya (`{ sx: 30, sz: 25, sy: -30, el: 110 }` - palm to the viewer beside her own shoulder, never crossing), left hand holds an open lotus upright on a green stalk tilted outward (`itemRot: [90, 0, -30]`). Seated scene: `Simhasan` (ornate gold divan, purple cushion) with `pose.bench: 'shiva' | 'devi'` (characters at y = seat + 0.95, `benchH` = that height): Shiva's right shin slants to the floor with a full foot, the left leg folded on the seat with the sole below the right knee, trishul planted on the ground beside his right hand (red cloth wrapped on the shaft, three thin fluttering ribbons), left hand in abhaya; Devi's saree falls in pleats to the floor with both feet showing straight. Both with eyes open. Do not redesign without approval.

33. **Look + on-screen text (user, Dec 2026):** default colour grade = the bright daylight look of `scenes.thumb-ekalavya2.tsx` (clear blue sky, white clouds, green ground, everything clearly visible), with the canvas filter `saturate(1.12) contrast(1.06) brightness(0.95)` (5% darker than full bright). Never make a whole thumbnail or scene dark/red unless the story moment needs anger/night. Title/word boxes in videos AND thumbnails follow the reference reel: key words (names, the big question word e.g. कृष्ण, एकलव्य, क्यों मारा?) in rich YELLOW boxes (`#FFE070 -> #F0B830`), small joining words (का, को, का भाई) in white boxes, black 3-4 px border + hard black shadow, and at most 4 boxes on screen at once.

34. **Puran Paper upgrades (latest reference reel, Dec 2026; demo `src/scenes.demo-pp.tsx`, kit `src/toon/coast.tsx`):** cut every ~2.5 s (a new shot on every caption line, ~65 cuts per 165 s) with the camera always moving inside each shot. FIRST SHOT (0-2.5 s) is ALWAYS the climax seen from the FRONT: the hero's face and action clearly visible, Impact flash on the shock word - never a back view. Later shots mix: low-angle hero from behind, drone top-down over the set (slow rotation), extreme face close-up with lip-sync on dialogue, over-the-shoulder (camera above/behind one character's shoulder, the other faces them), aerial tracking over the landscape, god-ray column (`GodRay`) for divine appearances with falling petals. Sets: `SandGround`, `Rangoli` with diyas, `PalmGrove`/`Palm`, turquoise sea plane, `SmokePuffs`, `Leaves3D` always falling, `Snow` for Kailash weather, birds. End card: real temple shot + "सनातन रहस्य" follow pill. The coastal kit is only one set: ALWAYS build the environment the script names (Kailash -> `Kailash` + snow, forest -> `DeepForest`, palace, battlefield...). SOUND: never use the `shimmer` sfx (the user dislikes its 'tong' ring) and never put a whoosh on every cut (`CUT_WHOOSH = false`); keep `bell` for divine moments.

35. **Mood music made in code (`tools/make_music.py <krodh|dhyan> <seconds> out.wav`):** for anger scenes (Shiva/Rudra krodh, tandav, curse) build a `krodh` cue - fast damru rolls, pounding dhol, dhapli slaps, tanpura drone and shankh swells at ~152 bpm - and lay it under exactly those seconds (cross-fade 0.5 s in/out from the normal track); for meditation/peace use `dhyan` (slow tanpura + soft temple bell). Duck it under the voice like any music (20%).

36. **Mood score in EVERY reel (user, Dec 2026):** download sites (Pixabay, FMA, Incompetech) are blocked here, so the music is made in code by `tools/make_music.py` (moods matched to the two Puran-Paper-style references: tonic D, melody on D-F#-A, 140-160 bpm): `rahasya` (hook / questions / mystery), `utsav` (happy, celebration, wedding), `karuna` (sorrow, tears, death), `darshan` (divine appearance, blessing, temple ending), `krodh` (anger, curse, tandav), `yuddh` (battle), `dhyan` (meditation, peace). In the scene plan add a mood column, then build the whole track with `tools/score.py '[[mood,s,e],...]' TOTAL music.wav` (0.8 s cross-fades) and mix it UNDER the voice: music -17 dB, ducked to ~20% while anyone speaks (sidechaincompress threshold 0.05 ratio 2.5 + the SPEAK-window volume expression), loudnorm -14 LUFS. Typical map: cold open + hook = rahasya (or krodh if the climax is anger), story = by scene, answer/climax = matching mood, source + payoff + CTA = darshan. A user-supplied track can replace any cue. NEVER put any electronic-sounding tone in ANY video: no synthetic shankh/horn, no synth drone/sub hum, no wobbling/vibrato pads, no noise risers, no `shimmer` sfx - the user hears them as an electric 'beam' buzz. Only drum, damru, dholak, TABLA, manjira, bells, tanpura, bansuri, santoor and a steady choir pad. Tabla (user, Dec 2026) plays in utsav (keherwa), karuna (soft dadra), rahasya (soft keherwa), darshan (teentaal) and a `tabla` solo cue (teentaal 120 bpm with tirakita fills).

37. **Instrument library (`tools/instruments.py`, user Dec 2026):** 25 Indian instruments made in code, acoustic-sounding only: strings sitar, veena, sarod, ektara, sarangi; wind/reed bansuri, shehnai, harmonium; melodic santoor, tanpura; drums tabla, dholak, dhol, damru, mridangam, pakhawaj, khol, nagada; metal/jingles manjira, jhanj, ghungroo, chimta, khartal, ghanti (temple bell), gong. `python3 tools/instruments.py tour out.wav` plays them all; `instruments.py <name> out.wav` plays one. Pick the instruments a scene needs (e.g. Krishna -> bansuri, Saraswati -> veena, wedding -> shehnai + dholak, Shiva -> damru + tanpura, temple -> ghanti + jhanj, court -> sitar/sarod, Meera/bhakti -> ektara + khartal) and add any new instrument the story needs in the same style.

38. **Title-box colours change with meaning (latest Mahadev reference reel):** key-word boxes are YELLOW by default, BLUE for Vishnu-family deities and divine weapons (विष्णु, कृष्ण, राम, पाशुपत, सुदर्शन...), PURPLE/lavender for sages, maya and mystery (मुनि, ऋषि, मायावी, रहस्य, तप...), RED for asuras, death, curse and anger (असुर, राक्षस, दानव, मृत्यु, श्राप, भस्म, वध, मारा...); small joining words stay WHITE. Automatic in `chrome.tsx` (word lists BLUE/PURPLE/RED); force a colour with `{b:word}` `{p:word}` `{r:word}` `{y:word}` in TITLES.

39. **Stylised storm (latest Mahadev reference, `src/toon/storm.tsx`, demo `scenes.storm-demo.tsx`):** for anger/curse/tandav/battle skies use `StormSky` (flat layered cartoon cloud puffs with a glowing yellow rim on each puff, 3 parallax banks; mood 'krodh' orange-brown or 'dark' grey-blue), `Rain` streaks, `Lightning` (branching bolt that flickers, with a short screen flash + `thunder` sfx + camera shake) and Embers. Strike lightning exactly on the shock word.

40. **Puran Paper house style - full study of 6 reference reels (Dec 2026):**
   - Length 70-175 s; a cut every 2.7-3.6 s (avg ~3 s); 25-60 cuts per reel.
   - HOOK (0-3 s): open on the confrontation/climax itself (a scream "कृष्ण!", a curse beam, a bow drawn on devotees, the moon dying) + a 2-4 word paradox question in top boxes ("अपने ही भक्तों पर बाण?", "चाँद मर रहा", "माँ का श्राप"). Then the "क्यों?" turn, stakes, story, answer, scripture source, modern payoff (temple today), CTA.
   - Small white PILLS with a bullet at the top for: character names ("• युधिष्ठिर"), time jumps ("• 36 वर्ष बाद", "• 1000 साल बाद"), places ("• प्रभास क्षेत्र") and SCRIPTURE SOURCES ("• स्कंद पुराण • काशीखंड 31.149") - always cite the source pill when the answer is revealed (authority).
   - Framing: medium shots, characters bottom-centre cut at the thigh/knee, two-character confrontations left vs right facing each other; full-body only for wide/establishing shots; one big close-up per emotional beat.
   - VFX: glowing aura/fire outline around an angry character, energy/curse beam between characters, soft halo glow behind deities, lens flares, god-ray columns, big moon / big setting sun backdrops, rim-lit storm clouds, floating cities on cloud banks, fire orbs and smoke columns on night battlefields, falling petals/leaves, stars.
   - Environments always specific: palace halls with carpets and pillars, Kurukshetra night with fires, sea-shore temples at dusk, Kailash, forests with stylised trees, aerial city (Kashi ghats), crowd of devotees for the modern-day temple payoff.
   - End card: big "हर हर महादेव" / deity chant boxes + pill "• कमेंट: जय श्री कृष्ण" + follow pill; ending on the real temple.
   - Music sits low under the voice (stereo music bed ~-23 to -31 dB vs voice), fast percussion pulse ~150-190 bpm with damru/drum tones (130-150 Hz and 345-415 Hz), softer cues in emotional parts - our `score.py` + instruments follow this.

41. **Approved Ganesha + Shani Dev (user approved, Dec 2026 - do not change without approval; `reference/ganesha-approved.jpg`, `reference/shani-approved.jpg`):** `GANESHA` look: GajaHead with big fan ears (pink inner), ONE smooth tapered trunk (`trunkGeo`, no beads/segments) that comes down to the CHEST and then curls up to his left with the tip turned out, one full + one broken tusk, tripundra + red trishul tilak, tall gold mukut, pot belly, yellow dhoti, red uttariya, garland; 4 arms = parashu, padma, modak bowl, abhaya; Mushak with laddoo. `SHANI` look: deep-blue skin, gold mukut, tripundra, grave gaze, RAJPUT upturned moustache (`mustacheUp: true` - full under the nose, tips curl up to points), navy robes, gold + rudraksh; 4 arms = shool (plain trishul), gada, abhaya; black crow vahan; dark-blue night sky. Close-up camera for seated Shani: pos [0,10.4,-12] look [0,9.9,0] fov 40.
42. **Approved Devraj Indra (user approved, Dec 2026; `reference/indra-approved.jpg`):** `INDRA` look: golden skin, tall gold kirit, black moustache, vaishnav tilak, gold kavach, yellow dhoti + red sash/cape; 4 arms = vajra (blue glow), lotus held STRAIGHT UPRIGHT (`item: 'padma', itemRot: [0, 0, -30]`), abhaya, lowered hand; standing on the Swarg cloud floor with falling petals. Airavata not built yet - build it in the same toon style when a script needs it.
43. **Ganesh-janma reel learnings (Dec 2026, `src/scenes.ganesh-janma.tsx`, kit `src/toon/ganesh.tsx`):** SHANI now has TWO arms only (left abhaya, right hand holds the plain trishul upright like a staff: `{ sx: 12, sz: 30, el: 20, item: 'shool', itemRot: [180, 0, 26] }`). Joined hands = `NamaskarArms` (pass `arms: []` to the Character; elbows out, palms pressed, fingers up) - never the old crossed-forearm pose. GARUDA (approved): human body, gold skin, eagle beak, small crown (`crownScale 0.6`), dense golden layered feather wings (`pal="gold"`), mirrored flap must use `rotation z = side * a`. BALAK / BALAK_GAJA = Bal Ganesh (baby, `headScale`). A severed head is shown only reverently: `FlyingHead` (face with closed eyes in golden aura) flying to `Goloka`; never show a headless body (Baby `hide` renders nothing). Every Character is alive by default: arm sway + talking gestures, head nods/turns, swaying hair locks and fluttering drapes (set `still: true` on a Look only for thumbnails); use `walk: 1` with a moving `at` whenever the script says someone arrives/goes. Music sits ~17 dB under the voice (score at -21 dB + sidechain) - user wants it very low.
44. **Smoothness (user feedback on the Ganesh reel, Dec 2026: "kahin kahin atak-atak ke chalta hai"):** near-static stretches (slow sky-dive starts, white cloud shots, very slow push-ins at 14-20 s, 24-32 s, 46-53 s, 61 s, 78-80 s, 113 s of that reel) read as stutter between cuts. Next reels: every shot must have clearly visible, constant-speed camera motion (no ease that stalls at the start/end of a 2.5 s shot; use linear or ease-in-out over >= 0.6 of the shot), avoid all-white cloud frames, keep the hand-held float tiny, and check the render with `mpdecimate` (count dropped near-duplicate frames per shot) before delivering.

45. **Himalaya in winter + falling snow (Puran Paper "Badrinath" reference, Dec 2026; kit `src/toon/himsnow.tsx`, sheet `src/scenes.himalaya-nandi-sheet.tsx`):** whenever the script is in the Himalaya / Kailash / Badri / Kedar valley in winter, or says बर्फ़/ठंड/हिमपात, use `HimalayaWinter` (or its parts) with `sky={SKY_WINTER}` `fog={FOG_WINTER}` and `{winterLights}`: lavender-grey overcast sky (not blue), white snow ground with soft LAVENDER shadow patches (`SnowGround`, `SnowMounds`), dense forest of snow-loaded pines (`SnowPines` + `forestSpots`: stacked dark-teal tiers, EVERY tier capped with a thick white snow cone so the trees read mostly white with thin teal rims; merged into 3 meshes so 300+ trees stay fast), jagged white Himalaya peaks with lavender-grey rock far behind (`HimPeaks`), a frozen turquoise stream with white ice floes (`FrozenStream`), crows (`Crows3D`), chimney smoke (`SmokePuffs`) on any hut. SNOWFALL is ALWAYS on in these scenes and has two layers: 3D `SnowFall` (flat white SQUARE flakes, mixed sizes, tumbling, falling slowly with a slight wind drift, ~7 s top to bottom) around the subject, PLUS `SnowOverlay` in the Scene3D overlay (many small squares + 5-8 big near-camera squares turned ~45°) - the big close flakes give the depth of the reference. Snow never falls in close-ups indoors. Green round bushes with red fruit may dot the snow for colour, as in the reference.
46. **NANDI = the approved white bull (user-approved Dec 2026 after v4; reference `reference/nandi-himalaya-snow-approved.jpg`, sheet `src/scenes.himalaya-nandi-sheet.tsx`; `Nandi3D` in `src/toon/himsnow.tsx`). Do not redesign without approval:** standing, cream-white coat (`#F4EFE6`) with lavender toon shadows, ONE smooth body surface (no balloon segments) with a BIG rounded hump over the shoulders, deep chest, hanging dewlap, long gentle face hanging forward-down with calm half-closed eyes, a thin vertical RED TILAK on the forehead, short ivory horns curving up and out with grey tips, small flat ears, slim legs with dark hooves, thin tail with a dark tuft that swishes. `gait: 'idle' | 'walk'`, `headTurn`, `decor` (red-gold neck band + brass bell; off by default = reference look). Scale 1 = hump at ~8.3 units (people ~10). Body runs along +x: `rotY` 0.3 shows the face 3/4 to a camera at -z; `rotY` ~1.3 walks toward the camera. Use it for Shiva's vahan everywhere (not the old 2D `Bull`, not the seated stone Nandi of the Kedarnath set unless the scene is the temple statue). Fixes the user asked for (keep them): tapered muzzle with a rounded end and pinkish nose pad (no balloon nose), tail rooted on the top of the rump (never floating apart), dewlap tucked against the neck/chest, hump unchanged.
47. **Real-world sound effects (baby cry, cold wind, cow/bull, crowd, door knock...) (reference, Dec 2026):** the reference lays a REAL recorded newborn cry (arching "waaa" bursts, ~5-7 s) under the voice the moment the baby is shown on the rock, and a soft cold-wind howl under the whole snow sequence. Never synthesize such sounds in code (they come out electronic, which the user hates). Get them from a real library: Epidemic Sound through the Higgsfield connector (`search_sound_effects` e.g. "newborn baby crying" -> "Voices, Baby, Newborn, Maternity Ward, Baby Crying" 70 s; "cold wind howling", "bull moo"), `download_sound_effect` (one download per reel, never reuse across reels), then trim and mix at about -20 dB under the voice (cry) / -26 dB (wind), duck with the voice like the music. If the connector or the download is not reachable from the shell, ask the user to send the MP3 (ElevenLabs Sound Effects makes these well too). vidIQ's free SFX library has no baby/wind/animal sounds.

48. **Weapons never pass through another character (user, Dec 2026):** when Shiva (or anyone) holds a trishul / gada / dhanush next to another character, keep a clear gap so the weapon stays in the empty space between them: Shiva's trishul is in HIS right hand, which is on the screen-LEFT side when he faces the camera, so a character on that side stands at least ~7 units away (e.g. Shiva x=-4, Parvati x=+3.2), or stands on his other side. Check every two-person still on the contact sheet for any weapon, arm or prop crossing a body, and keep every animal (Nandi) fully inside the frame.
49. **Standing Shiva holds the trishul IN his right hand (user, Dec 2026):** use `TRI_HOLD` from `people.tsx` as `arms[1]` (`{ sx: 0, sz: 14, el: 80, item: 'trishul', itemRot: [92, 0, 14] }`): upper arm down at his side, elbow bent forward, fist at the waist gripping the shaft, trishul straight upright beside him with its foot near the ground - never a trishul that looks planted on its own or floating away from his hand. Approved frame: `reference/shiva-trishul-hold-approved.jpg` (Shiva x=-2.6 with TRI_HOLD, Parvati x=+3.2, Nandi behind at x=8 in the Himalaya winter set). (Old `TRI` with the arm hanging out is only for far wide shots.)
50. **Thumbnail title = Puran Paper tiles inside the SAFE ZONE (user, Dec 2026; replaces rule 33's thumbnail boxes):** the user's old covers had the top row at y≈132, so half the text was cut in the Instagram profile grid (it shows only the centre 3:4: y 120..840 of 960) and under the Reels header. Always use `ThumbTitle` from `src/toon/thumbtitle.tsx`: one 3D tile per word (Rozha, dark brown, gold rim, bevel slab, alternating ±2° tilt), colours ALTERNATE word by word YELLOW, WHITE, YELLOW, WHITE… (the count carries into the next row; never colour by meaning on covers), 2 rows (max 3, max ~7 words), centred at x≈260. `pos="top"` puts row 1 at y=205 (e.g. शिव के घर में / विष्णु क्यों?); `pos="bottom"` puts the last row at y=680 (e.g. रेत का शिवलिंग / नहीं हिला?) - FIRST look at where the main characters' faces, crowns and key action are: if the top title would cover any of them, use `pos="bottom"` (like Puran Paper's Jagannath and Shiva-skulls covers); the title may sit over bodies/robes, never over a face. Never put title text above y=160, below y=720, or right of x=470. Before delivering, check the 3:4 grid crop (`SafeGuide` overlay / crop y 240..1680 of the 1920 frame). Example: `src/scenes.thumb-ganesh4.tsx`, picture `reference/thumb-safe-zone-preview.jpg`.
51. **Viewer psychology checklist for every script and reel (user, Dec 2026; Insights showed 50-70% leaving in the first 7-10 s):** (1) frame 0 = big emotional close-up + Impact/lightning, voice starts at exactly 0.0 s (trim any silence/laugh/cry/breath before the first word); (2) line 1 = the character's own dialogue with the NAME + an impossible-sounding claim, under 8 words, one breath, no "..." (e.g. "लक्ष्मण! मैं तुम्हें मृत्युदंड देता हूँ!", "हनुमान! आज तेरे राम-लक्ष्मण की बलि चढ़ेगी!"); (3) narrator at 2-6 s: who said it to whom, "आखिर क्यों?", promise of the answer at the end; then a new small open loop every 10-15 s ("लेकिन…", "तभी…") and one big mid-reel twist; answer only at the end; (4) speaker close-ups with lip-sync on key lines; (5) 3-8 word everyday-Hindi lines, big captions, key word yellow; (6) first 10 s a new shot every 1-1.5 s, then every 2.5-3 s, camera always moving; (7) the answer truly surprises and the source pill is shown; (8) CTA "अपने उस भाई/दोस्त को भेजिए जो…" + comment chant; (9) last line ties back to the first. ElevenLabs: before line 1 only delivery tags ([angry], [shouting], [menacing], [emotional, voice breaking]); never [laugh]/[crying]/[sigh] at the start (they add 1-3 s of noise); no "..." in the first two lines; speed ~1.1.
52. **Environment follows WHERE the script is, like a professional editor (user, Dec 2026):** before building, read every line and tag its location, then give that scene its own world; never one background for the whole reel. Fixed homes: **Sadashiva = outside/above the universe in deep space** (`CosmosBg` + `DivineAura` from `src/sadashiv2d.tsx`, realistic procedural nebula/Milky Way from `tools/make_cosmos.py`, floating golden lotus, never rays/stripes); **Vishnu = Kshirsagar** (milky white ocean with soft waves, Sheshnag bed, cosmic sky above); **Brahma = rising from the lotus on Vishnu's navel stalk**; Shiva/Rudra = Kailash; time before creation = empty cosmos fading in from black. Change the set at the exact line where the place changes, and use transitions an editor would (zoom-through, light flash, cross-dissolve) between worlds. The 2D flat style is allowed for these cosmic/creation reels (user approved 2D Sadashiva in cosmos, Dec 2026).
53. **Cinematic full animation, never "video game" (user, Dec 2026):** every shot must feel like a filmed movie, in 2D and 3D alike: (a) the camera ALWAYS moves with eased motion: slow push-in, pull-out reveal, pan/tilt, orbit/parallax, crane up/down, dolly-zoom on shocks; never a locked static frame or a puppet standing still in the middle; (b) layered parallax depth: foreground elements (clouds, particles, petals, mist) pass in front of the character, mid-ground character, background world moving slower; (c) characters act the line: body/head turns, gestures, hair/cloth/jewellery secondary motion, breathing, blinks, lip-sync, eye direction toward whoever they talk to; (d) shot grammar like an editor: establishing wide, then medium, then close-up on the emotion; cut on action or on the beat, with match cuts and motivated transitions (zoom-through, light flash, whip pan, cross-dissolve); (e) light and atmosphere animate: glow pulses, god-light, depth-of-field blur on far layers, film grain/vignette subtle; (f) easing on everything (no linear moves, no snapping). Before rendering, play a 10-15 s test and ask: does this look like a movie or like a game? If a game, add camera motion, parallax and acting.
54. **Every action in the script is SHOWN as a full animated action, never just a pose (user, Dec 2026):** if Shiva throws the trishul, we see the wind-up, the release and the trishul flying through the air with motion blur/trail to the target and the impact; if Vishnu as Varaha digs down, we see the boar running/burrowing downward through earth layers; if Brahma as Hamsa flies up, we see the swan beating its wings and rising past clouds/stars. Example (Lingodbhava): a blazing pillar of light rises in the CENTRE of the screen, camera cranes along it, Brahma-Hamsa racing UP on the upper part and Varaha-Vishnu racing DOWN on the lower part (split movement on one shot, then follow-cams on each). Rule of thumb: for each verb in the line (फेंका, उड़े, भागे, गिरा, काटा, प्रकट हुए) there must be a moving animation of that verb in the shot.
55. **Characters are always alive (user, Dec 2026):** every character on screen blinks on its own irregular rhythm, breathes (chest and shoulders rise and fall, head follows), and sways slightly the whole time, even when silent. In the 2D kit this is now automatic: `autoBlink(f, seed)` + `SeedCtx` in `royal.tsx` (Face, Shiv, Vishnu, Figure and Sadashiva's five heads each blink separately unless a `blink` prop is passed), breathing amplitude ~2.4 px with head bob and micro drift. Never pass `blink={false}` for a whole scene; test with the `BreathTest` composition.
56. **3D reels use the film-style action kit + standard text, medium shots (user, Dec 2026):** the user prefers our 3D toon characters, but with the animation of the 2.5D test: sky-dive/fly-over cameras, textured ground (`CrackGround` from `src/toon/fx25.tsx`), a 3D crowd walking in (`Crowd3D`), flying weapons with light trails (`FlyingItem` + `Trail`), impact dust + ground cracks, water bursts, golden reveal bursts, `FilmGrade`. On-screen text is always the usual Puran-Paper title tiles at the top (colour by meaning: yellow default, blue Vishnu/Krishna/Ram, purple sages/maya/mystery, red asura/death/curse/anger, `{y:|b:|p:|r:word}` to force) plus the karaoke caption low at top 722 (≈75%), via `Overlay` (it now takes `caps`/`titles` props for tests). **Framing:** no face-filling close-ups — keep characters medium/medium-wide (head to waist or knees visible, mid-section of Shiva visible), push the camera back so the whole action reads; titles must never cover the crown/jata. Scripts 60–90 s, words counted before handing over.

## Procedure
0. **Environment:** `node -v` (>=18), `ffmpeg -version`, `python3 -c "import numpy, PIL"` (else `pip install numpy pillow --break-system-packages`), a browser for Remotion: `ls /opt/pw-browsers/chromium_headless_shell-*/*/chrome-headless-shell` or `which chromium google-chrome`; else `npx remotion browser ensure`. If no browser can run, tell the user (Hindi) that video cannot be rendered here and stop. Use `--concurrency` = min(`nproc`, 2).
1. **Get the LATEST kit from GitHub first (always).** The user keeps every update in the GitHub repo `ayushbhardwaj0/-2d-flat-vector-cutout-reels-for-instagram` (code at the repo root, newest rules in `skill/mythology-viral-kit/SKILL.md`), so they never have to re-upload this skill. Clone it:
   ```bash
   rm -rf ~/mvk && git clone --depth 1 https://github.com/ayushbhardwaj0/-2d-flat-vector-cutout-reels-for-instagram ~/mvk && cd ~/mvk && ls src
   ```
   - If the clone fails for access (private repo): in Claude Code call the `add_repo` tool with owner `ayushbhardwaj0`, repo `-2d-flat-vector-cutout-reels-for-instagram`, then clone again.
   - **If the clone worked: open `~/mvk/skill/mythology-viral-kit/SKILL.md` and follow THAT file from here on** (it is newer than this one; its rules, characters, backgrounds and animals win). The project files are already in `~/mvk`, so skip the extraction below.
   - Only if GitHub cannot be reached at all: tell the user in one Hindi line that the newest version could not be fetched and this skill's built-in copy is being used, then create the project from this file: find this SKILL.md (`SK=$(find / -name SKILL.md -path "*mythology-viral-kit*" 2>/dev/null | head -1)`) and write every embedded file:
   ```bash
   mkdir -p ~/mvk && cd ~/mvk && python3 - "$SK" <<'PY2'
   import re, sys, os
   md = open(sys.argv[1], encoding='utf-8').read()
   for path, body in re.findall(r'<!-- FILE: (\S+) -->\n```[a-z]*\n(.*?)\n```', md, re.S):
       os.makedirs(os.path.dirname(path) or '.', exist_ok=True)
       open(path, 'w', encoding='utf-8').write(body + '\n'); print('wrote', path)
   PY2
   ```
   Then in `~/mvk`: `npm install && npm i @fontsource/hind @fontsource/rozha-one`.
   - **When you improve the kit during a session** (fix a character, add a background/animal/rule) and the session can push to that repo: update the code AND `skill/mythology-viral-kit/SKILL.md` there (keep the embedded copies in this file in sync), commit, and push to `main`. Do not ask the user to re-upload the skill for such updates.
2. **Fonts, voice, sounds:** `mkdir -p public/fonts && cp node_modules/@fontsource/hind/files/hind-devanagari-{600,700}-normal.woff2 node_modules/@fontsource/rozha-one/files/rozha-one-devanagari-400-normal.woff2 public/fonts/`. Copy the voice to `public/voice.mp3`. Get its length (`ffprobe -v error -show_entries format=duration -of csv=p=0 public/voice.mp3`), then `node gen-sfx.mjs <seconds>` and `python3 tools/make_rms.py public/voice.mp3 src/rms.json`. If the user gives an Instagram handle, put it in `src/brand.ts`.
3. **Timing:** `ffmpeg -i public/voice.mp3 -af silencedetect=noise=-35dB:d=0.12 -f null - 2>&1 | grep silence_`. SRT blocks may cut mid-sentence: put caption and scene boundaries on real pauses (a caption ends at `silence_start`, the next starts at `silence_end`). `TOTAL` = voice length + 1.5 s; the last scene ends exactly at `TOTAL`.
4. **Scene plan first (mandatory):** before writing code, read the full SRT and write a table, one row per scene: time | exact SRT words | who | pose | place + time of day -> background (rule 13, table in "Backgrounds by situation") | action + props | emotion | SFX. Check every row against its SRT words (who, pose, place, action). Only then write the files.
5. **Write the two story files** (the embedded versions are only a 12 s EXAMPLE: replace their contents completely):
   - `src/data.ts`: `TOTAL`, `CAPS`, `TITLES`, `SPEAK` (keep `{}` unless a mouth is animated), `SFX`.
   - `src/scenes.tsx`: one component per scene + the `SCENES` list.
6. **Verify before rendering:** for each still, compare it with its SRT line: right character, pose, place, action? Fix any mismatch before rendering. Then: `npx tsc --noEmit`; render one still per scene and per tricky caption (`npx remotion still src/index.ts StoryVideo out/f_N.png --frame N --browser-executable=<browser>`), tile them with PIL into one contact sheet and LOOK at it. Render each scene twice: near its first frame and at its LAST frame (the push-in zoom is largest there). Fix: any character, head, crown, arm or weapon cut by the frame edge (rule 12); crown or head touching the title, content under the caption, caption wider than the frame, broken conjuncts (प्रस्थान, सुदर्शन, वैकुंठ, क्रोध). Never render blind.
7. **Render (high quality):** `nohup npx remotion render src/index.ts StoryVideo out/reel.mp4 --codec h264 --crf 15 --overwrite --concurrency 2 --browser-executable=<browser> > out/render.log 2>&1 &` and poll `tail -c 200 out/render.log` until done (about 4-5 min per 60 s on 2 cores). Do not end the turn while it runs.
8. **Deliver in HIGH QUALITY for Instagram (user preference, always):** `ffmpeg -y -i out/reel.mp4 -c:v libx264 -preset slow -crf 17 -maxrate 12M -bufsize 24M -profile:v high -level 4.1 -pix_fmt yuv420p -r 30 -c:a aac -b:a 192k -ar 48000 -af loudnorm=I=-14:TP=-1.5:LRA=11 -movflags +faststart final.mp4` (H.264 High, 1080x1920, 30 fps, up to ~12 Mbps, AAC 192k 48 kHz: what Instagram Reels accepts at its best quality; a 60 s reel is roughly 40-80 MB). Never deliver the small low-bitrate version; `ffprobe` must show 1080x1920, 30 fps, duration = TOTAL; look at 3-4 frames of final.mp4; send it with SendUserFile plus the one-line note (Hindi).

## Writing scenes
- **Design space 540x960** (rendered x2). `<Stage dur push? origin? bg?>` wraps a scene; its children must be SVG elements. Put `<Defs />` first in every scene (gradients).
- Safe zones: the title occupies the top ~130 px, the caption sits around y 780-810. Keep heads and crowns below y 135 and important content above y 770.
- A scene is `({t0, dur}) => ...`; `const { f, t, lf } = useT(t0)`; `sp(frame)` = spring 0->1; `blinkAt(f)` for blinking.
- **Scene length 3-7 s**, new scene at a pause and at every change of place, character or emotion. Every scene moves: character entry (rise from below with `sp`, slide in from a side), slow push-in (`push` 0.05-0.1, `origin` toward the action), idle sway (built into the characters), particles.
- **Background by mood:** anger, war, yagya, curse -> `BgYagya`; mystery, sorrow, night, secret -> `BgNight`; Shiv, peace, blessing, divine -> `BgKailash`. Divine moments: `GodRays`, `GlowRing` at the feet, `halo={1}`, `chakraGlow` up to 1.5.
- **Framing:** full figure `s` 0.85-0.95 with feet at y~760; close-up `s` 1.3-1.4 with feet at y~1040 (body below frame); two characters: `s` ~0.75 at x~170 and x~370.
- **Captions (`CAPS`):** `{s, e, t}`; 2-5 words per caption (short, fast, viral style), exactly the SRT words split at pauses, one `{key word}` in gold, one line (use `\n` only if truly needed; max ~24 characters per line).
- **Titles (`TITLES`):** one per scene `{s, e, label, title}`: `label` = who/where (2-3 words, small), `title` = what happens (2-4 words, big gold). Use only words that fit the SRT's meaning.
- **SFX (rule 15):** only at the big moments: `bell` for a deity's entry, `shimmer` for a boon/divine light, `boom` for a reveal/curse/strike, `thunder` with lightning, `roar` for rage. No music bed and no whoosh on cuts (both are off in `Video.tsx`).
- **Ending:** hold the last scene ~1.5 s after the voice. If the SRT ends with a question or next-part teaser, show it as the last title.

## Real 3D toon (`src/toon/`, reference style, three.js)
Real 3D with cel/toon shading, painted brick/stone textures, soft shadows, outlines on round objects, flickering flame sprites and smooth eased camera moves, as in the user's reference reel ("Kedarnath ka rahasya").
- **Render with `--gl=swiftshader`** (headless WebGL works here): `npx remotion still|render ... --gl=swiftshader`. About 0.6 s per frame at 1080x1920 on 2 cores.
- **`src/toon/kit3d.tsx`:** `<Scene3D sky under overlay fog fadeIn dur>` (CSS sky gradient + 3D canvas + 2D svg overlay in the 540x960 space for birds, petals, snow), `<CamRig shot={shotPath(f, [[frame, {pos, look, fov}], ...])} />` (eased keyframed camera: fly-in, dolly, crane), `toon(color, {map, vc, flat})` cached toon materials, `<Ink geo mat w>` mesh with cartoon outline, `brickTex` / `tileTex` painted textures, `worldBox` (texture repeats in world units), `<Flame at f s>`.
- **`src/toon/kedar.tsx` (Kedarnath set):** `KedarExterior` (grey-stone temple with gabled front, gold door frame, bells, trishul emblem, stepped shikhara with kalash + waving flag + prayer flags, seated black-stone Nandi with red cloth and marigold garland, pilgrims, gold deepstambh lamps, courtyard, green valley, giant snow peaks) and `KedarInterior` (warm brick garbhagriha, triangular rough shivling on a brass base with marigold garlands and sandal marks, lamps, swinging bells, diya). Units: person ~10 tall; facade at z=0 facing -z, camera at negative z.
- **Pieces to reuse for new places:** `Temple`, `Nandi`, `Pilgrim`, `LampStand`, `Bell`, `Flag`, `Bunting`, `Diya`, `Shivling`, `Valley`, `Peaks`. Build new sets the same way (toon materials, textures, Lathe for round metal objects, outlines on characters).
- 2D overlays from `src/kedar3d.tsx`: `Birds`, `Petals`, `SkyRays`.
- Demo: `src/scenes.kedar-clip.tsx` (11.6 s: fly-in over Nandi through the temple door with a warm flash cut, sanctum push-in, close side shot of the shivling) and `src/scenes.toon-sheet.tsx` (asset sheet). Characters for stories (Pandavas, Bhima, Shiv) still need to be built in 3D before a full reel.

## 3D worlds (`src/world3d.tsx`, low-poly, camera fly-through)
A tiny software 3D renderer that draws flat-shaded low-poly worlds as SVG (no WebGL, renders anywhere, ~0.2 s/frame). Use it as the scene background; puppets go on top or inside it.
- **`<World3D f cam preset time seed actors clouds extra />`** draws sky (gradient, sun/moon, stars at night, drifting clouds), terrain, trees, rocks, snow peaks on the horizon in every direction, and fog with distance. Put it right after `<Defs />`, use `<Stage push={0}>` (the camera already moves), add `<Snow f />` on top for falling snow.
- **Presets** (pick by the SRT place): `himalaya` (green valley, river, pines, trail at x~0, snowy peaks) | `kedarnath` (same valley with the grey stone Kedarnath-style temple at (0, 8, 270) on a plateau, small houses) | `meadow` (soft green hills, round trees, huts: Gokul, village, grazing) | `snowpeak` (all-snow ridges and peaks: Himalaya climb, Swargarohan) | `forest` (dense pines: vanvas) | `battlefield` (brown dusty plain: Kurukshetra) | `riverside` (river valley, round trees) | `desert`. `time`: `day | dawn | sunset | night` (match the SRT: सुबह/प्रातः dawn/day, संध्या sunset, रात night). `seed` changes the layout.
- **Camera** (`cam` = `{x, y, z, yaw, pitch, fov}`; units: a person is ~10 tall, ground ~0, z goes into the screen):
  - `camPath(f, [[0, camA], [dur, camB]])` eased fly-through (establishing shot gliding toward a temple/peak).
  - `camLookAt([fromX, fromY, fromZ], [toX, toY, toZ], fov)` aim at a point; animate `from` with `f` for a drone follow.
  - `camOrbit(f, center, radius, height, speed, startDeg)` slow hero orbit around a deity.
  - Good defaults: establishing `y` 30-50, `pitch` -6..-12, `fov` 56-62; ground-level `y` 12-20.
- **Puppets in the world:** `actors={[{ at: [x, groundY(preset, seed, x, z), z], render: puppet(heightInWorld, (sx, sy, s) => <RoyalKing x={sx} y={sy} s={s} f={f} margin={-999} />) }]}` - the puppet is placed at its feet, scaled by distance and depth-sorted with trees and hills (a ridge in front hides it). Person ~11 units, deity ~13. Puppets face the viewer, so for "walking up the trail" put the camera AHEAD of the group looking back at them (see demo S2), and move `z` with `f` for the walk (add a small bob). Use `margin={-999}` on `RoyalKing` inside actors.
- **Builders for new places** (`extra={(out, h) => { temple(out, x, h(x,z), z, 1.2); pine(out, ...); }}`): `temple`, `hut`, `pine`, `bushTree`, `rock`, `peak`, `box`. New landmarks (ghat steps, ashram, chariot, fort) are built from `box`/`peak`/ring solids in the same flat-shaded style before use.
- Rule 12 still holds: keep puppets inside the frame, below the title and above the caption; check the first and last frame of every 3D scene on the contact sheet (the camera move changes the framing).
- Demo: `src/scenes.world-demo.tsx` (Kedarnath fly-in, five figures walking the Himalaya trail, Shiv orbit at sunset on a meadow, snow peaks at night).

## Royal style (default look, `src/royal.tsx`)
The user's chosen look: semi-shaded flat vector, no thick outlines, glossy "oil-paint" gold.
- **Always** put `<Defs /><RDefs />` at the top of every scene.
- **Crowns:** every crowned deity (Vishnu, Krishna, Ram, Brahma, Ganesh, Hanuman, Parvati, Durga, Lakshmi, Saraswati, kings, Ravan) wears the SAME glossy jewelled gold dome crown: deva2 `Mukut` and `DeviCrown` and Vishnu's crown all render `RoyalMukut` now, so any new deity built with `Mukut`/`DeviCrown` gets it automatically. Shiv ALWAYS keeps his jata + crescent moon + Ganga, never a crown (the user confirmed this). Rishis keep their white top-knot, no crown. `<RoyalMukut y w h />` - gold dome with pointed finial, radial-gradient shine and a white gloss streak, ruby + emerald cabochons with a white specular dot, pearl edges, pearl/ruby band. Use it on every crowned character, also deities: `<Face ...><RoyalMukut y={-30} w={34} h={44} /></Face>` instead of `Mukut`. Small parts: `<Gem r c="ruby|emerald" />`, `<Pearl />`.
- **Kings / Ravan / asur-rajas:** `<RoyalKing x y s f blink angry beard dhoti="crimson|purple" sash heads armL armR itemL itemR look />` - brown shaded skin, curled mustache, white tilak lines + red dot, gold hoops, pearl strands with emerald pendant, diagonal sash, jewelled belt, pleated dhoti. `heads={10}` = Ravan (side heads behind). Origin = feet; full shot `s` 0.95 feet y~900; close-up `s` ~1.05 feet y~1000. Two kings: `s` ~0.75 at x~170 and x~370.
- **Arms:** `armL`/`armR` = `[a1, a2]` (a1 shoulder: 0 = straight down, + = toward screen-left; a2 elbow, capped at +-28). Defaults hang straight: `armL [7,-4]`, `armR [-7,4]`. Raise a weapon by animating only a1, keeping the arm straight: e.g. `armL={[7 + 143*up, -4 + 14*up]} itemL={<g transform="rotate(180)"><RSword /></g>}`. Items: `RSword`.
- **Rishi (royal):** `<RoyalRishi x y s f blink look talk laugh angry sit robe pothi bless />` - white top-knot with rudraksh band, long striped white beard, tripundra + red dot, gold hoops, rudraksh mala, janeu, saffron dhoti. `sit` (default) = seated on a cushion holding a palm-leaf `Pothi` (full shot `s` ~1.25, `y` ~800); `sit={false}` = standing (`s` ~1.0, `y` ~830); `bless` 0..1 raises the blessing hand. Use it for every rishi/muni/guru (Vishwamitra, Vashishtha, Narad without veena, Durvasa with `angry`).
- **Background:** `<BgRoyalNight f fire? />` - maroon-to-plum sky, twinkling stars, peach moon with soft rings, palace silhouettes with lit windows, optional fire bowls, floating ember bokeh. Prefer it over `BgYagya`/`BgNight` unless the SRT needs Kailash, day or a specific place.
- **Palette:** gold `#F0C252` (hi `#FFF4C2`, dark `#9A6414`), ruby `#D3162A`, emerald `#1E9A52`, pearl `#FFF8EA`, skin `#8C5A3A`, crimson `#A8223C`, purple `#5E2A8C`, sky `#1C0610`->`#40122A`. New props and characters use these gradients (`url(#rGold)`, `url(#rDome)`, `url(#rSkin)`, ...), not flat fills.
- Example scenes: `src/scenes.royal-sample.tsx` (king entry + ten-headed Ravan raising a sword).

## Animals, chariots, flags and arrows (`src/animals.tsx`)
One quadruped rig with gaits `idle | walk | gallop | sit` (legs swing in a real cycle, body bobs, mane/tail flow). Origin = ground under the animal, facing RIGHT; `flip` faces left; full shot `s` 1.2-1.6.
- `<Horse x y s f gait color="brown|black|white" divine flip />` - capsule body, gold bridle and neck chain, flowing strand mane. `divine` = glow + sparkle (Uchchaihshravas, Surya's horses).
- `<Rath x y s f speed={0..1} horses={2|4} color flag divine rider={<Character x={0} y={0} s={0.3} .../>} />` - wooden-gold chariot, spinning spoked wheel, waving flag with emblem, dust behind; horses gallop when speed > 0.6. Keep the whole rath inside the frame (rule 12): move it a little across the scene (e.g. x 80 -> 150) instead of entering from off-screen.
- `<Elephant gait airavat />` (swinging trunk, flapping ears, gold head ornament, red saddle cloth; `airavat` = white, extra tusks), `<Lion gait roar={0..1} />` (Durga's vahan), `<Bull gait="sit" divine />` (Nandi, seated: body rests on the ground, front knees folded forward, hind thighs forward with shins and hooves lying back; saddle cloth and spots stay on the body), `<Bull cow gait="walk" />` (Gokul cows, Kamdhenu), `<Deer golden gait="gallop" />` (Maricha), `<Naag hoods={1|5|7} gold />` (cobra / Sheshnag), `<Garuda flip eagle />` (flying, wings flap).
- `<Flag x y h f c len emblem dir />` waving pennant; `<Army f y c flagC s />` row of soldier silhouettes with spears and flags.
- `<ArrowVolley f start n dur dir />` arrow shower in an arc (day or night); `<ArrowClash f x1 x2 y start hit />` two arrows meet mid-air with a spark (sfx `arrow` + `clang` + `flash`).
- Archer duel: two characters facing each other with straight bow arms (`Bow` in hand, rotate(90) for RoyalKing), far enough apart that the clash point is clear of both bows (see `scenes.animals-demo.tsx`).
- SFX: `gallop` (hooves, 3 s), `neigh`, `trumpet` (elephant), `roar` (lion/asur), `volley` (arrow shower), `arrow`/`arrowhit`, `clang`.
- Sheets/demos: `src/scenes.animal-sheet.tsx` (every animal), `src/scenes.animals-demo.tsx` (rath, night arrow volley, archer duel, Durga + lion, divine rath).

## Backgrounds by situation (`src/bgs.tsx` + deva/royal)
All take `f` (scene frame); outdoor ones take `time="day" | "sunset" | "night"` - match it to the SRT ("सुबह/प्रातः" day, "संध्या/शाम" sunset, "रात/अंधेरा" night). Put the background right after `<Defs />`, before characters. Feet of full-figure characters stand on the ground band (y ~760-900).
| SRT situation (words like) | background |
|---|---|
| स्वर्ग, इंद्रलोक, देवलोक, देवताओं की सभा, अमरावती | `BgSwarg` |
| वैकुंठ, क्षीरसागर, शेषनाग, विष्णु लोक | `BgVaikunth` |
| कैलाश, हिमालय, शिव ध्यान, बर्फ | `BgKailash` |
| आश्रम, ऋषि, तपस्या, गुरुकुल, कुटिया | `BgAshram time` |
| यज्ञ, हवन, क्रोध, श्राप, अग्नि | `BgYagya` |
| युद्ध, रणभूमि, कुरुक्षेत्र, सेना, बाण वर्षा | `BgYuddh time` (`time="night"` for रात्रि युद्ध; `army={false}` for a clear field) |
| राजमहल, राजसभा, सिंहासन, अयोध्या, हस्तिनापुर, दरबार | `BgPalace` (`throne={false}` for a hall) |
| लंका, रावण का महल, सोने की लंका | `BgLanka`; लंका दहन, आग -> `BgLanka burning` |
| समुद्र, सागर, सेतु, किनारा | `BgOcean time` |
| सृष्टि, ब्रह्मांड, काल, विराट रूप, आकाश गंगा | `BgCosmos` |
| वन, जंगल, वनवास, शिकार, पंचवटी | `BgForest time` |
| मंदिर, पूजा, आरती, गर्भगृह | `BgTemple` |
| पाताल, असुरलोक, नाग लोक, गुफा, षड्यंत्र | `BgPatal` |
| गंगा, नदी, घाट, स्नान, काशी | `BgGhat time` |
| गोकुल, वृंदावन, गाँव, गायें, बचपन | `BgVillage time` |
| रहस्य, दुःख, अकेलापन, रात का डर | `BgNight` |
| महल की रात, दरबार का षड्यंत्र, खलनायक | `BgRoyalNight` |
Weather on top of any outdoor background when the words say so: तूफ़ान/बादल/गर्जना -> `StormClouds` + `Lightning` + `thunder`; बारिश -> `rain` SFX; हवा/आँधी -> `wind`. A divine appearance adds `GodRays` + `GlowRing`.

## Lip-sync, shine, weather and action (all built in)
- **Lip-sync:** `mouth(who, t)` (kit.tsx) returns 0..1 from the voice RMS inside `SPEAK[who]` windows. Every character takes `talk`: `<Vishnu talk>`, `<Shiv talk>`, `<Figure look talk>`, `<RoyalKing talk>` (main head only), `<RoyalRishi talk>`. The `Mouth` component draws closed lips at 0 and an open mouth with teeth, dark inside and tongue as it opens, alternating wide/round shapes. Bearded faces show the mouth over the beard.
- **Laugh:** `laugh` prop on `RoyalRishi`, `<Face laugh>` in deva2 looks (closed happy eyes + open grin). For Ravan/asur villain laughter use `talk={laughPulse}` pulses (see `scenes.action-demo.tsx`) with SFX `laugh`; light happy laugh = `giggle`.
- **Shine:** all gold (`P.gold` = `url(#rGold)`) is a glossy gradient with a bright band that sweeps down every 4 s on crowns, kundal, armlets, belts, weapons. Gems are glossy rubies/emeralds, pearls are shaded. `Sparkle` twinkles on crown tips, kundal and armour automatically; add `<Sparkle x y r phase />` on any weapon tip or ornament. `FaceShade` gives every face soft roundness and cheek warmth.
- **Kavach:** `look.chest = 'kavach'` gives a deva2 Figure a gold sun-medallion chest armour with shoulder guards (warriors: Ram in war, Karna, Arjun, Indra...). `chest: 'armor'` = dark iron armour (asur).
- **Weather:** `<StormClouds f />` drifting dark clouds; `<Lightning f at={[localFrames]} x flash />` bolt + sky flash (pair every strike with `thunder`); `<g transform={shake(f, [hitFrames], amp)}>` shakes the scene on impacts/thunder. Rain/wind are sound beds (`rain`, `wind`, `clouds`).
- **Action SFX (`SFX` entries `[name, second, volume]`), place each exactly on its frame:**
  | action | sound |
  |---|---|
  | lightning / thunder / storm sky | `thunder` (0.6-0.8), `clouds` bed (0.4), `rain`, `wind` |
  | gada / mace hit | `swish` on the swing, `gada` on impact (+ `shake`, flash) |
  | sword clash | `swish` + `clang` |
  | punch / fall / body hit | `punch` |
  | arrow shot / arrow lands | `arrow` / `arrowhit` |
  | Sudarshan chakra spinning | `chakra` |
  | divine power, astra, boon, glow | `flash`, `shimmer` |
  | deity entry, blessing | `bell`, `shankh` (war start, Vishnu/Krishna) |
  | Shiv / tandav | `damru` |
  | asur / rakshas anger | `roar`; villain laugh `laugh`; happy laugh `giggle` |
  | anger, curse, big reveal | `boom` |
  | yagya | `fire` |
  | footsteps | `step` |
  | horses / rath running, horse call | `gallop`, `neigh` |
  | elephant | `trumpet` |
  | arrow shower | `volley` |
- **Demos:** `src/scenes.action-demo.tsx` (storm + Ravan laugh, Rishi lip-sync, gada strike, arrow) and `src/scenes.character-sheet.tsx` (all characters, one per second).

## Characters
- **Kumbhkaran, Indra and story props (`src/props.tsx`, `RoyalKing sit belly`):** Kumbhkaran = `<RoyalKing beard belly dhoti="purple" sash="#C0602A" />` (bearded giant with a big belly; see the `Kumbh` preset in `scenes.kumbhkaran.tsx`). `RoyalKing namaste` = both hands joined in pranam (pleading, praying, bowing). `RoyalKing sit` = seated tapasya in padmasana (crossed legs under the dhoti, hands resting on the knees; use `blink` for closed eyes). `<SleepingKing x y s f wake />` = a RoyalKing lying on a gold bed, head on the pillow, chest breathing, `Zzz` rising; `wake={1}` opens his eyes. `INDRA` / `INDRA_SCARED` looks (fair skin, gold kavach, royal crown, vajra) for `<Figure>`. Props: `<Throne>` (golden Indrasan/simhasan), `<ThoughtBubble>` (any content inside), `<SpeechBubble text>` (a word coming out of a mouth), `<WordFlip from to at>` (word card flips like a coin), `<Tarazu left right tilt>` (golden scale with words on the pans), `<LightOrb a b x1 y1 x2 y2>` (divine light travelling, e.g. Saraswati to a tongue), `<Zzz>`. Example reel: `src/scenes.kumbhkaran.tsx` (63 s, Indrasan -> Nidrasan).
- **Anant-shayan (Vishnu on Sheshnag, `src/anant.tsx`):** `<AnantShayan x={262} y={780-790} s={0.92} f blink talk talkL lakshmi feather halo />` - Vishnu reclining on the 3-ring coiled Sheshnag in the ocean, head on a cushion under a 7-hood canopy, four arms, TWO from each shoulder (never three on one side): left/cushion shoulder = one arm with the elbow on the cushion and a long forearm lying forward along the bed + one raised beside the head holding the spinning Sudarshan chakra; right shoulder = one holding the shankh (upper arm forward, forearm lifted) + one long arm reaching forward along his thigh to the knee, yellow pitambar; Lakshmi (red saree, green blouse, royal crown, 4 arms: lotus, blessing, one pressing his feet) sits at his feet. Use for क्षीरसागर / शेषशैया / अनंतशयन / विष्णु विश्राम / लक्ष्मी चरण सेवा, on `BgVaikunth` (milk ocean) or `BgOcean time="day"`. `lakshmi={false}` for Vishnu alone; `feather={false}` drops the peacock feather. Demo: `src/scenes.anant-demo.tsx`.
- **Shiv (ready):** `<Shiv x y s f blink calm thirdEye look halo bless sit />` - light-blue skin, jatajoot with crescent moon and flowing Ganga, tripundra + third eye, neelkanth with a green snake, rudraksh malas, tiger-skin.
  - Standing (default): trishul with swinging damru in the left hand, abhaya/blessing palm in the right; `bless` 0..1 raises the right hand. Feet at y~760, `s` ~0.9.
  - Seated meditation (`sit`): padmasana on a rock with tiger-skin, both hands in gyan mudra on the knees, trishul planted beside; origin = ground under the rock: full shot `y` ~735, `s` ~0.95; close-up `y` ~1000, `s` ~1.35. Use with `calm` (half-closed eyes, gentle smile) and `<Om x y f k />` floating above for dhyan scenes.
  - `thirdEye` 0..1 opens the third eye with a fire glow (anger: pair with `BgYagya` toran={false}, red `GodRays`, `boom`).
- **More ready characters (`src/deva2.tsx`):** all use one rig: `<Figure x y s f look={...} />` (origin = feet, same proportions as Vishnu; full shot feet y~760-820, `s` ~0.95). Looks: `KRISHNA(f)` (deep blue, peacock-feather mukut, flute at the lips, yellow pitambar), `RAM` (blue skin, mukut, bow + arrow, quiver), `GANESH(f)` (elephant head with flapping ears and a tapered trunk that curls toward the modak, broken tusk, four arms: parshu, pasha, abhaya palm, modak; mouse at the feet), `HANUMAN(f)` (orange skin, monkey face, mukut, gada, red langot, swinging tail), `PARVATI` (red saree, devi crown, lotus + blessing), `DURGA` (red saree, tall crown, 8 arms: trishul, chakra, sword, shankh, bow, gada, lotus, blessing), `LAKSHMI(f)` (pink saree, 4 arms with lotuses, gold coins falling, on a lotus), `SARASWATI` (white saree, veena, book, mala), `BRAHMA` (three bearded heads, book, mala, kamandal, lotus), `RISHI` (white beard and top-knot, rudraksh, kamandal, mala), `ASUR(f)` (dark olive skin, horns, fire hair, fangs, red angry eyes, armor, sword + shield). Looks that take `(f)` animate; pass the scene frame. A look is a plain object, so a scene can tweak it (e.g. `{ ...PARVATI, arms: [...] }` for another pose) or build a new character the same way (skin, lower: dhoti / saree / langot / short, cloth colours, arms with items, `head` via `<Face ...>` + `Mukut` / `DeviCrown`).
- **Vishnu (ready):** `<Vishnu x y s f blink chakraGlow armsUp look halo />` - blue skin, tall gold kirit mukut, urdhva-pundra tilak, makara kundal, shankh (upper left), spinning Sudarshan chakra (upper right), lotus (lower left), gada (lower right), yellow dhoti and uttariya, vaijayanti mala. `armsUp` 0..1 raises the upper arms; animate it with `sp` for a power moment.
- **New deity:** copy the `Vishnu` component in `deva.tsx` and change only skin colours, crown/hair, the `item` in each `<Arm>`, clothes and number of arms. Keep the same proportions, outline width and face style so every character matches, and keep each character's look identical across videos. Already built in deva2.tsx (see above). Other suggested looks: Devi (red saree, gold crown, lion), Ganesh, Hanuman, Brahma (four faces, beard), Rishi (white beard, rudraksh), Asur/Rakshas (dark skin, fangs, fire hair), Ravan (ten heads in a row).
- Items: `Shankh`, `Chakra`, `Gada`, `Padma`, `Trishul` (with damru), `Palm` (blessing hand), `Mudra` (gyan mudra hand), `Om` (floating glowing ॐ); in deva2.tsx: `Sword`, `Parshu`, `Pasha`, `Modak`, `Book`, `Kamandal`, `JapMala`, `Bow`, `Arrow`, `Flute`, `Coins`, `Shield`, `Veena`, plus `Face`, `Mukut`, `DeviCrown`, `PeacockFeather`. Props: `Flame`, `Toran`, `Diya`, `GlowRing`. Particles: `Embers`, `Snow`, `Stars`, `GodRays`. Draw any new prop as simple flat SVG shapes in the same palette (`P`).

## Known gaps
Royal: `RoyalKing` (1 or 10 heads), `RoyalRishi`, `RoyalMukut`, `RSword`, `Kavach`, `BgRoyalNight`, `Lightning`, `StormClouds`. Lip-sync is loudness-based (mouth follows the voice, not exact phonemes). 3D worlds: puppets stay 2D cut-outs (always face the viewer); no 3D characters. No walk cycle: characters slide in (as in the reference style). Ready: Vishnu, Shiv (standing + seated), Krishna, Ram, Ganesh, Hanuman, Parvati, Durga, Lakshmi, Saraswati, Brahma, Rishi, Asur (all standing). Other deities, animals (lion, Nandi, Garuda) and poses (sitting, fighting, flying) are built on demand in the same style before use. No walking cycle (use rise, slide and float). No lip-sync beyond `mouthOpen`.

## Embedded project files
Do not edit these here; step 1 writes them to disk.

<!-- FILE: package.json -->
```json
{
  "name": "mythology-viral-kit",
  "version": "1.0.0",
  "private": true,
  "dependencies": {
    "@fontsource/hind": "^5.3.0",
    "@fontsource/rozha-one": "^5.3.0",
    "@react-three/fiber": "^9.8.2",
    "@remotion/cli": "^4.0.539",
    "@remotion/three": "^4.0.547",
    "@types/react": "^19.3.0",
    "@types/three": "^0.187.0",
    "react": "^19.3.1",
    "react-dom": "^19.3.1",
    "remotion": "^4.0.539",
    "three": "^0.187.0",
    "typescript": "^7.0.2"
  }
}
```

<!-- FILE: tsconfig.json -->
```json
{"compilerOptions":{"target":"ES2020","module":"ESNext","moduleResolution":"Bundler","jsx":"react-jsx","strict":false,"esModuleInterop":true,"resolveJsonModule":true,"skipLibCheck":true,"noEmit":true},"include":["src"]}
```

<!-- FILE: gen-sfx.mjs -->
```js
// usage: node gen-sfx.mjs <video seconds>   -> public/sfx/*.wav (procedural, copyright-free)
import fs from 'fs';
fs.mkdirSync('public/sfx', { recursive: true });
const SR = 44100;
const DUR = Math.max(10, Math.ceil(Number(process.argv[2] || 70)) + 2);
function wav(name, s) {
  const n = s.length, b = Buffer.alloc(44 + n * 2);
  b.write('RIFF', 0); b.writeUInt32LE(36 + n * 2, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22);
  b.writeUInt32LE(SR, 24); b.writeUInt32LE(SR * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(n * 2, 40);
  for (let i = 0; i < n; i++) b.writeInt16LE((Math.max(-1, Math.min(1, s[i])) * 32767) | 0, 44 + i * 2);
  fs.writeFileSync('public/sfx/' + name + '.wav', b);
}
let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed / 2147483647) * 2 - 1; };
const make = (sec, fn) => { const n = (SR * sec) | 0, s = new Float32Array(n); for (let i = 0; i < n; i++) s[i] = fn(i / SR, i); return s; };
// pop: pitch drop
{ let ph = 0; wav('pop', make(0.18, (t) => { ph += (2 * Math.PI * (520 * Math.exp(-t * 14) + 120)) / SR; return Math.sin(ph) * Math.exp(-t * 22) * 0.7; })); }
// whoosh: filtered noise swell
{ let lp = 0; wav('whoosh', make(0.45, (t) => { const a = 0.05 + 0.4 * Math.sin((Math.PI * t) / 0.45); lp += a * (rnd() - lp); return lp * Math.sin((Math.PI * t) / 0.45) * 1.3; })); }
// boom: deep cinematic hit (anger, curse, weapon strike)
{ let ph = 0; wav('boom', make(1.6, (t) => { ph += (2 * Math.PI * (70 * Math.exp(-t * 3) + 32)) / SR; return Math.sin(ph) * Math.exp(-t * 2.6) * 0.95 + rnd() * Math.exp(-t * 40) * 0.3; })); }
// bell: temple bell (divine entry, blessing)
{ const pr = [[1, 1], [2.76, 0.5], [5.4, 0.25], [8.9, 0.12]]; wav('bell', make(3, (t) => pr.reduce((v, [m, a]) => v + Math.sin(2 * Math.PI * 520 * m * t) * a * Math.exp(-t * (1.2 + m * 0.6)), 0) * 0.35 * Math.min(1, t * 400))); }
// shimmer: rising sparkle (chakra glow, halo, boon)
wav('shimmer', make(1.2, (t) => [1, 1.5, 2, 3].reduce((v, m, k) => v + Math.sin(2 * Math.PI * (900 + 900 * t) * m * t + k) * 0.08, 0) * Math.sin((Math.PI * t) / 1.2)));
// fire: crackling noise bed (yagya scenes)
{ let lp = 0; wav('fire', make(4, (t) => { lp += 0.08 * (rnd() - lp); const c = Math.random() < 0.002 ? rnd() * 0.8 : 0; return (lp * 0.6 + c) * Math.min(1, t * 4) * Math.min(1, (4 - t) * 4); })); }
// pad: tanpura-like drone (Sa-Pa), full video length
{ const notes = [130.81, 196.0, 261.63, 130.81 * 0.5]; wav('pad', make(DUR, (t) => { let v = 0; notes.forEach((f, k) => { v += Math.sin(2 * Math.PI * f * t + Math.sin(t * 0.3 + k)) * 0.12 + Math.sin(2 * Math.PI * f * 2.003 * t) * 0.04; }); const lfo = 0.75 + 0.25 * Math.sin((2 * Math.PI * t) / 6); return v * lfo * Math.min(1, t / 3) * Math.min(1, (DUR - t) / 3) * 0.5; })); }

// ---------- action + weather SFX (all procedural) ----------
const lpN = (k) => { let v = 0; return () => (v += k * (rnd() - v)); };
// thunder: sharp crack then long rolling rumble (use with <Lightning/>)
{ const a = lpN(0.03), b = lpN(0.4); wav('thunder', make(4.5, (t) => { const crack = b() * Math.exp(-t * 18) * 1.6; const roll = a() * 3.2 * Math.min(1, t * 6) * Math.exp(-t * 0.7) * (0.75 + 0.25 * Math.sin(t * 9) * Math.sin(t * 2.3)); return crack + roll; })); }
// clouds: low distant rumble bed (stormy sky, 6 s, loopable feel)
{ const a = lpN(0.012); wav('clouds', make(6, (t) => a() * 4 * (0.6 + 0.4 * Math.sin(t * 1.7) * Math.sin(t * 0.6)) * Math.min(1, t) * Math.min(1, (6 - t)))); }
// rain: soft hiss with drops
{ const a = lpN(0.5); wav('rain', make(6, (t) => (a() * 0.25 + (Math.random() < 0.004 ? rnd() * 0.5 : 0)) * Math.min(1, t * 2) * Math.min(1, (6 - t) * 2))); }
// wind: slow swelling filtered noise
{ const a = lpN(0.02); wav('wind', make(5, (t) => a() * 2.6 * (0.5 + 0.5 * Math.sin(t * 1.3)) * Math.min(1, t) * Math.min(1, 5 - t))); }
// gada: heavy mace impact (low thump + metallic clank)
{ let ph = 0; wav('gada', make(1.4, (t) => { ph += (2 * Math.PI * (90 * Math.exp(-t * 8) + 40)) / SR; const thump = Math.sin(ph) * Math.exp(-t * 5) * 1.1; const clank = [1, 2.4, 3.9].reduce((v, m) => v + Math.sin(2 * Math.PI * 320 * m * t) * Math.exp(-t * 9) * 0.16, 0); return thump + clank + rnd() * Math.exp(-t * 60) * 0.5; })); }
// punch / body hit
{ let ph = 0; wav('punch', make(0.4, (t) => { ph += (2 * Math.PI * (160 * Math.exp(-t * 20) + 60)) / SR; return Math.sin(ph) * Math.exp(-t * 14) + rnd() * Math.exp(-t * 80) * 0.6; })); }
// clang: sword clash, bright metal ring
wav('clang', make(1.6, (t) => [1, 2.76, 4.1, 5.9].reduce((v, m, k) => v + Math.sin(2 * Math.PI * 880 * m * t + k) * Math.exp(-t * (3 + k * 2)) * (0.3 / (k + 1)), 0) + rnd() * Math.exp(-t * 90) * 0.5));
// swish: weapon swing through air
{ const a = lpN(0.25); wav('swish', make(0.35, (t) => a() * 2.2 * Math.sin((Math.PI * t) / 0.35) ** 2)); }
// arrow: bowstring twang then fast whizz (use 'arrowhit' when it lands)
{ const a = lpN(0.35); wav('arrow', make(0.9, (t) => Math.sin(2 * Math.PI * 140 * t * (1 - t * 0.3)) * Math.exp(-t * 9) * 0.6 + (t > 0.08 ? a() * 1.8 * Math.exp(-(t - 0.08) * 4) * Math.sin(2 * Math.PI * 30 * t) : 0))); }
{ let ph = 0; wav('arrowhit', make(0.35, (t) => { ph += (2 * Math.PI * (260 * Math.exp(-t * 25) + 90)) / SR; return Math.sin(ph) * Math.exp(-t * 18) * 0.8 + rnd() * Math.exp(-t * 70) * 0.5; })); }
// shankh: conch blow (divine call, war start)
wav('shankh', make(2.6, (t) => { const env = Math.min(1, t * 3) * Math.min(1, (2.6 - t) * 2); const vib = 1 + 0.004 * Math.sin(t * 30); return [1, 2, 3, 4, 5].reduce((v, m) => v + Math.sin(2 * Math.PI * 233 * m * vib * t) * (0.32 / m), 0) * env * 0.8 + rnd() * 0.03 * env; }));
// damru: fast double-headed drum roll (Shiv)
{ let ph = 0; wav('damru', make(1.6, (t) => { const beat = (t * 14) % 1; ph += (2 * Math.PI * (200 + 120 * Math.exp(-beat * 20))) / SR; return Math.sin(ph) * Math.exp(-beat * 9) * 0.7 * Math.min(1, (1.6 - t) * 3); })); }
// roar: asur/rakshas growl
{ const a = lpN(0.06); wav('roar', make(2, (t) => { const env = Math.min(1, t * 4) * Math.exp(-t * 0.9); return (a() * 3 * (0.6 + 0.4 * Math.sin(2 * Math.PI * 38 * t)) + Math.sin(2 * Math.PI * 70 * t) * 0.2) * env; })); }
// laugh: deep villain "ha-ha-ha" (rakshas / Ravan); 'giggle' is a light happy laugh
const laugh = (f0, n, gap, dec) => make(n * gap + 0.4, (t) => { const k = Math.floor(t / gap), u = t - k * gap; if (k >= n) return 0; const f = f0 * (1 - k * dec); const env = Math.min(1, u * 40) * Math.exp(-u * 9); const buzz = Math.sign(Math.sin(2 * Math.PI * f * t)) * 0.25 + Math.sin(2 * Math.PI * f * 2 * t) * 0.2; const form = Math.sin(2 * Math.PI * 750 * t) * 0.5 + 0.5; return (buzz * form + rnd() * 0.15) * env * 0.7; });
wav('laugh', laugh(95, 6, 0.2, 0.05));
wav('giggle', laugh(240, 5, 0.13, 0.03));
// flash: bright magic burst (divine power, boon, astra)
wav('flash', make(1.4, (t) => [1, 1.5, 2, 2.5, 3].reduce((v, m, k) => v + Math.sin(2 * Math.PI * (600 + 1400 * t) * m * t + k) * 0.06, 0) * Math.exp(-t * 2) + rnd() * Math.exp(-t * 12) * 0.3));
// chakra: spinning whirr (Sudarshan)
{ const a = lpN(0.2); wav('chakra', make(1.5, (t) => a() * 2 * (0.6 + 0.4 * Math.sin(2 * Math.PI * 18 * t)) * Math.sin((Math.PI * t) / 1.5))); }
// step: one footstep
{ const a = lpN(0.3); wav('step', make(0.25, (t) => a() * 2 * Math.exp(-t * 30))); }

// gallop: galloping hooves (3 s, 4-beat pattern) for horses / rath
{ const a = lpN(0.5); wav('gallop', make(3, (t) => { const beat = t % 0.36; const hits = [0, 0.06, 0.14, 0.2]; let v = 0; for (const h of hits) { const u = beat - h; if (u >= 0 && u < 0.05) v += Math.sin(2 * Math.PI * 120 * u) * Math.exp(-u * 70) * 0.9 + a() * Math.exp(-u * 90) * 0.6; } return v * Math.min(1, t * 4) * Math.min(1, (3 - t) * 4); })); }
// neigh: horse whinny (descending vibrato)
wav('neigh', make(1.3, (t) => { const f = 900 * Math.exp(-t * 0.9) + 250; const vib = Math.sin(2 * Math.PI * 22 * t) * 0.06; const ph = 2 * Math.PI * f * (1 + vib) * t; return (Math.sin(ph) * 0.5 + Math.sin(ph * 2) * 0.2 + rnd() * 0.08) * Math.min(1, t * 12) * Math.exp(-t * 1.6) * 0.8; }));
// trumpet: elephant call (brassy rising)
wav('trumpet', make(1.6, (t) => { const f = 300 + 260 * Math.min(1, t * 2); const ph = 2 * Math.PI * f * t; return [1, 2, 3, 4, 5, 6].reduce((v, m) => v + Math.sign(Math.sin(ph * m)) * (0.14 / m), 0) * Math.min(1, t * 8) * Math.min(1, (1.6 - t) * 3) * 0.9; }));
// volley: many arrows whooshing overhead
{ const a = lpN(0.3); wav('volley', make(2.2, (t) => { let v = 0; for (let k = 0; k < 7; k++) { const u = t - k * 0.18; if (u > 0 && u < 0.6) v += Math.sin(Math.PI * u / 0.6) ** 2 * 0.35; } return a() * v * 2.2; })); }
console.log('sfx written, pad =', DUR, 's');
```

<!-- FILE: tools/make_rms.py -->
```python
# usage: python3 tools/make_rms.py public/voice.mp3 src/rms.json   (needs numpy)
import subprocess, sys, json, numpy as np
src, out = sys.argv[1], sys.argv[2]
raw = subprocess.run(['ffmpeg','-v','error','-i',src,'-ac','1','-ar','30000','-f','f32le','-'], capture_output=True, check=True).stdout
a = np.frombuffer(raw, dtype=np.float32)
n = len(a)//1000
r = np.array([np.sqrt(np.mean(a[i*1000:(i+1)*1000]**2)) for i in range(n)])
r = r / max(r.max(), 1e-9)
json.dump([round(float(x),3) for x in r], open(out,'w'))
print(n, 'frames written to', out)
```

<!-- FILE: src/index.ts -->
```ts
import { registerRoot } from 'remotion';
import { Root } from './Root';
registerRoot(Root);
```

<!-- FILE: src/Root.tsx -->
```tsx
import React from 'react';
import { Composition } from 'remotion';
import { Video } from './Video';
import { FPS, T } from './theme';
import { TOTAL } from './data';
export const Root: React.FC = () => (
  <Composition id="StoryVideo" component={Video} durationInFrames={T(TOTAL)} fps={FPS} width={1080} height={1920} />
);
```

<!-- FILE: src/theme.ts -->
```ts
export const FPS = 30;
export const T = (s: number) => Math.round(s * FPS);
export const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
export const SPRING = { damping: 14, stiffness: 150, mass: 0.8 };
```

<!-- FILE: src/brand.ts -->
```ts
// Instagram handle shown small at the top as @handle. Leave '' for none.
export const PAGE_NAME = '';
```

<!-- FILE: src/rms.json -->
```json
[]
```

<!-- FILE: src/Video.tsx -->
```tsx
import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile } from 'remotion';
import { T } from './theme';
import { SFX } from './data';
import { Overlay, useFonts } from './chrome';
import { SCENES } from './scenes';

/** User preference: NO background music bed and NO whoosh on every cut by default.
 *  Sound effects come only from SFX in data.ts, placed at the important story moments. */
const BG_PAD = false;
const CUT_WHOOSH = false;

export const Video: React.FC = () => {
  useFonts();
  return (
    <AbsoluteFill style={{ background: '#1a0805' }}>
      {SCENES.map(({ s, e, C: Comp }, i) => (
        <Sequence key={i} from={T(s)} durationInFrames={T(e) - T(s)}>
          <Comp t0={s} dur={T(e) - T(s)} />
        </Sequence>
      ))}
      <Overlay />
      <Audio src={staticFile('voice.mp3')} volume={1} />
      {BG_PAD && <Audio src={staticFile('sfx/pad.wav')} volume={0.09} />}
      {CUT_WHOOSH && SCENES.slice(1).map(({ s }, i) => (
        <Sequence key={`k${i}`} from={T(s)}>
          <Audio src={staticFile('sfx/whoosh.wav')} volume={0.18} />
        </Sequence>
      ))}
      {SFX.map(([n, s, v], i) => (
        <Sequence key={`x${i}`} from={T(s)}>
          <Audio src={staticFile(`sfx/${n}.wav`)} volume={v} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
```

<!-- FILE: src/kit.tsx -->
```tsx
import { spring, useCurrentFrame } from 'remotion';
import { FPS, SPRING, T } from './theme';
import { RMS, SPEAK } from './data';

/** local frame f, absolute seconds t, lf(sec) = local frame of an absolute second */
export const useT = (t0: number) => {
  const f = useCurrentFrame();
  return { f, t: t0 + f / FPS, lf: (s: number) => f - T(s - t0) };
};
export const sp = (frame: number, cfg = SPRING) => spring({ frame, fps: FPS, config: cfg });
export const blinkAt = (f: number) => f % 96 < 4;
/** true while `who` is inside a SPEAK window AND the voice is loud at this frame */
export const mouthOpen = (who: string, t: number) => {
  const w = SPEAK[who] || [];
  if (!w.some(([a, b]) => t >= a && t <= b)) return false;
  return (RMS[Math.floor(t * 30)] ?? 0) > 0.2;
};

/** lip-sync: mouth opening 0..1 for `who` at absolute second t (0 outside its SPEAK windows).
 *  Follows the voice loudness frame by frame, lightly smoothed. Pass to a character as talk={mouth('ram', t)}. */
export const mouth = (who: string, t: number) => {
  const w = SPEAK[who] || [];
  if (!w.some(([a, b]) => t >= a && t <= b)) return 0;
  const i = Math.floor(t * 30);
  const r = ((RMS[i - 1] ?? 0) + 2 * (RMS[i] ?? 0) + (RMS[i + 1] ?? 0)) / 4;
  return Math.max(0, Math.min(1, (r - 0.07) / 0.45));
};
```

<!-- FILE: src/chrome.tsx -->
```tsx
import React, { useEffect, useState } from 'react';
import { AbsoluteFill, Sequence, delayRender, continueRender, interpolate, spring, staticFile, useCurrentFrame } from 'remotion';
import { FPS, SPRING, T, clamp } from './theme';
import { CAPS, TITLES, Cap } from './data';
import * as DATA from './data';
/** 'pill' (default) or 'karaoke' (big white words mid-screen, the spoken word turns gold: reference reel style). Set CAPTION_STYLE / TITLE_STYLE in data.ts. */
const CAP_STYLE: string = (DATA as any).CAPTION_STYLE ?? 'pill';
const TITLE_STYLE: string = (DATA as any).TITLE_STYLE ?? 'gold';
import { PAGE_NAME } from './brand';

export const GOLD = '#F5C451';
const FONTS: [string, string, string][] = [
  ['HindD', '600', 'hind-devanagari-600-normal.woff2'],
  ['HindD', '700', 'hind-devanagari-700-normal.woff2'],
  ['Rozha', '400', 'rozha-one-devanagari-400-normal.woff2'],
];
export const useFonts = () => {
  const [h] = useState(() => delayRender('fonts'));
  useEffect(() => {
    Promise.all(FONTS.map(([f, w, u]) => new FontFace(f, `url(${staticFile('fonts/' + u)})`, { weight: w }).load().then((ff) => document.fonts.add(ff))))
      .then(() => continueRender(h))
      .catch(() => continueRender(h));
  }, [h]);
};

/** 540x960 design space scaled to 1080x1920, slow push-in + fade-in. children must be SVG elements. */
export const Stage: React.FC<{ dur: number; push?: number; children: React.ReactNode; bg?: string; origin?: string }> = ({ dur, push = 0.06, children, bg = '#2a0d08', origin = '50% 45%' }) => {
  const f = useCurrentFrame();
  const sc = 1 + push * (f / dur);
  const op = interpolate(f, [0, 6], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ background: bg }}>
      <div style={{ position: 'absolute', inset: 0, opacity: op, transform: `scale(${sc})`, transformOrigin: origin }}>
        <div style={{ width: 540, height: 960, transform: 'scale(2)', transformOrigin: '0 0', position: 'relative', overflow: 'hidden' }}>
          <svg width={540} height={960} viewBox="0 0 540 960" style={{ position: 'absolute', left: 0, top: 0 }}>{children}</svg>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const parse = (t: string) =>
  t.split('\n').map((line, i) => (
    <div key={i}>
      {line.split(/(\{[^}]+\})/).map((p, j) =>
        p.startsWith('{') ? <span key={j} style={{ color: GOLD }}>{p.slice(1, -1)}</span> : <span key={j}>{p}</span>
      )}
    </div>
  ));

const Caption: React.FC<{ cap: Cap; len: number }> = ({ cap, len }) => {
  const f = useCurrentFrame();
  const sp = spring({ frame: f, fps: FPS, config: SPRING });
  const out = interpolate(f, [len - 4, len], [1, 0], clamp);
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, bottom: 150, display: 'flex', justifyContent: 'center', opacity: Math.min(1, sp) * out, transform: `translateY(${(1 - sp) * 10}px) scale(${0.94 + 0.06 * sp})` }}>
      <div style={{ padding: '4px 14px 2px', borderRadius: 8, background: 'rgba(22,10,8,0.82)', border: '1px solid rgba(245,196,81,0.35)', boxShadow: '0 3px 10px #0006', fontFamily: 'HindD', fontWeight: 700, fontSize: 23, lineHeight: 1.45, color: '#fff', textAlign: 'center', whiteSpace: 'nowrap' }}>
        {parse(cap.t)}
      </div>
    </div>
  );
};

const Title: React.FC<{ label?: string; title: string }> = ({ label, title }) => {
  const f = useCurrentFrame();
  const k = Math.min(1, spring({ frame: f - 3, fps: FPS, config: SPRING }));
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: 46, textAlign: 'center', opacity: k, transform: `translateY(${(1 - k) * -12}px)` }}>
      {label && <div style={{ fontFamily: 'HindD', fontWeight: 600, fontSize: 14, color: '#FFE9B8', textShadow: '0 1px 4px #000a', letterSpacing: 0.5 }}>{label}</div>}
      <div style={{ fontFamily: 'Rozha', fontSize: 36, lineHeight: 1.2, background: 'linear-gradient(180deg,#FFF1C2 0%,#F5C451 45%,#C98A1E 100%)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent', filter: 'drop-shadow(0 2px 3px rgba(0,0,0,0.75))' }}>{title}</div>
      <div style={{ margin: '2px auto 0', width: 130 * k, height: 1.5, background: 'linear-gradient(90deg,transparent,#F5C451,transparent)' }} />
    </div>
  );
};


/** karaoke caption: all words shown, the word being spoken turns gold (timing split by word length) */
const KaraokeCaption: React.FC<{ cap: Cap; len: number }> = ({ cap, len }) => {
  const f = useCurrentFrame();
  const words = cap.t.replace(/[{}]/g, '').replace(/\n/g, ' ').split(/\s+/).filter(Boolean);
  const total = words.reduce((a, w) => a + w.length + 2, 0), span = (cap.e - cap.s) * FPS;
  let acc = 0; const starts = words.map((w) => { const st = (acc / total) * span; acc += w.length + 2; return st; });
  const active = starts.reduce((k, st, i) => (f >= st - 1 ? i : k), 0);
  const pop = spring({ frame: f, fps: FPS, config: { damping: 12, stiffness: 220, mass: 0.6 } });
  const out = interpolate(f, [len - 3, len], [1, 0], clamp);
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: 722, display: 'flex', justifyContent: 'center', opacity: Math.min(1, pop) * out, transform: `scale(${0.9 + 0.1 * Math.min(1, pop)})` }}>
      <div style={{ fontFamily: 'HindD', fontWeight: 700, fontSize: 28, lineHeight: 1.3, textAlign: 'center', whiteSpace: 'nowrap', WebkitTextStroke: '5px #2A1A0E', paintOrder: 'stroke fill', textShadow: '0 3px 0 #2A1A0E, 0 4px 8px rgba(0,0,0,0.55)' }}>
        {words.map((w, i) => <span key={i} style={{ color: i === active ? '#FFD23A' : '#FFFFFF', display: 'inline-block', margin: '0 4px', transform: i === active ? 'scale(1.06)' : undefined }}>{w}</span>)}
      </div>
    </div>
  );
};
/** tag title: each word in its own paper tag (beige / white boxes with dark border), last word on a second row, pops in */
const TagTitle: React.FC<{ title: string; len: number }> = ({ title, len }) => {
  const f = useCurrentFrame();
  const raw = title.split(/\s+/).slice(0, 4), braced = /\{/.test(title);
  const Q = ['क्यों?', 'क्यों', 'किसने', 'कैसे', 'क्या', 'कौन', 'कब', 'कहाँ'];
  const hi = raw.map((w, i) => braced ? w.startsWith('{') : (i === 0 || w.length >= 4) && !Q.includes(w) && w.length > 2);
  // box colour by meaning (reference reel): blue = Vishnu-family deities / divine weapons, purple = sages / maya / mystery, red = asuras / death / curse / anger, else yellow.
  // force a colour with {b:word} {p:word} {r:word} {y:word}
  const BLUE = ['विष्णु', 'नारायण', 'कृष्ण', 'श्रीकृष्ण', 'राम', 'श्रीराम', 'हरि', 'केशव', 'माधव', 'पाशुपत', 'सुदर्शन', 'ब्रह्मास्त्र', 'अस्त्र'];
  const PURPLE = ['मुनि', 'ऋषि', 'महर्षि', 'माया', 'मायावी', 'रहस्य', 'तपस्या', 'तप', 'योगी', 'साधु', 'गुरु'];
  const RED = ['असुर', 'राक्षस', 'दानव', 'दैत्य', 'मृत्यु', 'श्राप', 'शाप', 'भस्म', 'क्रोध', 'युद्ध', 'वध', 'मारा', 'मौत', 'रावण', 'कंस'];
  const strip = (w: string) => w.replace(/[{}]/g, '').replace(/^[bpry]:/, '');
  const base = (w: string) => strip(w).replace(/[!?,.।…]+$/g, '');
  const tone = raw.map((w, i) => { const m = w.match(/^\{([bpry]):/); if (m) return m[1]; if (!hi[i]) return 'w'; const b = base(w);
    return BLUE.includes(b) ? 'b' : PURPLE.includes(b) ? 'p' : RED.includes(b) ? 'r' : 'y'; });
  const BG: Record<string, string> = { y: 'linear-gradient(#FFE070,#F0B830)', b: 'linear-gradient(#A8C8F4,#7FA6E2)', p: 'linear-gradient(#CDB0F0,#A98AD8)', r: 'linear-gradient(#F4A090,#DC5A48)', w: '#FBF7EE' };
  const words = raw.map(strip), rows = words.length > 1 ? [words.slice(0, -1), words.slice(-1)] : [words];
  const out = interpolate(f, [len - 4, len], [1, 0], clamp);
  let n = 0;
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: 132, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, opacity: out }}>
      {rows.map((r, ri) => (
        <div key={ri} style={{ display: 'flex', gap: 6 }}>
          {r.map((w) => { const i = n++; const k = Math.min(1.2, spring({ frame: f - i * 3, fps: FPS, config: { damping: 9, stiffness: 200, mass: 0.6 } }));
            const small = w.length <= 2;
            return <div key={i} style={{ fontFamily: 'HindD', fontWeight: 700, fontSize: small ? 27 : 32, padding: '2px 11px 0', lineHeight: 1.35, color: '#161616', background: BG[tone[i]], border: '3px solid #161616', borderRadius: 5, boxShadow: '3px 4px 0 #161616, 0 6px 12px rgba(0,0,0,0.3)', transform: `scale(${k}) rotate(${(i % 2 ? 2 : -2)}deg)` }}>{w}</div>; })}
        </div>
      ))}
    </div>
  );
};

export const Overlay: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse at center, transparent 50%, rgba(10,3,0,0.45) 100%)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', inset: 0 }}>
        <div style={{ width: 540, height: 960, transform: 'scale(2)', transformOrigin: '0 0', position: 'relative' }}>
          {PAGE_NAME !== '' && (
            <div style={{ position: 'absolute', left: '50%', top: 14, transform: 'translateX(-50%)', fontFamily: 'HindD', fontWeight: 600, fontSize: 12, color: '#ffffffaa', whiteSpace: 'nowrap' }}>@{PAGE_NAME}</div>
          )}
          {TITLES.map((x, i) => (
            <Sequence key={`t${i}`} from={T(x.s)} durationInFrames={T(x.e) - T(x.s)}>
              {TITLE_STYLE === 'tag' ? <TagTitle title={x.title} len={T(x.e) - T(x.s)} /> : <Title label={x.label} title={x.title} />}
            </Sequence>
          ))}
          {CAPS.map((c, i) => {
            const nxt = CAPS[i + 1]?.s ?? 1e9;
            const len = Math.max(4, Math.min(T(c.e + 0.15), T(nxt)) - T(c.s));
            return (
              <Sequence key={i} from={T(c.s)} durationInFrames={len}>
                {CAP_STYLE === 'karaoke' ? <KaraokeCaption cap={c} len={len} /> : <Caption cap={c} len={len} />}
              </Sequence>
            );
          })}
        </div>
      </div>
      <AbsoluteFill style={{ opacity: 0.05, mixBlendMode: 'overlay', pointerEvents: 'none', backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' seed='${(f % 3) + 1}'/></filter><rect width='300' height='300' filter='url(%23n)'/></svg>")` }} />
    </AbsoluteFill>
  );
};
```

<!-- FILE: src/deva.tsx -->
```tsx
// Mythology kit: flat-vector puppet characters (separate rotating parts) + backgrounds + particles.
// Design space 540x960. Characters are drawn with origin at their FEET centre (0,0), y going up negative.
import React from 'react';
import { RDefs, Mouth, FaceShade, Sparkle, Talk, RoyalMukut } from './royal';

export const P = {
  // gold/gems are glossy animated gradients (defined in royal.tsx RDefs, included by <Defs/>)
  gold: 'url(#rGold)', goldD: '#9A6414', goldL: 'url(#rDome)', red: 'url(#rRuby)', green: 'url(#rEmerald)', pearl: 'url(#rPearl)',
  vSkin: '#5C82D9', vSkinD: '#4565BB', vSkinL: '#86A6EC', vLine: '#22336E', hair: '#1A1630',
  dhoti: '#F4C63A', dhotiD: '#D99D1C', lip: '#9E3E52',
};

const rng = (i: number, k = 1) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };

/** one arm: a1 rotates at shoulder (0 = straight down, +90 = pointing screen-left), a2 at elbow (relative). item is drawn upright at the hand. */
export const Arm: React.FC<{ x: number; y: number; a1: number; a2: number; l1?: number; l2?: number; skin: string; line: string; item?: React.ReactNode; band?: string }> = ({ x, y, a1, a2, l1 = 62, l2 = 58, skin, line, item, band = P.gold }) => (
  <g transform={`translate(${x},${y}) rotate(${a1})`}>
    <rect x={-9} y={-6} width={18} height={l1 + 10} rx={9} fill={skin} stroke={line} strokeWidth={1.4} />
    <rect x={-9.5} y={16} width={19} height={6} rx={2} fill={band} stroke={P.goldD} strokeWidth={0.8} />
    <g transform={`translate(0,${l1}) rotate(${a2})`}>
      <rect x={-8} y={-6} width={16} height={l2 + 6} rx={8} fill={skin} stroke={line} strokeWidth={1.4} />
      <rect x={-8.5} y={l2 - 14} width={17} height={5} rx={2} fill={band} />
      <rect x={-8.5} y={l2 - 8} width={17} height={3} rx={1.5} fill={P.red} />
      <g transform={`translate(0,${l2 + 4})`}>
        <ellipse rx={9} ry={10} fill={skin} stroke={line} strokeWidth={1.4} />
        {item && <g transform={`rotate(${-(a1 + a2)})`}>{item}</g>}
      </g>
    </g>
  </g>
);

export const Shankh: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`translate(0,-10) scale(${s})`}>
    <path d="M-20 4 C-24 -12 -6 -22 10 -16 C22 -11 24 2 14 8 C6 13 -12 14 -20 4Z" fill="#FBF6EA" stroke="#8C7E6A" strokeWidth={1.3} />
    <path d="M14 8 L24 14 L18 4Z" fill="#EFE6D2" stroke="#8C7E6A" strokeWidth={1} />
    <path d="M-12 -2 C-6 -10 6 -10 10 -3 M-8 4 C-2 -2 6 -1 8 3" stroke="#B9AC95" strokeWidth={1.2} fill="none" />
    <circle cx={-18} cy={-4} r={3} fill="#F0C9A8" />
  </g>
);
export const Chakra: React.FC<{ spin: number; glow?: number; r?: number }> = ({ spin, glow = 0.6, r = 18 }) => (
  <g transform="translate(0,-16)">
    <circle r={r * 2.6} fill="url(#chakraGlow)" opacity={glow} />
    <g transform={`rotate(${spin})`}>
      <circle r={r} fill={P.gold} stroke={P.goldD} strokeWidth={2} />
      <circle r={r * 0.72} fill="#FFD25E" stroke={P.goldD} strokeWidth={1.2} />
      {Array.from({ length: 12 }).map((_, i) => (
        <g key={i} transform={`rotate(${i * 30})`}>
          <line x1={0} y1={r * 0.2} x2={0} y2={r * 0.7} stroke={P.goldD} strokeWidth={1.4} />
          <path d={`M-3 ${-r} L0 ${-r - 6} L3 ${-r}Z`} fill={P.goldL} />
        </g>
      ))}
      <circle r={r * 0.22} fill={P.red} stroke={P.goldD} strokeWidth={1} />
    </g>
  </g>
);
export const Gada: React.FC = () => (
  <g>
    <rect x={-3.5} y={-8} width={7} height={70} rx={3} fill={P.goldD} />
    <rect x={-3.5} y={-8} width={7} height={70} rx={3} fill="url(#goldV)" opacity={0.7} />
    <g transform="translate(0,-28)">
      <ellipse rx={16} ry={20} fill={P.gold} stroke={P.goldD} strokeWidth={1.6} />
      <path d="M-15 -6 Q0 -2 15 -6 M-15 6 Q0 10 15 6" stroke={P.goldD} strokeWidth={1.4} fill="none" />
      <ellipse cx={-5} cy={-8} rx={4} ry={6} fill={P.goldL} opacity={0.7} />
      <circle cy={-22} r={4} fill={P.goldL} stroke={P.goldD} strokeWidth={1} />
    </g>
  </g>
);
export const Padma: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`translate(0,-14) scale(${s})`}>
    <line x1={0} y1={6} x2={0} y2={36} stroke="#3E8E4E" strokeWidth={2.5} />
    {[-50, -25, 0, 25, 50].map((a, i) => (
      <path key={i} transform={`rotate(${a})`} d="M0 4 C-7 -4 -6 -14 0 -20 C6 -14 7 -4 0 4Z" fill={i === 2 ? '#F7A1BF' : '#EE7FA6'} stroke="#B84D78" strokeWidth={0.9} />
    ))}
    <circle cy={2} r={3} fill={P.goldL} />
  </g>
);

export type VishnuP = { x: number; y: number; s?: number; f: number; blink?: boolean; chakraGlow?: number; armsUp?: number; look?: number; halo?: number; talk?: number };
export const Vishnu: React.FC<VishnuP> = ({ x, y, s = 1, f, blink = false, chakraGlow = 0.6, armsUp = 0.6, look = 0, halo = 0, talk = 0 }) => {
  const sk = P.vSkin, ln = P.vLine;
  const sw = Math.sin(f / 24) * 3;
  const br = Math.sin(f / 30) * 1.2;
  const up = 112 + armsUp * 28;
  const mala = Array.from({ length: 26 }).map((_, i) => {
    const t = i / 25, side = t < 0.5 ? -1 : 1, u = t < 0.5 ? t * 2 : (1 - t) * 2;
    const x0 = side * 40, y0 = -388, cx = side * 34, cy = -170, x1 = 0, y1 = -150;
    const px = (1 - u) * (1 - u) * x1 + 2 * (1 - u) * u * cx + u * u * x0;
    const py = (1 - u) * (1 - u) * y1 + 2 * (1 - u) * u * cy + u * u * y0;
    return { px, py, c: ['#E8473B', '#FFF6E0', '#F5B92E', '#3FA65F'][i % 4] };
  });
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {halo > 0 && (
        <g transform="translate(0,-470)" opacity={halo}>
          <circle r={95} fill="url(#haloGlow)" />
          <circle r={66} fill="none" stroke={P.goldL} strokeWidth={3} opacity={0.9} />
          {Array.from({ length: 24 }).map((_, i) => (
            <circle key={i} cx={Math.cos((i / 24) * Math.PI * 2 + f / 90) * 66} cy={Math.sin((i / 24) * Math.PI * 2 + f / 90) * 66} r={2.6} fill={P.goldL} />
          ))}
        </g>
      )}
      <path d="M-40 -470 Q-62 -400 -60 -330 L-38 -340 L-30 -400 L30 -400 L38 -340 L60 -330 Q62 -400 40 -470Z" fill={P.hair} />
      <Arm x={-46} y={-384} a1={up + sw} a2={42 - sw} skin={sk} line={ln} item={<Shankh />} />
      <Arm x={46} y={-384} a1={-up + sw} a2={-42 - sw} skin={sk} line={ln} item={<Chakra spin={f * 4} glow={chakraGlow} />} />
      <rect x={-27} y={-40} width={14} height={30} fill={P.vSkinD} />
      <rect x={13} y={-40} width={14} height={30} fill={P.vSkinD} />
      <ellipse cx={-22} cy={-8} rx={17} ry={7} fill={sk} stroke={ln} strokeWidth={1.3} />
      <ellipse cx={22} cy={-8} rx={17} ry={7} fill={sk} stroke={ln} strokeWidth={1.3} />
      <rect x={-30} y={-22} width={18} height={4} rx={2} fill={P.gold} />
      <rect x={12} y={-22} width={18} height={4} rx={2} fill={P.gold} />
      <path d="M-38 -266 L38 -266 L56 -38 Q0 -22 -56 -38Z" fill={P.dhoti} stroke={P.dhotiD} strokeWidth={1.4} />
      <path d="M-8 -262 L-14 -30 Q0 -26 12 -30 L8 -262Z" fill={P.dhotiD} opacity={0.55} />
      <path d="M-30 -210 Q-40 -120 -46 -50 M30 -210 Q38 -120 44 -50 M-18 -230 Q-22 -140 -26 -40 M18 -230 Q22 -140 26 -40" stroke={P.dhotiD} strokeWidth={1.4} fill="none" opacity={0.8} />
      <path d="M-56 -38 Q0 -22 56 -38 L56 -32 Q0 -16 -56 -32Z" fill={P.gold} />
      <g transform={`translate(0,${-br})`}>
        <path d="M-52 -394 Q-60 -330 -34 -262 L34 -262 Q60 -330 52 -394 Q0 -408 -52 -394Z" fill={sk} stroke={ln} strokeWidth={1.4} />
        <path d="M-30 -350 Q-16 -338 -4 -350 M30 -350 Q16 -338 4 -350" stroke={P.vSkinD} strokeWidth={1.4} fill="none" />
        <ellipse cx={0} cy={-292} rx={2} ry={3} fill={P.vSkinD} />
        <path d="M-48 -392 Q-10 -330 34 -270 L42 -282 Q2 -340 -36 -398Z" fill={P.dhoti} stroke={P.dhotiD} strokeWidth={1} />
        <rect x={-40} y={-274} width={80} height={13} rx={4} fill={P.gold} stroke={P.goldD} strokeWidth={1} />
        {[-26, -13, 0, 13, 26].map((cx) => <circle key={cx} cx={cx} cy={-267.5} r={3} fill={cx === 0 ? P.red : P.green} />)}
        <path d="M-30 -398 Q0 -362 30 -398" stroke={P.gold} strokeWidth={5} fill="none" />
        <path d="M-36 -396 Q0 -340 36 -396" stroke={P.goldD} strokeWidth={2.5} fill="none" />
        <path d="M0 -360 L8 -350 L0 -338 L-8 -350Z" fill="#33C9B4" stroke={P.goldD} strokeWidth={1.5} />
        <path d={`M${mala.map((d) => `${d.px} ${d.py}`).join(' L')}`} stroke="#2E6B3A" strokeWidth={1.2} fill="none" />
        {mala.map((d, i) => <circle key={i} cx={d.px} cy={d.py} r={3.4} fill={d.c} stroke="#0003" strokeWidth={0.5} />)}
      </g>
      <Arm x={-50} y={-380} a1={14 + sw * 0.5} a2={-36} skin={sk} line={ln} item={<Padma />} />
      <Arm x={50} y={-380} a1={-14 + sw * 0.5} a2={30} skin={sk} line={ln} item={<Gada />} />
      <rect x={-11} y={-428} width={22} height={34} fill={P.vSkinD} />
      <g transform={`translate(0,-466) rotate(${sw * 0.4})`}>
        <ellipse rx={34} ry={42} fill={sk} stroke={ln} strokeWidth={1.4} />
        <FaceShade />
        <ellipse cx={-34} cy={4} rx={6} ry={10} fill={P.vSkinD} />
        <ellipse cx={34} cy={4} rx={6} ry={10} fill={P.vSkinD} />
        <circle cx={-36} cy={18} r={6} fill={P.gold} stroke={P.goldD} strokeWidth={1} />
        <circle cx={36} cy={18} r={6} fill={P.gold} stroke={P.goldD} strokeWidth={1} />
        <path d="M-36 24 l-3 8 l3 3 l3 -3Z M36 24 l-3 8 l3 3 l3 -3Z" fill={P.red} />
        <path d="M-34 -14 Q-38 30 -46 64 L-36 66 Q-30 30 -28 -6Z" fill={P.hair} />
        <path d="M34 -14 Q38 30 46 64 L36 66 Q30 30 28 -6Z" fill={P.hair} />
        <path d="M-34 -16 Q-30 -38 0 -40 Q30 -38 34 -16 Q20 -26 0 -26 Q-20 -26 -34 -16Z" fill={P.hair} />
        <path d="M-24 -10 Q-14 -16 -5 -11 M24 -10 Q14 -16 5 -11" stroke={P.hair} strokeWidth={2.4} fill="none" strokeLinecap="round" />
        {[-14, 14].map((ex) => (
          <g key={ex} transform={`translate(${ex},0) scale(1,${blink ? 0.08 : 1})`}>
            <path d="M-10 0 Q0 -8 10 0 Q0 6 -10 0Z" fill="#fff" />
            <circle cx={look * 3} cy={-0.5} r={4.3} fill="#1A1220" />
            <circle cx={look * 3 + 1.4} cy={-2} r={1.2} fill="#fff" />
            <path d="M-11 0 Q0 -9 11 0" stroke="#100c18" strokeWidth={2} fill="none" />
          </g>
        ))}
        <path d="M0 4 Q-4 16 -1 19 Q2 20 4 18" stroke={P.vSkinD} strokeWidth={1.8} fill="none" strokeLinecap="round" />
        <Mouth lip={P.lip} talk={talk} />
        <Sparkle x={-38} y={14} r={5} phase={1} />
        <path d="M-7 -36 L-4 -16 L4 -16 L7 -36" stroke="#FFF6E0" strokeWidth={2.6} fill="none" />
        <rect x={-1.2} y={-34} width={2.4} height={16} fill={P.red} />
        <RoyalMukut y={-30} w={38} h={56} />
      </g>
    </g>
  );
};

export const Defs: React.FC = () => (
  <>
  <RDefs />
  <defs>
    <radialGradient id="chakraGlow"><stop offset="0" stopColor="#FFF3B0" stopOpacity="1" /><stop offset="0.4" stopColor="#FFC94A" stopOpacity="0.6" /><stop offset="1" stopColor="#FF9A2A" stopOpacity="0" /></radialGradient>
    <radialGradient id="haloGlow"><stop offset="0.55" stopColor="#FFE9A0" stopOpacity="0.55" /><stop offset="1" stopColor="#FFE9A0" stopOpacity="0" /></radialGradient>
    <radialGradient id="softGlow"><stop offset="0" stopColor="#FFE7A8" stopOpacity="0.9" /><stop offset="1" stopColor="#FFE7A8" stopOpacity="0" /></radialGradient>
    <radialGradient id="fireGlow"><stop offset="0" stopColor="#FFF0A0" stopOpacity="1" /><stop offset="0.45" stopColor="#FF6A1E" stopOpacity="0.8" /><stop offset="1" stopColor="#D2201A" stopOpacity="0" /></radialGradient>
    <linearGradient id="goldV" x1="0" x2="1"><stop offset="0" stopColor="#FFE07A" /><stop offset="1" stopColor="#B87412" /></linearGradient>
    <linearGradient id="skyYagya" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5A1208" /><stop offset="0.45" stopColor="#C23A14" /><stop offset="0.75" stopColor="#EE7A24" /><stop offset="1" stopColor="#3A0F06" /></linearGradient>
    <linearGradient id="skyNight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0B1233" /><stop offset="0.6" stopColor="#26386E" /><stop offset="1" stopColor="#4B4B78" /></linearGradient>
    <linearGradient id="skyKailash" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1A2A66" /><stop offset="0.55" stopColor="#4E74C2" /><stop offset="1" stopColor="#9DB6E6" /></linearGradient>
  </defs>
  </>
);

export const Embers: React.FC<{ f: number; n?: number }> = ({ f, n = 34 }) => (
  <g>{Array.from({ length: n }).map((_, i) => {
    const sp = 0.8 + rng(i) * 1.6, y = 980 - ((f * sp + rng(i, 2) * 980) % 1000), x = rng(i, 3) * 540 + Math.sin(f / 20 + i) * 10;
    return <circle key={i} cx={x} cy={y} r={1 + rng(i, 4) * 2.2} fill={rng(i, 5) > 0.5 ? '#FFC25A' : '#FF7A2A'} opacity={0.4 + 0.5 * rng(i, 6)} />;
  })}</g>
);
export const Snow: React.FC<{ f: number; n?: number }> = ({ f, n = 45 }) => (
  <g>{Array.from({ length: n }).map((_, i) => {
    const sp = 0.6 + rng(i) * 1.2, y = ((f * sp + rng(i, 2) * 980) % 1000) - 20, x = rng(i, 3) * 540 + Math.sin(f / 25 + i) * 14;
    return <circle key={i} cx={x} cy={y} r={1 + rng(i, 4) * 2} fill="#fff" opacity={0.5 + 0.4 * rng(i, 5)} />;
  })}</g>
);
export const Stars: React.FC<{ f: number; n?: number; maxY?: number }> = ({ f, n = 40, maxY = 520 }) => (
  <g>{Array.from({ length: n }).map((_, i) => (
    <circle key={i} cx={rng(i, 7) * 540} cy={rng(i, 8) * maxY} r={0.8 + rng(i, 9) * 1.6} fill="#fff" opacity={0.35 + 0.6 * Math.abs(Math.sin(f / (10 + rng(i) * 20) + i))} />
  ))}</g>
);
export const GodRays: React.FC<{ cx: number; cy: number; f: number; n?: number; color?: string; op?: number }> = ({ cx, cy, f, n = 16, color = '#fff', op = 0.13 }) => (
  <g transform={`translate(${cx},${cy}) rotate(${f * 0.15})`} opacity={op}>
    {Array.from({ length: n }).map((_, i) => (
      <path key={i} transform={`rotate(${(i * 360) / n})`} d="M0 0 L-28 -900 L28 -900Z" fill={color} />
    ))}
  </g>
);

export const Flame: React.FC<{ x: number; y: number; s?: number; f: number; seed?: number }> = ({ x, y, s = 1, f, seed = 0 }) => {
  const k = 1 + Math.sin(f / 3 + seed) * 0.08, w = Math.sin(f / 4 + seed * 2) * 3;
  return (
    <g transform={`translate(${x},${y}) scale(${s},${s * k})`}>
      <ellipse cy={4} rx={30} ry={10} fill="url(#softGlow)" opacity={0.8} />
      <path d={`M-18 0 Q-22 -26 ${-6 + w} -52 Q-2 -34 4 -40 Q${10 + w} -62 6 -80 Q26 -50 20 0Z`} fill="#F2541B" />
      <path d={`M-11 0 Q-14 -20 ${-2 + w} -38 Q2 -26 6 -30 Q${12 + w} -44 10 -54 Q20 -30 13 0Z`} fill="#FF9C2A" />
      <path d={`M-5 0 Q-7 -12 ${1 + w} -22 Q6 -14 8 -20 Q12 -8 7 0Z`} fill="#FFE27A" />
    </g>
  );
};
export const Toran: React.FC<{ y?: number; f: number; sag?: number }> = ({ y = 130, f, sag = 26 }) => {
  const pts = Array.from({ length: 23 }).map((_, i) => { const t = i / 22; return { x: t * 540, y: y + Math.sin(t * Math.PI) * sag + Math.sin(f / 30 + i) * 0.8 }; });
  return (
    <g>
      <path d={`M0 ${y} Q270 ${y + sag * 2} 540 ${y}`} stroke="#6B3A10" strokeWidth={1.5} fill="none" />
      {pts.map((p, i) => (
        <g key={i} transform={`translate(${p.x},${p.y})`}>
          {i % 2 === 0
            ? <><circle r={6.5} fill="#F59A1B" /><circle r={4} fill="#FFC23A" /></>
            : <path d="M0 0 Q-6 12 0 22 Q6 12 0 0Z" fill="#4E9A3A" />}
          {i % 4 === 0 && <circle cy={13} r={2.6} fill="#FFE07A" />}
        </g>
      ))}
    </g>
  );
};
export const Diya: React.FC<{ x: number; y: number; f: number; s?: number }> = ({ x, y, f, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <path d="M-14 0 Q0 12 14 0Z" fill="#B5541C" />
    <path d="M0 -2 Q-4 -10 0 -18 Q4 -10 0 -2Z" fill="#FFC84A" transform={`scale(1,${1 + Math.sin(f / 3) * 0.12})`} />
  </g>
);
export const GlowRing: React.FC<{ x: number; y: number; k: number; rx?: number }> = ({ x, y, k, rx = 110 }) => (
  <g transform={`translate(${x},${y})`} opacity={k}>
    <ellipse rx={rx * 1.2} ry={rx * 0.22} fill="url(#softGlow)" />
    <ellipse rx={rx} ry={rx * 0.16} fill="none" stroke="#FFF3C8" strokeWidth={3} />
  </g>
);

export const BgYagya: React.FC<{ f: number; toran?: boolean }> = ({ f, toran = true }) => (
  <>
    <rect width={540} height={960} fill="url(#skyYagya)" />
    <circle cx={270} cy={300} r={44} fill="#FFE2A8" opacity={0.85} />
    <circle cx={270} cy={300} r={120} fill="url(#softGlow)" opacity={0.35} />
    <path d="M0 640 L90 590 L170 625 L260 585 L350 630 L440 595 L540 635 L540 960 L0 960Z" fill="#5A1A0C" />
    <path d="M0 700 Q270 670 540 700 L540 960 L0 960Z" fill="#2C0C05" />
    {[[60, 690], [470, 690], [150, 705], [390, 705]].map(([x, y], i) => <Flame key={i} x={x} y={y} s={0.45} f={f} seed={i} />)}
    <Embers f={f} />
    {toran && <Toran f={f} />}
  </>
);
export const BgNight: React.FC<{ f: number }> = ({ f }) => (
  <>
    <rect width={540} height={960} fill="url(#skyNight)" />
    <Stars f={f} />
    <circle cx={420} cy={250} r={30} fill="#F6F0DA" />
    <circle cx={420} cy={250} r={90} fill="url(#softGlow)" opacity={0.25} />
    <path d="M0 690 L110 640 L200 675 L300 630 L420 680 L540 650 L540 960 L0 960Z" fill="#1A1E3C" />
    <path d="M0 730 Q270 705 540 730 L540 960 L0 960Z" fill="#11132A" />
  </>
);
export const BgKailash: React.FC<{ f: number }> = ({ f }) => (
  <>
    <rect width={540} height={960} fill="url(#skyKailash)" />
    <GodRays cx={270} cy={430} f={f} />
    <circle cx={110} cy={210} r={22} fill="#F6F0DA" />
    <path d="M-20 700 L110 470 L180 560 L270 400 L370 560 L440 480 L560 700Z" fill="#EAF1FF" />
    <path d="M110 470 L140 520 L120 520 L150 570 L110 700 L-20 700Z M270 400 L300 470 L280 470 L320 560 L270 700 L180 560Z M440 480 L470 540 L450 540 L560 700 L440 700Z" fill="#B9CBEE" />
    <path d="M0 700 Q270 680 540 700 L540 960 L0 960Z" fill="#DCE7FA" />
    {[[40, 720, 1], [500, 715, 0.9], [90, 740, 0.7], [455, 745, 0.75]].map(([x, y, s], i) => (
      <g key={i} transform={`translate(${x},${y}) scale(${s})`}>
        <rect x={-4} y={-10} width={8} height={14} fill="#4A3426" />
        {[0, 1, 2].map((k) => <path key={k} d={`M${-30 + k * 7} ${-10 - k * 24} L0 ${-50 - k * 24} L${30 - k * 7} ${-10 - k * 24}Z`} fill="#24533F" />)}
        <path d="M-16 -40 L0 -50 L16 -40 L0 -44Z M-12 -64 L0 -74 L12 -64 L0 -68Z" fill="#fff" opacity={0.8} />
      </g>
    ))}
    <Snow f={f} />
  </>
);

// ---------------- SHIV ----------------
export const PS = { skin: '#8DB3E6', skinD: '#6E95CF', line: '#2F4A7A', jata: '#2A1F2E', jataL: '#4A3A48', tiger: '#E8962E', tigerD: '#2B1A10', rud: '#7A3E22', snake: '#3E8E5A', snakeD: '#256B40', ash: '#F4F1EA' };

export const Trishul: React.FC<{ damru?: boolean; f?: number }> = ({ damru = true, f = 0 }) => (
  <g>
    <rect x={-3} y={-210} width={6} height={520} rx={3} fill="#8A6A4A" stroke="#5A4030" strokeWidth={1} />
    <g transform="translate(0,-210)">
      <path d="M0 -62 L6 -30 L4 0 L-4 0 L-6 -30Z" fill="#D9DDE6" stroke="#7D8494" strokeWidth={1.2} />
      <path d="M-4 -4 Q-30 -6 -30 -48 L-24 -50 Q-20 -18 -4 -14Z M4 -4 Q30 -6 30 -48 L24 -50 Q20 -18 4 -14Z" fill="#D9DDE6" stroke="#7D8494" strokeWidth={1.2} />
      <path d="M-30 -48 L-27 -60 L-24 -50Z M30 -48 L27 -60 L24 -50Z" fill="#EEF0F5" />
      <rect x={-10} y={-2} width={20} height={8} rx={2} fill={P.gold} />
    </g>
    {damru && (
      <g transform={`translate(0,-178) rotate(${Math.sin(f / 6) * 8})`}>
        <path d="M-14 -12 L14 -12 L2 0 L14 12 L-14 12 L-2 0Z" fill="#B8462E" stroke="#6A2414" strokeWidth={1.2} />
        <ellipse cy={-12} rx={14} ry={3} fill="#F0D9B0" stroke="#6A2414" strokeWidth={1} />
        <ellipse cy={12} rx={14} ry={3} fill="#F0D9B0" stroke="#6A2414" strokeWidth={1} />
        <path d={`M2 0 Q12 ${8 + Math.sin(f / 3) * 4} 20 ${2 + Math.sin(f / 3) * 6}`} stroke="#6A2414" strokeWidth={1} fill="none" />
        <circle cx={20} cy={2 + Math.sin(f / 3) * 6} r={2.4} fill="#6A2414" />
        <path d="M-6 -16 L4 -26 L10 -20" stroke="#D2352B" strokeWidth={2} fill="none" />
      </g>
    )}
  </g>
);
/** open palm facing viewer (abhaya mudra / blessing) */
export const Palm: React.FC<{ skin: string; line: string }> = ({ skin, line }) => (
  <g transform="translate(0,-6)">
    {[-7, -2.5, 2.5, 7].map((x, i) => <rect key={i} x={x - 2.4} y={-24 + Math.abs(i - 1.5) * 3} width={4.8} height={18} rx={2.4} fill={skin} stroke={line} strokeWidth={1} />)}
    <rect x={-10} y={-4} width={4.6} height={14} rx={2.3} fill={skin} stroke={line} strokeWidth={1} transform="rotate(35,-8,6)" />
    <ellipse cy={4} rx={9.5} ry={10} fill={skin} stroke={line} strokeWidth={1} />
    <circle cy={3} r={2.4} fill="#D2352B" opacity={0.8} />
  </g>
);

export type ShivP = { x: number; y: number; s?: number; f: number; blink?: boolean; calm?: boolean; thirdEye?: number; look?: number; halo?: number; bless?: number; sit?: boolean; talk?: number };
/** gyan mudra hand resting on the knee (thumb + index ring) */
export const Mudra: React.FC<{ skin: string; line: string }> = ({ skin, line }) => (
  <g>
    <ellipse cx={0} cy={4} rx={10} ry={8} fill={skin} stroke={line} strokeWidth={1} />
    {[-5, 0, 5].map((x) => <rect key={x} x={x - 2.3} y={6} width={4.6} height={12} rx={2.3} fill={skin} stroke={line} strokeWidth={0.9} />)}
    <circle cx={-9} cy={6} r={4.2} fill="none" stroke={line} strokeWidth={2.2} />
    <circle cx={-9} cy={6} r={4.2} fill="none" stroke={skin} strokeWidth={1.2} />
  </g>
);
/** Shiv: light-blue skin, jata with moon + Ganga, tripundra + third eye, neelkanth with snake, rudraksh, trishul with damru, tiger-skin.
 *  sit = padmasana meditation on a rock with tiger-skin, hands in gyan mudra on the knees, trishul planted beside (origin = ground under the rock).
 *  calm = half-closed meditative eyes; thirdEye 0..1 = third eye opens with red-fire glow (anger); bless 0..1 raises the right hand (standing only). */
export const Shiv: React.FC<ShivP> = ({ x, y, s = 1, f, blink = false, calm = false, thirdEye = 0, look = 0, halo = 0, bless = 1, sit = false, talk = 0 }) => {
  const sk = PS.skin, ln = PS.line;
  const sw = Math.sin(f / 26) * (sit ? 0.8 : 2.5), br = Math.sin(f / 32) * (sit ? 1.6 : 1.2);
  const ganga = Array.from({ length: 6 }).map((_, i) => ((f * 2 + i * 14) % 84));
  const dy = sit ? 150 : 0;
  const stripes = (pts: number[][], w = 4.2) => pts.map(([sx, sy], i) => (
    <path key={i} d={`M${sx - 7} ${sy} Q${sx} ${sy - 5} ${sx + 7} ${sy + 2}`} stroke={PS.tigerD} strokeWidth={w} fill="none" strokeLinecap="round" />
  ));
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {sit && (
        <>
          <g transform="translate(-150,-300)"><Trishul f={f} /></g>
          <path d="M-150 0 Q-160 -46 -110 -62 Q0 -84 110 -62 Q160 -46 150 0Z" fill="#7D8696" stroke="#4E5666" strokeWidth={1.5} />
          <path d="M-120 -30 Q-60 -44 0 -40 M40 -50 Q90 -48 120 -26" stroke="#5F6878" strokeWidth={2} fill="none" />
          <path d="M-128 -58 Q0 -80 128 -58 L136 -36 L118 -42 L104 -30 Q0 -48 -104 -30 L-118 -42 L-136 -36Z" fill={PS.tiger} stroke="#B86A1A" strokeWidth={1.2} />
          {stripes([[-100, -54], [-60, -62], [-20, -66], [20, -66], [60, -62], [100, -54]], 3.4)}
        </>
      )}
      <g transform={`translate(0,${dy})`}>
        {halo > 0 && (
          <g transform="translate(0,-480)" opacity={halo}>
            <circle r={100} fill="url(#haloGlow)" />
            <circle r={70} fill="none" stroke="#FFF3C8" strokeWidth={3} />
            {Array.from({ length: 28 }).map((_, i) => (
              <path key={i} transform={`rotate(${i * (360 / 28) + f * 0.3})`} d="M-3 -74 L0 -86 L3 -74Z" fill={P.goldL} />
            ))}
          </g>
        )}
        <path d="M-42 -500 Q-74 -420 -70 -300 L-46 -310 L-36 -410 L36 -410 L46 -310 L70 -300 Q74 -420 42 -500Z" fill={PS.jata} />
        {[-60, -52, 52, 60].map((hx, i) => <path key={i} d={`M${hx} -420 Q${hx + (hx < 0 ? -4 : 4)} -360 ${hx} -310`} stroke={PS.jataL} strokeWidth={2} fill="none" />)}
        {!sit && <Arm x={-50} y={-384} a1={42 + sw * 0.4} a2={-46} skin={sk} line={ln} band={PS.rud} item={<Trishul f={f} />} />}
        {!sit && (
          <>
            <rect x={-28} y={-150} width={22} height={130} rx={10} fill={sk} stroke={ln} strokeWidth={1.3} />
            <rect x={6} y={-150} width={22} height={130} rx={10} fill={sk} stroke={ln} strokeWidth={1.3} />
            <ellipse cx={-18} cy={-10} rx={17} ry={7} fill={sk} stroke={ln} strokeWidth={1.3} />
            <ellipse cx={18} cy={-10} rx={17} ry={7} fill={sk} stroke={ln} strokeWidth={1.3} />
            {[-18, 18].map((ax) => <g key={ax}>{[-6, 0, 6].map((d) => <circle key={d} cx={ax + d} cy={-28} r={2.6} fill={PS.rud} />)}</g>)}
            <path d="M-40 -270 L40 -270 L50 -130 Q0 -112 -50 -130Z" fill={PS.tiger} stroke="#B86A1A" strokeWidth={1.4} />
            {stripes([[-32, -240], [-14, -200], [10, -235], [28, -190], [-36, -170], [0, -160], [34, -150], [-20, -140]])}
            <path d="M-50 -130 L-44 -116 L-36 -128 L-26 -114 L-16 -124 L-6 -112 L4 -122 L14 -112 L24 -124 L34 -114 L44 -126 L50 -130 Q0 -112 -50 -130Z" fill={PS.tiger} />
          </>
        )}
        <g transform={`translate(0,${-br})`}>
          <path d="M-54 -396 Q-62 -330 -36 -266 L36 -266 Q62 -330 54 -396 Q0 -410 -54 -396Z" fill={sk} stroke={ln} strokeWidth={1.4} />
          <path d="M-32 -352 Q-17 -340 -4 -352 M32 -352 Q17 -340 4 -352" stroke={PS.skinD} strokeWidth={1.4} fill="none" />
          <ellipse cx={0} cy={-296} rx={2} ry={3} fill={PS.skinD} />
          {[-332, -326, -320].map((yy) => <path key={yy} d={`M-24 ${yy} Q0 ${yy + 3} 24 ${yy}`} stroke={PS.ash} strokeWidth={1.6} fill="none" opacity={0.7} />)}
          <path d="M-40 -394 Q-6 -330 30 -268" stroke={PS.ash} strokeWidth={2} fill="none" />
          <rect x={-42} y={-278} width={84} height={11} rx={4} fill={PS.rud} />
          {[[-34, -396, 0, -330], [-40, -396, 0, -300]].map(([x0, y0, cx, cy], m) => (
            <g key={m}>{Array.from({ length: 15 }).map((_, i) => {
              const t = i / 14, px = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * cx + t * t * -x0;
              const py = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * (cy + (cy - y0)) + t * t * y0;
              return <circle key={i} cx={px} cy={py} r={m ? 3.6 : 3} fill={PS.rud} stroke="#4A2010" strokeWidth={0.6} />;
            })}</g>
          ))}
        </g>
        {sit && (
          <>
            <path d="M-30 -276 Q-90 -270 -112 -232 Q-118 -212 -96 -206 Q-60 -222 -20 -230Z" fill={sk} stroke={ln} strokeWidth={1.4} />
            <path d="M30 -276 Q90 -270 112 -232 Q118 -212 96 -206 Q60 -222 20 -230Z" fill={sk} stroke={ln} strokeWidth={1.4} />
            <path d="M-44 -280 L44 -280 L58 -246 Q0 -232 -58 -246Z" fill={PS.tiger} stroke="#B86A1A" strokeWidth={1.2} />
            {stripes([[-34, -268], [-6, -262], [24, -268], [44, -254]], 3.4)}
            <path d="M-104 -214 Q-40 -238 34 -232 L38 -214 Q-30 -216 -98 -200Z" fill={PS.skinD} stroke={ln} strokeWidth={1.3} />
            <path d="M104 -224 Q40 -246 -34 -240 L-38 -222 Q30 -226 98 -210Z" fill={sk} stroke={ln} strokeWidth={1.3} />
            <ellipse cx={36} cy={-224} rx={14} ry={8} fill="#B9CFF0" stroke={ln} strokeWidth={1.2} transform="rotate(-10,36,-224)" />
            <ellipse cx={-36} cy={-232} rx={14} ry={8} fill="#B9CFF0" stroke={ln} strokeWidth={1.2} transform="rotate(10,-36,-232)" />
            {[[-96, -214], [96, -222]].map(([ax, ay], i) => <g key={i}>{[-6, 0, 6].map((d) => <circle key={d} cx={ax + d * 0.6} cy={ay + d} r={2.4} fill={PS.rud} />)}</g>)}
            <Arm x={-50} y={-384} a1={24 + sw * 0.2} a2={-6} skin={sk} line={ln} band={PS.rud} item={<Mudra skin={sk} line={ln} />} />
            <Arm x={50} y={-384} a1={-24 - sw * 0.2} a2={6} skin={sk} line={ln} band={PS.rud} item={<g transform="scale(-1,1)"><Mudra skin={sk} line={ln} /></g>} />
          </>
        )}
        {!sit && <Arm x={50} y={-384} a1={-28 - 30 * bless + sw * 0.3} a2={-110 * bless - 20} skin={sk} line={ln} band={PS.rud} item={<Palm skin={sk} line={ln} />} />}
        <rect x={-12} y={-432} width={24} height={40} fill="#3E5FA8" />
        <path d="M-22 -402 Q0 -388 22 -402 Q30 -410 26 -418" stroke={PS.snake} strokeWidth={7} fill="none" strokeLinecap="round" />
        <path d="M-22 -402 Q-30 -410 -26 -420" stroke={PS.snakeD} strokeWidth={6} fill="none" strokeLinecap="round" />
        <g transform={`translate(28,${-424 + Math.sin(f / 10) * 1.5})`}>
          <ellipse rx={9} ry={6} fill={PS.snake} stroke={PS.snakeD} strokeWidth={1} />
          <circle cx={3} cy={-2} r={1.4} fill="#111" />
          <path d={`M8 1 l6 ${Math.sin(f / 2) > 0 ? 2 : -1} m-6 -2 l6 -2`} stroke="#D2352B" strokeWidth={1} />
        </g>
        <g transform={`translate(0,-470) rotate(${sw * 0.4})`}>
          <ellipse rx={34} ry={42} fill={sk} stroke={ln} strokeWidth={1.4} />
          <FaceShade />
          <ellipse cx={-34} cy={4} rx={6} ry={10} fill={PS.skinD} />
          <ellipse cx={34} cy={4} rx={6} ry={10} fill={PS.skinD} />
          <circle cx={-36} cy={18} r={6} fill="none" stroke={P.gold} strokeWidth={2.4} />
          <circle cx={36} cy={18} r={6} fill="none" stroke={P.gold} strokeWidth={2.4} />
          <path d="M-34 -14 Q-40 30 -48 70 L-38 72 Q-30 30 -28 -6Z M34 -14 Q40 30 48 70 L38 72 Q30 30 28 -6Z" fill={PS.jata} />
          <path d="M-34 -16 Q-30 -40 0 -42 Q30 -40 34 -16 Q20 -28 0 -28 Q-20 -28 -34 -16Z" fill={PS.jata} />
          <path d="M-24 -10 Q-14 -15 -5 -11 M24 -10 Q14 -15 5 -11" stroke={PS.jata} strokeWidth={2.4} fill="none" strokeLinecap="round" />
          {[-14, 14].map((ex) => (
            <g key={ex} transform={`translate(${ex},0) scale(1,${blink ? 0.08 : calm ? 0.4 : 1})`}>
              <path d="M-10 0 Q0 -8 10 0 Q0 6 -10 0Z" fill="#fff" />
              <circle cx={look * 3} cy={calm ? 2 : 0} r={4.3} fill="#1A1220" />
              <circle cx={look * 3 + 1.4} cy={-1.6} r={1.2} fill="#fff" />
              <path d="M-11 0 Q0 -9 11 0" stroke="#100c18" strokeWidth={calm ? 3 : 2} fill="none" />
            </g>
          ))}
          <path d="M0 4 Q-4 16 -1 19 Q2 20 4 18" stroke={PS.skinD} strokeWidth={1.8} fill="none" strokeLinecap="round" />
          <Mouth lip="#8E4A5A" talk={talk} calm={calm} />
          {[-32, -27, -22].map((yy) => <path key={yy} d={`M-18 ${yy} Q0 ${yy - 3} 18 ${yy}`} stroke={PS.ash} strokeWidth={2} fill="none" />)}
          {thirdEye > 0 && <circle cy={-27} r={18 * thirdEye} fill="url(#fireGlow)" opacity={thirdEye} />}
          <g transform={`translate(0,-27) scale(${0.35 + 0.65 * thirdEye},1)`}>
            <path d="M0 -7 Q5 0 0 7 Q-5 0 0 -7Z" fill={thirdEye > 0.05 ? '#FFF0C0' : '#C8423A'} stroke="#8A1E16" strokeWidth={1} />
            {thirdEye > 0.05 && <circle r={2.4} fill="#E8301E" />}
          </g>
          <g transform="translate(0,-40)">
            <path d="M-26 0 Q-34 -40 -16 -74 Q0 -92 16 -74 Q34 -40 26 0Z" fill={PS.jata} />
            {[-16, -36, -56].map((yy, i) => <path key={yy} d={`M${-24 + i * 4} ${yy} Q0 ${yy - 8} ${24 - i * 4} ${yy}`} stroke={PS.jataL} strokeWidth={2.4} fill="none" />)}
            <path d="M-26 -4 Q0 -10 26 -4" stroke={PS.rud} strokeWidth={4} fill="none" strokeDasharray="4 3" />
            <path d="M-30 -58 A16 16 0 1 0 -6 -82 A12 12 0 1 1 -30 -58Z" fill="#F7F2DC" stroke="#CFC7A6" strokeWidth={1} />
            <path d="M12 -84 Q18 -100 10 -112" stroke="#8FD3F5" strokeWidth={4} fill="none" strokeLinecap="round" />
            {ganga.map((g, i) => <circle key={i} cx={10 + Math.sin(g / 10) * 6} cy={-112 - g * 0.5} r={2.2 - g / 60} fill="#BDEBFF" opacity={1 - g / 84} />)}
          </g>
        </g>
      </g>
    </g>
  );
};

/** floating glowing Om for meditation scenes */
export const Om: React.FC<{ x: number; y: number; f: number; k?: number; size?: number }> = ({ x, y, f, k = 1, size = 54 }) => (
  <g transform={`translate(${x},${y + Math.sin(f / 18) * 4})`} opacity={k * (0.75 + 0.25 * Math.sin(f / 12))}>
    <circle r={size * 0.9} fill="url(#softGlow)" opacity={0.6} />
    <text textAnchor="middle" dy={size * 0.35} fontFamily="Rozha" fontSize={size} fill="#FFE9A8">ॐ</text>
  </g>
);
```

<!-- FILE: src/deva2.tsx -->
```tsx
// More deities, built on one shared body rig so all characters match Vishnu/Shiv.
// Origin = feet centre (0,0); y negative upward. Head centre at (0,-466). Shoulders at (+-50,-384).
import React from 'react';
import { P, Arm, Shankh, Chakra, Gada, Padma, Trishul, Palm } from './deva';
import { Mouth, FaceShade, Sparkle, Talk, Kavach, RoyalMukut } from './royal';

export const Sword: React.FC = () => (
  <g>
    <rect x={-10} y={-4} width={20} height={6} rx={2} fill={P.gold} />
    <rect x={-3} y={0} width={6} height={16} rx={2} fill="#6B3A1A" />
    <path d="M-5 -4 L-6 -120 Q0 -136 6 -120 L5 -4Z" fill="#DDE2EA" stroke="#7D8494" strokeWidth={1.2} />
    <path d="M0 -8 L0 -122" stroke="#AEB5C2" strokeWidth={1.2} />
  </g>
);
export const Parshu: React.FC = () => (
  <g>
    <rect x={-3} y={-90} width={6} height={130} rx={3} fill="#8A5A30" />
    <path d="M3 -86 Q34 -96 40 -66 Q30 -58 3 -64Z" fill="#DDE2EA" stroke="#7D8494" strokeWidth={1.2} />
  </g>
);
export const Pasha: React.FC = () => (
  <g fill="none" stroke="#C9861A" strokeWidth={3}>
    <ellipse cy={-24} rx={14} ry={18} />
    <path d="M0 -6 Q6 10 -2 22" />
  </g>
);
export const Modak: React.FC = () => (
  <g transform="translate(0,-6)">
    <path d="M-18 0 Q0 16 18 0Z" fill={P.gold} stroke={P.goldD} strokeWidth={1.2} />
    {[-9, 0, 9].map((x, i) => <path key={i} d={`M${x - 6} ${-1 - (i === 1 ? 6 : 0)} Q${x} ${-16 - (i === 1 ? 6 : 0)} ${x + 6} ${-1 - (i === 1 ? 6 : 0)}Z`} fill="#FFF3D6" stroke="#C9A86A" strokeWidth={0.8} />)}
  </g>
);
export const Book: React.FC = () => (
  <g transform="translate(0,-10)">
    <rect x={-16} y={-12} width={32} height={22} rx={2} fill="#B5462E" stroke="#6A2414" strokeWidth={1.2} />
    <rect x={-13} y={-9} width={26} height={16} fill="#F3E3C0" />
    {[-4, 0, 4].map((y) => <line key={y} x1={-10} y1={y - 1} x2={10} y2={y - 1} stroke="#B89A6A" strokeWidth={1} />)}
  </g>
);
export const Kamandal: React.FC = () => (
  <g transform="translate(0,6)">
    <path d="M-14 0 Q-16 20 0 22 Q16 20 14 0 Q10 -8 0 -8 Q-10 -8 -14 0Z" fill="#9A6A3A" stroke="#5A3A1A" strokeWidth={1.2} />
    <path d="M-8 -6 Q0 -22 8 -6" stroke="#5A3A1A" strokeWidth={2} fill="none" />
    <path d="M14 4 L24 -4" stroke="#5A3A1A" strokeWidth={3} strokeLinecap="round" />
  </g>
);
export const JapMala: React.FC = () => (
  <g transform="translate(0,8)">{Array.from({ length: 12 }).map((_, i) => {
    const a = (i / 12) * Math.PI * 2; return <circle key={i} cx={Math.cos(a) * 10} cy={Math.sin(a) * 14} r={2.6} fill="#7A3E22" />;
  })}</g>
);
export const Bow: React.FC = () => (
  <g>
    <path d="M0 -150 Q-34 0 0 150" stroke="#7A4A1E" strokeWidth={6} fill="none" strokeLinecap="round" />
    <path d="M0 -150 Q-34 0 0 150" stroke={P.gold} strokeWidth={2} fill="none" strokeDasharray="10 14" />
    <line x1={0} y1={-150} x2={0} y2={150} stroke="#EDE6D6" strokeWidth={1.2} />
  </g>
);
export const Arrow: React.FC = () => (
  <g>
    <line x1={0} y1={-70} x2={0} y2={60} stroke="#7A4A1E" strokeWidth={3} />
    <path d="M-5 -66 L0 -82 L5 -66Z" fill="#C8CDD6" />
    <path d="M0 52 L-6 64 M0 52 L6 64" stroke="#D2352B" strokeWidth={2.4} />
  </g>
);
export const Flute: React.FC = () => (
  <g>
    <rect x={-4} y={-74} width={8} height={130} rx={4} fill="#9A6A3A" stroke="#5A3A1A" strokeWidth={1} />
    {[-50, -36, -22, -8].map((y) => <circle key={y} cy={y} r={1.8} fill="#3A2410" />)}
    <rect x={-5} y={-60} width={10} height={4} fill={P.gold} /><rect x={-5} y={30} width={10} height={4} fill={P.gold} />
  </g>
);
export const Coins: React.FC<{ f: number }> = ({ f }) => (
  <g>{[0, 1, 2, 3].map((i) => { const y = ((f * 2 + i * 22) % 88); return <ellipse key={i} cx={(i % 2 ? 5 : -5)} cy={14 + y} rx={5} ry={4} fill={P.gold} stroke={P.goldD} strokeWidth={0.8} opacity={1 - y / 88} />; })}</g>
);
export const Shield: React.FC = () => (
  <g><circle r={26} fill="#5A3A2A" stroke={P.goldD} strokeWidth={3} />{[0, 90, 180, 270].map((a) => <circle key={a} cx={Math.cos(a / 57.3) * 14} cy={Math.sin(a / 57.3) * 14} r={3} fill={P.gold} />)}<circle r={5} fill={P.gold} /></g>
);
export const Veena: React.FC = () => (
  <g transform="rotate(-62)">
    <rect x={-170} y={-5} width={240} height={10} rx={5} fill="#8A4A22" stroke="#4A2410" strokeWidth={1} />
    <circle cx={-150} cy={14} r={20} fill="#B8662E" stroke="#4A2410" strokeWidth={1.2} />
    <ellipse cx={60} cy={10} rx={36} ry={30} fill="#B8662E" stroke="#4A2410" strokeWidth={1.2} />
    <ellipse cx={60} cy={10} rx={22} ry={18} fill="#9A4E22" />
    {[-2, 1, 4].map((y) => <line key={y} x1={-170} y1={y} x2={90} y2={y} stroke="#F3E3C0" strokeWidth={0.6} />)}
    {[-120, -90, -60, -30, 0].map((x) => <rect key={x} x={x} y={-8} width={3} height={6} fill={P.gold} />)}
  </g>
);

type ArmSpec = { x: number; a1: number; a2: number; item?: React.ReactNode; front?: boolean; y?: number };
type Lower = 'dhoti' | 'saree' | 'langot' | 'short';
export type Look = {
  skin: string; skinD: string; line: string;
  lower: Lower; cloth: string; clothD: string; border?: string;
  sash?: string;
  female?: boolean; stout?: boolean;
  arms: ArmSpec[];
  head: React.ReactNode;
  back?: React.ReactNode;
  front?: React.ReactNode;
  base?: React.ReactNode;
  chest?: 'gold' | 'rudraksh' | 'armor' | 'kavach' | 'none';
};
export const Figure: React.FC<{ x: number; y: number; s?: number; f: number; look: Look; talk?: number }> = ({ x, y, s = 1, f, look: L, talk = 0 }) => {
  const br = Math.sin(f / 30) * 1.2;
  const sw = Math.sin(f / 24) * 2;
  const arm = (a: ArmSpec, i: number) => <Arm key={i} x={a.x} y={a.y ?? -384} a1={a.a1 + sw * 0.4} a2={a.a2} skin={L.skin} line={L.line} item={a.item} />;
  const shoulders = L.female ? 44 : 52;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {L.back}
      {L.arms.filter((a) => !a.front).map(arm)}
      {L.base}
      {(L.lower === 'langot' || L.lower === 'short') && (
        <>
          <rect x={-30} y={-180} width={24} height={165} rx={11} fill={L.skin} stroke={L.line} strokeWidth={1.3} />
          <rect x={6} y={-180} width={24} height={165} rx={11} fill={L.skin} stroke={L.line} strokeWidth={1.3} />
        </>
      )}
      <ellipse cx={-20} cy={-9} rx={17} ry={7} fill={L.skin} stroke={L.line} strokeWidth={1.3} />
      <ellipse cx={20} cy={-9} rx={17} ry={7} fill={L.skin} stroke={L.line} strokeWidth={1.3} />
      <rect x={-30} y={-22} width={20} height={4} rx={2} fill={P.gold} /><rect x={10} y={-22} width={20} height={4} rx={2} fill={P.gold} />
      {L.lower === 'dhoti' && (
        <>
          <path d="M-38 -270 L38 -270 L56 -36 Q0 -20 -56 -36Z" fill={L.cloth} stroke={L.clothD} strokeWidth={1.4} />
          <path d="M-8 -266 L-14 -28 Q0 -24 12 -28 L8 -266Z" fill={L.clothD} opacity={0.5} />
          <path d="M-30 -210 Q-40 -120 -46 -50 M30 -210 Q38 -120 44 -50" stroke={L.clothD} strokeWidth={1.4} fill="none" />
          <path d="M-56 -36 Q0 -20 56 -36 L56 -30 Q0 -14 -56 -30Z" fill={L.border ?? P.gold} />
        </>
      )}
      {L.lower === 'saree' && (
        <>
          <path d="M-34 -276 L34 -276 L64 -22 Q0 -8 -64 -22Z" fill={L.cloth} stroke={L.clothD} strokeWidth={1.4} />
          <path d="M-6 -272 L-20 -16 M6 -272 L4 -12 M14 -270 L24 -14" stroke={L.clothD} strokeWidth={1.6} fill="none" />
          <path d="M-64 -22 Q0 -8 64 -22 L64 -12 Q0 2 -64 -12Z" fill={L.border ?? P.gold} />
          {[-40, -10, 20, 48].map((bx) => <circle key={bx} cx={bx} cy={-60 - Math.abs(bx) * 0.2} r={2.2} fill={L.border ?? P.gold} />)}
        </>
      )}
      {L.lower === 'langot' && (
        <>
          <path d="M-42 -276 L42 -276 L46 -176 Q0 -156 -46 -176Z" fill={L.cloth} stroke={L.clothD} strokeWidth={1.4} />
          <path d="M-12 -190 L-6 -120 L6 -120 L12 -190Z" fill={L.cloth} stroke={L.clothD} strokeWidth={1} />
        </>
      )}
      {L.lower === 'short' && <path d="M-42 -276 L42 -276 L50 -160 Q0 -146 -50 -160Z" fill={L.cloth} stroke={L.clothD} strokeWidth={1.4} />}
      <g transform={`translate(0,${-br})`}>
        {L.female ? (
          <>
            <path d="M-44 -392 Q-52 -336 -30 -272 L30 -272 Q52 -336 44 -392 Q0 -404 -44 -392Z" fill={L.skin} stroke={L.line} strokeWidth={1.4} />
            <path d="M-44 -390 Q0 -400 44 -390 L42 -338 Q0 -326 -42 -338Z" fill={L.clothD} />
            <path d="M-42 -338 Q0 -326 42 -338" stroke={L.border ?? P.gold} strokeWidth={2.4} fill="none" />
            <path d="M-46 -394 Q-4 -330 38 -276 L48 -300 Q8 -350 -30 -400Z" fill={L.sash ?? L.cloth} stroke={L.border ?? P.gold} strokeWidth={2} />
          </>
        ) : (
          <>
            <path d={`M-${shoulders} -394 Q-60 -330 -34 -264 L34 -264 Q60 -330 ${shoulders} -394 Q0 -408 -${shoulders} -394Z`} fill={L.skin} stroke={L.line} strokeWidth={1.4} />
            {L.stout && <ellipse cx={0} cy={-300} rx={58} ry={54} fill={L.skin} stroke={L.line} strokeWidth={1.4} />}
            {L.stout && <ellipse cx={0} cy={-290} rx={3} ry={4} fill={L.skinD} />}
            {!L.stout && <path d="M-30 -350 Q-16 -338 -4 -350 M30 -350 Q16 -338 4 -350" stroke={L.skinD} strokeWidth={1.4} fill="none" />}
            {L.chest === 'armor' && <path d="M-50 -392 Q0 -404 50 -392 L44 -300 Q0 -286 -44 -300Z" fill="#4A4F5A" stroke="#2A2E36" strokeWidth={1.6} />}
            {L.chest === 'armor' && [-24, 0, 24].map((ax) => <circle key={ax} cx={ax} cy={-350} r={5} fill={P.gold} />)}
            {L.chest === 'kavach' && <Kavach />}
            {L.sash && L.chest !== 'kavach' && <path d="M-48 -392 Q-10 -330 34 -270 L42 -282 Q2 -340 -36 -398Z" fill={L.sash} stroke="#0002" strokeWidth={1} />}
          </>
        )}
        <rect x={-40} y={-278} width={80} height={12} rx={4} fill={P.gold} stroke={P.goldD} strokeWidth={1} />
        {(L.chest ?? 'gold') === 'gold' && (
          <>
            <path d="M-28 -398 Q0 -364 28 -398" stroke={P.gold} strokeWidth={5} fill="none" />
            <path d="M-34 -396 Q0 -344 34 -396" stroke={P.goldD} strokeWidth={2.4} fill="none" />
            <circle cx={0} cy={-352} r={4} fill={P.red} stroke={P.goldD} strokeWidth={1} />
          </>
        )}
        {L.chest === 'rudraksh' && Array.from({ length: 15 }).map((_, i) => { const t = i / 14, px = -36 + 72 * t, py = -396 + Math.sin(t * Math.PI) * 70; return <circle key={i} cx={px} cy={py} r={3.2} fill="#7A3E22" />; })}
      </g>
      {L.arms.filter((a) => a.front).map(arm)}
      <rect x={-11} y={-430} width={22} height={36} fill={L.skinD} />
      <g transform={`translate(0,-466) rotate(${sw * 0.3})`}><Talk value={talk}>{L.head}</Talk></g>
      {L.front}
    </g>
  );
};

type FaceP = { skin: string; skinD: string; line: string; hair?: string; eyes?: 'normal' | 'calm' | 'angry' | 'big'; tilak?: 'vaishnav' | 'bindi' | 'red' | 'none' | 'tripundra'; beard?: string; mustache?: string; fangs?: boolean; lip?: string; earring?: boolean; female?: boolean; blink?: boolean; noHairTop?: boolean; laugh?: boolean };
export const Face: React.FC<FaceP & { children?: React.ReactNode }> = ({ skin, skinD, line, hair = '#1A1630', eyes = 'normal', tilak = 'none', beard, mustache, fangs, lip = '#9E3E52', earring = true, female, blink, noHairTop, laugh, children }) => (
  <g>
    <ellipse rx={female ? 32 : 34} ry={female ? 40 : 42} fill={skin} stroke={line} strokeWidth={1.4} />
    <FaceShade rx={female ? 32 : 34} ry={female ? 40 : 42} />
    <ellipse cx={-33} cy={4} rx={6} ry={10} fill={skinD} /><ellipse cx={33} cy={4} rx={6} ry={10} fill={skinD} />
    {earring && <><circle cx={-35} cy={18} r={female ? 7 : 6} fill={P.gold} stroke={P.goldD} strokeWidth={1} /><circle cx={35} cy={18} r={female ? 7 : 6} fill={P.gold} stroke={P.goldD} strokeWidth={1} /><Sparkle x={-37} y={14} r={5} phase={1} /></>}
    {!noHairTop && <path d="M-33 -16 Q-30 -38 0 -40 Q30 -38 33 -16 Q20 -26 0 -26 Q-20 -26 -33 -16Z" fill={hair} />}
    {!noHairTop && <path d="M-33 -14 Q-38 30 -44 60 L-35 62 Q-30 30 -27 -6Z M33 -14 Q38 30 44 60 L35 62 Q30 30 27 -6Z" fill={hair} />}
    <path d={eyes === 'angry' ? 'M-25 -16 L-5 -8 M25 -16 L5 -8' : 'M-24 -10 Q-14 -16 -5 -11 M24 -10 Q14 -16 5 -11'} stroke={beard && !mustache ? beard : hair} strokeWidth={eyes === 'angry' ? 3.4 : 2.4} fill="none" strokeLinecap="round" />
    {[-14, 14].map((ex) => (
      <g key={ex} transform={`translate(${ex},0) scale(1,${blink ? 0.08 : laugh ? 0.3 : eyes === 'calm' ? 0.4 : 1})`}>
        <path d={eyes === 'big' ? 'M-11 0 Q0 -10 11 0 Q0 7 -11 0Z' : 'M-10 0 Q0 -8 10 0 Q0 6 -10 0Z'} fill={eyes === 'angry' ? '#FFE0C8' : '#fff'} />
        <circle cy={0} r={4.3} fill={eyes === 'angry' ? '#B01E14' : '#1A1220'} />
        <circle cx={1.4} cy={-1.6} r={1.2} fill="#fff" />
        <path d="M-11 0 Q0 -9 11 0" stroke="#100c18" strokeWidth={female ? 2.6 : 2} fill="none" />
        {female && <path d={`M${ex < 0 ? -11 : 11} 0 l${ex < 0 ? -4 : 4} -3`} stroke="#100c18" strokeWidth={1.6} />}
      </g>
    ))}
    <path d="M0 4 Q-4 16 -1 19 Q2 20 4 18" stroke={skinD} strokeWidth={1.8} fill="none" strokeLinecap="round" />
    {mustache && <path d="M-14 24 Q-6 20 0 24 Q6 20 14 24 Q10 30 0 26 Q-10 30 -14 24Z" fill={mustache} />}
    {beard && <path d="M-30 14 Q-32 64 0 84 Q32 64 30 14 Q20 40 0 40 Q-20 40 -30 14Z" fill={beard} stroke="#0002" strokeWidth={1} />}
    {laugh ? <g><path d="M-12 25 Q0 42 12 25 Q0 29 -12 25Z" fill="#3A0C14" stroke={lip} strokeWidth={2} strokeLinejoin="round" /><path d="M-10 26 Q0 29 10 26 L9 29 Q0 31 -9 29Z" fill="#F6F0E6" /></g>
      : <Mouth lip={beard ? '#5A2A28' : lip} w={beard ? 6 : 8} calm={eyes === 'calm' && !beard} />}
    {fangs && <path d="M-9 30 L-6 40 L-3 30Z M9 30 L6 40 L3 30Z" fill="#fff" stroke="#888" strokeWidth={0.6} />}
    {tilak === 'vaishnav' && <><path d="M-7 -36 L-4 -16 L4 -16 L7 -36" stroke="#FFF6E0" strokeWidth={2.6} fill="none" /><rect x={-1.2} y={-34} width={2.4} height={16} fill={P.red} /></>}
    {tilak === 'bindi' && <><circle cy={-18} r={3.6} fill={P.red} /><path d="M0 -40 L0 -30" stroke={P.red} strokeWidth={2.4} /></>}
    {tilak === 'red' && <path d="M0 -36 L0 -16" stroke={P.red} strokeWidth={3.4} strokeLinecap="round" />}
    {tilak === 'tripundra' && [-32, -27, -22].map((yy) => <path key={yy} d={`M-18 ${yy} Q0 ${yy - 3} 18 ${yy}`} stroke="#F4F1EA" strokeWidth={2} fill="none" />)}
    {children}
  </g>
);
/** Every crowned deity wears the same glossy jewelled gold dome crown as Ravan (RoyalMukut). */
export const Mukut: React.FC<{ y?: number; w?: number; h?: number }> = ({ y = -32, w = 38, h = 44 }) => (
  <RoyalMukut y={y + 2} w={Math.max(w, 34) + 2} h={Math.max(h, 40)} />
);
/** Goddess crown: same royal gold crown, a little taller (tall 0.8..1.4). */
export const DeviCrown: React.FC<{ tall?: number }> = ({ tall = 1 }) => (
  <RoyalMukut y={-28} w={35} h={44 * Math.max(0.9, tall)} />
);
export const PeacockFeather: React.FC<{ f: number }> = ({ f }) => (
  <g transform={`translate(14,-70) rotate(${18 + Math.sin(f / 20) * 4})`}>
    <path d="M0 0 L0 -70" stroke="#3E7A3A" strokeWidth={1.6} />
    {Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M0 ${-8 - i * 6} l${i % 2 ? 9 : -9} -6`} stroke="#3FA65F" strokeWidth={1.4} />)}
    <ellipse cy={-74} rx={13} ry={17} fill="#2E9E5B" />
    <ellipse cy={-72} rx={9} ry={12} fill={P.gold} />
    <ellipse cy={-71} rx={6} ry={8} fill="#1F8FB8" />
    <ellipse cy={-70} rx={3.4} ry={4.6} fill="#1A2A66" />
  </g>
);
const LongHair: React.FC<{ c: string; w?: number; to?: number }> = ({ c, w = 62, to = -300 }) => (
  <path d={`M-40 -490 Q-${w + 8} -420 -${w} ${to} L-38 ${to - 10} L-30 -400 L30 -400 L38 ${to - 10} L${w} ${to} Q${w + 8} -420 40 -490Z`} fill={c} />
);

/** tapered tube along a polyline: returns a closed path (width w0 at start -> w1 at end) */
const taper = (pts: number[][], w0: number, w1: number) => {
  const n = pts.length, L: string[] = [], R: string[] = [];
  pts.forEach(([x, y], i) => {
    const [ax, ay] = pts[Math.max(0, i - 1)], [bx, by] = pts[Math.min(n - 1, i + 1)];
    const dx = bx - ax, dy = by - ay, d = Math.hypot(dx, dy) || 1, w = (w0 + (w1 - w0) * (i / (n - 1))) / 2;
    L.push(`${(x - (dy / d) * w).toFixed(1)} ${(y + (dx / d) * w).toFixed(1)}`);
    R.push(`${(x + (dy / d) * w).toFixed(1)} ${(y - (dx / d) * w).toFixed(1)}`);
  });
  return `M${L.join(' L')} L${R.reverse().join(' L')}Z`;
};

const vSk = { skin: '#3E5DB0', skinD: '#2F4A94', line: '#1A2A5E' };
export const KRISHNA = (f: number): Look => ({
  ...vSk, lower: 'dhoti', cloth: '#F4C63A', clothD: '#D99D1C', sash: '#E8473B',
  back: <LongHair c="#1A1630" />,
  arms: [
    { x: -50, a1: -76, a2: -64, front: true },
    { x: 50, a1: -42, a2: -133, front: true },
  ],
  head: <Face {...vSk} tilak="vaishnav" lip="#B04A5A"><Mukut y={-30} w={32} h={34} /><PeacockFeather f={f} /></Face>,
  front: <g transform="translate(70,-410) rotate(-66)"><Flute /></g>,
});
const rSk = { skin: '#4F86B8', skinD: '#3D6E9E', line: '#1E3A5E' };
export const RAM: Look = {
  ...rSk, lower: 'dhoti', cloth: '#F4C63A', clothD: '#D99D1C', sash: '#E8762B',
  back: <><LongHair c="#1A1630" /><g transform="translate(40,-330) rotate(18)"><rect x={-10} y={-70} width={20} height={90} rx={6} fill="#8A5A30" />{[-6, 0, 6].map((x) => <g key={x} transform={`translate(${x},-74)`}><path d="M-3 0 L0 -12 L3 0Z" fill="#C8CDD6" /></g>)}</g></>,
  arms: [
    { x: -50, a1: 30, a2: -10, front: true, item: <Bow /> },
    { x: 50, a1: -20, a2: 10, front: true, item: <Arrow /> },
  ],
  head: <Face {...rSk} tilak="red"><Mukut y={-30} w={34} h={58} /></Face>,
};
const gSk = { skin: '#E9A27A', skinD: '#D0845A', line: '#7A4228' };
export const GANESH = (f: number): Look => {
  const flap = Math.sin(f / 8) * 6;
  return {
    ...gSk, lower: 'dhoti', cloth: '#F4C63A', clothD: '#D99D1C', sash: '#D2352B', stout: true,
    base: <g transform="translate(70,-6)"><ellipse rx={22} ry={12} fill="#8A8F9A" /><circle cx={20} cy={-6} r={9} fill="#8A8F9A" /><circle cx={22} cy={-14} r={4} fill="#B8BCC6" /><circle cx={26} cy={-6} r={1.6} fill="#111" /><path d="M-22 0 Q-34 4 -38 -6" stroke="#8A8F9A" strokeWidth={2} fill="none" /></g>,
    arms: [
      { x: -50, a1: 130, a2: 40, item: <Parshu /> },
      { x: 50, a1: -130, a2: -40, item: <Pasha /> },
      { x: -56, a1: 30, a2: 100, front: true, item: <Palm skin={gSk.skin} line={gSk.line} /> },
      { x: 56, a1: -30, a2: 60, front: true, item: <Modak /> },
    ],
    head: (
      <g>
        <ellipse cx={-52} cy={0} rx={30 + flap * 0.3} ry={44} fill={gSk.skin} stroke={gSk.line} strokeWidth={1.4} transform={`rotate(${-10 - flap},-30,0)`} />
        <ellipse cx={52} cy={0} rx={30 + flap * 0.3} ry={44} fill={gSk.skin} stroke={gSk.line} strokeWidth={1.4} transform={`rotate(${10 + flap},30,0)`} />
        <ellipse cx={-50} cy={2} rx={18} ry={30} fill="#F2B89A" transform={`rotate(${-10 - flap},-30,0)`} />
        <ellipse cx={50} cy={2} rx={18} ry={30} fill="#F2B89A" transform={`rotate(${10 + flap},30,0)`} />
        <ellipse cy={-6} rx={36} ry={40} fill={gSk.skin} stroke={gSk.line} strokeWidth={1.4} />
        {(() => {
          const sway = Math.sin(f / 14) * 3;
          const c = [[0, 4], [1, 24], [3, 44], [7, 62], [14, 78], [24 + sway * 0.3, 90], [36 + sway * 0.6, 96], [47 + sway, 93], [54 + sway, 82], [53 + sway, 71], [47 + sway, 66]];
          return (
            <g>
              <path d="M-22 22 Q-30 28 -30 34" stroke="#FFF8E8" strokeWidth={7} fill="none" strokeLinecap="round" />
              <path d="M-8 30 Q-2 38 6 32" stroke={gSk.line} strokeWidth={1.6} fill="#B5545A" />
              <path d={taper(c, 30, 8)} fill={gSk.skin} stroke={gSk.line} strokeWidth={1.4} strokeLinejoin="round" />
              {c.slice(1, 7).map(([x, y], i) => <path key={i} d={`M${x - 9 + i} ${y - 1} Q${x} ${y + 3} ${x + 9 - i} ${y - 1}`} stroke={gSk.skinD} strokeWidth={1.2} fill="none" transform={`rotate(${i * 9},${x},${y})`} />)}
              <circle cx={50 + sway} cy={68} r={1.8} fill={gSk.skinD} />
              <path d="M16 20 Q32 28 30 46" stroke="#FFF8E8" strokeWidth={7} fill="none" strokeLinecap="round" />
              <path d="M16 20 Q32 28 30 46" stroke="#D8CDB8" strokeWidth={1} fill="none" />
            </g>
          );
        })()}
        {[-15, 15].map((ex) => <g key={ex} transform={`translate(${ex},2)`}><path d="M-8 0 Q0 -6 8 0 Q0 5 -8 0Z" fill="#fff" /><circle r={3.6} fill="#1A1220" /><path d="M-9 0 Q0 -7 9 0" stroke="#100c18" strokeWidth={1.8} fill="none" /></g>)}
        {[-28, -23, -18].map((yy) => <path key={yy} d={`M-16 ${yy} Q0 ${yy - 3} 16 ${yy}`} stroke={P.red} strokeWidth={2} fill="none" />)}
        <circle cy={-14} r={3} fill={P.red} />
        <Mukut y={-38} w={30} h={40} />
      </g>
    ),
  };
};
const hSk = { skin: '#E07A34', skinD: '#C2622A', line: '#6A3214' };
export const HANUMAN = (f: number): Look => ({
  ...hSk, lower: 'langot', cloth: '#D2352B', clothD: '#A82525', chest: 'gold',
  back: <path d={`M30 -250 Q120 -260 110 -380 Q104 -470 ${150 + Math.sin(f / 12) * 6} -520`} stroke={hSk.skin} strokeWidth={11} fill="none" strokeLinecap="round" />,
  arms: [
    { x: -50, a1: 40, a2: -110, front: true, item: <Palm skin={hSk.skin} line={hSk.line} /> },
    { x: 50, a1: -160, a2: 0, item: <g transform="rotate(180)"><Gada /></g> },
  ],
  head: (
    <g>
      <ellipse rx={36} ry={42} fill={hSk.skin} stroke={hSk.line} strokeWidth={1.4} />
      <ellipse cx={-38} cy={0} rx={9} ry={12} fill={hSk.skinD} /><ellipse cx={38} cy={0} rx={9} ry={12} fill={hSk.skinD} />
      <circle cx={-40} cy={14} r={6} fill={P.gold} /><circle cx={40} cy={14} r={6} fill={P.gold} />
      <ellipse cy={18} rx={24} ry={20} fill="#F6C690" stroke={hSk.line} strokeWidth={1} />
      <path d="M-26 -12 Q-14 -20 -4 -12 M26 -12 Q14 -20 4 -12" stroke="#5A2A10" strokeWidth={3.4} fill="none" strokeLinecap="round" />
      {[-13, 13].map((ex) => <g key={ex} transform={`translate(${ex},-3)`}><ellipse rx={8} ry={6} fill="#fff" /><circle r={4} fill="#1A1220" /><circle cx={1.2} cy={-1.4} r={1.1} fill="#fff" /></g>)}
      <ellipse cy={10} rx={6} ry={3} fill="#5A2A10" />
      <path d="M-12 24 Q0 32 12 24" stroke="#5A2A10" strokeWidth={2} fill="none" strokeLinecap="round" />
      <path d="M0 -36 L0 -18" stroke="#FF7A1A" strokeWidth={5} strokeLinecap="round" />
      <Mukut y={-34} w={30} h={38} />
    </g>
  ),
});
const fSk = { skin: '#F2C8A2', skinD: '#DFAE86', line: '#8A5A3A' };
export const PARVATI: Look = {
  ...fSk, female: true, lower: 'saree', cloth: '#D2352B', clothD: '#A82525', sash: '#D2352B', border: P.gold,
  back: <LongHair c="#1A1630" w={58} to={-250} />,
  arms: [
    { x: -44, a1: 24, a2: -70, front: true, item: <Padma /> },
    { x: 44, a1: -30, a2: -110, front: true, item: <Palm skin={fSk.skin} line={fSk.line} /> },
  ],
  head: <Face {...fSk} female tilak="bindi" lip="#C0303A"><DeviCrown /></Face>,
};
export const DURGA: Look = {
  ...fSk, female: true, lower: 'saree', cloth: '#C8202A', clothD: '#961820', sash: '#C8202A', border: P.gold,
  back: <><circle cy={-470} r={110} fill="url(#haloGlow)" /><LongHair c="#1A1630" w={64} to={-240} /></>,
  arms: [
    { x: -44, a1: 150, a2: 10, item: <Trishul damru={false} /> },
    { x: 44, a1: -150, a2: -10, item: <Chakra spin={0} glow={0.5} /> },
    { x: -44, a1: 110, a2: 20, item: <Sword /> },
    { x: 44, a1: -110, a2: -20, item: <Shankh /> },
    { x: -44, a1: 75, a2: 10, item: <Bow /> },
    { x: 44, a1: -75, a2: -10, item: <Gada /> },
    { x: -44, a1: 24, a2: -70, front: true, item: <Padma /> },
    { x: 44, a1: -30, a2: -110, front: true, item: <Palm skin={fSk.skin} line={fSk.line} /> },
  ],
  head: <Face {...fSk} female eyes="big" tilak="red" lip="#C0303A"><DeviCrown tall={1.35} /></Face>,
};
export const LAKSHMI = (f: number): Look => ({
  ...fSk, female: true, lower: 'saree', cloth: '#E8578E', clothD: '#C23C72', sash: '#E8578E', border: P.gold,
  back: <LongHair c="#1A1630" w={58} to={-250} />,
  base: <g transform="translate(0,4)">{[-60, -36, -12, 12, 36, 60].map((x, i) => <path key={i} transform={`translate(${x},0) rotate(${x / 3})`} d="M0 0 C-12 -10 -10 -30 0 -38 C10 -30 12 -10 0 0Z" fill={i % 2 ? '#F7A1BF' : '#EE7FA6'} stroke="#B84D78" strokeWidth={1} />)}</g>,
  arms: [
    { x: -44, a1: 140, a2: 30, item: <Padma s={1.3} /> },
    { x: 44, a1: -140, a2: -30, item: <Padma s={1.3} /> },
    { x: -44, a1: 24, a2: -80, front: true, item: <g><Palm skin={fSk.skin} line={fSk.line} /><Coins f={f} /></g> },
    { x: 44, a1: -30, a2: -110, front: true, item: <Palm skin={fSk.skin} line={fSk.line} /> },
  ],
  head: <Face {...fSk} female tilak="bindi" lip="#C0303A"><DeviCrown tall={1.15} /></Face>,
});
export const SARASWATI: Look = {
  ...fSk, female: true, lower: 'saree', cloth: '#F7F4EC', clothD: '#D9D2C0', sash: '#F7F4EC', border: P.gold,
  back: <LongHair c="#1A1630" w={58} to={-250} />,
  arms: [
    { x: -44, a1: 140, a2: 30, item: <Book /> },
    { x: 44, a1: -140, a2: -30, item: <JapMala /> },
    { x: -44, a1: 30, a2: -40, front: true },
    { x: 44, a1: -10, a2: -60, front: true },
  ],
  front: <g transform="translate(0,-300)"><Veena /></g>,
  head: <Face {...fSk} female tilak="bindi" lip="#C0303A"><DeviCrown tall={0.8} /><circle cx={-24} cy={-30} r={6} fill="#fff" /></Face>,
};
const bSk = { skin: '#F0B98A', skinD: '#D89C6C', line: '#7A4A28' };
const brahmaHead = <Face {...bSk} tilak="red" beard="#F2EEE6" mustache="#F2EEE6" hair="#E8E2D6"><Mukut y={-32} w={30} h={40} /></Face>;
export const BRAHMA: Look = {
  ...bSk, lower: 'dhoti', cloth: '#E0622B', clothD: '#B84A1E', sash: '#F4C63A',
  back: <><g transform="translate(-46,-470) scale(0.82)">{brahmaHead}</g><g transform="translate(46,-470) scale(0.82)">{brahmaHead}</g></>,
  arms: [
    { x: -50, a1: 130, a2: 40, item: <JapMala /> },
    { x: 50, a1: -130, a2: -40, item: <Book /> },
    { x: -50, a1: 24, a2: -60, front: true, item: <Kamandal /> },
    { x: 50, a1: -24, a2: -90, front: true, item: <Padma /> },
  ],
  head: brahmaHead,
};
export const RISHI: Look = {
  ...bSk, lower: 'dhoti', cloth: '#E8962E', clothD: '#C2741A', sash: '#E8962E', chest: 'rudraksh',
  arms: [
    { x: -50, a1: 24, a2: -60, front: true, item: <Kamandal /> },
    { x: 50, a1: -24, a2: -90, front: true, item: <JapMala /> },
  ],
  head: (
    <Face {...bSk} tilak="tripundra" beard="#F2EEE6" mustache="#F2EEE6" hair="#E8E2D6" earring={false}>
      <path d="M-20 -34 Q-24 -64 0 -72 Q24 -64 20 -34Z" fill="#E8E2D6" stroke="#B8B0A0" strokeWidth={1} />
      <path d="M-20 -40 Q0 -46 20 -40" stroke="#7A3E22" strokeWidth={3} fill="none" />
    </Face>
  ),
};
const aSk = { skin: '#4E5E3E', skinD: '#3A4830', line: '#1E2618' };
export const ASUR = (f: number): Look => ({
  ...aSk, lower: 'short', cloth: '#7A1A14', clothD: '#4A0E0A', chest: 'armor',
  back: <g transform="translate(0,-500)">{Array.from({ length: 9 }).map((_, i) => <path key={i} transform={`rotate(${-60 + i * 15})`} d={`M-8 0 Q0 ${-50 - Math.sin(f / 4 + i) * 8} 8 0Z`} fill={i % 2 ? '#E8401E' : '#FF8A1E'} />)}</g>,
  arms: [
    { x: -52, a1: 150, a2: 20, item: <Sword /> },
    { x: 52, a1: -40, a2: -60, front: true, item: <Shield /> },
  ],
  head: (
    <Face {...aSk} hair="#2A1A10" eyes="angry" fangs mustache="#1A1008" lip="#5A1A1A">
      <path d="M-28 -30 Q-56 -50 -50 -86 Q-40 -56 -20 -40Z M28 -30 Q56 -50 50 -86 Q40 -56 20 -40Z" fill="#EDE2C8" stroke="#8A7A5A" strokeWidth={1.2} />
    </Face>
  ),
});
```

<!-- FILE: src/data.ts -->
```ts
import rms from './rms.json';
export const RMS: number[] = rms as number[];
export const TOTAL = 12.0; // voice duration + ~1.5 s

/** captions: 2-5 words each, {word} = gold key word, \n = line break (max 2 lines) */
export type Cap = { s: number; e: number; t: string };
export const CAPS: Cap[] = [
  { s: 0.3, e: 1.9, t: 'तब भगवान {विष्णु}' },
  { s: 2.0, e: 3.8, t: 'पुनः {उठ खड़े} हुए' },
  { s: 4.2, e: 6.0, t: 'हाथ में {सुदर्शन चक्र}' },
  { s: 6.1, e: 7.8, t: 'तेज से {चमक} उठा' },
  { s: 8.2, e: 10.0, t: 'और वे {वैकुंठ} की ओर' },
  { s: 10.1, e: 11.8, t: 'प्रस्थान {कर गए}' },
];

/** top scene title: small label + big gold title, one per scene */
export const TITLES: { s: number; e: number; label?: string; title: string }[] = [
  { s: 0, e: 4.0, label: 'भगवान विष्णु', title: 'पुनः उठ खड़े हुए' },
  { s: 4.0, e: 8.0, label: 'दिव्य अस्त्र', title: 'सुदर्शन चक्र' },
  { s: 8.0, e: 12.0, label: 'श्री हरि', title: 'वैकुंठ प्रस्थान' },
];

export const SPEAK: Record<string, [number, number][]> = {};

/** [sfx name, start second, volume]: pop, whoosh, boom, bell, shimmer, fire (a whoosh on every cut + the drone pad are automatic) */
export const SFX: [string, number, number][] = [
  ['bell', 0.3, 0.35], ['shimmer', 4.5, 0.4], ['bell', 8.3, 0.3],
];
```

<!-- FILE: src/scenes.tsx -->
```tsx
import React from 'react';
import { interpolate } from 'remotion';
import { Stage } from './chrome';
import { clamp } from './theme';
import { useT, sp, blinkAt } from './kit';
import { Defs, Vishnu, BgYagya, BgNight, BgKailash, GlowRing, GodRays } from './deva';

type SP = { t0: number; dur: number };

// S1: Vishnu rises from the ground in the yagya fire light
const S1: React.FC<SP> = ({ t0, dur }) => {
  const { f } = useT(t0);
  const k = sp(f - 4, { damping: 16, stiffness: 60, mass: 1 });
  return (
    <Stage dur={dur}>
      <Defs />
      <BgYagya f={f} />
      <GlowRing x={270} y={758} k={Math.min(1, k)} />
      <Vishnu x={270} y={760 + (1 - Math.min(1, k)) * 320} s={0.92} f={f} blink={blinkAt(f)} armsUp={Math.min(1, k)} />
    </Stage>
  );
};

// S2: close-up, Sudarshan chakra blazes
const S2: React.FC<SP> = ({ t0, dur }) => {
  const { f } = useT(t0);
  const glow = interpolate(f, [10, 50], [0.4, 1.4], clamp);
  return (
    <Stage dur={dur} push={0.08} origin="65% 40%">
      <Defs />
      <BgNight f={f} />
      <GodRays cx={410} cy={300} f={f * 3} color="#FFD36A" op={0.12 * glow} n={20} />
      <Vishnu x={250} y={1040} s={1.32} f={f} blink={blinkAt(f + 40)} chakraGlow={glow} armsUp={1} look={0.6} />
    </Stage>
  );
};

// S3: Kailash light, halo, gentle float
const S3: React.FC<SP> = ({ t0, dur }) => {
  const { f } = useT(t0);
  const h = Math.min(1, sp(f - 8));
  return (
    <Stage dur={dur}>
      <Defs />
      <BgKailash f={f} />
      <Vishnu x={270} y={770 + Math.sin(f / 20) * 6} s={0.9} f={f} blink={blinkAt(f + 20)} halo={h} armsUp={0.8} />
    </Stage>
  );
};

export const SCENES: { s: number; e: number; C: React.FC<SP> }[] = [
  { s: 0, e: 4.0, C: S1 },
  { s: 4.0, e: 8.0, C: S2 },
  { s: 8.0, e: 12.0, C: S3 },
];
```

<!-- FILE: src/royal.tsx -->
```tsx
// Royal style: glossy "oil-paint" gold, jewelled crowns, softly shaded skin, dark maroon night palettes.
// Same rig idea as the kit: origin = feet centre (0,0), y up negative. Design space 540x960.
import React, { createContext, useContext } from 'react';
import { useCurrentFrame } from 'remotion';

export const R = {
  goldHi: '#FFF4C2', gold: '#F0C252', goldM: '#D49A2C', goldD: '#9A6414', goldE: '#5E3A08',
  ruby: '#D3162A', emerald: '#1E9A52', pearl: '#FFF8EA',
  skin: '#8C5A3A', skinD: '#653D25', skinL: '#AE7650', line: '#3E2213',
  crimson: '#A8223C', crimsonD: '#6E1024', purple: '#5E2A8C', purpleD: '#381560',
  sashG: '#1F8048', white: '#F3EFE6',
};

/** Animated gold: a bright "oil-paint" shine band sweeps down every gold surface every 4 s. */
const goldStops = (f: number) => {
  const cyc = 120, k = (f % cyc) / 80; // 0..1.5 ; band visible while 0..1.2
  const p = -0.25 + k * 1.5;
  const base: [number, string][] = [[0, R.goldHi], [0.22, R.gold], [0.6, R.goldM], [1, R.goldD]];
  const band: [number, string][] = p > -0.2 && p < 1.2 ? [[p - 0.12, ''], [p, '#FFFDF0'], [p + 0.12, '']] : [];
  const colorAt = (o: number) => { for (let i = 1; i < base.length; i++) if (o <= base[i][0]) return base[i - 1][0] === o ? base[i - 1][1] : base[i][1]; return base[base.length - 1][1]; };
  const all = [...base, ...band.map(([o, c]) => [Math.max(0, Math.min(1, o)), c || colorAt(o)] as [number, string])].sort((a, b) => a[0] - b[0]);
  return all.map(([o, c], i) => <stop key={i} offset={o} stopColor={c} />);
};

/** put once per scene (deva <Defs/> already includes it) */
export const RDefs: React.FC = () => {
  const f = useCurrentFrame();
  return (
  <defs>
    <linearGradient id="rGold" x1="0" y1="0" x2="0.25" y2="1">{goldStops(f)}</linearGradient>
    <radialGradient id="rFaceShade" cx="0.42" cy="0.38" r="0.62"><stop offset="0.55" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.22" /></radialGradient>
    <radialGradient id="rFaceLight" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#fff" stopOpacity="0.22" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
    <radialGradient id="rSpark"><stop offset="0" stopColor="#FFFFFF" stopOpacity="1" /><stop offset="0.3" stopColor="#FFF2C0" stopOpacity="0.7" /><stop offset="1" stopColor="#FFD060" stopOpacity="0" /></radialGradient>
    <radialGradient id="rBolt"><stop offset="0" stopColor="#E8F0FF" stopOpacity="0.9" /><stop offset="1" stopColor="#8CA8FF" stopOpacity="0" /></radialGradient>
    <linearGradient id="rGoldH" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stopColor={R.goldD} /><stop offset="0.3" stopColor={R.gold} /><stop offset="0.45" stopColor={R.goldHi} /><stop offset="0.62" stopColor={R.gold} /><stop offset="1" stopColor={R.goldD} />
    </linearGradient>
    <radialGradient id="rDome" cx="0.36" cy="0.3" r="0.8">
      <stop offset="0" stopColor={R.goldHi} /><stop offset="0.25" stopColor={R.gold} /><stop offset="0.7" stopColor={R.goldM} /><stop offset="1" stopColor={R.goldD} />
    </radialGradient>
    <radialGradient id="rRuby" cx="0.35" cy="0.3" r="0.75"><stop offset="0" stopColor="#FF9C94" /><stop offset="0.35" stopColor={R.ruby} /><stop offset="1" stopColor="#5C0410" /></radialGradient>
    <radialGradient id="rEmerald" cx="0.35" cy="0.3" r="0.75"><stop offset="0" stopColor="#9CF2BE" /><stop offset="0.35" stopColor={R.emerald} /><stop offset="1" stopColor="#063A1C" /></radialGradient>
    <radialGradient id="rPearl" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stopColor="#FFFFFF" /><stop offset="0.6" stopColor={R.pearl} /><stop offset="1" stopColor="#C9B89A" /></radialGradient>
    <radialGradient id="rSkin" cx="0.4" cy="0.3" r="0.85"><stop offset="0" stopColor={R.skinL} /><stop offset="0.55" stopColor={R.skin} /><stop offset="1" stopColor={R.skinD} /></radialGradient>
    <linearGradient id="rSkinArm" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor={R.skinD} /><stop offset="0.4" stopColor={R.skinL} /><stop offset="1" stopColor={R.skinD} /></linearGradient>
    <linearGradient id="rCrimson" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor={R.crimsonD} /><stop offset="0.35" stopColor={R.crimson} /><stop offset="0.55" stopColor="#C23A52" /><stop offset="1" stopColor={R.crimsonD} /></linearGradient>
    <linearGradient id="rPurple" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor={R.purpleD} /><stop offset="0.4" stopColor={R.purple} /><stop offset="0.6" stopColor="#7440A6" /><stop offset="1" stopColor={R.purpleD} /></linearGradient>
    <linearGradient id="rSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1C0610" /><stop offset="0.55" stopColor="#2E0C1C" /><stop offset="1" stopColor="#40122A" /></linearGradient>
    <linearGradient id="rGround" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4A1630" /><stop offset="1" stopColor="#24081A" /></linearGradient>
    <radialGradient id="rMoon" cx="0.4" cy="0.38" r="0.7"><stop offset="0" stopColor="#FFE3C4" /><stop offset="1" stopColor="#F0B88C" /></radialGradient>
    <radialGradient id="rBokeh"><stop offset="0" stopColor="#FFB060" stopOpacity="0.9" /><stop offset="1" stopColor="#FF7A30" stopOpacity="0" /></radialGradient>
  </defs>
  );
};

/* ---------- shine helpers ---------- */
/** 4-point twinkle star; place on crown tips, gems, kundal, weapon edges */
export const Sparkle: React.FC<{ x: number; y: number; r?: number; phase?: number }> = ({ x, y, r = 7, phase = 0 }) => {
  const f = useCurrentFrame();
  const k = Math.max(0, Math.sin((f + phase * 37) / 9)) ** 3;
  if (k < 0.02) return null;
  const a = r * k;
  return (
    <g transform={`translate(${x},${y}) rotate(${(f + phase * 20) * 1.5})`} opacity={k}>
      <circle r={a * 0.9} fill="url(#rSpark)" />
      <path d={`M0 ${-a} L${a * 0.16} ${-a * 0.16} L${a} 0 L${a * 0.16} ${a * 0.16} L0 ${a} L${-a * 0.16} ${a * 0.16} L${-a} 0 L${-a * 0.16} ${-a * 0.16}Z`} fill="#fff" />
    </g>
  );
};
/** soft roundness on a face of radii rx/ry (draw right after the face base shape) */
export const FaceShade: React.FC<{ rx?: number; ry?: number }> = ({ rx = 34, ry = 42 }) => (
  <g pointerEvents="none">
    <ellipse rx={rx} ry={ry} fill="url(#rFaceShade)" />
    <ellipse cx={-rx * 0.3} cy={-ry * 0.45} rx={rx * 0.45} ry={ry * 0.22} fill="url(#rFaceLight)" />
    <ellipse cx={-rx * 0.48} cy={ry * 0.3} rx={rx * 0.2} ry={ry * 0.1} fill="#FF6A6A" opacity={0.1} />
    <ellipse cx={rx * 0.48} cy={ry * 0.3} rx={rx * 0.2} ry={ry * 0.1} fill="#FF6A6A" opacity={0.1} />
  </g>
);

/* ---------- lip-sync ---------- */
/** current mouth opening 0..1 for the character being drawn (set by <Talk value>) */
export const TalkCtx = createContext(0);
export const Talk: React.FC<{ value: number; children: React.ReactNode }> = ({ value, children }) => <TalkCtx.Provider value={value}>{children}</TalkCtx.Provider>;
/** Mouth centred at (0,y). talk 0 = closed lips; >0 opens with the voice (teeth, dark inside, tongue). */
export const Mouth: React.FC<{ y?: number; lip?: string; w?: number; talk?: number; calm?: boolean }> = ({ y = 28, lip = '#9E3E52', w = 8, talk, calm }) => {
  const ctx = useContext(TalkCtx);
  const f = useCurrentFrame();
  const l = Math.max(0, Math.min(1, talk ?? ctx));
  if (l < 0.1) {
    return calm
      ? <path d={`M${-w} ${y} Q0 ${y + 5} ${w} ${y}`} stroke={lip} strokeWidth={1.8} fill="none" strokeLinecap="round" />
      : <path d={`M${-w} ${y} Q0 ${y + 5} ${w} ${y} Q0 ${y + 2} ${-w} ${y}Z`} fill={lip} stroke={lip} strokeWidth={1.4} strokeLinejoin="round" />;
  }
  // viseme variety: alternate wide ("aa/ee") and round ("oo") shapes while talking
  const round = 0.5 + 0.5 * Math.sin(f / 2.3);
  const rx = w * (1.05 - 0.3 * round * l) + 1.5 * l, ry = 1.6 + 6.2 * l * (0.75 + 0.35 * round);
  const irx = rx * 0.78, iry = Math.max(0.6, ry - 1.6);
  return (
    <g transform={`translate(0,${y + ry * 0.35})`}>
      <ellipse rx={rx + 1.2} ry={ry + 1.1} fill={lip} />
      <ellipse rx={irx} ry={iry} fill="#3A0C14" />
      {iry > 1.6 && <path d={`M${-irx * 0.8} ${-iry + 0.4} Q0 ${-iry - 0.6} ${irx * 0.8} ${-iry + 0.4} L${irx * 0.7} ${-iry + Math.min(2.4, iry * 0.5)} Q0 ${-iry + Math.min(2.8, iry * 0.6)} ${-irx * 0.7} ${-iry + Math.min(2.4, iry * 0.5)}Z`} fill="#F6F0E6" />}
      {iry > 3 && <ellipse cy={iry * 0.55} rx={irx * 0.55} ry={iry * 0.38} fill="#C8505E" />}
    </g>
  );
};

/* ---------- storm / lightning ---------- */
const boltPath = (seed: number, x: number, y0: number, y1: number, jag = 26) => {
  const r = (i: number) => { const v = Math.sin(seed * 12.9898 + i * 78.233) * 43758.5453; return v - Math.floor(v); };
  const n = 9; const pts: [number, number][] = [];
  for (let i = 0; i <= n; i++) pts.push([x + (i === 0 ? 0 : (r(i) - 0.5) * jag * 2), y0 + ((y1 - y0) * i) / n]);
  const main = 'M' + pts.map((p) => p.join(' ')).join(' L');
  const b = pts[4]; const br = `M${b[0]} ${b[1]} L${b[0] + 30 * (r(20) > 0.5 ? 1 : -1)} ${b[1] + 40} L${b[0] + 46 * (r(20) > 0.5 ? 1 : -1)} ${b[1] + 90}`;
  return main + ' ' + br;
};
const FLICK = [1, 0.25, 1, 0.7, 0.35, 0.15, 0];
/** lightning strikes at local frames `at` (add sfx 'thunder' at the same seconds). Also flashes the sky. */
export const Lightning: React.FC<{ f: number; at: number[]; x?: number; y0?: number; y1?: number; flash?: number }> = ({ f, at, x = 380, y0 = -10, y1 = 430, flash = 0.55 }) => {
  const hit = at.map((a, i) => ({ i, k: f - a })).find(({ k }) => k >= 0 && k < FLICK.length);
  if (!hit) return null;
  const o = FLICK[hit.k];
  const d = boltPath(hit.i + 3, x + (hit.i % 2 ? -90 : 0), y0, y1);
  return (
    <g>
      <rect width={540} height={960} fill="#DDE6FF" opacity={o * flash} />
      <path d={d} stroke="#9CB4FF" strokeWidth={14} opacity={o * 0.35} fill="none" strokeLinejoin="round" />
      <path d={d} stroke="#EAF0FF" strokeWidth={4.5} opacity={o} fill="none" strokeLinejoin="round" />
      <path d={d} stroke="#fff" strokeWidth={1.6} opacity={o} fill="none" strokeLinejoin="round" />
      <circle cx={x} cy={y1} r={60} fill="url(#rBolt)" opacity={o * 0.6} />
    </g>
  );
};
/** dark drifting storm clouds across the top of the sky */
export const StormClouds: React.FC<{ f: number; y?: number; color?: string }> = ({ f, y = 60, color = '#24101E' }) => (
  <g opacity={0.92}>
    {[0, 1, 2, 3, 4, 5].map((i) => {
      const cx = ((i * 130 + f * (0.3 + (i % 3) * 0.15)) % 760) - 110;
      return <g key={i} transform={`translate(${cx},${y + (i % 2) * 34})`}>
        <ellipse rx={90} ry={30} fill={color} /><ellipse cx={-40} cy={-16} rx={50} ry={28} fill={color} /><ellipse cx={36} cy={-20} rx={56} ry={32} fill={color} />
        <ellipse cx={20} cy={-30} rx={40} ry={10} fill="#5A3050" opacity={0.25} />
      </g>;
    })}
  </g>
);
/** whole-scene shake for impacts: wrap scene content in <g transform={shake(f,[hitFrames])}> */
export const shake = (f: number, at: number[], amp = 6) => {
  const k = at.map((a) => f - a).find((d) => d >= 0 && d < 10);
  if (k === undefined) return '';
  const a = amp * (1 - k / 10);
  return `translate(${Math.sin(k * 2.7) * a},${Math.cos(k * 3.1) * a})`;
};

/* ---------- armour ---------- */
/** gold kavach (chest armour) for the deva2 Figure torso (male). Use with look.chest = 'kavach' */
export const Kavach: React.FC = () => (
  <g>
    <path d="M-50 -392 Q0 -406 50 -392 L46 -300 Q0 -282 -46 -300Z" fill="url(#rGold)" stroke={R.goldE} strokeWidth={1.4} />
    <path d="M-40 -380 Q0 -392 40 -380 L37 -312 Q0 -298 -37 -312Z" fill="none" stroke={R.goldD} strokeWidth={1.2} />
    {[-360, -340, -320].map((yy) => <path key={yy} d={`M-38 ${yy} Q0 ${yy + 10} 38 ${yy}`} stroke={R.goldD} strokeWidth={1} fill="none" opacity={0.7} />)}
    <circle cy={-350} r={13} fill="url(#rDome)" stroke={R.goldE} strokeWidth={1} />
    {Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2; return <path key={i} d={`M${Math.cos(a) * 13} ${-350 + Math.sin(a) * 13} L${Math.cos(a) * 18} ${-350 + Math.sin(a) * 18}`} stroke={R.goldM} strokeWidth={2.2} />; })}
    <Gem y={-350} r={6} />
    <path d="M-62 -398 Q-70 -378 -58 -362 Q-46 -378 -40 -396Z M62 -398 Q70 -378 58 -362 Q46 -378 40 -396Z" fill="url(#rGold)" stroke={R.goldE} strokeWidth={1} />
    <Gem x={-54} y={-382} r={2.6} c="emerald" /><Gem x={54} y={-382} r={2.6} c="emerald" />
    <Sparkle x={-22} y={-376} r={7} phase={2} />
  </g>
);


export const Gem: React.FC<{ x?: number; y?: number; r: number; c?: 'ruby' | 'emerald' }> = ({ x = 0, y = 0, r, c = 'ruby' }) => (
  <g transform={`translate(${x},${y})`}>
    <circle r={r + 1.6} fill="url(#rGold)" stroke={R.goldE} strokeWidth={0.6} />
    <circle r={r} fill={c === 'ruby' ? 'url(#rRuby)' : 'url(#rEmerald)'} />
    <ellipse cx={-r * 0.35} cy={-r * 0.38} rx={r * 0.32} ry={r * 0.22} fill="#fff" opacity={0.85} />
  </g>
);
export const Pearl: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 2 }) => <circle cx={x} cy={y} r={r} fill="url(#rPearl)" />;

/** Dome crown with a pointed finial: glossy gold, jewelled panel, pearl + ruby band. */
export const RoyalMukut: React.FC<{ y?: number; w?: number; h?: number }> = ({ y = -30, w = 38, h = 46 }) => {
  const band = 9;
  return (
    <g transform={`translate(0,${y})`}>
      {/* finial */}
      <path d={`M-7 ${-h + 2} L0 ${-h - 30} L7 ${-h + 2}Z`} fill="url(#rGoldH)" stroke={R.goldE} strokeWidth={0.9} />
      <circle cy={-h - 32} r={3.6} fill="url(#rDome)" stroke={R.goldE} strokeWidth={0.6} />
      <Gem y={-h - 12} r={2.6} />
      {/* dome */}
      <path d={`M${-w} ${-band} Q${-w - 2} ${-h * 0.75} ${-w * 0.4} ${-h} Q0 ${-h - 8} ${w * 0.4} ${-h} Q${w + 2} ${-h * 0.75} ${w} ${-band}Z`} fill="url(#rDome)" stroke={R.goldE} strokeWidth={1.1} />
      {/* front arched panel */}
      <path d={`M${-w * 0.62} ${-band} L0 ${-h - 4} L${w * 0.62} ${-band}`} fill="url(#rGold)" stroke={R.goldE} strokeWidth={1} />
      <path d={`M${-w * 0.42} ${-band - 2} L0 ${-h + 10} L${w * 0.42} ${-band - 2}`} fill="none" stroke={R.goldD} strokeWidth={1} />
      {/* pearl edge along the panel */}
      {Array.from({ length: 7 }, (_, i) => { const k = (i + 1) / 8; return <React.Fragment key={i}><Pearl x={-w * 0.62 * (1 - k)} y={-band - (h - band + 4) * k} r={1.4} /><Pearl x={w * 0.62 * (1 - k)} y={-band - (h - band + 4) * k} r={1.4} /></React.Fragment>; })}
      {/* side flares */}
      <path d={`M${-w} ${-band} Q${-w - 10} ${-h * 0.45} ${-w - 4} ${-h * 0.62} Q${-w + 6} ${-h * 0.4} ${-w + 8} ${-band}Z`} fill="url(#rGold)" stroke={R.goldE} strokeWidth={0.8} />
      <path d={`M${w} ${-band} Q${w + 10} ${-h * 0.45} ${w + 4} ${-h * 0.62} Q${w - 6} ${-h * 0.4} ${w - 8} ${-band}Z`} fill="url(#rGold)" stroke={R.goldE} strokeWidth={0.8} />
      <Gem y={-h * 0.42} r={5.2} />
      <Gem y={-h * 0.72} r={2.6} c="emerald" />
      <Gem x={-w * 0.78} y={-h * 0.32} r={2.4} /><Gem x={w * 0.78} y={-h * 0.32} r={2.4} />
      {/* gloss streak: the oil-paint shine */}
      <path d={`M${-w * 0.78} ${-h * 0.35} Q${-w * 0.7} ${-h * 0.82} ${-w * 0.25} ${-h * 0.95}`} stroke="#FFFBE6" strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.55} />
      <Sparkle x={0} y={-h - 32} r={8} />
      <Sparkle x={-w * 0.3} y={-h * 0.7} r={6} phase={3} />
      {/* band */}
      <rect x={-w - 2} y={-band - 1} width={w * 2 + 4} height={band + 3} rx={3} fill="url(#rGoldH)" stroke={R.goldE} strokeWidth={1} />
      {Array.from({ length: 9 }, (_, i) => { const cx = -w + 4 + i * ((w * 2 - 8) / 8); return i % 2 ? <Pearl key={i} x={cx} y={-band / 2 + 0.5} r={2.3} /> : <Gem key={i} x={cx} y={-band / 2 + 0.5} r={i === 4 ? 3 : 2} c={i === 4 ? 'ruby' : 'ruby'} />; })}
    </g>
  );
};

export const RoyalFace: React.FC<{ blink?: boolean; angry?: boolean; beard?: boolean; look?: number }> = ({ blink, angry, beard, look = 0 }) => (
  <g>
    <path d="M-15 30 L-14 60 L14 60 L15 30Z" fill={R.skinD} />
    <ellipse cx={-31} cy={4} rx={5.5} ry={10} fill={R.skinD} /><ellipse cx={31} cy={4} rx={5.5} ry={10} fill={R.skinD} />
    <path d="M-30 -18 Q-32 22 -14 40 Q0 48 14 40 Q32 22 30 -18 Q28 -40 0 -42 Q-28 -40 -30 -18Z" fill="url(#rSkin)" stroke={R.line} strokeWidth={0.8} />
    <FaceShade rx={30} ry={42} />
    <path d="M-30 -20 Q0 -30 30 -20 L30 -26 Q0 -36 -30 -26Z" fill="#1A0E0A" />
    {/* earrings: gold hoops */}
    {[-31, 31].map((ex) => <circle key={ex} cx={ex} cy={18} r={6} fill="none" stroke="url(#rGoldH)" strokeWidth={3} />)}
    <Sparkle x={-34} y={14} r={5} phase={1} />
    {/* tilak: white lines + red dot */}
    {[-21, -17, -13].map((yy) => <path key={yy} d={`M-14 ${yy} Q0 ${yy - 2} 14 ${yy}`} stroke={R.white} strokeWidth={1.6} fill="none" />)}
    <circle cy={-8} r={2.4} fill={R.ruby} />
    {/* brows + eyes */}
    <path d={angry ? 'M-22 -10 L-6 -4 M22 -10 L6 -4' : 'M-22 -6 Q-13 -11 -5 -6 M22 -6 Q13 -11 5 -6'} stroke="#1A0E0A" strokeWidth={angry ? 3 : 2.4} fill="none" strokeLinecap="round" />
    {[-13, 13].map((ex) => (
      <g key={ex} transform={`translate(${ex},3) scale(1,${blink ? 0.08 : 1})`}>
        <path d="M-8 0 Q0 -6 8 0 Q0 5 -8 0Z" fill="#F7EEDF" />
        <circle cx={look * 2.5} r={3.2} fill="#2A140A" />
        <circle cx={look * 2.5 + 1} cy={-1.1} r={0.9} fill="#fff" />
        <path d="M-9 0 Q0 -7 9 0" stroke="#120806" strokeWidth={1.8} fill="none" />
      </g>
    ))}
    <path d="M0 6 Q-3 16 -4 18 Q0 20 4 18" stroke={R.skinD} strokeWidth={1.6} fill="none" strokeLinecap="round" />
    {/* curled mustache */}
    <path d="M-2 24 Q-10 20 -18 24 Q-22 26 -22 21 Q-12 28 -2 26Z M2 24 Q10 20 18 24 Q22 26 22 21 Q12 28 2 26Z" fill="#140A06" />
    {beard && <path d="M-24 18 Q-24 50 0 58 Q24 50 24 18 Q18 34 0 34 Q-18 34 -24 18Z" fill="#140A06" />}
    <Mouth y={29} w={6} lip="#6A2A28" calm />
    {/* soft cheek light */}
    <ellipse cx={-14} cy={-22} rx={9} ry={4} fill="#fff" opacity={0.08} />
  </g>
);

/** Rigged arm, drawn as ONE smooth continuous limb (no broken joints).
 *  a1 = shoulder angle (0 = hanging straight down, + = toward screen-left), a2 = elbow bend relative to a1.
 *  Elbow bend is limited to +-MAX_BEND so arms always read straight and natural, never zig-zag. */
export const MAX_BEND = 28;
export const RArm: React.FC<{ x: number; y: number; a1: number; a2: number; item?: React.ReactNode; fist?: boolean; bendLimit?: number }> = ({ x, y, a1, a2, item, fist, bendLimit = MAX_BEND }) => {
  const L1 = 86, L2 = 82;
  const b = Math.max(-bendLimit, Math.min(bendLimit, a2));
  const r1 = (a1 * Math.PI) / 180, r2 = ((a1 + b) * Math.PI) / 180;
  const E = [-Math.sin(r1) * L1, Math.cos(r1) * L1];
  const W = [E[0] - Math.sin(r2) * L2, E[1] + Math.cos(r2) * L2];
  const at = (t: number, A: number[], B: number[]) => [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t];
  const band = (pt: number[], ang: number, w: number, h: number, k: React.Key) => (
    <rect key={k} x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2.5} fill="url(#rGoldH)" stroke={R.goldE} strokeWidth={0.5} transform={`translate(${pt[0]},${pt[1]}) rotate(${ang})`} />
  );
  const up = at(0.32, [0, 0], E), wr1 = at(0.8, E, W), wr2 = at(0.88, E, W);
  return (
    <g transform={`translate(${x},${y})`}>
      {/* outline, then skin, then a soft highlight: same path so shoulder-elbow-wrist stay joined */}
      <path d={`M0 0 L${E[0]} ${E[1]} L${W[0]} ${W[1]}`} stroke={R.line} strokeWidth={24} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d={`M0 0 L${E[0]} ${E[1]}`} stroke={R.skin} strokeWidth={22.4} strokeLinecap="round" fill="none" />
      <path d={`M${E[0]} ${E[1]} L${W[0]} ${W[1]}`} stroke={R.skin} strokeWidth={19} strokeLinecap="round" fill="none" />
      <circle cx={E[0]} cy={E[1]} r={10.4} fill={R.skin} />
      <path d={`M${-Math.cos(r1) * 5} ${-Math.sin(r1) * 5} L${E[0] - Math.cos(r1) * 5} ${E[1] - Math.sin(r1) * 5}`} stroke={R.skinL} strokeWidth={5} strokeLinecap="round" opacity={0.45} />
      <path d={`M${E[0] - Math.cos(r2) * 4} ${E[1] - Math.sin(r2) * 4} L${W[0] - Math.cos(r2) * 4} ${W[1] - Math.sin(r2) * 4}`} stroke={R.skinL} strokeWidth={4} strokeLinecap="round" opacity={0.4} />
      {/* armlet with gem, bracelets */}
      {band(up, a1, 25, 6, 'u')}
      <g transform={`translate(${up[0]},${up[1]}) rotate(${a1})`}><path d="M-5 -3 L0 -10 L5 -3Z" fill="url(#rGold)" stroke={R.goldE} strokeWidth={0.5} /><Gem y={-5.5} r={1.8} c="emerald" /></g>
      {band(wr1, a1 + b, 21, 4.4, 'w1')}{band(wr2, a1 + b, 21, 3.4, 'w2')}
      {/* hand: follows the forearm direction */}
      <g transform={`translate(${W[0]},${W[1]}) rotate(${a1 + b})`}>
        <g transform="translate(0,6)">{item}</g>
        {fist
          ? <g><ellipse cy={6} rx={10} ry={11} fill={R.skin} stroke={R.line} strokeWidth={0.8} /><path d="M-7 2 Q0 5 7 2 M-7 8 Q0 11 7 8" stroke={R.skinD} strokeWidth={1} fill="none" /></g>
          : <g><path d="M-9 -2 Q-10 12 -7 22 Q0 27 7 22 Q10 12 9 -2Z" fill={R.skin} stroke={R.line} strokeWidth={0.8} />
              <path d="M-4 14 L-4 23 M0 15 L0 25 M4 14 L4 23" stroke={R.skinD} strokeWidth={1} strokeLinecap="round" />
              <path d="M8 2 Q14 8 12 14" stroke={R.skin} strokeWidth={5} strokeLinecap="round" fill="none" /></g>}
      </g>
      {/* round shoulder cap hides the join with the torso */}
      <circle r={13} fill="url(#rSkin)" />
    </g>
  );
};

export const RSword: React.FC = () => (
  <g transform="translate(0,-2)">
    <path d="M-3 -6 L-3 -150 L0 -162 L3 -150 L3 -6Z" fill="#DCE2EA" stroke="#7A8698" strokeWidth={0.8} />
    <path d="M0 -10 L0 -150" stroke="#fff" strokeWidth={0.9} opacity={0.7} />
    <path d="M-16 -8 Q0 -14 16 -8 L16 -4 Q0 -9 -16 -4Z" fill="url(#rGoldH)" stroke={R.goldE} strokeWidth={0.6} />
    <Gem y={-8} r={2.4} />
  </g>
);

/** both hands joined in pranam in front of the chest (used by RoyalKing namaste) */
const Namaste: React.FC<{ breathe: number }> = ({ breathe }) => {
  const arm = (sx: number) => {
    const d = `M${sx} ${-400 + breathe} L${sx * 1.22} ${-312} L${sx * 0.16} ${-350}`;
    return (
      <g key={sx}>
        <path d={d} stroke={R.line} strokeWidth={24} strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d={d} stroke={R.skin} strokeWidth={21} strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <circle cx={sx} cy={-400 + breathe} r={13} fill="url(#rSkin)" />
        <rect x={sx * 1.1 - 12} y={-362} width={24} height={6} rx={2.5} fill="url(#rGoldH)" transform={`rotate(${sx > 0 ? 40 : -40},${sx * 1.1},${-359})`} />
        <rect x={sx * 0.5 - 10} y={-340} width={20} height={5} rx={2} fill="url(#rGoldH)" transform={`rotate(${sx > 0 ? 62 : -62},${sx * 0.5},${-338})`} />
      </g>
    );
  };
  return (
    <g>
      {arm(-60)}{arm(60)}
      {/* joined palms pointing up */}
      <path d="M-1 -344 Q-14 -360 -9 -386 Q-4 -398 -1 -392Z" fill={R.skin} stroke={R.line} strokeWidth={0.9} />
      <path d="M1 -344 Q14 -360 9 -386 Q4 -398 1 -392Z" fill={R.skinL} stroke={R.line} strokeWidth={0.9} />
    </g>
  );
};

type KingP = { x: number; y: number; s?: number; f: number; blink?: boolean; angry?: boolean; beard?: boolean; dhoti?: 'crimson' | 'purple'; sash?: string; armL?: [number, number]; armR?: [number, number]; itemR?: React.ReactNode; itemL?: React.ReactNode; heads?: number; look?: number; talk?: number; margin?: number; sit?: boolean; belly?: boolean; namaste?: boolean };

/** Royal king figure (Ravan with heads=10, any king/asur-raja with heads=1). Arms default to hands-on-hips. */
export const RoyalKing: React.FC<KingP> = ({ x, y, s = 1, f, blink, angry, beard, dhoti = 'crimson', sash = R.sashG, armL = [7, -4], armR = [-7, 4], itemR, itemL, heads = 1, look = 0, talk = 0, margin = 26, sit = false, belly = false, namaste = false }) => {
  const breathe = Math.sin(f / 22) * 1.5;
  const sway = Math.sin(f / 37) * 1.2;
  const headY = -482;
  const extra = Math.max(0, heads - 1);
  const side = Array.from({ length: extra }, (_, i) => { const n = Math.floor(i / 2) + 1; const dir = i % 2 ? 1 : -1; return { n, dir }; }).sort((a, b) => b.n - a.n);
  // FRAME-SAFE: squeeze head spacing so every head (with crown) stays inside the 540-wide 9:16 frame,
  // leaving `margin` px for the Stage push-in zoom. Half a side head incl. crown flares = 46 units.
  const nL = Math.ceil(extra / 2), nR = Math.floor(extra / 2);
  const fitL = nL ? ((x - margin) / s - 46) / nL : 62, fitR = nR ? ((540 - margin - x) / s - 46) / nR : 62;
  const spacing = Math.max(22, Math.min(62, fitL, fitR));
  const head = (key: React.Key, dx: number, sc: number) => (
    <g key={key} transform={`translate(${dx},${headY + breathe * 0.5}) scale(${sc})`}>
      <Talk value={key === 'main' ? talk : 0}><RoyalFace blink={blink} angry={angry} beard={beard} look={look} /></Talk>
      <RoyalMukut y={-28} w={34} h={42} />
    </g>
  );
  const up = sit ? 196 : 0; // seated: upper body lowers onto the crossed legs
  return (
    <g transform={`translate(${x},${y}) scale(${s}) rotate(${sway})`}>
      {sit && (
        <g>
          {/* crossed legs (padmasana) under the dhoti, soles showing */}
          <path d="M-128 0 Q-140 -44 -70 -58 L70 -58 Q140 -44 128 0 Q0 14 -128 0Z" fill={`url(#r${dhoti === 'crimson' ? 'Crimson' : 'Purple'})`} />
          <path d="M-120 -2 Q0 12 120 -2" stroke="url(#rGoldH)" strokeWidth={5} fill="none" />
          <path d="M-70 -40 Q0 -30 70 -40" stroke="#000" strokeOpacity={0.15} strokeWidth={2} fill="none" />
          <ellipse cx={-40} cy={-26} rx={18} ry={9} fill="url(#rSkin)" stroke={R.line} strokeWidth={0.8} />
          <ellipse cx={40} cy={-26} rx={18} ry={9} fill="url(#rSkin)" stroke={R.line} strokeWidth={0.8} />
        </g>
      )}
      <g transform={`translate(0,${up})`}>
      {/* back arm (screen-right, viewer) */}
      {!namaste && <RArm x={60} y={-400 + breathe} a1={sit ? -9 : armR[0]} a2={sit ? 6 : armR[1]} item={itemR} fist={!!itemR} />}
      {/* dhoti */}
      {!sit && <>
      <path d="M-64 -230 L64 -230 Q74 -110 70 0 L-70 0 Q-74 -110 -64 -230Z" fill={`url(#r${dhoti === 'crimson' ? 'Crimson' : 'Purple'})`} />
      {[-38, -14, 10, 34].map((xx) => <path key={xx} d={`M${xx} -220 Q${xx + 3} -110 ${xx - 2} -4`} stroke="#000" strokeOpacity={0.14} strokeWidth={2} fill="none" />)}
      {[[-16, -150], [0, -140], [16, -150], [0, -110]].map(([dx, dy], i) => <circle key={i} cx={dx} cy={dy} r={1.6} fill={R.pearl} />)}
      <path d="M-70 -8 L70 -8 L70 0 L-70 0Z" fill="url(#rGoldH)" />
      </>}
      {/* torso */}
      <path d={`M-62 ${-412 + breathe} Q-72 -320 -56 -236 L56 -236 Q72 -320 62 ${-412 + breathe} Q0 ${-430 + breathe} -62 ${-412 + breathe}Z`} fill="url(#rSkin)" stroke={R.line} strokeWidth={0.8} />
      <path d="M-40 -370 Q-20 -352 -4 -366 M40 -370 Q20 -352 4 -366" stroke={R.skinD} strokeWidth={2} fill="none" opacity={0.7} />
      <path d="M0 -350 L0 -260 M-18 -320 Q0 -316 18 -320 M-16 -292 Q0 -288 16 -292" stroke={R.skinD} strokeWidth={1.4} fill="none" opacity={0.55} />
      <path d="M-62 -412 Q-74 -416 -80 -400 Q-70 -392 -60 -396Z M62 -412 Q74 -416 80 -400 Q70 -392 60 -396Z" fill={R.skinL} opacity={0.5} />
      {belly && <><ellipse cx={0} cy={-280} rx={66} ry={56} fill="url(#rSkin)" stroke={R.line} strokeWidth={0.8} /><ellipse cx={0} cy={-268} rx={3} ry={4} fill={R.skinD} /></>}
      {/* sash */}
      <path d="M-50 -404 L-34 -410 L58 -244 L40 -238Z" fill={sash} stroke={R.goldM} strokeWidth={2} />
      {/* necklace: gold torque + pearl strands + emerald pendant */}
      <path d="M-28 -424 Q0 -398 28 -424" stroke="url(#rGoldH)" strokeWidth={4} fill="none" />
      {[0, 1, 2].map((k) => <g key={k}>{Array.from({ length: 13 }, (_, i) => { const tt = i / 12; const px = -32 - k * 4 + tt * (64 + k * 8); const py = -420 + Math.sin(tt * Math.PI) * (26 + k * 9); return <Pearl key={i} x={px} y={py} r={2} />; })}</g>)}
      <path d="M-7 -396 L7 -396 L0 -382Z" fill="url(#rGold)" stroke={R.goldE} strokeWidth={0.6} /><Gem y={-392} r={2.6} c="emerald" />
      {/* belt */}
      <rect x={-68} y={-246} width={136} height={16} rx={5} fill="url(#rGoldH)" stroke={R.goldE} strokeWidth={0.8} />
      {Array.from({ length: 9 }, (_, i) => <Pearl key={i} x={-56 + i * 14} y={-238} r={1.8} />)}
      <Gem y={-238} r={5} />
      {/* heads: side heads behind, smaller, then the main head */}
      {side.map(({ n, dir }, i) => head(`s${i}`, dir * n * spacing, 1.1))}
      {head('main', 0, 1.24)}
      {/* front arm (screen-left) */}
      {!namaste && <RArm x={-60} y={-400 + breathe} a1={sit ? 9 : armL[0]} a2={sit ? -6 : armL[1]} item={itemL} fist={!!itemL} />}
      {namaste && <Namaste breathe={breathe} />}
      </g>
    </g>
  );
};

/** maroon night: stars, peach moon with soft rings, palace silhouettes, floating embers */
export const BgRoyalNight: React.FC<{ f: number; fire?: boolean }> = ({ f, fire = false }) => {
  const rnd = (i: number, k: number) => { const v = Math.sin(i * 91.7 + k * 37.3) * 43758.5; return v - Math.floor(v); };
  return (
    <g>
      <rect width={540} height={960} fill="url(#rSky)" />
      {Array.from({ length: 50 }, (_, i) => <circle key={i} cx={rnd(i, 1) * 540} cy={rnd(i, 2) * 360} r={0.6 + rnd(i, 3) * 1.1} fill="#fff" opacity={0.35 + 0.5 * Math.abs(Math.sin(f / 30 + i))} />)}
      <g transform="translate(392,170)">
        <circle r={110} fill="#FFD0B0" opacity={0.05} /><circle r={72} fill="#FFD0B0" opacity={0.08} />
        <circle r={44} fill="url(#rMoon)" />
        <circle cx={-10} cy={6} r={6} fill="#E0A27A" opacity={0.35} /><circle cx={12} cy={-12} r={4} fill="#E0A27A" opacity={0.3} />
      </g>
      <rect y={300} width={540} height={660} fill="#3A1024" opacity={0.75} />
      {[[60, 520, 60, 170], [150, 470, 48, 220], [380, 490, 54, 200], [470, 530, 64, 160]].map(([cx, top, w, h], i) => (
        <g key={i} opacity={0.5}>
          <rect x={cx - w / 2} y={top} width={w} height={h} fill="#5A1C30" />
          <path d={`M${cx - w / 2} ${top} Q${cx} ${top - w * 0.9} ${cx + w / 2} ${top}Z`} fill="#5A1C30" />
          {[0, 1, 2].map((k) => <circle key={k} cx={cx} cy={top + 30 + k * 40} r={3} fill="#FFB060" opacity={0.6} />)}
        </g>
      ))}
      <rect y={700} width={540} height={260} fill="url(#rGround)" />
      {fire && [40, 500].map((fx) => (
        <g key={fx} transform={`translate(${fx},720)`}>
          {[[-30, 120, '#E8501E'], [-12, 150, '#F7862A'], [6, 130, '#E8501E'], [-4, 90, '#FFD25A']].map(([dx, h, c], i) => (
            <path key={i} d={`M${Number(dx) - 18} 0 L${Number(dx) + Math.sin(f / 6 + i) * 4} ${-Number(h) - Math.sin(f / 5 + i * 2) * 10} L${Number(dx) + 18} 0Z`} fill={String(c)} />
          ))}
          <rect x={-60} y={0} width={120} height={60} fill="#6A2414" />
        </g>
      ))}
      {Array.from({ length: 22 }, (_, i) => {
        const yy = 960 - ((f * (0.6 + rnd(i, 4)) + rnd(i, 5) * 960) % 960);
        return <circle key={i} cx={rnd(i, 6) * 540 + Math.sin(f / 25 + i) * 10} cy={yy} r={2 + rnd(i, 7) * 4} fill="url(#rBokeh)" opacity={0.7} />;
      })}
    </g>
  );
};

/* ---------- Rishi (royal style) ---------- */
/** palm-leaf manuscript held in both hands */
export const Pothi: React.FC<{ open?: number }> = ({ open = 1 }) => (
  <g>
    <rect x={-56 * open - 6} y={-9} width={(56 * open + 6) * 2} height={18} rx={5} fill="#EED8A2" stroke="#9A7A3A" strokeWidth={1} />
    {[-3, 3].map((yy) => <path key={yy} d={`M${-50 * open} ${yy} L${50 * open} ${yy}`} stroke="#8A6A30" strokeWidth={0.7} opacity={0.6} />)}
    <rect x={-56 * open - 8} y={-11} width={8} height={22} rx={3} fill="#8A5A22" /><rect x={56 * open} y={-11} width={8} height={22} rx={3} fill="#8A5A22" />
    <path d={`M${-20 * open} -9 L${-20 * open} 12 M${20 * open} -9 L${20 * open} 12`} stroke="#B0202A" strokeWidth={1.2} />
  </g>
);

const RishiHead: React.FC<{ blink?: boolean; look?: number; angry?: boolean; laugh?: boolean }> = ({ blink, look = 0, angry, laugh }) => (
  <g>
    {/* white top-knot with rudraksh band */}
    <path d="M-30 -24 Q-34 -58 -14 -80 Q0 -100 14 -80 Q34 -58 30 -24Z" fill="#E9E6E0" stroke="#B8B2A8" strokeWidth={0.8} />
    {[-16, -8, 0, 8, 16].map((xx) => <path key={xx} d={`M${xx} -28 Q${xx * 0.6} -60 ${xx * 0.2} -86`} stroke="#C9C3B8" strokeWidth={1} fill="none" />)}
    {Array.from({ length: 11 }, (_, i) => <circle key={i} cx={-25 + i * 5} cy={-46 + Math.abs(i - 5) * 0.8} r={2.4} fill="#6E3A1E" />)}
    <ellipse cx={-31} cy={4} rx={5.5} ry={10} fill={R.skinD} /><ellipse cx={31} cy={4} rx={5.5} ry={10} fill={R.skinD} />
    <path d="M-30 -18 Q-32 22 -14 40 Q0 48 14 40 Q32 22 30 -18 Q28 -40 0 -42 Q-28 -40 -30 -18Z" fill="url(#rSkin)" stroke={R.line} strokeWidth={0.8} />
    <FaceShade rx={30} ry={42} />
    <path d="M-31 -16 Q-30 -36 0 -38 Q30 -36 31 -16 Q20 -28 0 -28 Q-20 -28 -31 -16Z" fill="#E9E6E0" />
    {[-31, 31].map((ex) => <g key={ex}><circle cx={ex} cy={18} r={6} fill="none" stroke="url(#rGoldH)" strokeWidth={3} /><circle cx={ex} cy={24} r={2} fill="url(#rRuby)" /></g>)}
    <Sparkle x={-34} y={14} r={5} phase={1} />
    {[-21, -17, -13].map((yy) => <path key={yy} d={`M-14 ${yy} Q0 ${yy - 2} 14 ${yy}`} stroke="#fff" strokeWidth={1.6} fill="none" />)}
    <circle cy={-17} r={2.2} fill={R.ruby} />
    <path d={angry ? 'M-22 -10 L-6 -4 M22 -10 L6 -4' : 'M-22 -6 Q-13 -11 -5 -6 M22 -6 Q13 -11 5 -6'} stroke="#D8D4CC" strokeWidth={3} fill="none" strokeLinecap="round" />
    {[-13, 13].map((ex) => (
      <g key={ex} transform={`translate(${ex},3) scale(1,${blink ? 0.08 : laugh ? 0.3 : 1})`}>
        <path d="M-8 0 Q0 -6 8 0 Q0 5 -8 0Z" fill="#F7EEDF" />
        <circle cx={look * 2.5} r={3.1} fill="#2A140A" /><circle cx={look * 2.5 + 1} cy={-1.1} r={0.9} fill="#fff" />
        <path d="M-9 0 Q0 -7 9 0" stroke="#120806" strokeWidth={1.8} fill="none" />
      </g>
    ))}
    <path d="M0 6 Q-3 16 -4 18 Q0 20 4 18" stroke={R.skinD} strokeWidth={1.6} fill="none" strokeLinecap="round" />
    {/* long striped white beard + moustache */}
    <path d="M-28 10 Q-34 70 -18 104 Q0 120 18 104 Q34 70 28 10 Q20 30 0 32 Q-20 30 -28 10Z" fill="#ECE9E3" stroke="#C4BDB2" strokeWidth={0.8} />
    {[-16, -8, 0, 8, 16].map((xx) => <path key={xx} d={`M${xx} 40 Q${xx * 1.05} 74 ${xx * 0.7} 104`} stroke="#C9C3B8" strokeWidth={1} fill="none" />)}
    {laugh ? <g><path d="M-10 27 Q0 42 10 27 Q0 30 -10 27Z" fill="#3A0C14" /><path d="M-8 28 Q0 30 8 28 L7 31 Q0 32 -7 31Z" fill="#F6F0E6" /></g> : <Mouth y={29} w={6} lip="#7A3A34" calm />}
    <path d="M-2 22 Q-12 18 -22 26 Q-12 24 -2 26Z M2 22 Q12 18 22 26 Q12 24 2 26Z" fill="#F4F2EE" stroke="#C4BDB2" strokeWidth={0.6} />
  </g>
);

type RishiP = { x: number; y: number; s?: number; f: number; blink?: boolean; look?: number; talk?: number; angry?: boolean; laugh?: boolean; sit?: boolean; robe?: string; pothi?: boolean; bless?: number };
/** Rishi: white top-knot with rudraksh, long striped white beard, tripundra, gold hoops, rudraksh mala, janeu, saffron dhoti.
 *  sit = seated on a cushion holding a palm-leaf pothi (default); otherwise standing. bless 0..1 raises the right hand. */
export const RoyalRishi: React.FC<RishiP> = ({ x, y, s = 1, f, blink, look = 0, talk = 0, angry, laugh, sit = true, robe = '#E0701E', pothi = true, bless = 0 }) => {
  const br = Math.sin(f / 24) * 1.4;
  const robeD = '#B04E10';
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {sit ? (
        <g>
          <ellipse cy={-12} rx={110} ry={30} fill="#D9661E" /><ellipse cy={-22} rx={104} ry={22} fill="#EE8434" />
          <path d="M-96 -40 Q-100 -86 -40 -96 L40 -96 Q100 -86 96 -40 Q0 -20 -96 -40Z" fill={robe} />
          <path d="M-70 -60 Q0 -48 70 -60" stroke={robeD} strokeWidth={2} fill="none" opacity={0.6} />
          <ellipse cx={-56} cy={-50} rx={20} ry={10} fill="url(#rSkin)" /><ellipse cx={56} cy={-50} rx={20} ry={10} fill="url(#rSkin)" />
        </g>
      ) : (
        <g>
          <path d="M-56 -232 L56 -232 Q66 -110 62 0 L-62 0 Q-66 -110 -56 -232Z" fill={robe} />
          {[-30, -6, 18].map((xx) => <path key={xx} d={`M${xx} -222 Q${xx + 3} -110 ${xx - 2} -4`} stroke={robeD} strokeWidth={2} fill="none" opacity={0.5} />)}
        </g>
      )}
      <g transform={`translate(0,${(sit ? 0 : -212) + br})`}>
        <path d="M-58 -412 Q-68 -320 -52 -236 L52 -236 Q68 -320 58 -412 Q0 -428 -58 -412Z" transform="translate(0,212)" fill="url(#rSkin)" stroke={R.line} strokeWidth={0.8} />
        <g transform="translate(0,212)">
          <path d="M-40 -370 Q-20 -354 -4 -366 M40 -370 Q20 -354 4 -366" stroke={R.skinD} strokeWidth={1.8} fill="none" opacity={0.6} />
          <path d="M-44 -404 L44 -244" stroke="#F4EFE4" strokeWidth={2.2} />
          {Array.from({ length: 19 }, (_, i) => { const tt = i / 18; return <circle key={i} cx={-34 + tt * 68} cy={-410 + Math.sin(tt * Math.PI) * 60} r={3} fill="#6E3A1E" />; })}
          <path d="M-52 -250 Q0 -238 52 -250 L52 -236 L-52 -236Z" fill={robe} />
          {sit && pothi && <g transform="translate(0,-236)"><Pothi /></g>}
          <RArm x={-56} y={-398} a1={sit && pothi ? -2 : 6} a2={sit && pothi ? -12 : -4} />
          {bless > 0
            ? <RArm x={56} y={-398} a1={-6 - bless * 54} a2={-bless * 96} bendLimit={100} />
            : <RArm x={56} y={-398} a1={sit && pothi ? 2 : -6} a2={sit && pothi ? 12 : 4} />}
          <g transform="translate(0,-482) scale(1.22)"><Talk value={talk}><RishiHead blink={blink} look={look} angry={angry} laugh={laugh} /></Talk></g>
        </g>
      </g>
    </g>
  );
};
```

<!-- FILE: src/scenes.royal-sample.tsx -->
```tsx
import React from 'react';
import { interpolate } from 'remotion';
import { Stage } from './chrome';
import { clamp } from './theme';
import { useT, sp, blinkAt } from './kit';
import { Defs } from './deva';
import { RDefs, RoyalKing, BgRoyalNight, RSword } from './royal';

type SP = { t0: number; dur: number };

const S1: React.FC<SP> = ({ t0, dur }) => {
  const { f } = useT(t0);
  const k = Math.min(1, sp(f - 4));
  return (
    <Stage dur={dur} push={0.05}>
      <Defs /><RDefs />
      <BgRoyalNight f={f} />
      <RoyalKing x={380 + (1 - k) * 200} y={900} s={0.95} f={f} blink={blinkAt(f + 30)} beard dhoti="purple" sash="#D8A83A" look={-0.6} />
    </Stage>
  );
};

const S2: React.FC<SP> = ({ t0, dur }) => {
  const { f } = useT(t0);
  const up = interpolate(f, [8, 30], [0, 1], clamp);
  return (
    <Stage dur={dur} push={0.07} origin="50% 40%">
      <Defs /><RDefs />
      <BgRoyalNight f={f} fire />
      <RoyalKing x={270} y={1000} s={1.05} f={f} blink={blinkAt(f)} angry heads={10}
        armL={[7 + 143 * up, -4 + 14 * up]} itemL={<g transform="rotate(180)"><RSword /></g>} />
    </Stage>
  );
};

export const SCENES: { s: number; e: number; C: React.FC<SP> }[] = [
  { s: 0, e: 6.0, C: S1 },
  { s: 6.0, e: 12.0, C: S2 },
];
```

<!-- FILE: src/scenes.action-demo.tsx -->
```tsx
// ACTION DEMO (12 s): storm + lightning + thunder, Ravan laughing, Rishi speaking (lip-sync),
// king striking with a gada (swish + impact + shake + flash), Ram shooting an arrow.
import React from 'react';
import { interpolate } from 'remotion';
import { Stage } from './chrome';
import { clamp } from './theme';
import { useT, sp, blinkAt, mouth } from './kit';
import { Defs, Gada } from './deva';
import { Figure, RAM, Bow, Arrow } from './deva2';
import { BgRoyalNight, RoyalKing, RoyalRishi, Lightning, StormClouds, shake, Sparkle } from './royal';

type SP = { t0: number; dur: number };
const laughPulse = (t: number, start: number, n = 6, gap = 0.2) => { const k = (t - start) / gap; return k < 0 || k > n ? 0 : Math.max(0, Math.sin(Math.PI * (k % 1))) * 0.9; };

const S1: React.FC<SP> = ({ t0, dur }) => {
  const { f, t } = useT(t0);
  return (
    <Stage dur={dur} push={0.06} origin="50% 40%">
      <Defs />
      <BgRoyalNight f={f} fire />
      <StormClouds f={f} />
      <Lightning f={f} at={[8, 52]} x={410} />
      <g transform={shake(f, [8, 52], 5)}>
        <RoyalKing x={270} y={1000} s={1.05} f={f} heads={10} angry talk={laughPulse(t, 1.0)} blink={blinkAt(f)} />
      </g>
    </Stage>
  );
};

const S2: React.FC<SP> = ({ t0, dur }) => {
  const { f, t } = useT(t0);
  return (
    <Stage dur={dur} push={0.08} origin="50% 45%">
      <Defs />
      <BgRoyalNight f={f + 90} />
      <RoyalRishi x={270} y={820} s={1.3} f={f} blink={blinkAt(f + 10)} talk={mouth('rishi', t)} look={Math.sin(f / 30) * 0.6} />
    </Stage>
  );
};

const S3: React.FC<SP> = ({ t0, dur }) => {
  const { f } = useT(t0);
  // raise (0.2-0.9 s) then fast straight strike at 1.4 s
  const raise = interpolate(f, [6, 26], [0, 1], clamp);
  const strike = interpolate(f, [36, 42], [0, 1], clamp);
  const a1 = -7 - 150 * raise + 120 * strike;
  const hit = 42;
  return (
    <Stage dur={dur} push={0.05}>
      <Defs />
      <BgRoyalNight f={f + 200} />
      <g transform={shake(f, [hit], 9)}>
        <RoyalKing x={270} y={900} s={0.95} f={f} beard dhoti="purple" sash="#D8A83A" angry={strike > 0}
          armR={[a1, 8]} itemR={<g transform="rotate(180) scale(1.7)"><Gada /></g>} />
        {f >= hit && f < hit + 14 && <Sparkle x={150} y={700} r={60 * (1 - (f - hit) / 14) + 10} />}
      </g>
      {f >= hit && f < hit + 5 && <rect width={540} height={960} fill="#FFF3C8" opacity={0.45 * (1 - (f - hit) / 5)} />}
    </Stage>
  );
};

const S4: React.FC<SP> = ({ t0, dur }) => {
  const { f } = useT(t0);
  const draw = interpolate(f, [4, 14], [0, 1], clamp);
  const fly = f >= 16 ? (f - 16) * 34 : -1;
  const look = { ...RAM, arms: [
    { x: -50, a1: 30 + 58 * draw, a2: -4, front: true, item: <Bow /> },
    { x: 50, a1: -20 + 40 * draw, a2: 10, front: true, item: fly < 0 ? <Arrow /> : undefined },
  ] };
  return (
    <Stage dur={dur} push={0.04}>
      <Defs />
      <BgRoyalNight f={f + 300} />
      <Figure x={330} y={830} s={0.95} f={f} look={look as any} />
      {fly >= 0 && fly < 520 && <g transform={`translate(${170 - fly},${430}) rotate(-90)`}><Arrow /></g>}
      {fly >= 0 && fly < 520 && <path d={`M${170 - fly + 60} 430 L${170 - fly + 200} 430`} stroke="#FFE9B0" strokeWidth={2} opacity={0.5} />}
    </Stage>
  );
};

export const SCENES: { s: number; e: number; C: React.FC<SP> }[] = [
  { s: 0, e: 3, C: S1 }, { s: 3, e: 6, C: S2 }, { s: 6, e: 9, C: S3 }, { s: 9, e: 12, C: S4 },
];
```

<!-- FILE: src/scenes.character-sheet.tsx -->
```tsx
// CHARACTER SHEET: one character per 1 s scene. To make a sheet: copy this file to scenes.tsx, set TOTAL = 18 and
// CAPS/TITLES/SFX = [] in data.ts, render one still per scene at frame i*30+12 and tile them with PIL.
import React from 'react';
import { Stage } from './chrome';
import { useT, blinkAt } from './kit';
import { Defs, Vishnu, Shiv } from './deva';
import { Figure, KRISHNA, RAM, GANESH, HANUMAN, PARVATI, DURGA, LAKSHMI, SARASWATI, BRAHMA, ASUR } from './deva2';
import { BgRoyalNight, RoyalKing, RoyalRishi, RSword, Lightning, StormClouds } from './royal';
import { AnantShayan } from './anant';
import { BgVaikunth } from './bgs';

type SP = { t0: number; dur: number };
const Label: React.FC<{ t: string; sub?: string }> = ({ t, sub }) => (
  <g>
    <rect x={120} y={848} width={300} height={sub ? 84 : 62} rx={14} fill="#140610" opacity={0.85} stroke="#C99A3A" strokeWidth={1.5} />
    <text x={270} y={890} textAnchor="middle" fontFamily="Rozha" fontSize={34} fill="#F5C451">{t}</text>
    {sub && <text x={270} y={918} textAnchor="middle" fontFamily="HindD" fontWeight={600} fontSize={16} fill="#E8D9C0">{sub}</text>}
  </g>
);
const mk = (label: string, sub: string, body: (f: number) => React.ReactNode, storm = false): React.FC<SP> => ({ t0, dur }) => {
  const { f } = useT(t0);
  const F = f + 20;
  return (
    <Stage dur={dur} push={0}>
      <Defs />
      <BgRoyalNight f={F} />
      {storm && <><StormClouds f={F} /><Lightning f={F} at={[F - 2]} x={460} flash={0.2} /></>}
      {body(F)}
      <Label t={label} sub={sub} />
    </Stage>
  );
};
const fig = (look: (f: number) => any, s = 0.95, talk = 0) => (f: number) => <Figure x={270} y={820} s={s} f={f} look={look(f)} talk={talk} />;

const LIST: React.FC<SP>[] = [
  mk('विष्णु', '4 हाथ · शंख चक्र गदा पद्म', (f) => <Vishnu x={270} y={830} s={0.9} f={f} armsUp={0.7} talk={0.7} />),
  mk('अनंतशयन', 'शेषनाग पर विष्णु · लक्ष्मी', (f) => <><BgVaikunth f={f} /><AnantShayan x={262} y={790} s={0.92} f={f} /></>),
  mk('शिव', '2 हाथ · त्रिशूल डमरू · ध्यान', (f) => <Shiv x={270} y={810} s={0.95} f={f} sit calm />),
  mk('शिव', 'खड़े · आशीर्वाद · बोलते हुए', (f) => <Shiv x={270} y={830} s={0.92} f={f} bless={1} talk={0.6} />),
  mk('ब्रह्मा', '3 मुख दिखते · पोथी कमंडल', fig(() => BRAHMA)),
  mk('कृष्ण', 'मोरपंख · बाँसुरी', fig(KRISHNA)),
  mk('राम', 'धनुष बाण · तरकश', fig(() => RAM, 0.95, 0.5)),
  mk('योद्धा राम', 'सोने का कवच', fig(() => ({ ...RAM, chest: 'kavach' }))),
  mk('हनुमान', 'गदा · पूँछ', fig(HANUMAN)),
  mk('गणेश', '4 हाथ · मोदक · मूषक', fig(GANESH)),
  mk('पार्वती', 'कमल · आशीर्वाद', fig(() => PARVATI)),
  mk('दुर्गा', '8 हाथ · अस्त्र-शस्त्र', fig(() => DURGA)),
  mk('लक्ष्मी', '4 हाथ · कमल · स्वर्ण मुद्रा', fig(LAKSHMI)),
  mk('सरस्वती', 'वीणा · पुस्तक · माला', fig(() => SARASWATI)),
  mk('ऋषि', 'बैठे · ताड़पत्र पोथी', (f) => <RoyalRishi x={270} y={800} s={1.25} f={f} blink={blinkAt(f)} talk={0.6} />),
  mk('ऋषि', 'खड़े · आशीर्वाद · हँसते', (f) => <RoyalRishi x={270} y={830} s={1.0} f={f} sit={false} bless={1} laugh />),
  mk('रावण', 'दशानन · तलवार', (f) => <RoyalKing x={270} y={1010} s={1.05} f={f} heads={10} angry armL={[150, 10]} itemL={<g transform="rotate(180)"><RSword /></g>} />, true),
  mk('राजा', 'मुकुट · रत्न · बोलते हुए', (f) => <RoyalKing x={270} y={900} s={0.95} f={f} beard dhoti="purple" sash="#D8A83A" talk={0.8} />),
  mk('असुर', 'सींग · अग्नि केश · हँसी', fig(ASUR)),
];
export const SCENES = LIST.map((C, i) => ({ s: i, e: i + 1, C }));
```

<!-- FILE: src/bgs.tsx -->
```tsx
// Situation backgrounds (540x960 design space, ground/feet zone y ~700-900). Every background moves a little.
// Pick by the SRT words of the scene: place + time of day + mood. See SKILL.md "Backgrounds by situation".
import React from 'react';

export type Time = 'day' | 'sunset' | 'night';
const rnd = (i: number, k = 1) => { const v = Math.sin(i * 91.7 + k * 37.3) * 43758.5453; return v - Math.floor(v); };
const SKY: Record<Time, [string, string, string]> = {
  day: ['#3E7BC8', '#8EC0EA', '#F3E2B8'],
  sunset: ['#3A1A4A', '#C2482E', '#F6B04A'],
  night: ['#0A0C24', '#1E2452', '#3A2E5A'],
};
let uid = 0;
/** vertical 3-stop sky; ids are unique per instance */
const Sky: React.FC<{ c: [string, string, string]; h?: number }> = ({ c, h = 960 }) => {
  const id = `sky${++uid % 100000}`;
  return (
    <g>
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c[0]} /><stop offset="0.55" stopColor={c[1]} /><stop offset="1" stopColor={c[2]} /></linearGradient></defs>
      <rect width={540} height={h} fill={`url(#${id})`} />
    </g>
  );
};
const StarsL: React.FC<{ f: number; n?: number; maxY?: number; op?: number }> = ({ f, n = 50, maxY = 420, op = 1 }) => (
  <g opacity={op}>{Array.from({ length: n }, (_, i) => <circle key={i} cx={rnd(i, 1) * 540} cy={rnd(i, 2) * maxY} r={0.6 + rnd(i, 3) * 1.2} fill="#fff" opacity={0.3 + 0.6 * Math.abs(Math.sin(f / 28 + i))} />)}</g>
);
const Orb: React.FC<{ x: number; y: number; r: number; c: string; glow?: string }> = ({ x, y, r, c, glow = c }) => (
  <g transform={`translate(${x},${y})`}><circle r={r * 2.6} fill={glow} opacity={0.08} /><circle r={r * 1.7} fill={glow} opacity={0.12} /><circle r={r} fill={c} /></g>
);
const sunMoon = (time: Time, x = 400, y = 200) => time === 'night' ? <Orb x={x} y={y} r={34} c="#F6E6C8" glow="#FFE8C0" /> : time === 'sunset' ? <Orb x={x} y={y + 230} r={48} c="#FFD27A" glow="#FFB050" /> : <Orb x={x} y={y - 40} r={36} c="#FFF6D0" glow="#FFF0B0" />;
const Cloud: React.FC<{ x: number; y: number; s?: number; c?: string; op?: number }> = ({ x, y, s = 1, c = '#fff', op = 0.9 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`} opacity={op}><ellipse rx={70} ry={22} fill={c} /><ellipse cx={-30} cy={-14} rx={36} ry={22} fill={c} /><ellipse cx={22} cy={-20} rx={42} ry={26} fill={c} /></g>
);
const Embers: React.FC<{ f: number; n?: number; c?: string }> = ({ f, n = 24, c = '#FFB060' }) => (
  <g>{Array.from({ length: n }, (_, i) => { const y = 960 - ((f * (0.6 + rnd(i, 4)) + rnd(i, 5) * 960) % 960); return <circle key={i} cx={rnd(i, 6) * 540 + Math.sin(f / 25 + i) * 10} cy={y} r={1.5 + rnd(i, 7) * 2.5} fill={c} opacity={0.6} />; })}</g>
);
const Tree: React.FC<{ x: number; y: number; s?: number; c?: string; c2?: string }> = ({ x, y, s = 1, c = '#1F4A2C', c2 = '#2E6A3A' }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={-6} y={-70} width={12} height={70} fill="#4A2E1C" />
    <ellipse cy={-100} rx={48} ry={42} fill={c} /><ellipse cx={-26} cy={-78} rx={32} ry={26} fill={c} /><ellipse cx={26} cy={-80} rx={34} ry={28} fill={c} />
    <ellipse cx={-10} cy={-116} rx={26} ry={18} fill={c2} opacity={0.7} />
  </g>
);
const Waves: React.FC<{ f: number; y: number; c: string; hi?: string; rows?: number }> = ({ f, y, c, hi = '#ffffff', rows = 7 }) => (
  <g>
    <rect y={y} width={540} height={960 - y} fill={c} />
    {Array.from({ length: rows }, (_, r) => {
      const yy = y + 14 + r * r * 9, amp = 2 + r, len = 40 + r * 14, off = (f * (0.6 + r * 0.2)) % len;
      return <path key={r} d={Array.from({ length: Math.ceil(600 / len) + 1 }, (_, i) => `M${i * len - off - 30} ${yy} q${len / 4} ${-amp} ${len / 2} 0`).join(' ')} stroke={hi} strokeWidth={1 + r * 0.3} opacity={0.18 + r * 0.03} fill="none" />;
    })}
  </g>
);

/* 1. Swarg / Indralok / Devlok: golden spires floating on clouds, violet sky, light rays */
export const BgSwarg: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <Sky c={['#2A1450', '#5A3A8C', '#C7A6D8']} />
    <StarsL f={f} n={30} maxY={200} />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M270 120 L${-200 + i * 85} 960 L${-170 + i * 85} 960Z`} fill="#FFE9A8" opacity={0.035} />)}
    <g transform="translate(0,190)">
    {[40, 85, 125, 170, 215, 270, 325, 370, 415, 460, 505].map((x, i) => { const h = 70 + ((i * 37) % 5) * 22 + (i === 5 ? 70 : 0); return (
      <g key={i} transform={`translate(${x},${330 + Math.sin(f / 40 + i) * 2})`}>
        <rect x={-13} y={-h} width={26} height={h} fill="url(#rGold)" stroke="#9A6414" strokeWidth={0.8} />
        <path d={`M-13 ${-h} Q0 ${-h - 28} 13 ${-h}Z`} fill="url(#rGold)" />
        <path d={`M0 ${-h - 26} L0 ${-h - 46}`} stroke="#FFE7A0" strokeWidth={1.5} />
        {[0.3, 0.55, 0.8].map((k) => <circle key={k} cy={-h * k} r={2} fill="#FFF6D0" opacity={0.8} />)}
      </g>); })}
    <rect y={325} width={540} height={40} fill="#EDE6F4" />
    {Array.from({ length: 9 }, (_, i) => <Cloud key={i} x={((i * 80 + f * 0.25) % 700) - 80} y={350 + (i % 2) * 14} s={0.9} c="#F4EEF8" op={1} />)}
    </g>
    <rect y={610} width={540} height={350} fill="#6A4C96" opacity={0.45} />
    {Array.from({ length: 7 }, (_, i) => <Cloud key={i} x={((i * 110 - f * 0.4) % 760 + 760) % 760 - 110} y={760 + (i % 3) * 40} s={1.6} c="#E8DDF2" op={0.95} />)}
    <Embers f={f} n={18} c="#FFE7A0" />
  </g>
);

/* 2. Vaikunth / Ksheer Sagar: milky ocean, pastel-gold sky, lotus pads, divine glow */
export const BgVaikunth: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <Sky c={['#1E2E6E', '#6C86C8', '#F4E2B0']} />
    <StarsL f={f} n={25} maxY={220} op={0.6} />
    <Orb x={270} y={420} r={80} c="#FFF1C8" glow="#FFE6A0" />
    {Array.from({ length: 4 }, (_, i) => <Cloud key={i} x={((i * 160 + f * 0.2) % 700) - 80} y={180 + i * 40} s={1.2} c="#F2ECFA" op={0.5} />)}
    <Waves f={f} y={560} c="#E9EEF6" hi="#9FB4D8" rows={8} />
    {[[90, 700], [420, 660], [200, 860], [470, 900]].map(([x, y], i) => (
      <g key={i} transform={`translate(${x},${y + Math.sin(f / 20 + i) * 3})`}>
        <ellipse rx={34} ry={9} fill="#3E8E5A" /><path d="M0 -4 Q-10 -22 0 -30 Q10 -22 0 -4Z M-4 -4 Q-20 -16 -16 -26 Q-4 -20 -4 -4Z M4 -4 Q20 -16 16 -26 Q4 -20 4 -4Z" fill="#F29BB8" />
      </g>
    ))}
  </g>
);

/* 3. Ashram: forest hermitage, thatched hut, small yagya kund, river; day / sunset / night */
export const BgAshram: React.FC<{ f: number; time?: Time }> = ({ f, time = 'day' }) => (
  <g>
    <Sky c={SKY[time]} />
    {time === 'night' && <StarsL f={f} />}
    {sunMoon(time)}
    {Array.from({ length: 3 }, (_, i) => <Cloud key={i} x={((i * 220 + f * 0.3) % 760) - 110} y={150 + i * 50} s={1.1} op={time === 'night' ? 0.15 : 0.6} />)}
    <path d="M0 560 Q140 470 280 540 Q420 470 540 540 L540 960 L0 960Z" fill={time === 'night' ? '#1A2A24' : '#3E6E42'} />
    {[20, 90, 470, 520].map((x, i) => <Tree key={i} x={x} y={600 + (i % 2) * 20} s={1.2} c={time === 'night' ? '#122A1E' : '#245A30'} />)}
    <path d="M0 650 L540 650 L540 960 L0 960Z" fill={time === 'night' ? '#24321E' : '#6E8E3E'} />
    <path d="M0 760 Q270 730 540 780 L540 830 Q270 790 0 820Z" fill={time === 'night' ? '#20385A' : '#6EA6D0'} />
    <path d={`M0 790 Q270 ${770 + Math.sin(f / 10) * 3} 540 800`} stroke="#fff" opacity={0.3} strokeWidth={1.5} fill="none" />
    <g transform="translate(420,650)">
      <rect x={-50} y={-50} width={100} height={50} fill="#A0703A" /><path d="M-66 -46 L0 -100 L66 -46Z" fill="#C9A45A" stroke="#8A6A30" strokeWidth={2} />
      {[-40, -20, 0, 20, 40].map((x) => <path key={x} d={`M${x * 1.4} -48 L${x * 0.2} -96`} stroke="#8A6A30" strokeWidth={1} />)}
      <rect x={-14} y={-34} width={28} height={34} fill="#3A2414" />
    </g>
    <g transform="translate(130,690)">
      <path d="M-26 0 L26 0 L20 -14 L-20 -14Z" fill="#8A4A24" />
      {[0, 1, 2].map((i) => <path key={i} d={`M${-10 + i * 10} -14 Q${-6 + i * 10 + Math.sin(f / 4 + i) * 3} -34 ${-2 + i * 8} ${-46 - Math.sin(f / 5 + i) * 6}`} stroke={i === 1 ? '#FFD25A' : '#F26A1E'} strokeWidth={6} strokeLinecap="round" fill="none" />)}
    </g>
    {time !== 'night' && Array.from({ length: 3 }, (_, i) => { const bx = ((f * 1.2 + i * 120) % 700) - 80; return <path key={i} d={`M${bx} ${220 + i * 18} q6 -6 12 0 q6 -6 12 0`} stroke="#2A2A2A" strokeWidth={1.5} fill="none" />; })}
  </g>
);

/* 4. Yuddh-bhoomi (Kurukshetra / battle): smoky red sky, banners, spear silhouettes, flying arrows, dust */
export const BgYuddh: React.FC<{ f: number; time?: Time; army?: boolean }> = ({ f, time = 'sunset', army = true }) => {
  const night = time === 'night', day = time === 'day';
  const sil = night ? '#0E1226' : day ? '#3A2A1A' : '#200A06';
  return (
  <g>
    <Sky c={night ? ['#060A1E', '#141E44', '#2A2A4A'] : day ? ['#6A9AD0', '#B8D0E0', '#E8D8B0'] : ['#2A0A0A', '#8A2A14', '#E07A2A']} />
    {night && <StarsL f={f} n={70} maxY={520} />}
    {night ? <Orb x={420} y={170} r={30} c="#F6E6C8" /> : !day && <Orb x={140} y={330} r={46} c="#FFB060" glow="#FF8030" />}
    {!day && Array.from({ length: 5 }, (_, i) => <Cloud key={i} x={((i * 150 + f * 0.6) % 760) - 110} y={200 + i * 40} s={1.6} c={night ? '#10142E' : '#3A1410'} op={0.55} />)}
    <path d="M0 600 L540 600 L540 960 L0 960Z" fill={night ? '#1E1A24' : day ? '#C8A470' : '#5A2A16'} />
    {Array.from({ length: 6 }, (_, i) => <ellipse key={i} cx={(i * 110 + 40) % 540} cy={700 + (i % 3) * 70} rx={90} ry={14} fill="#000" opacity={0.08} />)}
    {army && Array.from({ length: 26 }, (_, i) => { const x = i * 22 - 10 + (i % 2) * 6; return (
      <g key={i} transform={`translate(${x},${600 + (i % 3) * 6})`} opacity={0.85}>
        <rect x={-5} y={-34} width={10} height={34} fill={sil} /><circle cy={-40} r={6} fill={sil} />
        <path d={`M4 -30 L${8 + (i % 2) * 2} -78`} stroke={sil} strokeWidth={1.5} />
      </g>); })}
    {army && [60, 220, 380, 500].map((x, i) => (
      <g key={i} transform={`translate(${x},590)`}><path d="M0 0 L0 -110" stroke={sil} strokeWidth={2.5} />
        <path d={`M0 -110 Q${20 + Math.sin(f / 6 + i) * 6} -104 40 ${-96 + Math.sin(f / 5 + i) * 4} L0 -84Z`} fill={i % 2 ? '#E0A020' : '#C02020'} /></g>
    ))}
    {!night && <rect y={600} width={540} height={360} fill="#C0602A" opacity={day ? 0.04 : 0.12 + 0.05 * Math.sin(f / 20)} />}
    {!day && <Embers f={f} n={night ? 10 : 20} c="#FFB060" />}
  </g>
  );
};

/* 5. Rajmahal / Raj-sabha (Ayodhya, Hastinapur court): pillars, arches, throne, lamps, carpet */
export const BgPalace: React.FC<{ f: number; throne?: boolean }> = ({ f, throne = true }) => (
  <g>
    <Sky c={['#2A0C10', '#5A1C1C', '#7A2E1E']} />
    {[60, 200, 340, 480].map((x, i) => <path key={i} d={`M${x - 55} 560 L${x - 55} 230 Q${x} 140 ${x + 55} 230 L${x + 55} 560Z`} fill="#3A1212" stroke="url(#rGold)" strokeWidth={3} />)}
    {[0, 130, 270, 410, 540].map((x, i) => (
      <g key={i}><rect x={x - 16} y={150} width={32} height={560} fill="#E8D2A8" /><rect x={x - 16} y={150} width={8} height={560} fill="#fff" opacity={0.3} />
        <rect x={x - 22} y={140} width={44} height={16} fill="url(#rGold)" /><rect x={x - 22} y={700} width={44} height={16} fill="url(#rGold)" /></g>
    ))}
    {[130, 410].map((x, i) => (
      <g key={i} transform={`translate(${x + 70},${200 + Math.sin(f / 30 + i) * 3})`}><path d="M0 -60 L0 0" stroke="#C99A3A" strokeWidth={1.5} />
        <path d="M-12 0 L12 0 L6 14 L-6 14Z" fill="url(#rGold)" /><ellipse cy={-4} rx={4} ry={8 + Math.sin(f / 3) * 1.5} fill="#FFD25A" /><circle r={30} fill="#FFC060" opacity={0.08} /></g>
    ))}
    <path d="M0 0 Q90 60 60 300 L0 300Z M540 0 Q450 60 480 300 L540 300Z" fill="#8A1A2A" />
    <rect y={700} width={540} height={260} fill="#4A1616" />
    <path d="M200 700 L340 700 L420 960 L120 960Z" fill="#A81E2E" /><path d="M210 700 L330 700 L404 960 L136 960Z" fill="none" stroke="url(#rGold)" strokeWidth={2} />
    {throne && <g transform="translate(270,690)"><path d="M-60 0 L-60 -140 Q0 -190 60 -140 L60 0Z" fill="url(#rGold)" stroke="#9A6414" strokeWidth={2} /><rect x={-46} y={-60} width={92} height={40} fill="#A81E2E" /><circle cy={-140} r={10} fill="url(#rRuby)" /></g>}
  </g>
);

/* 6. Lanka: golden fortress city on a hill by the sea, red night sky */
export const BgLanka: React.FC<{ f: number; burning?: boolean }> = ({ f, burning = false }) => (
  <g>
    <Sky c={burning ? ['#2A0606', '#A0301A', '#F08A2A'] : ['#14060E', '#3A0E22', '#6A1A30']} />
    <StarsL f={f} n={30} maxY={260} op={burning ? 0.2 : 0.8} />
    <Orb x={420} y={150} r={30} c={burning ? '#FFC080' : '#F6C9A0'} />
    <path d="M0 560 Q120 360 270 380 Q420 360 540 560Z" fill="#2A0E14" />
    {[150, 190, 230, 270, 310, 350, 390].map((x, i) => { const h = 60 + (i === 3 ? 90 : (i % 3) * 25); const base = 420 + Math.abs(i - 3) * 22; return (
      <g key={i} transform={`translate(${x},${base})`}><rect x={-15} y={-h} width={30} height={h} fill="url(#rGold)" /><path d={`M-15 ${-h} Q0 ${-h - 34} 15 ${-h}Z`} fill="url(#rGold)" />
        {[0.3, 0.6].map((k) => <rect key={k} x={-4} y={-h * k - 6} width={8} height={10} fill="#FFE7A0" opacity={0.8} />)}</g>); })}
    <Waves f={f} y={560} c={burning ? '#4A1410' : '#1A0E2A'} hi={burning ? '#FF9A50' : '#C06080'} />
    {burning && Array.from({ length: 7 }, (_, i) => <path key={i} d={`M${130 + i * 45} 470 Q${140 + i * 45 + Math.sin(f / 4 + i) * 8} ${400 - (i % 3) * 30} ${150 + i * 45} ${370 - (i % 3) * 30 - Math.sin(f / 5 + i) * 10} Q${160 + i * 45} 420 ${170 + i * 45} 470Z`} fill={i % 2 ? '#FF6A1E' : '#FFB030'} opacity={0.85} />)}
    <Embers f={f} n={burning ? 40 : 14} />
  </g>
);

/* 7. Samudra / ocean: sun or moon on the horizon with its reflection, moving waves */
export const BgOcean: React.FC<{ f: number; time?: Time }> = ({ f, time = 'sunset' }) => {
  const sea = time === 'day' ? '#2E6EA6' : time === 'sunset' ? '#2A2650' : '#0E1636';
  const orbC = time === 'night' ? '#F6E6C8' : '#FFD27A';
  return (
    <g>
      <Sky c={time === 'sunset' ? ['#1A1E4A', '#5A4A8A', '#F0A070'] : SKY[time]} h={560} />
      {time === 'night' && <StarsL f={f} maxY={500} />}
      <Orb x={270} y={time === 'day' ? 200 : 520} r={56} c={orbC} />
      <rect y={556} width={540} height={10} fill={orbC} opacity={0.6} />
      <Waves f={f} y={560} c={sea} hi={orbC} rows={8} />
      {Array.from({ length: 12 }, (_, i) => <rect key={i} x={270 - 50 + Math.sin(f / 8 + i) * 12 - i * 1.5} y={570 + i * 22} width={100 + i * 3} height={3} fill={orbC} opacity={0.5 - i * 0.03} />)}
    </g>
  );
};

/* 8. Brahmand / cosmos: deep space, nebula, galaxy swirl, planets (creation, time, cosmic form) */
export const BgCosmos: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <Sky c={['#05040E', '#120A2A', '#1A0A24']} />
    <StarsL f={f} n={120} maxY={960} />
    {[[150, 300, 180, '#5A2A9A'], [400, 620, 220, '#2A4A9A'], [300, 450, 140, '#9A2A6A']].map(([x, y, r, c], i) => <circle key={i} cx={x as number} cy={y as number} r={r as number} fill={c as string} opacity={0.18} />)}
    <g transform={`translate(270,460) rotate(${f * 0.3})`} opacity={0.5}>
      {Array.from({ length: 4 }, (_, a) => <path key={a} transform={`rotate(${a * 90})`} d="M0 0 Q60 -20 90 30 Q100 80 50 110" stroke="#C8B4FF" strokeWidth={6} fill="none" opacity={0.4} strokeLinecap="round" />)}
      <circle r={20} fill="#FFF0D0" opacity={0.8} />
    </g>
    <Orb x={90} y={760} r={34} c="#C86A3A" /><Orb x={460} y={190} r={20} c="#7AA6E0" />
    <g transform="translate(460,190)"><ellipse rx={36} ry={7} fill="none" stroke="#C8D8F0" strokeWidth={2} opacity={0.7} /></g>
  </g>
);

/* 9. Van / forest (vanvas, hunting, wandering): layered trees, light shafts; fireflies at night */
export const BgForest: React.FC<{ f: number; time?: Time }> = ({ f, time = 'day' }) => {
  const dark = time === 'night';
  return (
    <g>
      <Sky c={dark ? ['#06100C', '#0E2018', '#16301E'] : time === 'sunset' ? ['#3A2A1A', '#A0602A', '#E0A050'] : ['#6AA0C0', '#A8D0B0', '#D8E8B0']} />
      {!dark && Array.from({ length: 5 }, (_, i) => <path key={i} d={`M${120 + i * 70} 0 L${60 + i * 90} 960 L${100 + i * 90} 960 L${150 + i * 70} 0Z`} fill="#FFF6C8" opacity={0.06 + 0.02 * Math.sin(f / 30 + i)} />)}
      {[0, 1, 2].map((layer) => Array.from({ length: 7 }, (_, i) => <Tree key={`${layer}-${i}`} x={i * 90 - 20 + layer * 40} y={540 + layer * 90} s={1.1 + layer * 0.35} c={dark ? ['#0A1C12', '#0E2618', '#12301C'][layer] : ['#3E7A4A', '#2E6A3A', '#1E5A2C'][layer]} />))}
      <path d="M0 760 L540 760 L540 960 L0 960Z" fill={dark ? '#0E1E12' : '#4A6E2A'} />
      <path d="M220 960 Q260 860 270 760 L290 760 Q300 860 360 960Z" fill={dark ? '#2A2A1A' : '#B89A5A'} opacity={0.7} />
      {dark && Array.from({ length: 22 }, (_, i) => <circle key={i} cx={rnd(i, 8) * 540 + Math.sin(f / 18 + i) * 14} cy={420 + rnd(i, 9) * 420 + Math.cos(f / 22 + i) * 10} r={2} fill="#D8FF7A" opacity={0.4 + 0.5 * Math.abs(Math.sin(f / 9 + i))} />)}
    </g>
  );
};

/* 10. Mandir / temple interior: shikhara arch, diyas, hanging bells, warm glow */
export const BgTemple: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <Sky c={['#1A0806', '#4A1A0A', '#7A3414']} />
    <path d="M90 960 L90 300 Q270 60 450 300 L450 960Z" fill="#2A0E06" stroke="url(#rGold)" strokeWidth={4} />
    <circle cx={270} cy={420} r={140} fill="#FFB050" opacity={0.08} /><circle cx={270} cy={420} r={90} fill="#FFC870" opacity={0.08} />
    {[150, 390].map((x, i) => (
      <g key={i} transform={`translate(${x},180) rotate(${Math.sin(f / 15 + i) * 6})`}><path d="M0 0 L0 60" stroke="#C99A3A" strokeWidth={1.5} /><path d="M-12 84 Q-12 60 0 60 Q12 60 12 84Z" fill="url(#rGold)" /><circle cy={86} r={3} fill="#9A6414" /></g>
    ))}
    {Array.from({ length: 9 }, (_, i) => { const x = 60 + i * 52; return (
      <g key={i} transform={`translate(${x},760)`}><path d="M-10 0 Q0 8 10 0Z" fill="#C86A2A" /><ellipse cy={-6} rx={3} ry={7 + Math.sin(f / 3 + i) * 1.6} fill="#FFD25A" /><circle cy={-6} r={16} fill="#FFC060" opacity={0.12} /></g>); })}
    <rect y={770} width={540} height={190} fill="#3A1408" />
    <Embers f={f} n={12} c="#FFD070" />
  </g>
);

/* 11. Patal / asur-lok: dark cavern, lava cracks, smoke (asur plotting, curse, underworld) */
export const BgPatal: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <Sky c={['#040806', '#0E1A12', '#1A120A']} />
    <path d="M0 0 L120 0 L90 200 L40 260 L0 230Z M540 0 L420 0 L450 220 L500 280 L540 250Z" fill="#06100A" />
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M${i * 100} 0 L${i * 100 + 20} ${80 + (i % 3) * 30} L${i * 100 + 40} 0Z`} fill="#06100A" />)}
    <ellipse cx={270} cy={560} rx={300} ry={220} fill="#2E6A3A" opacity={0.25} />
    <path d="M0 0 L140 0 L100 240 L50 320 L0 290Z M540 0 L400 0 L440 260 L500 330 L540 300Z" fill="#1E3424" />
    <path d="M0 640 Q270 600 540 650 L540 960 L0 960Z" fill="#241610" />
    <ellipse cx={270} cy={780} rx={260} ry={90} fill="#FF5A1A" opacity={0.1 + 0.04 * Math.sin(f / 8)} />
    {[[60, 700, 200, 760], [300, 720, 480, 800], [140, 840, 360, 900]].map(([a, b, c, d], i) => <path key={i} d={`M${a} ${b} L${(a + c) / 2} ${(b + d) / 2 - 10} L${c} ${d}`} stroke="#FF5A1A" strokeWidth={3 + Math.sin(f / 6 + i)} opacity={0.8} fill="none" />)}
    {Array.from({ length: 6 }, (_, i) => <Cloud key={i} x={((i * 120 + f * 0.4) % 760) - 110} y={560 - (f * 0.3 + i * 40) % 300} s={1.4} c="#2A3A2A" op={0.35} />)}
    <rect width={540} height={960} fill="#3A8A3A" opacity={0.05 + 0.03 * Math.sin(f / 12)} />
    <Embers f={f} n={16} c="#FF7A2A" />
  </g>
);

/* 12. Ganga ghat / river: steps, flowing river, floating diyas, temple silhouettes; sunrise/sunset/night */
export const BgGhat: React.FC<{ f: number; time?: Time }> = ({ f, time = 'sunset' }) => (
  <g>
    <Sky c={time === 'day' ? SKY.day : time === 'night' ? SKY.night : ['#2A1A3A', '#C0603A', '#F6C070']} h={520} />
    {time === 'night' && <StarsL f={f} maxY={400} />}
    {sunMoon(time, 130, 260)}
    {[[60, 360, 70], [150, 330, 90], [420, 340, 80], [490, 370, 60]].map(([x, y, h], i) => (
      <g key={i} fill="#2A1A22"><rect x={x - 22} y={y} width={44} height={160} /><path d={`M${x - 22} ${y} Q${x} ${y - h} ${x + 22} ${y}Z`} /><rect x={x - 1} y={y - h - 16} width={2} height={18} /></g>
    ))}
    <rect y={480} width={540} height={40} fill="#3A2A2A" />
    {Array.from({ length: 4 }, (_, i) => <rect key={i} x={0} y={480 + i * 10} width={540} height={2} fill="#000" opacity={0.25} />)}
    <Waves f={f} y={520} c={time === 'night' ? '#141E3A' : '#4A4A7A'} hi="#FFD8A0" rows={8} />
    {Array.from({ length: 8 }, (_, i) => { const x = ((rnd(i, 3) * 540 + f * (0.4 + rnd(i, 4) * 0.4)) % 600) - 30; const y = 580 + rnd(i, 5) * 320; return (
      <g key={i} transform={`translate(${x},${y + Math.sin(f / 12 + i) * 3})`}><path d="M-10 0 Q0 7 10 0Z" fill="#C86A2A" /><ellipse cy={-5} rx={2.5} ry={6} fill="#FFD25A" /><circle cy={-4} r={14} fill="#FFC060" opacity={0.15} /></g>); })}
  </g>
);

/* 13. Gaon / Gokul / Vrindavan: green fields, hills, huts, kadamba tree, cows grazing */
export const BgVillage: React.FC<{ f: number; time?: Time }> = ({ f, time = 'day' }) => (
  <g>
    <Sky c={SKY[time]} />
    {time === 'night' && <StarsL f={f} />}
    {sunMoon(time)}
    {Array.from({ length: 3 }, (_, i) => <Cloud key={i} x={((i * 230 + f * 0.3) % 760) - 110} y={140 + i * 50} s={1.2} op={time === 'night' ? 0.12 : 0.75} />)}
    <path d="M0 540 Q140 440 280 520 Q420 440 540 520 L540 960 L0 960Z" fill={time === 'night' ? '#1A2A1E' : '#5E9A4A'} />
    <path d="M0 620 Q270 580 540 630 L540 960 L0 960Z" fill={time === 'night' ? '#22341E' : '#7EB84E'} />
    {[80, 470].map((x, i) => (
      <g key={i} transform={`translate(${x},600)`}><rect x={-34} y={-36} width={68} height={36} fill="#C89A5A" /><path d="M-44 -32 Q0 -80 44 -32Z" fill="#A87A3A" /><rect x={-9} y={-24} width={18} height={24} fill="#5A3A1E" /></g>
    ))}
    <Tree x={360} y={660} s={1.6} c={time === 'night' ? '#14301C' : '#2E7A3A'} c2="#4E9A4A" />
    {[[180, 690], [250, 720]].map(([x, y], i) => (
      <g key={i} transform={`translate(${x},${y}) scale(${i ? -1 : 1},1)`}><ellipse rx={22} ry={11} fill="#F4EEE4" /><rect x={-16} y={4} width={4} height={14} fill="#F4EEE4" /><rect x={12} y={4} width={4} height={14} fill="#F4EEE4" />
        <g transform={`translate(22,${-6 + Math.sin(f / 15 + i) * 3})`}><ellipse rx={8} ry={6} fill="#F4EEE4" /><path d="M-2 -6 l-3 -5 M4 -6 l3 -5" stroke="#8A6A4A" strokeWidth={1.5} /></g>
        <circle cx={-6} cy={-2} r={4} fill="#8A6A4A" opacity={0.6} /></g>
    ))}
  </g>
);
```

<!-- FILE: src/animals.tsx -->
```tsx
// ANIMALS: one quadruped rig (horse, lion, bull/Nandi, cow, golden deer, elephant) with idle / walk / gallop cycles,
// plus Rath (chariot with spinning wheel + flag), waving Flag, Naag (cobra / Sheshnag), Garuda (flying bird),
// ArrowVolley (arrow shower) and ArrowClash (two arrows meeting mid-air).
// Origin = ground under the animal's centre, facing RIGHT (flip for left). Design space 540x960.
import React from 'react';
import { Sparkle } from './royal';

export type Gait = 'idle' | 'walk' | 'gallop' | 'sit';
type Pal = { body: string; bodyD: string; light: string; line: string; mane: string; hoof: string };
export const HORSE_PAL: Record<'white' | 'brown' | 'black', Pal> = {
  white: { body: '#F4F0E8', bodyD: '#D8D0C2', light: '#FFFFFF', line: '#B8AE9E', mane: '#F2CF7A', hoof: '#6A5A48' },
  brown: { body: '#9A6238', bodyD: '#6E4224', light: '#B87A4A', line: '#4A2A14', mane: '#2A1A10', hoof: '#2A1A10' },
  black: { body: '#2A2630', bodyD: '#18161E', light: '#4A4652', line: '#0A080E', mane: '#0E0C12', hoof: '#0A080E' },
};

/** a leg: upper (a) then lower (b) segment from hip (0,0), angles in deg (0 = straight down, + = forward/right) */
const Leg: React.FC<{ x: number; y: number; a: number; k: number; up: number; lo: number; w: number; c: string; line: string; hoof: string; elephant?: boolean }> = ({ x, y, a, k, up, lo, w, c, line, hoof, elephant }) => {
  const r1 = (a * Math.PI) / 180, r2 = ((a - k) * Math.PI) / 180;
  const K = [Math.sin(r1) * up, Math.cos(r1) * up];
  const F = [K[0] + Math.sin(r2) * lo, K[1] + Math.cos(r2) * lo];
  return (
    <g transform={`translate(${x},${y})`}>
      <path d={`M0 0 L${K[0]} ${K[1]} L${F[0]} ${F[1]}`} stroke={line} strokeWidth={w + 1.6} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d={`M0 0 L${K[0]} ${K[1]}`} stroke={c} strokeWidth={w} strokeLinecap="round" fill="none" />
      <path d={`M${K[0]} ${K[1]} L${F[0]} ${F[1]}`} stroke={c} strokeWidth={elephant ? w : w * 0.62} strokeLinecap="round" fill="none" />
      {!elephant && <rect x={F[0] - w * 0.42} y={F[1] - 2} width={w * 0.84} height={w * 0.55} rx={2} fill={hoof} transform={`rotate(${-(a - k) * 0.4},${F[0]},${F[1]})`} />}
      {elephant && <path d={`M${F[0] - w / 2} ${F[1]} L${F[0] + w / 2} ${F[1]}`} stroke="#E8E0D0" strokeWidth={4} strokeLinecap="round" />}
    </g>
  );
};

type QuadSpec = {
  len: number; h: number; legUp: number; legLo: number; legW: number; pal: Pal;
  head: (bob: number, f: number) => React.ReactNode; neck?: [number, number]; // head attach point (relative to body centre)
  tail: (swing: number) => React.ReactNode; back?: (f: number) => React.ReactNode; front?: (f: number) => React.ReactNode;
  elephant?: boolean; hump?: boolean; belly?: string;
};
const CYCLE: Record<Gait, { hz: number; ph: [number, number, number, number]; sw: number; kn: number; bob: number }> = {
  idle: { hz: 0.4, ph: [0, 0, 0, 0], sw: 2, kn: 0, bob: 0.6 },
  walk: { hz: 1.1, ph: [0, 0.5, 0.25, 0.75], sw: 20, kn: 26, bob: 1.5 },
  gallop: { hz: 2.3, ph: [0, 0.12, 0.5, 0.62], sw: 40, kn: 60, bob: 5 },
  sit: { hz: 0.3, ph: [0, 0, 0, 0], sw: 0, kn: 0, bob: 0.5 },
};
/** generic 4-legged rig. phase advances with f; gait sets the leg cycle */
const Quad: React.FC<{ x: number; y: number; s?: number; f: number; gait?: Gait; flip?: boolean; spec: QuadSpec }> = ({ x, y, s = 1, f, gait = 'idle', flip, spec: S }) => {
  const C = CYCLE[gait];
  const p = (f / 30) * C.hz * Math.PI * 2;
  const bob = Math.sin(p * 2) * C.bob;
  const sit = gait === 'sit';
  // sitting: body rests low on the ground, legs folded underneath
  const bodyY = sit ? -S.h * 0.5 - S.legW * 0.35 + bob * 0.3 : -(S.legUp + S.legLo) - S.h * 0.3 + bob;
  const drop = bodyY - (-(S.legUp + S.legLo) - S.h * 0.3); // back/front decorations follow the body when it sits
  const hipB = -S.len / 2 + S.legW, hipF = S.len / 2 - S.legW * 1.1;
  const leg = (i: number, hx: number, far: boolean) => {
    const ph = p + C.ph[i] * Math.PI * 2;
    let a = Math.sin(ph) * C.sw, k = Math.max(0, Math.sin(ph + (i < 2 ? 0.9 : -0.9))) * C.kn;
    if (i >= 2) k = -k; // hind legs bend the other way
    if (sit) {
      // front legs: knee on the ground, lower leg tucked forward; hind legs: thigh forward, shin + hoof lying back
      if (i < 2) { a = 20; k = -65; } else { a = 41; k = 125; }
      return <Leg key={i} x={hx} y={bodyY + S.h * 0.25} a={a} k={k} up={S.h * 0.5} lo={S.h * (i < 2 ? 0.55 : 0.46)} w={S.legW} c={far ? S.pal.bodyD : S.pal.body} line={S.pal.line} hoof={S.pal.hoof} elephant={S.elephant} />;
    }
    if (gait === 'gallop' && i < 2) a += 8;
    return <Leg key={i} x={hx} y={bodyY + S.h * 0.25} a={a} k={k} up={S.legUp} lo={S.legLo} w={S.legW} c={far ? S.pal.bodyD : S.pal.body} line={S.pal.line} hoof={S.pal.hoof} elephant={S.elephant} />;
  };
  const tailSwing = Math.sin(p * (gait === 'idle' ? 1 : 1)) * (gait === 'gallop' ? 14 : 8);
  return (
    <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`}>
      <ellipse cx={0} cy={0} rx={S.len * 0.55} ry={7} fill="#000" opacity={0.18} />
      {/* far legs */}
      {leg(1, hipF + 6, true)}{leg(3, hipB + 6, true)}
      <g transform={`translate(${-S.len / 2},${bodyY - S.h * 0.15})`}>{S.tail(tailSwing)}</g>
      <g transform={`translate(0,${drop})`}>{S.back?.(f)}</g>
      {/* body */}
      <g transform={`translate(0,${bodyY})`}>
        <rect x={-S.len / 2} y={-S.h / 2} width={S.len} height={S.h} rx={S.h / 2} fill={S.pal.body} stroke={S.pal.line} strokeWidth={1.2} />
        {S.hump && <ellipse cx={S.len * 0.28} cy={-S.h / 2} rx={S.h * 0.38} ry={S.h * 0.3} fill={S.pal.body} stroke={S.pal.line} strokeWidth={1.2} />}
        <rect x={-S.len / 2 + 6} y={S.h * 0.05} width={S.len - 12} height={S.h * 0.42} rx={S.h * 0.2} fill={S.belly ?? S.pal.bodyD} opacity={0.55} />
        <rect x={-S.len / 2 + 10} y={-S.h / 2 + 4} width={S.len - 30} height={S.h * 0.22} rx={S.h * 0.1} fill={S.pal.light} opacity={0.55} />
      </g>
      {/* near legs */}
      {leg(0, hipF, false)}{leg(2, hipB, false)}
      {sit && <ellipse cx={hipB + S.legW * 0.9} cy={bodyY + S.h * 0.12} rx={S.h * 0.46} ry={S.h * 0.38} fill={S.pal.body} stroke={S.pal.line} strokeWidth={1.2} />}
      {sit && <ellipse cx={hipB + S.legW * 0.6} cy={bodyY - S.h * 0.02} rx={S.h * 0.24} ry={S.h * 0.12} fill={S.pal.light} opacity={0.5} />}
      <g transform={`translate(0,${drop})`}>{S.front?.(f)}</g>
      <g transform={`translate(${(S.neck ?? [S.len / 2, -S.h * 0.2])[0]},${bodyY + (S.neck ?? [0, -S.h * 0.2])[1]})`}>{S.head(bob * 0.6 + (gait === 'gallop' ? Math.sin(p * 2 + 1) * 3 : 0), f)}</g>
    </g>
  );
};

const Bridle: React.FC = () => (
  <g><path d="M8 -46 L30 -20 L46 -14" stroke="url(#rGold)" strokeWidth={3} fill="none" /><circle cx={30} cy={-20} r={3} fill="url(#rRuby)" /></g>
);

/* ---------- HORSE ---------- */
export const Horse: React.FC<{ x: number; y: number; s?: number; f: number; gait?: Gait; color?: keyof typeof HORSE_PAL; flip?: boolean; divine?: boolean }> = ({ x, y, s = 1, f, gait = 'idle', color = 'brown', flip, divine }) => {
  const pal = HORSE_PAL[color];
  return (
    <g>
      {divine && <circle cx={x} cy={y - 110 * s} r={110 * s} fill="#FFF0C0" opacity={0.14} />}
      <Quad x={x} y={y} s={s} f={f} gait={gait} flip={flip} spec={{
        len: 120, h: 50, legUp: 42, legLo: 40, legW: 13, pal,
        neck: [48, -12],
        tail: (sw) => <path d={`M0 0 Q-26 ${10 + sw * 0.3} -34 ${46 + sw} Q-20 ${30 + sw * 0.5} -4 10Z`} fill={pal.mane} />,
        head: (bob) => (
          <g transform={`rotate(${-8 + bob}) scale(1.22)`}>
            {/* neck */}
            <path d="M-14 6 L12 -52 Q22 -62 34 -54 L22 14Z" fill={pal.body} stroke={pal.line} strokeWidth={1.2} />
            {/* mane strands */}
            {Array.from({ length: 7 }, (_, i) => { const t = i / 6; const bx = -10 + t * 24, by = 0 - t * 54; return <path key={i} d={`M${bx} ${by} Q${bx - 22 - Math.sin(f / 4 + i) * 4} ${by - 4} ${bx - 30 - Math.sin(f / 5 + i) * 6} ${by + 10} Q${bx - 16} ${by + 4} ${bx + 4} ${by + 6}Z`} fill={pal.mane} />; })}
            {/* head */}
            <path d="M14 -58 Q30 -68 44 -56 L62 -30 Q66 -22 58 -18 L46 -16 Q36 -24 26 -32Z" fill={pal.body} stroke={pal.line} strokeWidth={1.2} />
            <path d="M18 -62 L20 -76 L28 -62Z" fill={pal.body} stroke={pal.line} strokeWidth={1} />
            <circle cx={36} cy={-50} r={2.4} fill="#120A06" /><circle cx={36.8} cy={-50.8} r={0.8} fill="#fff" />
            <circle cx={58} cy={-24} r={1.6} fill={pal.line} />
            <Bridle />
            <path d="M-2 -6 Q8 -2 20 2" stroke="url(#rGold)" strokeWidth={4} fill="none" />
            {[-2, 6, 14].map((bx) => <circle key={bx} cx={bx} cy={-4 + bx * 0.25} r={2.2} fill="url(#rGold)" />)}
          </g>
        ),
        front: () => <g><path d={`M-20 ${-118} L30 ${-118} L26 ${-96} L-16 ${-96}Z`} fill="#A81E2E" opacity={0.0} /></g>,
      }} />
      {divine && <Sparkle x={x + (flip ? -1 : 1) * 40 * s} y={y - 170 * s} r={9} />}
    </g>
  );
};

/* ---------- LION (Durga's vahan) ---------- */
export const Lion: React.FC<{ x: number; y: number; s?: number; f: number; gait?: Gait; flip?: boolean; roar?: number }> = ({ x, y, s = 1, f, gait = 'idle', flip, roar = 0 }) => {
  const pal: Pal = { body: '#E0A040', bodyD: '#B87A24', light: '#F4C870', line: '#7A4A14', mane: '#9A4A14', hoof: '#7A4A14' };
  return <Quad x={x} y={y} s={s} f={f} gait={gait} flip={flip} spec={{
    len: 128, h: 50, legUp: 36, legLo: 34, legW: 15, pal, neck: [52, -10],
    tail: (sw) => <g><path d={`M0 0 Q-30 ${-10 + sw} -44 ${-30 + sw}`} stroke={pal.body} strokeWidth={5} fill="none" strokeLinecap="round" /><circle cx={-44} cy={-32 + sw} r={7} fill={pal.mane} /></g>,
    head: (bob) => (
      <g transform={`rotate(${bob})`}>
        {Array.from({ length: 14 }, (_, i) => { const a = (i / 14) * Math.PI * 2; const r = 40 + (i % 2) * 8 + Math.sin(f / 6 + i) * 2; return <path key={i} d={`M10 -30 L${10 + Math.cos(a) * r} ${-30 + Math.sin(a) * r} L${10 + Math.cos(a + 0.3) * 30} ${-30 + Math.sin(a + 0.3) * 30}Z`} fill={i % 2 ? '#7A3410' : pal.mane} />; })}
        <ellipse cx={18} cy={-30} rx={24} ry={26} fill={pal.body} stroke={pal.line} strokeWidth={1.2} />
        <ellipse cx={30} cy={-20} rx={14} ry={11 + roar * 4} fill={pal.light} />
        <path d="M26 -30 L40 -28 L34 -22Z" fill="#4A2A14" />
        {roar > 0.1 && <ellipse cx={32} cy={-10} rx={8} ry={roar * 9} fill="#4A0A10" />}
        {roar > 0.1 && <path d="M26 -14 l2 5 l2 -5 M34 -14 l2 5 l2 -5" stroke="#fff" strokeWidth={1.5} />}
        <path d="M14 -42 Q20 -46 26 -40" stroke="#2A1408" strokeWidth={2.4} fill="none" /><circle cx={21} cy={-40} r={2.2} fill="#1A0A04" />
        <circle cx={0} cy={-52} r={6} fill={pal.body} stroke={pal.line} />
      </g>
    ),
  }} />;
};

/* ---------- BULL (Nandi) and COW (Kamdhenu / Gokul cows) ---------- */
export const Bull: React.FC<{ x: number; y: number; s?: number; f: number; gait?: Gait; flip?: boolean; cow?: boolean; divine?: boolean }> = ({ x, y, s = 1, f, gait = 'idle', flip, cow, divine }) => {
  const pal: Pal = cow ? { body: '#F6F0E6', bodyD: '#D8CEBE', light: '#FFFFFF', line: '#A89A86', mane: '#3A2A1E', hoof: '#3A2A1E' }
    : { body: '#EEEAE2', bodyD: '#C8C0B2', light: '#FFFFFF', line: '#8A8070', mane: '#2A2420', hoof: '#2A2420' };
  return (
    <g>
      {divine && <circle cx={x} cy={y - 90 * s} r={100 * s} fill="#FFF0C0" opacity={0.15} />}
      <Quad x={x} y={y} s={s} f={f} gait={gait} flip={flip} spec={{
        len: 130, h: 58, legUp: 30, legLo: 30, legW: 15, pal, hump: !cow, neck: [56, 0],
        tail: (sw) => <g><path d={`M0 -6 Q-10 ${20 + sw * 0.4} -6 ${54 + sw * 0.3}`} stroke={pal.bodyD} strokeWidth={3} fill="none" /><ellipse cx={-6} cy={58 + sw * 0.3} rx={4} ry={8} fill={pal.mane} /></g>,
        back: () => cow ? <g>{[[-30, 0], [10, 8], [-50, 14]].map(([cx, cy], i) => <ellipse key={i} cx={cx} cy={cy - 90} rx={14} ry={10} fill="#8A5A3A" opacity={0.0} />)}</g> : null,
        head: (bob) => (
          <g transform={`rotate(${10 + bob})`}>
            <path d="M-6 -18 L18 -30 L26 10 L0 16Z" fill={pal.body} stroke={pal.line} strokeWidth={1} />
            {/* gold bell garland */}
            <path d="M-2 0 Q12 14 26 4" stroke="url(#rGold)" strokeWidth={3} fill="none" /><circle cx={12} cy={14} r={5} fill="url(#rGold)" />
            <path d="M16 -36 Q34 -44 48 -30 L50 -8 Q42 2 30 0 Q18 -10 16 -36Z" fill={pal.body} stroke={pal.line} strokeWidth={1.2} />
            <ellipse cx={44} cy={-8} rx={9} ry={7} fill="#E8B8A8" />
            <path d={cow ? 'M22 -36 Q18 -46 24 -50 M32 -38 Q36 -48 32 -52' : 'M20 -36 Q8 -50 16 -60 M32 -38 Q44 -50 38 -62'} stroke="#D8C8A0" strokeWidth={cow ? 3 : 5} fill="none" strokeLinecap="round" />
            <path d="M14 -30 L4 -26 L14 -22Z" fill={pal.bodyD} />
            <circle cx={30} cy={-24} r={2.4} fill="#1A120A" />
            <path d="M24 -34 L28 -30" stroke={divine ? '#C8202A' : 'none'} strokeWidth={2} />
          </g>
        ),
        front: () => cow ? <g>{[[-34, -104], [6, -96], [-56, -88]].map(([cx, cy], i) => <ellipse key={i} cx={cx} cy={cy} rx={13} ry={9} fill="#8A5A3A" opacity={0.85} />)}</g> : <path d="M-50 -112 L30 -112 L30 -86 L-50 -86Z" fill="#B0202E" opacity={0.85} />,
      }} />
    </g>
  );
};

/* ---------- GOLDEN DEER (Maricha / Swarna Mrig) ---------- */
export const Deer: React.FC<{ x: number; y: number; s?: number; f: number; gait?: Gait; flip?: boolean; golden?: boolean }> = ({ x, y, s = 1, f, gait = 'idle', flip, golden = true }) => {
  const pal: Pal = golden ? { body: '#E8B040', bodyD: '#C08A24', light: '#FFE08A', line: '#8A5A14', mane: '#FFF0C0', hoof: '#5A3A14' }
    : { body: '#B8784A', bodyD: '#8A5430', light: '#D89A6A', line: '#5A341A', mane: '#F4EEE4', hoof: '#3A2010' };
  return (
    <g>
      <Quad x={x} y={y} s={s} f={f} gait={gait} flip={flip} spec={{
        len: 96, h: 38, legUp: 40, legLo: 42, legW: 9, pal, neck: [40, -8],
        tail: (sw) => <ellipse cx={-4} cy={-4 + sw * 0.2} rx={7} ry={10} fill={pal.mane} />,
        front: () => <g>{[[-26, -112], [-8, -116], [10, -112], [-16, -102], [2, -104]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy + (gait === 'gallop' ? 0 : 0)} r={3.4} fill={golden ? '#FFF6D0' : '#F4EEE4'} opacity={0.9} />)}</g>,
        head: (bob) => (
          <g transform={`rotate(${-6 + bob})`}>
            <path d="M-8 4 L10 -46 L24 -40 L12 10Z" fill={pal.body} stroke={pal.line} strokeWidth={1} />
            <path d="M8 -52 Q22 -60 32 -50 L44 -38 Q44 -32 36 -32 L22 -38Z" fill={pal.body} stroke={pal.line} strokeWidth={1} />
            <path d="M14 -56 Q8 -80 0 -88 M14 -66 L4 -72 M18 -56 Q26 -80 34 -90 M22 -68 L32 -72" stroke={golden ? 'url(#rGold)' : '#6A4A2A'} strokeWidth={2.6} fill="none" strokeLinecap="round" />
            <path d="M8 -52 L0 -58 L8 -48Z" fill={pal.bodyD} />
            <circle cx={24} cy={-46} r={2.2} fill="#120A06" /><circle cx={24.6} cy={-46.6} r={0.7} fill="#fff" />
          </g>
        ),
      }} />
      {golden && <><Sparkle x={x} y={y - 120 * s} r={8} /><Sparkle x={x - 30 * s} y={y - 100 * s} r={6} phase={2} /></>}
    </g>
  );
};

/* ---------- ELEPHANT (Airavat when white + 4 tusks + gold) ---------- */
export const Elephant: React.FC<{ x: number; y: number; s?: number; f: number; gait?: Gait; flip?: boolean; airavat?: boolean }> = ({ x, y, s = 1, f, gait = 'idle', flip, airavat }) => {
  const pal: Pal = airavat ? { body: '#F2EEE8', bodyD: '#D2CABE', light: '#FFFFFF', line: '#A89E90', mane: '#F2EEE8', hoof: '#E8E0D0' }
    : { body: '#8A8894', bodyD: '#6A6874', light: '#A6A4B0', line: '#4A4854', mane: '#8A8894', hoof: '#D8D0C0' };
  return <Quad x={x} y={y} s={s} f={f} gait={gait} flip={flip} spec={{
    len: 170, h: 100, legUp: 38, legLo: 34, legW: 30, pal, elephant: true, neck: [70, -10],
    tail: (sw) => <path d={`M0 -10 Q-12 ${20 + sw * 0.3} -8 ${44 + sw * 0.3}`} stroke={pal.bodyD} strokeWidth={4} fill="none" />,
    front: () => <g><path d="M-40 -150 L40 -150 L46 -108 L-46 -108Z" fill="#A81E2E" /><path d="M-46 -108 L46 -108" stroke="url(#rGold)" strokeWidth={5} />{[-30, -10, 10, 30].map((bx) => <circle key={bx} cx={bx} cy={-104} r={3} fill="url(#rGold)" />)}</g>,
    head: (bob) => {
      const tr = Math.sin(f / 18) * 12 + bob;
      const ear = Math.sin(f / 10) * 6;
      return (
        <g>
          <path d={`M-6 -40 Q-30 ${-50 - ear} -34 ${-4} Q-24 ${30 + ear} 0 20Z`} fill={pal.bodyD} stroke={pal.line} strokeWidth={1.2} />
          <ellipse cx={14} cy={-20} rx={40} ry={44} fill={pal.body} stroke={pal.line} strokeWidth={1.2} />
          {/* trunk: 6 segments that curl */}
          {(() => { let px = 40, py = -6, a = 80; const segs = []; for (let i = 0; i < 7; i++) { a += 6 + tr * 0.4 * (i / 6); const nx = px + Math.cos((a * Math.PI) / 180) * 12, ny = py + Math.sin((a * Math.PI) / 180) * 12; segs.push(<path key={i} d={`M${px} ${py} L${nx} ${ny}`} stroke={pal.body} strokeWidth={22 - i * 2.2} strokeLinecap="round" />); px = nx; py = ny; } return segs; })()}
          <path d="M40 4 Q62 10 70 -2" stroke="#F6F0E2" strokeWidth={6} strokeLinecap="round" fill="none" />
          {airavat && <path d="M36 0 Q54 22 66 14" stroke="#F6F0E2" strokeWidth={5} strokeLinecap="round" fill="none" />}
          <circle cx={28} cy={-30} r={3.2} fill="#120A06" />
          {/* gold head ornament */}
          <path d="M-6 -56 Q20 -72 46 -48 L40 -30 Q18 -46 0 -40Z" fill="url(#rGold)" stroke="#9A6414" strokeWidth={1} />
          <circle cx={24} cy={-52} r={5} fill="url(#rRuby)" />
          <Sparkle x={24} y={-60} r={7} />
        </g>
      );
    },
  }} />;
};

/* ---------- FLAG ---------- */
/** waving triangular pennant (dhvaja) on a pole. Base of pole at (x,y). */
export const Flag: React.FC<{ x: number; y: number; h?: number; f: number; c?: string; len?: number; emblem?: boolean; dir?: 1 | -1 }> = ({ x, y, h = 110, f, c = '#C8202A', len = 46, emblem, dir = 1 }) => {
  const n = 10;
  const top = Array.from({ length: n + 1 }, (_, i) => { const t = i / n; return [t * len, Math.sin(f / 4 - t * 4) * 5 * t]; });
  const bot = top.map(([px, py], i) => [px, py + (1 - i / n) * len * 0.52]);
  const d = `M0 0 ${top.map(([px, py]) => `L${px} ${py}`).join(' ')} ${bot.reverse().map(([px, py]) => `L${px} ${py}`).join(' ')}Z`;
  return (
    <g transform={`translate(${x},${y})`}>
      <path d={`M0 0 L0 ${-h}`} stroke="#5A3A1E" strokeWidth={3} />
      <circle cy={-h - 3} r={4} fill="url(#rGold)" />
      <g transform={`translate(0,${-h}) scale(${dir},1)`}>
        <path d={d} fill={c} />
        <path d={d} fill="#000" opacity={0.12} transform="translate(0,3)" />
        {emblem && <circle cx={len * 0.32} cy={len * 0.14} r={5} fill="url(#rGold)" />}
      </g>
    </g>
  );
};

/* ---------- RATH (chariot) ---------- */
/** horses (2-4) pull a wooden-gold chariot with a spinning wheel and a waving flag. `rider` is drawn standing on the platform
 *  (pass a character with x=0, y=0 and its own scale). speed: 0 = standing, 1 = gallop. Origin = ground under the wheel. */
export const Rath: React.FC<{ x: number; y: number; s?: number; f: number; speed?: number; horses?: number; color?: keyof typeof HORSE_PAL; flag?: string; flip?: boolean; rider?: React.ReactNode; divine?: boolean }> = ({ x, y, s = 1, f, speed = 1, horses = 2, color = 'brown', flag = '#C8202A', flip, rider, divine }) => {
  const gait: Gait = speed > 0.6 ? 'gallop' : speed > 0.1 ? 'walk' : 'idle';
  const spin = (f * speed * 12) % 360;
  const bump = speed > 0.6 ? Math.abs(Math.sin(f / 3)) * 2 : 0;
  const rows = Math.min(horses, 4);
  return (
    <g transform={`translate(${x},${y}) scale(${flip ? -s : s},${s})`}>
      {/* far horses */}
      {rows > 1 && Array.from({ length: Math.ceil(rows / 2) }, (_, i) => <Horse key={`b${i}`} x={170 + i * 90 + 10} y={-14} s={0.78} f={f + 7 + i * 3} gait={gait} color={color === 'brown' ? 'black' : color} divine={divine} />)}
      {/* pole */}
      <path d="M40 -66 L300 -84" stroke="#6A3E1A" strokeWidth={5} />
      {/* near horses */}
      {Array.from({ length: Math.floor((rows + 1) / 2) }, (_, i) => <Horse key={`f${i}`} x={160 + i * 90} y={0} s={0.82} f={f + i * 4} gait={gait} color={color} divine={divine} />)}
      <g transform={`translate(0,${-bump})`}>
        {/* rider stands on the platform at (0,-78) */}
        <g transform="translate(-4,-78)">{rider}</g>
        {/* chariot body */}
        <path d="M-64 -120 L56 -120 L50 -60 L-70 -60Z" fill="#8A5A2A" stroke="#4A2A10" strokeWidth={2} />
        <path d="M-64 -120 L56 -120" stroke="url(#rGold)" strokeWidth={6} />
        <path d="M-60 -104 L50 -104 M-62 -84 L48 -84" stroke="#6A3E1A" strokeWidth={2} />
        {[-40, -10, 20].map((bx) => <circle key={bx} cx={bx} cy={-94} r={4} fill="url(#rGold)" />)}
        <Flag x={-60} y={-120} h={130} f={f} c={flag} len={52} emblem dir={-1} />
      </g>
      {/* wheel */}
      <g transform={`translate(-12,-46) rotate(${-spin})`}>
        <circle r={46} fill="none" stroke="#5A3414" strokeWidth={8} /><circle r={46} fill="none" stroke="url(#rGold)" strokeWidth={2} />
        {Array.from({ length: 10 }, (_, i) => <path key={i} d={`M0 0 L${Math.cos((i * Math.PI) / 5) * 42} ${Math.sin((i * Math.PI) / 5) * 42}`} stroke="#6A3E1A" strokeWidth={3} />)}
        <circle r={8} fill="url(#rGold)" stroke="#5A3414" strokeWidth={2} />
      </g>
      {speed > 0.6 && Array.from({ length: 6 }, (_, i) => <circle key={i} cx={-60 - ((f * 6 + i * 30) % 160)} cy={-6 - (i % 3) * 6} r={8 + (i % 3) * 4} fill="#C8A070" opacity={0.25 * (1 - ((f * 6 + i * 30) % 160) / 160)} />)}
    </g>
  );
};

/* ---------- NAAG (cobra / Sheshnag) ---------- */
export const Naag: React.FC<{ x: number; y: number; s?: number; f: number; hoods?: number; color?: string; gold?: boolean }> = ({ x, y, s = 1, f, hoods = 1, color = '#2E6A4A', gold }) => {
  const sway = Math.sin(f / 14) * 8;
  const dark = '#1A3A2A';
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {[0, 1, 2].map((i) => <ellipse key={i} cy={-10 - i * 14} rx={60 - i * 14} ry={16 - i * 2} fill={i % 2 ? dark : color} stroke={dark} strokeWidth={1.5} />)}
      <path d={`M0 -40 Q${sway} -90 ${sway * 0.5} -140`} stroke={color} strokeWidth={26} fill="none" strokeLinecap="round" />
      <path d={`M0 -40 Q${sway} -90 ${sway * 0.5} -140`} stroke="#E8D8A0" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.6} />
      <g transform={`translate(${sway * 0.5},-150)`}>
        {Array.from({ length: hoods }, (_, i) => { const a = hoods === 1 ? 0 : -64 + (128 * i) / (hoods - 1); return (
          <g key={i} transform={`rotate(${a}) translate(0,${hoods > 1 ? -34 : 0}) scale(${hoods > 1 ? 0.8 : 1})`}>
            <path d="M0 -40 Q-36 -30 -30 4 Q-14 16 0 14 Q14 16 30 4 Q36 -30 0 -40Z" fill={color} stroke={dark} strokeWidth={1.5} />
            <path d="M0 -30 Q-16 -20 -14 0 Q0 8 14 0 Q16 -20 0 -30Z" fill="#E8D8A0" opacity={0.6} />
            {gold && <path d="M-10 -22 L0 -32 L10 -22" stroke="url(#rGold)" strokeWidth={2.5} fill="none" />}
            <ellipse cx={0} cy={-38} rx={12} ry={9} fill={color} stroke={dark} />
            <circle cx={-5} cy={-40} r={2} fill="#E02020" /><circle cx={5} cy={-40} r={2} fill="#E02020" />
            {Math.sin(f / 3 + i) > 0.3 && <path d="M0 -30 L0 -22 M0 -22 l-3 4 M0 -22 l3 4" stroke="#D02030" strokeWidth={1.4} />}
          </g>); })}
      </g>
    </g>
  );
};

/* ---------- GARUDA / bird (flying) ---------- */
export const Garuda: React.FC<{ x: number; y: number; s?: number; f: number; flip?: boolean; eagle?: boolean }> = ({ x, y, s = 1, f, flip, eagle }) => {
  const flap = Math.sin(f / 4);
  const body = eagle ? '#6A4A2A' : '#C8402A', wing = eagle ? '#4A3018' : '#E8A030', head = eagle ? '#F4F0E6' : '#2E8A4A';
  const W = (side: 1 | -1) => (
    <g transform={`scale(1,${side}) rotate(${-flap * 30})`}>
      <path d="M0 0 Q40 -50 110 -40 Q90 -20 100 -10 Q70 -14 60 0Z" fill={wing} stroke="#5A3010" strokeWidth={1} />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M${50 + i * 14} ${-30 + i * 4} L${66 + i * 14} ${-8 + i * 2}`} stroke="#5A3010" strokeWidth={1} opacity={0.5} />)}
    </g>
  );
  return (
    <g transform={`translate(${x},${y + flap * 6}) scale(${flip ? -s : s},${s})`}>
      <g transform="translate(-10,0)">{W(-1)}</g>
      <ellipse rx={46} ry={16} fill={body} stroke="#5A1A10" strokeWidth={1} />
      <path d="M-44 0 L-74 -12 L-70 0 L-74 12Z" fill={wing} />
      <g transform="translate(44,-8)">
        <circle r={14} fill={head} stroke="#1A3A20" />
        {!eagle && <path d="M-10 -12 L0 -26 L10 -12" fill="url(#rGold)" />}
        <path d="M10 -2 L26 4 L10 8Z" fill="#E8A020" /><circle cx={4} cy={-4} r={2.2} fill="#120A06" />
      </g>
      {W(1)}
    </g>
  );
};

/* ---------- arrows in battle ---------- */
/** a shower of arrows crossing the sky from `from` side, starting at local frame `start`; night or day */
export const ArrowVolley: React.FC<{ f: number; start?: number; n?: number; dir?: 1 | -1; y0?: number; y1?: number; dur?: number }> = ({ f, start = 0, n = 26, dir = 1, y0 = 120, y1 = 720, dur = 40 }) => (
  <g>{Array.from({ length: n }, (_, i) => {
    const r = (k: number) => { const v = Math.sin(i * 51.7 + k * 13.1) * 9999.1; return v - Math.floor(v); };
    const t = (f - start - r(1) * 18) / dur;
    if (t < 0 || t > 1) return null;
    const sx = dir > 0 ? -60 + r(2) * 160 : 600 - r(2) * 160, ex = dir > 0 ? 260 + r(3) * 300 : 280 - r(3) * 300;
    const sy = y0 + r(4) * 120, ey = y1 - r(5) * 140;
    const px = sx + (ex - sx) * t, py = sy + (ey - sy) * t - Math.sin(Math.PI * t) * 120;
    const vx = ex - sx, vy = ey - sy - Math.cos(Math.PI * t) * 120 * Math.PI;
    const ang = (Math.atan2(vy, vx) * 180) / Math.PI;
    return <g key={i} transform={`translate(${px},${py}) rotate(${ang})`}>
      <path d="M-26 0 L10 0" stroke="#E8E0D0" strokeWidth={1.8} /><path d="M10 0 l-6 -3 l0 6Z" fill="#DCE2EA" /><path d="M-26 0 l-5 -3 M-26 0 l-5 3" stroke="#D02030" strokeWidth={1.4} />
    </g>;
  })}</g>
);
/** two arrows fired from (x1,y) and (x2,y) meet in the middle at local frame `hit` with a spark (sfx: arrow, then clang/flash) */
export const ArrowClash: React.FC<{ f: number; x1: number; x2: number; y: number; start: number; hit: number }> = ({ f, x1, x2, y, start, hit }) => {
  const k = Math.max(0, Math.min(1, (f - start) / (hit - start)));
  const mid = (x1 + x2) / 2;
  if (f < start) return null;
  if (f < hit) return (
    <g>
      <g transform={`translate(${x1 + (mid - x1) * k},${y})`}><path d="M-30 0 L8 0" stroke="#E8E0D0" strokeWidth={2} /><path d="M8 0 l-6 -3 l0 6Z" fill="#DCE2EA" /></g>
      <g transform={`translate(${x2 + (mid - x2) * k},${y}) scale(-1,1)`}><path d="M-30 0 L8 0" stroke="#E8E0D0" strokeWidth={2} /><path d="M8 0 l-6 -3 l0 6Z" fill="#DCE2EA" /></g>
    </g>
  );
  const e = f - hit;
  if (e > 16) return null;
  return <g><Sparkle x={mid} y={y} r={40 * (1 - e / 16) + 8} /><circle cx={mid} cy={y} r={12 + e * 4} fill="none" stroke="#FFE7A0" strokeWidth={3} opacity={1 - e / 16} />
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M${mid} ${y} l${Math.cos(i * 1.6) * (10 + e * 5)} ${Math.sin(i * 1.6) * (10 + e * 5)}`} stroke="#fff" strokeWidth={1.5} opacity={1 - e / 16} />)}</g>;
};
/** row of army silhouettes with spears and flags (day or night colours) */
export const Army: React.FC<{ f: number; y: number; c?: string; flagC?: string; n?: number; s?: number }> = ({ f, y, c = '#200A06', flagC = '#E0A020', n = 24, s = 1 }) => (
  <g>{Array.from({ length: n }, (_, i) => { const x = i * (560 / n) - 10 + (i % 2) * 6; return (
    <g key={i} transform={`translate(${x},${y + (i % 3) * 5 + Math.sin(f / 10 + i) * 0.8}) scale(${s})`}>
      <rect x={-5} y={-34} width={10} height={34} fill={c} /><circle cy={-40} r={6} fill={c} /><path d={`M5 -28 L${9 + (i % 2) * 2} -80`} stroke={c} strokeWidth={1.6} />
      {i % 5 === 2 && <Flag x={0} y={-34} h={60} f={f + i * 5} c={flagC} len={26} />}
    </g>); })}</g>
);
```

<!-- FILE: src/scenes.animal-sheet.tsx -->
```tsx
// ANIMAL SHEET: one animal / battle element per 1 s scene (render one still per scene at frame i*30+12 and tile).
import React from 'react';
import { Stage } from './chrome';
import { useT } from './kit';
import { Defs, BgKailash } from './deva';
import { RoyalKing, RSword } from './royal';
import { BgYuddh, BgSwarg, BgForest, BgVillage, BgPatal, BgVaikunth, BgOcean } from './bgs';
import { Horse, Rath, Elephant, Lion, Bull, Deer, Naag, Garuda, Flag, Army, ArrowVolley, ArrowClash } from './animals';

type SP = { t0: number; dur: number };
const Label: React.FC<{ t: string; sub?: string }> = ({ t, sub }) => (
  <g>
    <rect x={110} y={848} width={320} height={sub ? 84 : 62} rx={14} fill="#140610" opacity={0.85} stroke="#C99A3A" strokeWidth={1.5} />
    <text x={270} y={890} textAnchor="middle" fontFamily="Rozha" fontSize={32} fill="#F5C451">{t}</text>
    {sub && <text x={270} y={918} textAnchor="middle" fontFamily="HindD" fontWeight={600} fontSize={16} fill="#E8D9C0">{sub}</text>}
  </g>
);
const mk = (t: string, sub: string, body: (f: number) => React.ReactNode): React.FC<SP> => ({ t0, dur }) => {
  const { f } = useT(t0);
  return <Stage dur={dur} push={0}><Defs />{body(f + 20)}<Label t={t} sub={sub} /></Stage>;
};
const rider = <RoyalKing x={0} y={0} s={0.3} f={0} beard dhoti="purple" sash="#D8A83A" armL={[150, 10]} itemL={<g transform="rotate(180)"><RSword /></g>} margin={-999} />;
const LIST: React.FC<SP>[] = [
  mk('घोड़ा', 'भूरा · सरपट दौड़', (f) => <><BgYuddh f={f} time="day" army={false} /><Horse x={260} y={760} s={1.5} f={f} gait="gallop" color="brown" /></>),
  mk('घोड़ा', 'काला · चाल', (f) => <><BgYuddh f={f} time="night" army={false} /><Horse x={260} y={760} s={1.5} f={f} gait="walk" color="black" /></>),
  mk('दिव्य श्वेत अश्व', 'उच्चैःश्रवा · सुनहरी अयाल', (f) => <><BgSwarg f={f} /><Horse x={260} y={760} s={1.5} f={f} gait="walk" color="white" divine /></>),
  mk('रथ', '2 घोड़े · घूमता पहिया · झंडा', (f) => <><BgYuddh f={f} time="day" /><Rath x={150} y={790} s={0.95} f={f} speed={1} horses={2} rider={rider} /></>),
  mk('दिव्य रथ', '4 श्वेत अश्व · पीला ध्वज', (f) => <><BgYuddh f={f} time="sunset" /><Rath x={110} y={790} s={0.8} f={f} speed={1} horses={4} color="white" flag="#E8B020" divine rider={rider} /></>),
  mk('हाथी', 'सूँड हिलती · कान फड़फड़ाते', (f) => <><BgForest f={f} time="day" /><Elephant x={250} y={790} s={1.2} f={f} gait="walk" /></>),
  mk('ऐरावत', 'इंद्र का श्वेत हाथी', (f) => <><BgSwarg f={f} /><Elephant x={250} y={790} s={1.2} f={f} gait="idle" airavat /></>),
  mk('सिंह', 'माँ दुर्गा का वाहन · दहाड़', (f) => <><BgForest f={f} time="sunset" /><Lion x={250} y={780} s={1.5} f={f} gait="idle" roar={0.5 + 0.5 * Math.sin(f / 6)} /></>),
  mk('नंदी', 'शिव जी के बैल · बैठे', (f) => <><BgKailash f={f} /><Bull x={250} y={790} s={1.4} f={f} gait="sit" divine /></>),
  mk('गाय', 'गोकुल · चलती हुई', (f) => <><BgVillage f={f} time="day" /><Bull x={250} y={790} s={1.4} f={f} gait="walk" cow /></>),
  mk('स्वर्ण मृग', 'मारीच · छलाँग', (f) => <><BgForest f={f} time="day" /><Deer x={250} y={780} s={1.6} f={f} gait="gallop" /></>),
  mk('नाग', 'फन फैलाए · लहराता', (f) => <><BgPatal f={f} /><Naag x={270} y={760} s={1.6} f={f} /></>),
  mk('शेषनाग', '5 फन · क्षीरसागर', (f) => <><BgVaikunth f={f} /><Naag x={270} y={780} s={1.5} f={f} hoods={5} color="#3A5A8A" gold /></>),
  mk('गरुड़', 'विष्णु का वाहन · उड़ान', (f) => <><BgSwarg f={f} /><Garuda x={260} y={420} s={1.6} f={f} /></>),
  mk('झंडे और सेना', 'लहराते ध्वज', (f) => <><BgYuddh f={f} time="day" army={false} /><Army f={f} y={700} c="#3A2A1A" /><Flag x={120} y={830} h={260} f={f} c="#C8202A" len={120} emblem /><Flag x={360} y={830} h={260} f={f + 9} c="#E0A020" len={120} emblem /></>),
  mk('रात का युद्ध', 'तीरों की बौछार', (f) => <><BgYuddh f={f} time="night" /><ArrowVolley f={f} start={f - 16} n={40} dur={30} /></>),
  mk('तीर टकराए', 'बीच हवा में चिंगारी', (f) => <><BgYuddh f={f} time="night" army={false} /><ArrowClash f={f} x1={60} x2={480} y={480} start={f - 40} hit={f - 3} /></>),
];
export const SCENES = LIST.map((C, i) => ({ s: i, e: i + 1, C }));
```

<!-- FILE: src/scenes.animals-demo.tsx -->
```tsx
// ANIMALS + BATTLE DEMO (16.5 s)
import React from 'react';
import { interpolate } from 'remotion';
import { Stage } from './chrome';
import { clamp } from './theme';
import { useT, sp, blinkAt } from './kit';
import { Defs, GodRays, GlowRing } from './deva';
import { Figure, RAM, DURGA, Bow, Arrow } from './deva2';
import { RoyalKing, RSword, Lightning, StormClouds, shake } from './royal';
import { BgYuddh, BgSwarg, BgForest } from './bgs';
import { Rath, Lion, Army, Flag, ArrowVolley, ArrowClash } from './animals';

type SP = { t0: number; dur: number };
const rider = (f: number) => <RoyalKing x={0} y={0} s={0.3} f={f} beard dhoti="purple" sash="#D8A83A" armL={[150, 10]} itemL={<g transform="rotate(180)"><RSword /></g>} margin={-999} />;

const S1: React.FC<SP> = ({ t0, dur }) => { const { f } = useT(t0); const x = interpolate(f, [0, dur], [80, 150], clamp); return (
  <Stage dur={dur} push={0.03}><Defs /><BgYuddh f={f} time="day" army={false} />
    <Army f={f} y={640} c="#4A3420" s={1.3} />
    <Rath x={x} y={800} s={1.05} f={f} speed={1} horses={2} rider={rider(f)} /></Stage>); };
const S2: React.FC<SP> = ({ t0, dur }) => { const { f } = useT(t0); return (
  <Stage dur={dur} push={0.05} origin="50% 40%"><Defs /><BgYuddh f={f} time="night" />
    <ArrowVolley f={f} start={4} n={40} dur={32} /><ArrowVolley f={f} start={40} n={34} dur={32} dir={-1} /></Stage>); };
const S3: React.FC<SP> = ({ t0, dur }) => { const { f } = useT(t0);
  const look = { ...RAM, chest: 'kavach' as const, arms: [
    { x: -50, a1: 88, a2: -4, front: true, item: <Bow /> },
    { x: 50, a1: 60, a2: 10, front: true }] };
  return (
  <Stage dur={dur} push={0.04}><Defs /><BgYuddh f={f} time="night" army={false} /><StormClouds f={f} color="#0C1028" />
    <Lightning f={f} at={[50]} x={270} flash={0.3} />
    <g transform="translate(110,0) scale(-1,1) translate(-110,0)"><Figure x={110} y={880} s={0.74} f={f} look={look as any} /></g>
    <RoyalKing x={455} y={880} s={0.6} f={f} angry blink={blinkAt(f)} armL={[90, 0]} itemL={<g transform="rotate(90)"><Bow /></g>} margin={-999} />
    <ArrowClash f={f} x1={215} x2={370} y={610} start={12} hit={24} />
    <ArrowClash f={f} x1={215} x2={370} y={600} start={40} hit={52} /></Stage>); };
const S4: React.FC<SP> = ({ t0, dur }) => { const { f } = useT(t0); const k = Math.min(1, sp(f - 3)); const roar = f > 30 && f < 70 ? 0.6 + 0.4 * Math.sin(f / 3) : 0; return (
  <Stage dur={dur} push={0.06} origin="50% 50%"><Defs /><BgForest f={f} time="sunset" />
    <GodRays cx={200} cy={380} f={f * 3} color="#FFB040" op={0.1 * k} n={20} />
    <GlowRing x={150} y={760} k={k} /><Figure x={150} y={760} s={0.7} f={f} look={DURGA} />
    <Lion x={375} y={830} s={1.2} f={f} gait="idle" roar={roar} flip /></Stage>); };
const S5: React.FC<SP> = ({ t0, dur }) => { const { f } = useT(t0); const x = interpolate(f, [0, dur], [70, 120], clamp); return (
  <Stage dur={dur} push={0.04}><Defs /><BgSwarg f={f} />
    <Rath x={x} y={860} s={0.95} f={f} speed={1} horses={4} color="white" flag="#E8B020" divine rider={rider(f)} /></Stage>); };

export const SCENES: { s: number; e: number; C: React.FC<SP> }[] = [
  { s: 0, e: 3.5, C: S1 }, { s: 3.5, e: 6.5, C: S2 }, { s: 6.5, e: 9.5, C: S3 }, { s: 9.5, e: 13, C: S4 }, { s: 13, e: 16.5, C: S5 },
];
```

<!-- FILE: src/anant.tsx -->
```tsx
// ANANT-SHAYAN: Vishnu reclining on the coiled Sheshnag (7-hood canopy) in the ocean, Lakshmi seated at his feet.
// Origin = water line under the centre of the coils. Width ~540 at s=1 (fits the 9:16 frame at s<=0.98).
import React from 'react';
import { P, Shankh, Gada, Padma, Chakra } from './deva';
import { Face, PeacockFeather } from './deva2';
import { RoyalMukut, Sparkle, Talk } from './royal';

const VS = { skin: '#4A6AC0', skinD: '#3550A0', line: '#1A2A5E' };
const LS = { skin: '#F2C8A2', skinD: '#DFAE86', line: '#8A5A3A' };
const SN = { body: '#6A6440', dark: '#3E3A22', belly: '#D8C890', line: '#2A2814' };

/** thick limb through points (shoulder, elbow, wrist) with outline: always smooth and joined */
const Limb: React.FC<{ pts: number[][]; w: number; c: string; line: string; bands?: boolean }> = ({ pts, w, c, line, bands = true }) => {
  const d = 'M' + pts.map((p) => p.join(' ')).join(' L');
  const [a, b] = [pts[pts.length - 2], pts[pts.length - 1]];
  const ang = (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
  return (
    <g>
      <path d={d} stroke={line} strokeWidth={w + 2} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d={d} stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      {bands && <g transform={`translate(${a[0] + (b[0] - a[0]) * 0.8},${a[1] + (b[1] - a[1]) * 0.8}) rotate(${ang + 90})`}><rect x={-w / 2 - 1} y={-2.5} width={w + 2} height={5} rx={2} fill="url(#rGold)" /></g>}
      {bands && <g transform={`translate(${pts[0][0] + (pts[1][0] - pts[0][0]) * 0.3},${pts[0][1] + (pts[1][1] - pts[0][1]) * 0.3}) rotate(${(Math.atan2(pts[1][1] - pts[0][1], pts[1][0] - pts[0][0]) * 180) / Math.PI + 90})`}><rect x={-w / 2 - 1} y={-2.5} width={w + 2} height={5} rx={2} fill="url(#rGold)" /></g>}
    </g>
  );
};
const Hand: React.FC<{ x: number; y: number; r?: number; c: string; line: string }> = ({ x, y, r = 8, c, line }) => <ellipse cx={x} cy={y} rx={r} ry={r * 1.1} fill={c} stroke={line} strokeWidth={0.8} />;

/** scaled snake coil ring (front half drawn over back half for depth) */
const Coil: React.FC<{ y: number; rx: number; ry: number; w: number; f: number; k: number }> = ({ y, rx, ry, w, f, k }) => (
  <g>
    <ellipse cy={y} rx={rx} ry={ry} fill="none" stroke={SN.line} strokeWidth={w + 3} />
    <ellipse cy={y} rx={rx} ry={ry} fill="none" stroke={SN.body} strokeWidth={w} />
    <ellipse cy={y + w * 0.22} rx={rx} ry={ry} fill="none" stroke={SN.belly} strokeWidth={w * 0.28} opacity={0.55} strokeDasharray="10 6" strokeDashoffset={-f * 0.4 * (k % 2 ? 1 : -1)} />
    <ellipse cy={y - w * 0.18} rx={rx} ry={ry} fill="none" stroke="#9A9468" strokeWidth={w * 0.2} opacity={0.5} strokeDasharray="5 9" />
  </g>
);

/** one cobra hood */
const Hood: React.FC<{ x: number; y: number; a: number; s?: number; f: number; i: number }> = ({ x, y, a, s = 1, f, i }) => (
  <g transform={`translate(${x},${y}) rotate(${a + Math.sin(f / 18 + i) * 2}) scale(${s})`}>
    <path d="M0 60 Q-8 20 0 -10" stroke={SN.line} strokeWidth={22} fill="none" strokeLinecap="round" />
    <path d="M0 60 Q-8 20 0 -10" stroke={SN.body} strokeWidth={19} fill="none" strokeLinecap="round" />
    <path d="M0 -44 Q-34 -34 -30 0 Q-14 12 0 10 Q14 12 30 0 Q34 -34 0 -44Z" fill={SN.body} stroke={SN.line} strokeWidth={1.5} />
    <path d="M0 -34 Q-16 -26 -14 -4 Q0 4 14 -4 Q16 -26 0 -34Z" fill={SN.belly} opacity={0.75} />
    {[-24, -16, -8].map((yy) => <path key={yy} d={`M-8 ${yy} Q0 ${yy + 3} 8 ${yy}`} stroke={SN.dark} strokeWidth={1} fill="none" opacity={0.6} />)}
    <ellipse cy={-46} rx={11} ry={9} fill={SN.body} stroke={SN.line} />
    <circle cx={-5} cy={-48} r={2} fill="#E02020" /><circle cx={5} cy={-48} r={2} fill="#E02020" />
    {Math.sin(f / 4 + i * 1.7) > 0.5 && <path d="M0 -38 L0 -30 M0 -30 l-3 4 M0 -30 l3 4" stroke="#D02030" strokeWidth={1.4} />}
  </g>
);

export const AnantShayan: React.FC<{ x: number; y: number; s?: number; f: number; blink?: boolean; talk?: number; talkL?: number; lakshmi?: boolean; feather?: boolean; halo?: number }> =
({ x, y, s = 1, f, blink, talk = 0, talkL = 0, lakshmi = true, feather = true, halo = 1 }) => {
  const br = Math.sin(f / 30) * 1.2;
  const HX = -134, HY = -240; // Vishnu head centre (chin sits on the shoulder line)
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {/* back coils + rising neck of Sheshnag + 7-hood canopy behind Vishnu's head */}
      <Coil y={-30} rx={235} ry={38} w={34} f={f} k={0} />
      <path d={`M-196 -60 Q-226 -210 -150 -310`} stroke={SN.line} strokeWidth={42} fill="none" strokeLinecap="round" />
      <path d={`M-196 -60 Q-226 -210 -150 -310`} stroke={SN.body} strokeWidth={38} fill="none" strokeLinecap="round" />
      <path d={`M-192 -70 Q-218 -210 -148 -302`} stroke={SN.belly} strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.6} />
      {/* hoods: an arch of 7 heads over Vishnu, centre hood highest, all leaning forward (toward +x) like an umbrella */}
      {[3, 2, 4, 1, 5, 0, 6].map((i) => { const a = -46 + (112 * i) / 6; const rad = ((a - 90) * Math.PI) / 180; return <Hood key={i} i={i} f={f} x={-140 + Math.cos(rad) * 84} y={-326 + Math.sin(rad) * 58 + Math.abs(i - 3) * 5} a={a * 0.85 + 18} s={1.0} />; })}
      {/* middle + top coil = the bed */}
      <Coil y={-62} rx={215} ry={34} w={32} f={f} k={1} />
      <Coil y={-90} rx={195} ry={30} w={30} f={f} k={2} />
      {/* tail curling out to the right */}
      <path d={`M190 -40 Q250 -60 262 ${-92 + Math.sin(f / 12) * 6} Q266 -110 250 -112`} stroke={SN.line} strokeWidth={14} fill="none" strokeLinecap="round" />
      <path d={`M190 -40 Q250 -60 262 ${-92 + Math.sin(f / 12) * 6} Q266 -110 250 -112`} stroke={SN.body} strokeWidth={11} fill="none" strokeLinecap="round" />
      {/* cushion + bed cloth */}
      <ellipse cx={-160} cy={-158} rx={46} ry={34} fill="#B0286A" stroke="#6A1440" strokeWidth={1.5} />
      <ellipse cx={-160} cy={-158} rx={22} ry={16} fill="#2A4A9A" stroke="url(#rGold)" strokeWidth={3} />
      <path d="M-180 -104 L180 -104 L170 -88 L-190 -88Z" fill="#7A1A4A" opacity={0.9} />
      <path d="M-180 -104 L180 -104" stroke="url(#rGold)" strokeWidth={3} />

      {/* ---- VISHNU reclining ---- */}
      <g transform={`translate(0,${br})`}>

        {/* legs in yellow pitambar, extended to the right */}
        <path d="M-60 -170 Q40 -178 150 -138 L160 -112 Q40 -110 -60 -112Z" fill="#F2B82A" stroke="#B07A10" strokeWidth={1.5} />
        <path d="M-40 -150 Q50 -150 140 -126" stroke="#C88A14" strokeWidth={2} fill="none" />
        <path d="M-50 -132 Q40 -128 150 -118" stroke="#C88A14" strokeWidth={1.5} fill="none" opacity={0.7} />
        <path d="M-56 -112 L-30 -112 L-20 -92 L-46 -90Z" fill="#2A5AA8" />
        <ellipse cx={168} cy={-126} rx={16} ry={9} fill={VS.skin} stroke={VS.line} />
        <ellipse cx={162} cy={-114} rx={15} ry={8} fill={VS.skin} stroke={VS.line} />
        <path d="M150 -132 L156 -110" stroke="url(#rGold)" strokeWidth={3} />
        {/* torso: half-raised, leaning on the cushion */}
        <path d="M-150 -196 Q-150 -150 -120 -112 L-50 -114 Q-36 -150 -60 -196 Q-104 -214 -150 -196Z" fill={VS.skin} stroke={VS.line} strokeWidth={1.2} />
        {/* neck: one thick piece from under the chin into the shoulders, so head and body stay joined */}
        <path d={`M${HX + 4} ${HY + 22} Q${HX + 10} ${HY + 44} -112 -192`} stroke={VS.line} strokeWidth={27} strokeLinecap="round" fill="none" />
        <path d={`M${HX + 4} ${HY + 22} Q${HX + 10} ${HY + 44} -112 -192`} stroke={VS.skin} strokeWidth={24} strokeLinecap="round" fill="none" />
        <path d={`M${HX + 12} ${HY + 30} Q${HX + 18} ${HY + 44} -104 -194`} stroke={VS.skinD} strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.6} />
        <path d="M-130 -170 Q-112 -160 -96 -170" stroke={VS.skinD} strokeWidth={1.5} fill="none" />
        <path d="M-150 -190 Q-100 -150 -56 -122" stroke="#E8762B" strokeWidth={9} fill="none" />
        {/* necklaces + vaijayanti mala */}
        <path d="M-128 -202 Q-104 -176 -78 -200" stroke="url(#rGold)" strokeWidth={5} fill="none" />
        <path d={`M-134 -200 Q-110 ${-120} -64 -200`} stroke="#2E8A4A" strokeWidth={2} fill="none" />
        {Array.from({ length: 12 }, (_, i) => { const t = i / 11; return <circle key={i} cx={-134 + 70 * t} cy={-200 + Math.sin(t * Math.PI) * 76} r={3} fill={['#E8402A', '#F2E8D8', '#E8A020'][i % 3]} />; })}
        <path d="M-118 -114 L-52 -116" stroke="url(#rGold)" strokeWidth={6} />
        {/* LEFT shoulder (cushion side), arm 1: upper arm down onto the cushion, long forearm lying forward along the bed */}
        <Limb pts={[[-140, -190], [-178, -146], [-96, -100]]} w={16} c={VS.skin} line={VS.line} />
        <Hand x={-89} y={-98} c={VS.skin} line={VS.line} />
        {/* LEFT shoulder, arm 2: rises up on the far side of the head holding the spinning Sudarshan chakra */}
        <Limb pts={[[-142, -198], [-184, -226], [-196, -270]]} w={15} c={VS.skinD} line={VS.line} />
        <Hand x={-197} y={-276} c={VS.skinD} line={VS.line} />
        <g transform="translate(-197,-298)"><circle r={26} fill="url(#chakraGlow)" opacity={0.8} /><Chakra spin={f * 6} glow={0.9} r={17} /></g>
        {/* RIGHT shoulder, arm 3: upper arm forward, forearm lifts the shankh */}
        <Limb pts={[[-70, -198], [-30, -206], [-8, -244]]} w={17} c={VS.skin} line={VS.line} />
        <Hand x={-5} y={-250} c={VS.skin} line={VS.line} />
        <g transform="translate(0,-264) rotate(-10) scale(1.1)"><Shankh /></g>
        {/* RIGHT shoulder, arm 4: rests along the body on the knee */}
        <Limb pts={[[-68, -188], [6, -176], [84, -170]]} w={16} c={VS.skin} line={VS.line} />
        <Hand x={91} y={-169} c={VS.skin} line={VS.line} />
        {/* head with halo and royal crown */}
        <circle cx={HX} cy={HY - 10} r={58 * halo} fill="#FFE8A0" opacity={0.35} />
        <circle cx={HX} cy={HY - 10} r={46 * halo} fill="#FFF2C0" opacity={0.4} />
        <g transform={`translate(${HX},${HY}) rotate(-8) scale(0.92)`}>
          <Talk value={talk}><Face {...VS} tilak="vaishnav" eyes="calm" blink={blink} lip="#B04A5A"><RoyalMukut y={-30} w={36} h={52} />{feather && <PeacockFeather f={f} />}</Face></Talk>
        </g>
        <Sparkle x={HX + 30} y={HY - 92} r={9} />
      </g>

      {/* front coil over the bed edge */}
      <Coil y={-14} rx={245} ry={26} w={26} f={f} k={3} />

      {/* ---- LAKSHMI seated at his feet ---- */}
      {lakshmi && (
        <g transform={`translate(196,${-96 + br * 0.6})`}>
          <circle cy={-142} r={44} fill="#FFE8A0" opacity={0.35} />
          {/* seated: saree spread in a rounded mound with gold-bordered pleats */}
          <path d="M-66 0 Q-74 -36 -44 -52 Q0 -64 44 -52 Q74 -36 70 0Z" fill="#C81E2E" stroke="#8A1020" strokeWidth={1.5} />
          {[-40, -20, 0, 20, 40].map((px) => <path key={px} d={`M${px * 0.4} -50 Q${px * 0.9} -24 ${px * 1.3} 0`} stroke="#9A1424" strokeWidth={1.6} fill="none" />)}
          <path d="M-66 0 Q0 8 70 0" stroke="url(#rGold)" strokeWidth={5} fill="none" />
          <path d="M-56 -30 Q0 -40 60 -30" stroke="#E8B020" strokeWidth={2.2} fill="none" />
          {/* torso + green blouse + pallu */}
          <path d="M-28 -52 Q-34 -88 -26 -116 L26 -116 Q34 -88 28 -52Z" fill="#C81E2E" stroke="#8A1020" strokeWidth={1} />
          <path d="M-26 -118 Q0 -124 26 -118 L25 -96 Q0 -90 -25 -96Z" fill="#2E8A4A" />
          <path d="M-14 -96 Q0 -92 14 -96 L12 -76 Q0 -72 -12 -76Z" fill={LS.skin} />
          <path d="M-28 -118 Q0 -84 22 -54 L32 -60 Q10 -94 -16 -122Z" fill="#E03040" stroke="url(#rGold)" strokeWidth={2} />
          <path d="M-18 -122 Q0 -104 18 -122" stroke="url(#rGold)" strokeWidth={4} fill="none" />
          {Array.from({ length: 9 }, (_, i) => { const t = i / 8; return <circle key={i} cx={-16 + 32 * t} cy={-120 + Math.sin(t * Math.PI) * 18} r={1.8} fill="url(#rPearl)" />; })}
          {/* back arms: lotus (left) and blessing (right), angled out like a fan */}
          <Limb pts={[[-24, -112], [-52, -134], [-60, -164]]} w={10} c={LS.skin} line={LS.line} />
          <g transform="translate(-62,-176)"><Padma s={1.05} /></g>
          <Limb pts={[[24, -112], [52, -132], [58, -160]]} w={10} c={LS.skin} line={LS.line} />
          <Hand x={58} y={-166} r={7} c={LS.skin} line={LS.line} />
          {/* front arms: left reaches to press his feet, right rests on her knee */}
          <Limb pts={[[-22, -102], [-42, -80], [-70, -64]]} w={10} c={LS.skin} line={LS.line} />
          <Hand x={-74} y={-62} r={7} c={LS.skin} line={LS.line} />
          <Limb pts={[[22, -102], [34, -76], [26, -50]]} w={10} c={LS.skin} line={LS.line} />
          <Hand x={25} y={-46} r={7} c={LS.skin} line={LS.line} />
          {/* head */}
          <g transform="translate(0,-150) scale(0.78)"><Talk value={talkL}><Face {...LS} female tilak="bindi" lip="#C0303A" eyes="calm" blink={blink}><RoyalMukut y={-28} w={35} h={46} /></Face></Talk></g>
        </g>
      )}
      {lakshmi && <g transform={`translate(${118},${-60})`}><Padma s={0.9} /></g>}
    </g>
  );
};
```

<!-- FILE: src/scenes.anant-demo.tsx -->
```tsx
// ANANT-SHAYAN demo (6 s): Vishnu on Sheshnag with Lakshmi, Ksheer Sagar
import React from 'react';
import { Stage } from './chrome';
import { useT, blinkAt, sp } from './kit';
import { Defs, GodRays } from './deva';
import { BgVaikunth } from './bgs';
import { AnantShayan } from './anant';
type SP = { t0: number; dur: number };
const A: React.FC<SP> = ({ t0, dur }) => { const { f } = useT(t0); const k = Math.min(1, sp(f - 4)); return (
  <Stage dur={dur} push={0.07} origin="45% 60%"><Defs /><BgVaikunth f={f} />
    <GodRays cx={150} cy={430} f={f * 2} color="#FFE7A0" op={0.09 * k} n={20} />
    <AnantShayan x={262} y={790} s={0.92} f={f} blink={blinkAt(f)} halo={0.6 + 0.4 * k} /></Stage>); };
export const SCENES = [{ s: 0, e: 6, C: A }];
```

<!-- FILE: src/props.tsx -->
```tsx
// Story props: sleeping giant (Kumbhkaran), Zzz, thought/speech bubbles, flipping word card, golden scale (tarazu),
// travelling light orb, golden throne (Indrasan), and the INDRA look. Design space 540x960.
import React from 'react';
import { RoyalKing, Sparkle, R } from './royal';
import { Face, Mukut, Look } from './deva2';

/** floating Z z z rising from (x,y) while someone sleeps */
export const Zzz: React.FC<{ x: number; y: number; f: number; s?: number }> = ({ x, y, f, s = 1 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    {[0, 1, 2].map((i) => {
      const k = ((f + i * 20) % 60) / 60;
      return <text key={i} x={k * 40 + i * 6} y={-k * 90} fontFamily="Rozha" fontSize={18 + k * 22} fill="#E8F0FF" opacity={Math.sin(Math.PI * k)} style={{ fontWeight: 700 }}>Z</text>;
    })}
  </g>
);

/** Kumbhkaran-style sleeping giant: a RoyalKing lying on his back on a big bed, chest rising, Zzz above.
 *  Origin = floor under the middle of the bed; head on the LEFT. wake 0..1 opens his eyes. */
export const SleepingKing: React.FC<{ x: number; y: number; s?: number; f: number; wake?: number; beard?: boolean; dhoti?: 'crimson' | 'purple'; sash?: string; zzz?: boolean }> = ({ x, y, s = 1, f, wake = 0, beard = true, dhoti = 'purple', sash = '#C0602A', zzz = true }) => {
  const breath = 1 + Math.sin(f / 16) * 0.012;
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      {/* bed */}
      <rect x={-260} y={-70} width={520} height={50} rx={14} fill="#5A1A2A" stroke="url(#rGold)" strokeWidth={4} />
      <rect x={-250} y={-20} width={20} height={20} fill="url(#rGold)" /><rect x={230} y={-20} width={20} height={20} fill="url(#rGold)" />
      <path d="M-250 -70 Q0 -84 250 -70" stroke="#8A2A44" strokeWidth={10} fill="none" />
      <ellipse cx={-112} cy={-100} rx={56} ry={26} fill="#B0286A" stroke="#6A1440" strokeWidth={1.5} />
      {/* the giant, rotated to lie on his back (feet to the right) */}
      <g transform={`translate(225,-96) rotate(-90) scale(0.62,${0.62 * breath})`}>
        <RoyalKing x={0} y={0} s={1} f={f} blink={wake < 0.5} beard={beard} dhoti={dhoti} sash={sash} belly margin={-999} />
      </g>
      {/* blanket over the legs */}
      <path d="M40 -150 Q140 -160 250 -136 L254 -76 Q140 -70 40 -78Z" fill="#3A5A9A" stroke="url(#rGold)" strokeWidth={3} opacity={0.95} />
      {zzz && wake < 0.5 && <Zzz x={-90} y={-170} f={f} />}
    </g>
  );
};

/** cloud-shaped thought bubble with any content centred at (x,y); k 0..1 = appear */
export const ThoughtBubble: React.FC<{ x: number; y: number; k?: number; w?: number; h?: number; tail?: [number, number]; children?: React.ReactNode }> = ({ x, y, k = 1, w = 150, h = 110, tail = [-60, 90], children }) => (
  <g transform={`translate(${x},${y}) scale(${k})`} opacity={Math.min(1, k * 1.5)}>
    <circle cx={tail[0] * 0.55} cy={tail[1] * 0.55} r={9} fill="#FFF8EA" opacity={0.95} />
    <circle cx={tail[0]} cy={tail[1]} r={5} fill="#FFF8EA" opacity={0.95} />
    {[[-w * 0.35, -h * 0.25, h * 0.38], [0, -h * 0.38, h * 0.42], [w * 0.35, -h * 0.25, h * 0.38], [-w * 0.42, h * 0.12, h * 0.33], [w * 0.42, h * 0.12, h * 0.33], [0, h * 0.2, h * 0.38]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill="#FFF8EA" />)}
    <ellipse rx={w * 0.5} ry={h * 0.42} fill="#FFF8EA" />
    {children}
  </g>
);

/** speech bubble with text (Devanagari ok), tail pointing to (tx,ty) relative to the bubble centre */
export const SpeechBubble: React.FC<{ x: number; y: number; text: string; k?: number; tx?: number; ty?: number; size?: number; color?: string }> = ({ x, y, text, k = 1, tx = -60, ty = 70, size = 30, color = '#7A1020' }) => {
  const w = Math.max(110, text.length * size * 0.55);
  return (
    <g transform={`translate(${x},${y}) scale(${k})`} opacity={Math.min(1, k * 1.5)}>
      <path d={`M${-w / 2 + 30} 20 L${tx} ${ty} L${-w / 2 + 60} 20Z`} fill="#FFF8EA" stroke="#C99A3A" strokeWidth={2} />
      <rect x={-w / 2} y={-34} width={w} height={60} rx={22} fill="#FFF8EA" stroke="#C99A3A" strokeWidth={2.5} />
      <text y={8} textAnchor="middle" fontFamily="Rozha" fontSize={size} fill={color}>{text}</text>
    </g>
  );
};

/** golden throne (Indrasan / simhasan) */
export const Throne: React.FC<{ x: number; y: number; s?: number; glow?: number }> = ({ x, y, s = 1, glow = 0.5 }) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <ellipse cy={-90} rx={110} ry={110} fill="#FFE7A0" opacity={0.18 * glow} />
    <path d="M-70 0 L-70 -150 Q-70 -210 0 -222 Q70 -210 70 -150 L70 0Z" fill="url(#rGold)" stroke={R.goldE} strokeWidth={2} />
    <path d="M-52 -60 L-52 -150 Q-52 -194 0 -202 Q52 -194 52 -150 L52 -60Z" fill="#A81E2E" />
    <rect x={-84} y={-66} width={168} height={30} rx={8} fill="url(#rGoldH)" stroke={R.goldE} strokeWidth={1.5} />
    <rect x={-76} y={-36} width={16} height={36} fill="url(#rGold)" /><rect x={60} y={-36} width={16} height={36} fill="url(#rGold)" />
    <circle cy={-200} r={12} fill="url(#rRuby)" stroke={R.goldE} strokeWidth={1.5} />
    <Sparkle x={0} y={-214} r={10} /><Sparkle x={-50} y={-150} r={7} phase={2} />
  </g>
);

/** a word card that flips (like a coin) from `from` to `to` around frame `at` */
export const WordFlip: React.FC<{ x: number; y: number; f: number; at: number; from: string; to: string; size?: number }> = ({ x, y, f, at, from, to, size = 54 }) => {
  const d = 8; // flip duration in frames
  const k = Math.max(-1, Math.min(1, (f - at) / d));
  const sx = Math.abs(Math.cos((Math.max(0, Math.min(1, (f - at + d) / (2 * d)))) * Math.PI));
  const showTo = f >= at;
  return (
    <g transform={`translate(${x},${y}) scale(${Math.max(0.04, sx)},1)`}>
      <rect x={-170} y={-60} width={340} height={110} rx={20} fill={showTo ? '#3A0A14' : '#2A1A06'} stroke="url(#rGold)" strokeWidth={5} />
      <text y={size * 0.35} textAnchor="middle" fontFamily="Rozha" fontSize={size} fill={showTo ? '#FF8A7A' : '#F5C451'}>{showTo ? to : from}</text>
      {k > -1 && k < 1 && <rect x={-170} y={-60} width={340} height={110} rx={20} fill="#fff" opacity={0.25 * (1 - Math.abs(k))} />}
    </g>
  );
};

/** golden balance scale (tarazu); tilt -1..1 (+ = right pan down); optional text on each pan */
export const Tarazu: React.FC<{ x: number; y: number; s?: number; tilt?: number; left?: string; right?: string }> = ({ x, y, s = 1, tilt = 0, left, right }) => {
  const a = tilt * 14;
  const pan = (side: -1 | 1, label?: string) => {
    const px = side * 120, py = -Math.sin((a * Math.PI) / 180) * 120 * side;
    return (
      <g transform={`translate(${px},${py})`}>
        <path d="M0 0 L-46 90 M0 0 L46 90" stroke="url(#rGold)" strokeWidth={2.5} />
        <path d="M-62 90 Q0 130 62 90Z" fill="url(#rGold)" stroke={R.goldE} strokeWidth={1.5} />
        {label && <text y={84} textAnchor="middle" fontFamily="Rozha" fontSize={24} fill="#FFF4C2" stroke="#3A1A06" strokeWidth={0.6}>{label}</text>}
      </g>
    );
  };
  return (
    <g transform={`translate(${x},${y}) scale(${s})`}>
      <rect x={-8} y={0} width={16} height={260} fill="url(#rGold)" stroke={R.goldE} strokeWidth={1.5} />
      <path d="M-70 270 L70 270 L50 248 L-50 248Z" fill="url(#rGold)" stroke={R.goldE} strokeWidth={1.5} />
      <circle cy={-6} r={14} fill="url(#rDome)" stroke={R.goldE} strokeWidth={1.5} />
      <g transform={`rotate(${a})`}><rect x={-130} y={-6} width={260} height={10} rx={5} fill="url(#rGoldH)" stroke={R.goldE} strokeWidth={1} /></g>
      {pan(-1, left)}{pan(1, right)}
      <Sparkle x={0} y={-24} r={10} />
    </g>
  );
};

/** glowing orb that travels from (x1,y1) to (x2,y2) between frames a..b, with a sparkle trail */
export const LightOrb: React.FC<{ f: number; a: number; b: number; x1: number; y1: number; x2: number; y2: number; c?: string }> = ({ f, a, b, x1, y1, x2, y2, c = '#FFF4C2' }) => {
  if (f < a) return null;
  const k = Math.min(1, (f - a) / (b - a));
  const e = 1 - (1 - k) * (1 - k);
  const x = x1 + (x2 - x1) * e, y = y1 + (y2 - y1) * e - Math.sin(Math.PI * e) * 60;
  return (
    <g>
      {[0.08, 0.16, 0.24].map((d, i) => { const ee = Math.max(0, e - d); return <circle key={i} cx={x1 + (x2 - x1) * ee} cy={y1 + (y2 - y1) * ee - Math.sin(Math.PI * ee) * 60} r={10 - i * 3} fill={c} opacity={0.4 - i * 0.1} />; })}
      <circle cx={x} cy={y} r={30} fill={c} opacity={0.25} /><circle cx={x} cy={y} r={14} fill="#fff" opacity={0.9} />
      <Sparkle x={x} y={y} r={18} />
    </g>
  );
};

/* ---------- INDRA: king of the devas (fair skin, gold kavach, royal crown, vajra) ---------- */
export const Vajra: React.FC = () => (
  <g>
    <rect x={-4} y={-30} width={8} height={60} rx={3} fill="url(#rGold)" />
    {[-1, 1].map((d) => <g key={d} transform={`translate(0,${d * 34}) scale(1,${d})`}><path d="M0 0 Q-16 -10 -8 -30 Q0 -20 0 -36 Q0 -20 8 -30 Q16 -10 0 0Z" fill="url(#rGold)" stroke="#9A6414" strokeWidth={1} /></g>)}
    <circle r={7} fill="url(#rRuby)" />
  </g>
);
const iSk = { skin: '#EDB98C', skinD: '#D69A6A', line: '#7A4A28' };
export const INDRA: Look = {
  ...iSk, lower: 'dhoti', cloth: '#E8B020', clothD: '#B8860B', chest: 'kavach',
  arms: [
    { x: -50, a1: 24, a2: -10, front: true, item: <Vajra /> },
    { x: 50, a1: -18, a2: 8, front: true },
  ],
  head: <Face {...iSk} tilak="red" mustache="#2A1A10"><Mukut y={-30} w={36} h={48} /></Face>,
};
/** Indra frightened (wide eyes) */
export const INDRA_SCARED: Look = { ...INDRA, head: <Face {...iSk} tilak="red" mustache="#2A1A10" eyes="big"><Mukut y={-30} w={36} h={48} /></Face> };
```

<!-- FILE: src/scenes.kumbhkaran.tsx -->
```tsx
// KUMBHKARAN: इंद्रासन -> निद्रासन (63.2 s)
import React from 'react';
import { interpolate } from 'remotion';
import { Stage } from './chrome';
import { clamp, FPS } from './theme';
import { useT, sp, blinkAt, mouth } from './kit';
import { Defs, BgYagya, BgNight, GodRays, GlowRing, Flame, Gada } from './deva';
import { Figure, BRAHMA, SARASWATI } from './deva2';
import { RoyalKing, RoyalRishi, BgRoyalNight, Lightning, shake, Sparkle } from './royal';
import { BgForest, BgSwarg, BgCosmos, BgAshram, BgYuddh, BgTemple } from './bgs';
import { ArrowVolley, Army } from './animals';
import { SleepingKing, Zzz, ThoughtBubble, SpeechBubble, Throne, WordFlip, Tarazu, LightOrb, INDRA_SCARED } from './props';

type SP = { t0: number; dur: number };
const L = (t0: number, sec: number) => (sec - t0) * FPS; // local frame of an absolute second
/** Kumbhkaran preset: bearded giant, big belly, purple dhoti, orange sash */
const Kumbh: React.FC<{ x: number; y: number; s: number; f: number; talk?: number; sit?: boolean; closed?: boolean; angry?: boolean; armR?: [number, number]; itemR?: React.ReactNode }> = ({ x, y, s, f, talk = 0, sit, closed, angry, armR, itemR }) => (
  <RoyalKing x={x} y={y} s={s} f={f} beard belly dhoti="purple" sash="#C0602A" talk={talk} sit={sit} blink={closed || blinkAt(f + 13)} angry={angry} armR={armR} itemR={itemR} />
);
const laughPulse = (t: number, start: number, n = 6, gap = 0.22) => { const k = (t - start) / gap; return k < 0 || k > n ? 0 : Math.max(0, Math.sin(Math.PI * (k % 1))) * 0.95; };

// 1. "मैंने इंद्रासन मांगना चाहा" – he speaks; dream of the golden throne
const S1: React.FC<SP> = ({ t0, dur }) => { const { f, t } = useT(t0); const k = Math.min(1, sp(f - 10)); return (
  <Stage dur={dur} push={0.05} origin="40% 50%"><Defs /><BgForest f={f} time="sunset" />
    <GodRays cx={400} cy={260} f={f * 2} color="#FFE7A0" op={0.08 * k} />
    <ThoughtBubble x={390} y={270} k={k} w={190} h={150} tail={[-110, 120]}><g transform="translate(0,58) scale(0.48)"><Throne x={0} y={0} /></g></ThoughtBubble>
    <Kumbh x={190} y={1000} s={1.0} f={f} talk={mouth('kumbh', t)} /></Stage>); };
// 2. "पर मुंह से निकला निद्रासन। मैं कुंभकरण," – the dream bursts, the wrong word comes out
const S2: React.FC<SP> = ({ t0, dur }) => { const { f, t } = useT(t0); const out = interpolate(f, [L(t0, 4.7), L(t0, 5.2)], [1, 0], clamp); const w = Math.min(1, sp(f - L(t0, 5.45))); return (
  <Stage dur={dur} push={0.06} origin="40% 50%"><Defs /><BgForest f={f} time="sunset" />
    <g transform={shake(f, [L(t0, 5.45)], 6)}>
      {out > 0 && <ThoughtBubble x={390} y={270} k={out} w={190} h={150} tail={[-110, 120]}><g transform="translate(0,58) scale(0.48)"><Throne x={0} y={0} /></g></ThoughtBubble>}
      {f >= L(t0, 5.4) && <SpeechBubble x={370} y={300} text="निद्रासन" k={w} tx={-150} ty={190} size={40} />}
      <Kumbh x={190} y={1000} s={1.0} f={f} talk={mouth('kumbh', t)} />
    </g></Stage>); };
// 3. "रावण का भाई। सामने खड़े थे स्वयं ब्रह्मा।" – Ravan beside him, then Brahma appears in front
const S3: React.FC<SP> = ({ t0, dur }) => { const { f, t } = useT(t0); const rv = interpolate(f, [L(t0, 8.3), L(t0, 8.7)], [1, 0], clamp); const k = Math.min(1, sp(f - L(t0, 8.55), { damping: 15, stiffness: 60, mass: 1 })); return (
  <Stage dur={dur} push={0.05}><Defs /><BgForest f={f} time="sunset" />
    {rv > 0 && <g opacity={rv}><RoyalKing x={395} y={900} s={0.6} f={f} heads={10} blink={blinkAt(f)} /></g>}
    {f >= L(t0, 8.5) && <><GodRays cx={390} cy={420} f={f * 2} color="#FFE7A0" op={0.12 * k} n={20} /><GlowRing x={390} y={842} k={k} rx={90} />
      <g opacity={k}><Figure x={390} y={845 + (1 - k) * 200} s={0.76} f={f} look={BRAHMA} /></g></>}
    <Kumbh x={150} y={900} s={0.7} f={f} talk={mouth('kumbh', t)} /></Stage>); };
// 4. "जीभ मेरी थी, पर शब्द किसी और के।" – close-up; a strange light sits on his tongue
const S4: React.FC<SP> = ({ t0, dur }) => { const { f, t } = useT(t0); const g = interpolate(f, [L(t0, 12.4), L(t0, 13.0)], [0, 1], clamp); return (
  <Stage dur={dur} push={0.08} origin="50% 52%"><Defs /><BgNight f={f} />
    <Kumbh x={270} y={1010} s={1.05} f={f} talk={mouth('kumbh', t)} />
    {g > 0 && <g opacity={g}><circle cx={270} cy={544} r={16 + Math.sin(f / 4) * 3} fill="#FFE7A0" opacity={0.45} /><Sparkle x={270} y={544} r={14} /><Sparkle x={296} y={530} r={8} phase={2} /></g>}
  </Stage>); };
// 5. "वरदान साफ था, जो मांगोगे वही मिलेगा।" – Brahma grants the boon (speaks)
const S5: React.FC<SP> = ({ t0, dur }) => { const { f, t } = useT(t0); return (
  <Stage dur={dur} push={0.06} origin="50% 45%"><Defs /><BgForest f={f} time="sunset" />
    <GodRays cx={270} cy={380} f={f * 2} color="#FFE7A0" op={0.13} n={22} />
    <Figure x={270} y={1050} s={1.22} f={f} look={BRAHMA} talk={mouth('brahma', t)} /></Stage>); };
// 6. "तो सुनो, ये अचानक नहीं हुआ। कठोर तपस्या देखकर" – seated tapasya in the fire
const S6: React.FC<SP> = ({ t0, dur }) => { const { f } = useT(t0); const k = interpolate(f, [0, dur], [0.3, 1], clamp); return (
  <Stage dur={dur} push={0.07} origin="50% 60%"><Defs /><BgYagya f={f} toran={false} />
    <GodRays cx={270} cy={560} f={f * 2} color="#FFB040" op={0.12 * k} n={18} />
    {[[70, 860], [470, 860]].map(([x, y], i) => <Flame key={i} x={x} y={y} s={0.9 + 0.3 * k} f={f} seed={i} />)}
    <Kumbh x={270} y={840} s={0.95} f={f} sit closed /></Stage>); };
// 7. "देवता घबरा गए। उन्हें डर था, ये इंद्रासन मांग लेगा।" – Indra trembles beside his throne
const S7: React.FC<SP> = ({ t0, dur }) => { const { f } = useT(t0); return (
  <Stage dur={dur} push={0.05}><Defs /><BgSwarg f={f} />
    <Lightning f={f} at={[18]} x={470} flash={0.25} />
    <Throne x={385} y={800} s={0.95} glow={0.8} />
    <g transform={shake(f, [18, 60], 3)}><Figure x={150} y={840} s={0.82} f={f} look={INDRA_SCARED} /></g></Stage>); };
// 8. "प्रार्थना पर सरस्वती उसकी जीभ पर जा बैठीं" – Saraswati's light travels to his tongue
const S8: React.FC<SP> = ({ t0, dur }) => { const { f } = useT(t0); const k = Math.min(1, sp(f - 3)); return (
  <Stage dur={dur} push={0.04}><Defs /><BgForest f={f + 60} time="sunset" />
    <GodRays cx={140} cy={400} f={f * 2} color="#FFF4C2" op={0.12 * k} n={18} />
    <g opacity={k}><Figure x={140} y={860} s={0.7} f={f} look={SARASWATI} /></g>
    <Kumbh x={395} y={880} s={0.62} f={f} sit closed />
    <LightOrb f={f} a={L(t0, 28.85)} b={L(t0, 30.0)} x1={140} y1={470} x2={395} y2={703} />
    {f > L(t0, 30.0) && <g><circle cx={395} cy={703} r={26} fill="#FFF4C2" opacity={0.35} /><Sparkle x={395} y={703} r={14} /></g>}</Stage>); };
// 9. "और बस एक शब्द पलट गया।" – the word flips
const S9: React.FC<SP> = ({ t0, dur }) => { const { f } = useT(t0); return (
  <Stage dur={dur} push={0.06}><Defs /><BgCosmos f={f} />
    <WordFlip x={270} y={470} f={f} at={L(t0, 32.2)} from="इंद्रासन" to="निद्रासन" /></Stage>); };
// 10. "वाल्मीकि रामायण उत्तरकांड के अनुसार" – Valmiki with the palm-leaf scripture
const S10: React.FC<SP> = ({ t0, dur }) => { const { f } = useT(t0); return (
  <Stage dur={dur} push={0.06}><Defs /><BgAshram f={f} time="day" />
    <RoyalRishi x={270} y={830} s={1.2} f={f} blink={blinkAt(f)} /></Stage>); };
// 11. "ब्रह्मा जी ने उसे गहरी नींद का वरदान दे दिया।" – boon given, his eyes close
const S11: React.FC<SP> = ({ t0, dur }) => { const { f } = useT(t0); const sleep = f >= L(t0, 37.7); return (
  <Stage dur={dur} push={0.05}><Defs /><BgForest f={f} time="sunset" />
    <GodRays cx={150} cy={420} f={f * 2} color="#FFE7A0" op={0.12} />
    <Figure x={150} y={850} s={0.74} f={f} look={BRAHMA} />
    <Kumbh x={395} y={880} s={0.62} f={f} sit closed={sleep} />
    {f >= L(t0, 38.2) && <Zzz x={420} y={620} f={f} s={0.8} />}</Stage>); };
// 12. "रावण दौड़ा भाई के लिए गुहार लगाने।" – Ravan hurries to Brahma, then joins both hands in pranam
const S12: React.FC<SP> = ({ t0, dur }) => { const { f } = useT(t0); const x = interpolate(f, [0, 40], [440, 360], clamp); const bob = f < 40 ? Math.abs(Math.sin(f / 3)) * 6 : 0; return (
  <Stage dur={dur} push={0.05}><Defs /><BgForest f={f + 30} time="sunset" />
    <GodRays cx={140} cy={420} f={f * 2} color="#FFE7A0" op={0.1} />
    <Figure x={140} y={850} s={0.74} f={f} look={BRAHMA} />
    <RoyalKing x={x} y={900 - bob} s={0.6} f={f} heads={10} namaste={f >= 44} armL={[16, -6]} armR={[-16, 6]} blink={blinkAt(f)} /></Stage>); };
// 13. "कहा जाता है छह महीने सोना, एक दिन जागना।" – asleep in the palace; one day the eyes open
const S13: React.FC<SP> = ({ t0, dur }) => { const { f } = useT(t0); const wake = f >= L(t0, 45.7) ? 1 : 0; return (
  <Stage dur={dur} push={0.05} origin="50% 70%"><Defs /><BgRoyalNight f={f} />
    {wake > 0 && <rect width={540} height={960} fill="#FFE7A0" opacity={0.12} />}
    <SleepingKing x={270} y={800} s={0.95} f={f} wake={wake} /></Stage>); };
// 14. "सवाल ये है, वरदान था या श्राप?" – sleeping giant, the question
const S14: React.FC<SP> = ({ t0, dur }) => { const { f } = useT(t0); return (
  <Stage dur={dur} push={0.07} origin="30% 70%"><Defs /><BgNight f={f} />
    <SleepingKing x={270} y={820} s={0.98} f={f} /></Stage>); };
// 15. "जिस दिन वो जागा, युद्ध द्वार पर था।" – awake, roaring, war at the gates
const S15: React.FC<SP> = ({ t0, dur }) => { const { f, t } = useT(t0); return (
  <Stage dur={dur} push={0.05} origin="50% 40%"><Defs /><BgYuddh f={f} time="sunset" />
    <ArrowVolley f={f} start={L(t0, 52.2)} n={30} dur={30} />
    <g transform={shake(f, [L(t0, 51.0)], 6)}>
      <Kumbh x={270} y={990} s={1.0} f={f} angry talk={laughPulse(t, 50.9, 5, 0.18)} armR={[-20, 8]} itemR={<g transform="rotate(180) scale(1.6)"><Gada /></g>} />
    </g></Stage>); };
// 16. "सीख यही, मांगने से पहले शब्द तौलना।" – weigh the words
const S16: React.FC<SP> = ({ t0, dur }) => { const { f } = useT(t0); const tilt = Math.sin(f / 14) * Math.max(0, 1 - f / 90) * 0.8; return (
  <Stage dur={dur} push={0.05}><Defs /><BgTemple f={f} />
    <Tarazu x={270} y={330} s={1.1} tilt={tilt} left="इंद्रासन" right="निद्रासन" /></Stage>); };
// 17. "आज भी गहरी नींद को कुंभकरण की नींद कहते हैं।" – deep sleep, end
const S17: React.FC<SP> = ({ t0, dur }) => { const { f } = useT(t0); return (
  <Stage dur={dur} push={0.06} origin="40% 70%"><Defs /><BgNight f={f} />
    <SleepingKing x={270} y={820} s={0.98} f={f} /></Stage>); };

export const SCENES: { s: number; e: number; C: React.FC<SP> }[] = [
  { s: 0, e: 3.64, C: S1 }, { s: 3.64, e: 7.56, C: S2 }, { s: 7.56, e: 10.4, C: S3 }, { s: 10.4, e: 14.15, C: S4 },
  { s: 14.15, e: 18.3, C: S5 }, { s: 18.3, e: 22.7, C: S6 }, { s: 22.7, e: 27.15, C: S7 }, { s: 27.15, e: 30.57, C: S8 },
  { s: 30.57, e: 33.24, C: S9 }, { s: 33.24, e: 36.37, C: S10 }, { s: 36.37, e: 39.6, C: S11 }, { s: 39.6, e: 42.77, C: S12 },
  { s: 42.77, e: 46.84, C: S13 }, { s: 46.84, e: 50.55, C: S14 }, { s: 50.55, e: 53.62, C: S15 }, { s: 53.62, e: 57.35, C: S16 },
  { s: 57.35, e: 63.2, C: S17 },
];
```

<!-- FILE: src/world3d.tsx -->
```tsx
// LOW-POLY 3D WORLDS: a tiny software 3D renderer drawn as flat-shaded SVG polygons (no WebGL needed).
// Use as the BACKGROUND of a scene; the 2D cut-out puppets are drawn on top (or placed in the world with `actors`).
// World units: x right, y up, z forward. Ground is around y = 0. A standing person is ~10 units tall.
// <World3D f preset time cam actors /> draws sky + terrain + objects for a camera. Camera moves = fly-through.
import React, { useMemo } from 'react';

export type V3 = [number, number, number];
export type Cam = { x: number; y: number; z: number; yaw?: number; pitch?: number; fov?: number };
export type WTime = 'day' | 'sunset' | 'night' | 'dawn' | 'dusk' | 'interior';
export type Preset = 'void' | 'himalaya' | 'kedarnath' | 'meadow' | 'snowpeak' | 'forest' | 'battlefield' | 'riverside' | 'desert';
export type Poly = { p: V3[]; c: string; obj?: boolean; n?: V3; glow?: boolean; bias?: number; flat?: boolean; g?: number; o?: number };

const W = 540, H = 960;
export const hash = (a: number, b = 0, c = 0) => { const v = Math.sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453; return v - Math.floor(v); };
const smooth = (t: number) => t * t * (3 - 2 * t);
/** 2D value noise 0..1 */
const noise = (x: number, z: number) => {
  const xi = Math.floor(x), zi = Math.floor(z), xf = smooth(x - xi), zf = smooth(z - zi);
  const a = hash(xi, zi), b = hash(xi + 1, zi), c = hash(xi, zi + 1), d = hash(xi + 1, zi + 1);
  return a + (b - a) * xf + (c - a) * zf + (a - b - c + d) * xf * zf;
};
const fbm = (x: number, z: number) => noise(x, z) * 0.55 + noise(x * 2.1, z * 2.1) * 0.3 + noise(x * 4.3, z * 4.3) * 0.15;

export const hex = (h: string): V3 => { const n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
export const mix = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
export const rgb = (c: V3) => `rgb(${c[0] | 0},${c[1] | 0},${c[2] | 0})`;
export const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
export const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const norm = (a: V3): V3 => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
export const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

/* ---------- palettes per time of day ---------- */
type Pal = { sky: [string, string, string]; fog: string; light: V3; amb: number; dif: number; tint: string; orb?: { c: string; dir: V3; r: number } ; stars?: boolean };
const PAL: Record<WTime, Pal> = {
  day: { sky: ['#3F7FD6', '#8DBCEB', '#DCEBF6'], fog: '#C9DDF0', light: norm([-0.5, 0.85, -0.35]), amb: 0.58, dif: 0.55, tint: '#FFFFFF', orb: { c: '#FFF8DC', dir: norm([-0.6, 0.55, 1]), r: 22 } },
  dawn: { sky: ['#5A6AB0', '#E8A0A0', '#FFE0B0'], fog: '#F2CDB8', light: norm([0.7, 0.45, 0.4]), amb: 0.55, dif: 0.55, tint: '#FFE6D0', orb: { c: '#FFE8B0', dir: norm([0.5, 0.12, 1]), r: 30 } },
  sunset: { sky: ['#3A2A6A', '#D8705A', '#FFC27A'], fog: '#E8A882', light: norm([0.75, 0.35, 0.5]), amb: 0.5, dif: 0.6, tint: '#FFD0A8', orb: { c: '#FFD890', dir: norm([0.35, 0.08, 1]), r: 34 } },
  dusk: { sky: ['#2A2C6E', '#6A5AA8', '#E6A8B8'], fog: '#B8A0C8', light: norm([0.55, 0.6, -0.55]), amb: 0.56, dif: 0.52, tint: '#F4E6F0', orb: undefined },
  interior: { sky: ['#1A0E08', '#2A160C', '#3A2010'], fog: '#2A1408', light: norm([0.2, 0.7, -0.7]), amb: 0.5, dif: 0.6, tint: '#FFD8A8', orb: undefined },
  night: { sky: ['#070B22', '#16224E', '#2E3A6A'], fog: '#2A3460', light: norm([-0.4, 0.8, 0.4]), amb: 0.42, dif: 0.45, tint: '#A8BCEC', orb: { c: '#F4ECD8', dir: norm([0.45, 0.45, 1]), r: 18 }, stars: true },
};

/* ---------- camera ---------- */
const camBasis = (c: Cam) => {
  const y = ((c.yaw ?? 0) * Math.PI) / 180, p = ((c.pitch ?? -8) * Math.PI) / 180;
  return { cy: Math.cos(y), sy: Math.sin(y), cp: Math.cos(p), sp: Math.sin(p), focal: (H / 2) / Math.tan((((c.fov ?? 60) * Math.PI) / 180) / 2) };
};
type Basis = ReturnType<typeof camBasis>;
const toCam = (c: Cam, b: Basis, q: V3): V3 => {
  const dx = q[0] - c.x, dy = q[1] - c.y, dz = q[2] - c.z;
  const x1 = dx * b.cy - dz * b.sy, z1 = dx * b.sy + dz * b.cy;
  return [x1, dy * b.cp - z1 * b.sp, dy * b.sp + z1 * b.cp];
};
const NEAR = 0.6;
/** world point -> screen {x, y, z (depth), k (px per world unit at that depth)}; null if behind the camera */
export const project = (c: Cam, q: V3) => {
  const b = camBasis(c), v = toCam(c, b, q);
  if (v[2] < NEAR) return null;
  return { x: W / 2 + (v[0] / v[2]) * b.focal, y: H / 2 - (v[1] / v[2]) * b.focal, z: v[2], k: b.focal / v[2] };
};
/** clip a camera-space polygon against the near plane */
const clipNear = (ps: V3[]): V3[] => {
  const out: V3[] = [];
  for (let i = 0; i < ps.length; i++) {
    const a = ps[i], b = ps[(i + 1) % ps.length], ia = a[2] >= NEAR, ib = b[2] >= NEAR;
    if (ia) out.push(a);
    if (ia !== ib) { const t = (NEAR - a[2]) / (b[2] - a[2]); out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, NEAR]); }
  }
  return out;
};

/* ---------- camera moves ---------- */
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const easeIO = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);
/** keyframed camera: keys = [[frame, cam], ...] (eased between keys). Classic fly-through. */
export const camPath = (f: number, keys: [number, Cam][]): Cam => {
  if (f <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    const [f0, a] = keys[i - 1], [f1, b] = keys[i];
    if (f <= f1) {
      const t = easeIO((f - f0) / (f1 - f0));
      return { x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t), z: lerp(a.z, b.z, t), yaw: lerp(a.yaw ?? 0, b.yaw ?? 0, t), pitch: lerp(a.pitch ?? -8, b.pitch ?? -8, t), fov: lerp(a.fov ?? 60, b.fov ?? 60, t) };
    }
  }
  return keys[keys.length - 1][1];
};
/** orbit around a world point (deg per frame `speed`), radius r, height h, looking at the point */
export const camOrbit = (f: number, at: V3, r = 60, h = 25, speed = 0.25, start = 180): Cam => {
  const a = ((start + f * speed) * Math.PI) / 180;
  const x = at[0] + Math.sin(a) * r, z = at[2] + Math.cos(a) * r;
  return camLookAt([x, at[1] + h, z], at);
};
/** a camera at `from` looking at `to` */
export const camLookAt = (from: V3, to: V3, fov = 60): Cam => {
  const d = sub(to, from);
  return { x: from[0], y: from[1], z: from[2], yaw: (Math.atan2(d[0], d[2]) * 180) / Math.PI, pitch: (Math.atan2(d[1], Math.hypot(d[0], d[2])) * 180) / Math.PI, fov };
};

/* ---------- geometry builders ---------- */
export const ring = (cx: number, y: number, cz: number, r: number, n: number, rot = 0, jit = 0, seed = 0): V3[] =>
  Array.from({ length: n }, (_, i) => { const a = rot + (i / n) * Math.PI * 2, rr = r * (1 + (hash(seed, i) - 0.5) * jit); return [cx + Math.cos(a) * rr, y, cz + Math.sin(a) * rr]; });
/** solid between rings (each ring same n); last ring may be a single apex point */
export const loft = (out: Poly[], rings: V3[][], cols: string[], center: V3) => {
  for (let k = 0; k < rings.length - 1; k++) {
    const A = rings[k], B = rings[k + 1], n = A.length;
    for (let i = 0; i < n; i++) {
      const a = A[i], b = A[(i + 1) % n];
      if (B.length === 1) out.push(fix({ p: [a, b, B[0]], c: cols[k], obj: true }, center));
      else out.push(fix({ p: [a, b, B[(i + 1) % n], B[i]], c: cols[k], obj: true }, center));
    }
  }
};
/** orient the face normal outward from `center` (lighting is then independent of winding) */
export const fix = (q: Poly, center: V3): Poly => {
  let n = norm(cross(sub(q.p[1], q.p[0]), sub(q.p[2], q.p[0])));
  const m = q.p.reduce((s, v) => [s[0] + v[0] / q.p.length, s[1] + v[1] / q.p.length, s[2] + v[2] / q.p.length] as V3, [0, 0, 0] as V3);
  if (dot(n, sub(m, center)) < 0) n = [-n[0], -n[1], -n[2]];
  q.n = n; return q;
};
export const box = (out: Poly[], x: number, y: number, z: number, w: number, h: number, d: number, c: string, top = c) => {
  const x0 = x - w / 2, x1 = x + w / 2, z0 = z - d / 2, z1 = z + d / 2, y1 = y + h, ctr: V3 = [x, y + h / 2, z];
  const f = (p: V3[], col: string) => out.push(fix({ p, c: col, obj: true }, ctr));
  f([[x0, y, z0], [x1, y, z0], [x1, y1, z0], [x0, y1, z0]], c);
  f([[x0, y, z1], [x1, y, z1], [x1, y1, z1], [x0, y1, z1]], c);
  f([[x0, y, z0], [x0, y, z1], [x0, y1, z1], [x0, y1, z0]], c);
  f([[x1, y, z0], [x1, y, z1], [x1, y1, z1], [x1, y1, z0]], c);
  f([[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], top);
};
export const pine = (out: Poly[], x: number, y: number, z: number, h: number, seed: number, snow = false) => {
  const g = ['#1F5A36', '#24673C', '#2B7444', '#1A4E30'][Math.floor(hash(seed, 3) * 4)];
  loft(out, [ring(x, y, z, h * 0.05, 5), ring(x, y + h * 0.3, z, h * 0.05, 5)], ['#5A3A22'], [x, y + h * 0.15, z]);
  const tiers = 3;
  for (let t = 0; t < tiers; t++) {
    const yb = y + h * (0.22 + t * 0.24), r = h * (0.36 - t * 0.09), top = yb + h * (0.42 - t * 0.04);
    loft(out, [ring(x, yb, z, r, 6, seed + t, 0.25, seed * 7 + t), [[x, top, z]]], [snow && t === tiers - 1 ? '#EEF3F8' : g], [x, yb + h * 0.1, z]);
  }
};
export const bushTree = (out: Poly[], x: number, y: number, z: number, h: number, seed: number, col = '#3E8A3A') => {
  loft(out, [ring(x, y, z, h * 0.06, 5), ring(x, y + h * 0.45, z, h * 0.05, 5)], ['#6A4428'], [x, y + h * 0.2, z]);
  const cy = y + h * 0.68, r = h * 0.34;
  loft(out, [[[x, cy - r * 0.8, z]], ring(x, cy - r * 0.2, z, r, 7, seed, 0.3, seed), ring(x, cy + r * 0.45, z, r * 0.75, 7, seed + 0.4, 0.3, seed + 1), [[x, cy + r * 1.05, z]]].map((r0) => r0) as V3[][], [col, col, col], [x, cy, z]);
};
export const rock = (out: Poly[], x: number, y: number, z: number, r: number, seed: number, col = '#7C7F88') => {
  loft(out, [ring(x, y - r * 0.2, z, r, 6, seed, 0.4, seed), ring(x, y + r * 0.5, z, r * 0.7, 6, seed + 0.5, 0.4, seed + 3), [[x + r * 0.1, y + r * 0.9, z]]], [col, col], [x, y + r * 0.3, z]);
};
/** jagged snow-capped peak */
export const peak = (out: Poly[], x: number, z: number, r: number, h: number, seed: number, rockC = '#6E7894', snowC = '#F1F5FB', snowLine = 0.45) => {
  const n = 9, base = ring(x, -4, z, r, n, seed, 0.35, seed), mid = ring(x, h * snowLine, z, r * (1 - snowLine) * 0.95, n, seed + 0.3, 0.5, seed + 9);
  const hi = ring(x, h * (snowLine + (1 - snowLine) * 0.55), z, r * 0.22, n, seed + 0.6, 0.6, seed + 4);
  loft(out, [base, mid, hi, [[x + r * 0.05, h, z]]], [rockC, snowC, snowC], [x, h * 0.3, z]);
};
/** Kedarnath-style stone temple: plinth, garbhagriha with stepped shikhara + kalash, front mandapa with sloped roof, flag. Faces -z (toward camera). */
export const temple = (out: Poly[], x: number, y: number, z: number, s = 1) => {
  const st = '#8E8A86', stD = '#6E6A68', stL = '#A8A49E';
  box(out, x, y, z, 26 * s, 2 * s, 34 * s, stD, stL);
  box(out, x, y + 2 * s, z, 22 * s, 1.5 * s, 30 * s, stD, stL);
  box(out, x, y + 3.5 * s, z + 5 * s, 16 * s, 12 * s, 16 * s, st);
  let yy = y + 15.5 * s;
  for (let i = 0; i < 5; i++) { const w = (16 - i * 2.2) * s; box(out, x, yy, z + 5 * s, w, 3 * s, w, i % 2 ? st : stL); yy += 3 * s; }
  loft(out, [ring(x, yy, z + 5 * s, 5.4 * s, 4, Math.PI / 4), [[x, yy + 9 * s, z + 5 * s]]], [stL], [x, yy + 3 * s, z + 5 * s]);
  loft(out, [ring(x, yy + 8.5 * s, z + 5 * s, 1.2 * s, 6), ring(x, yy + 10.5 * s, z + 5 * s, 1.5 * s, 6), [[x, yy + 12.5 * s, z + 5 * s]]], ['#E0B040', '#F2C852'], [x, yy + 10 * s, z + 5 * s]);
  box(out, x, y + 3.5 * s, z - 7 * s, 14 * s, 8 * s, 10 * s, st);
  const r0 = y + 11.5 * s, x0 = x - 8 * s, x1 = x + 8 * s, z0 = z - 13 * s, z1 = z - 1 * s, ctr: V3 = [x, r0 + 2 * s, z - 7 * s];
  out.push(fix({ p: [[x0, r0, z0], [x1, r0, z0], [x1, r0 + 5 * s, z1], [x0, r0 + 5 * s, z1]], c: stL, obj: true }, ctr));
  out.push(fix({ p: [[x0, r0, z0], [x0, r0 + 5 * s, z1], [x0, r0, z1]], c: stD, obj: true }, ctr));
  out.push(fix({ p: [[x1, r0, z0], [x1, r0 + 5 * s, z1], [x1, r0, z1]], c: stD, obj: true }, ctr));
  box(out, x, y + 3.5 * s, z - 12.05 * s, 5 * s, 6 * s, 0.2 * s, '#2A2020');
  box(out, x + 9 * s, y + 3.5 * s, z - 13 * s, 0.4 * s, 20 * s, 0.4 * s, '#5A3A22');
  out.push({ p: [[x + 9 * s, y + 23.5 * s, z - 13 * s], [x + 15 * s, y + 21.5 * s, z - 13 * s], [x + 9 * s, y + 19.5 * s, z - 13 * s]], c: '#F07A1E', obj: true, n: [0, 0, -1] });
};
export const hut = (out: Poly[], x: number, y: number, z: number, s = 1, wall = '#C89A5A', roof = '#8A5A2A') => {
  box(out, x, y, z, 10 * s, 6 * s, 8 * s, wall);
  const r0 = y + 6 * s, ctr: V3 = [x, r0 + 2, z];
  out.push(fix({ p: [[x - 6 * s, r0, z - 5 * s], [x + 6 * s, r0, z - 5 * s], [x + 6 * s, r0 + 4 * s, z], [x - 6 * s, r0 + 4 * s, z]], c: roof, obj: true }, ctr));
  out.push(fix({ p: [[x - 6 * s, r0, z + 5 * s], [x + 6 * s, r0, z + 5 * s], [x + 6 * s, r0 + 4 * s, z], [x - 6 * s, r0 + 4 * s, z]], c: roof, obj: true }, ctr));
  box(out, x, y, z - 4.05 * s, 2.4 * s, 4 * s, 0.2 * s, '#3A2414');
};

/* ---------- presets: height function + colours + objects ---------- */
type World = { polys: Poly[]; h: (x: number, z: number) => number };
const GRID = { x0: -380, x1: 380, z0: -380, z1: 760, step: 22 };
const buildWorld = (preset: Preset, seed: number): World => {
  const polys: Poly[] = [];
  if (preset === 'void') return { polys, h: () => 0 };
  const S = seed * 13.7;
  const river = (x: number, z: number) => Math.abs(x - (Math.sin(z / 90 + S) * 40 + 70));
  const cfg = {
    himalaya: { amp: 26, freq: 1 / 110, rise: 0.07, ground: ['#5E9A48', '#6FAE52', '#4E8A3E'], high: '#8A8E80', snow: 42, trees: 130, rocks: 40, peaks: true, river: true },
    kedarnath: { amp: 20, freq: 1 / 120, rise: 0.06, ground: ['#5E9A48', '#6FAE52', '#4E8A3E'], high: '#8A8E80', snow: 40, trees: 90, rocks: 34, peaks: true, river: true },
    meadow: { amp: 12, freq: 1 / 130, rise: 0.03, ground: ['#6FB24E', '#82C05A', '#5EA044'], high: '#6FAE52', snow: 999, trees: 60, rocks: 18, peaks: true, river: false },
    snowpeak: { amp: 18, freq: 1 / 120, rise: 0.06, ground: ['#E6EDF6', '#F4F7FB', '#D2DCEA'], high: '#C8D2E2', snow: -99, trees: 70, rocks: 45, peaks: true, river: false },
    forest: { amp: 14, freq: 1 / 120, rise: 0.03, ground: ['#3E7A34', '#4A8A3C', '#356C2E'], high: '#3E7A34', snow: 999, trees: 260, rocks: 24, peaks: false, river: false },
    battlefield: { amp: 6, freq: 1 / 140, rise: 0.02, ground: ['#9A6A40', '#A8784A', '#8A5E38'], high: '#7A5A3A', snow: 999, trees: 0, rocks: 18, peaks: false, river: false },
    riverside: { amp: 10, freq: 1 / 120, rise: 0.03, ground: ['#6FAE52', '#7CB85A', '#5E9A48'], high: '#7A8A60', snow: 999, trees: 90, rocks: 26, peaks: true, river: true },
    desert: { amp: 10, freq: 1 / 100, rise: 0.02, ground: ['#E0B070', '#EABE80', '#D4A262'], high: '#C89A5A', snow: 999, trees: 0, rocks: 10, peaks: false, river: false },
  }[preset];
  const flat = (x: number, z: number) => (preset === 'kedarnath' ? Math.max(0, 1 - Math.hypot(x, z - 260) / 70) : 0); // temple plateau
  const h = (x: number, z: number) => {
    let y = (fbm(x * cfg.freq + S, z * cfg.freq) - 0.45) * cfg.amp * 2 + Math.max(0, z - 120) * cfg.rise + Math.abs(x) * cfg.rise * 0.35;
    if (cfg.river) { const r = river(x, z); if (r < 26) y -= (1 - r / 26) * 5; }
    if (preset === 'himalaya' || preset === 'snowpeak') { const p = Math.abs(x + Math.sin(z / 70) * 18); if (p < 14) y = y * 0.6; } // trail valley
    const fl = flat(x, z); y = y * (1 - fl) + 8 * fl;
    return y;
  };
  // terrain grid (two triangles per cell, flat shaded)
  const { x0, x1, z0, z1, step } = GRID;
  for (let z = z0; z < z1; z += step) for (let x = x0; x < x1; x += step) {
    const a: V3 = [x, h(x, z), z], b: V3 = [x + step, h(x + step, z), z], c: V3 = [x + step, h(x + step, z + step), z + step], d: V3 = [x, h(x, z + step), z + step];
    for (const [tri, k] of [[[a, b, c], 0], [[a, c, d], 1]] as [V3[], number][]) {
      const my = (tri[0][1] + tri[1][1] + tri[2][1]) / 3, mx = (tri[0][0] + tri[1][0] + tri[2][0]) / 3, mz = (tri[0][2] + tri[1][2] + tri[2][2]) / 3;
      let c0 = cfg.ground[Math.floor(hash(x, z, k) * 3)];
      if (my > cfg.snow) c0 = hash(x, z, 9) > 0.3 ? '#EEF3F9' : '#D8E2EE';
      else if (my > cfg.snow - 10) c0 = cfg.high;
      if (cfg.river && river(mx, mz) < 12) c0 = hash(x, z, k) > 0.5 ? '#4E9AD8' : '#5AA8E2';
      let n = norm(cross(sub(tri[1], tri[0]), sub(tri[2], tri[0]))); if (n[1] < 0) n = [-n[0], -n[1], -n[2]];
      polys.push({ p: tri, c: c0, n });
    }
  }
  // far mountain range (always beyond the grid)
  // mountain range in a full ring around the valley, so every camera direction shows peaks on the horizon
  if (cfg.peaks) for (let i = 0; i < 26; i++) {
    const a = (i / 26) * Math.PI * 2 + hash(i, seed) * 0.15, R = 820 + hash(i, 2, seed) * 260;
    const x = Math.sin(a) * R, z = 200 + Math.cos(a) * R;
    const big = (preset === 'meadow' || preset === 'riverside' ? 0.75 : 1) * (0.75 + 0.5 * Math.max(0, Math.cos(a)));
    peak(polys, x, z, 120 + hash(i, 4) * 80, (140 + hash(i, 5, seed) * 150) * big, i + seed, preset === 'meadow' ? '#5E8A6A' : '#6E7894', '#F1F5FB', preset === 'meadow' ? 0.62 : 0.42);
  }
  if (preset === 'snowpeak') for (let i = 0; i < 6; i++) peak(polys, -200 + i * 80, 400 + hash(i, 8) * 150, 60, 90 + hash(i, 9) * 60, i + 50);
  // trees + rocks scattered (not on the trail / river / temple plateau)
  const free = (x: number, z: number) => !(cfg.river && river(x, z) < 22) && Math.abs(x + Math.sin(z / 70) * 18) > 22 && flat(x, z) < 0.05;
  for (let i = 0; i < cfg.trees; i++) {
    const x = (hash(i, 11, seed) - 0.5) * 700, z = -340 + hash(i, 12, seed) * 1060;
    if (!free(x, z)) continue;
    const y = h(x, z), size = 14 + hash(i, 13) * 12;
    if (y > cfg.snow + 6) continue;
    if (preset === 'meadow' || preset === 'riverside') bushTree(polys, x, y, z, size, i); else pine(polys, x, y, z, size + 4, i, preset === 'snowpeak' || y > cfg.snow - 12);
  }
  for (let i = 0; i < cfg.rocks; i++) {
    const x = (hash(i, 21, seed) - 0.5) * 700, z = -340 + hash(i, 22, seed) * 1060;
    if (!free(x, z)) continue;
    rock(polys, x, h(x, z), z, 2 + hash(i, 23) * 5, i, preset === 'desert' ? '#B8905A' : preset === 'snowpeak' ? '#8A93A6' : '#7C7F88');
  }
  if (preset === 'kedarnath' && seed !== 99) {
    temple(polys, 0, 8, 270, 1.4);
    for (let i = 0; i < 6; i++) hut(polys, (i % 2 ? 1 : -1) * (48 + i * 10), 8, 230 + i * 14, 0.9, '#B8B0A0', '#6A5A4A');
  }
  if (preset === 'meadow' || preset === 'riverside') for (let i = 0; i < 3; i++) hut(polys, -120 + i * 110, h(-120 + i * 110, 300 + i * 40), 300 + i * 40, 1.1);
  return { polys, h };
};

/* ---------- the renderer ---------- */
export type Actor = { at: V3; render: (sx: number, sy: number, k: number) => React.ReactNode; bias?: number };
export type WorldProps = { f: number; cam: Cam; preset?: Preset; time?: WTime; seed?: number; actors?: Actor[]; clouds?: boolean; extra?: (out: Poly[], h: (x: number, z: number) => number) => void; dyn?: Poly[]; fog?: [number, number, number]; overSky?: React.ReactNode; noGroundFill?: boolean };

export const World3D: React.FC<WorldProps> = ({ f, cam, preset = 'himalaya', time = 'day', seed = 1, actors = [], clouds = true, extra, dyn = [], fog: fogP = [120, 900, 0.85], overSky, noGroundFill }) => {
  const world = useMemo(() => buildWorld(preset, seed), [preset, seed]);
  const extraPolys = useMemo(() => { const o: Poly[] = []; extra?.(o, world.h); return o; }, [extra, world]);
  const P = PAL[time];
  const b = camBasis(cam);
  const fogC = hex(P.fog), tint = hex(P.tint);
  const items: { z: number; el: React.ReactNode; g?: number; o?: number }[] = [];
  // drifting low-poly clouds
  const cl: Poly[] = [];
  if (clouds && time !== 'night' && time !== 'interior') for (let i = 0; i < 7; i++) {
    const x = ((hash(i, 31, seed) * 900 + f * 0.25) % 900) - 450, z = 300 + hash(i, 32) * 500, y = 110 + hash(i, 33) * 60, r = 26 + hash(i, 34) * 22;
    loft(cl, [[[x, y - r * 0.25, z]], ring(x, y, z, r, 7, i, 0.3, i), ring(x, y + r * 0.3, z, r * 0.6, 7, i + 1, 0.3, i + 2), [[x, y + r * 0.5, z]]], ['#FFFFFF', '#F4F6FA', '#FFFFFF'], [x, y, z]);
  }
  const all = world.polys.concat(extraPolys, cl, dyn);
  for (let i = 0; i < all.length; i++) {
    const q = all[i];
    const cp = q.p.map((v) => toCam(cam, b, v));
    if (cp.every((v) => v[2] < NEAR)) continue;
    const cc = cp.some((v) => v[2] < NEAR) ? clipNear(cp) : cp;
    if (cc.length < 3) continue;
    const pts = cc.map((v) => [W / 2 + (v[0] / v[2]) * b.focal, H / 2 - (v[1] / v[2]) * b.focal]);
    let minx = 1e9, maxx = -1e9, miny = 1e9, maxy = -1e9;
    for (const [x, y] of pts) { if (x < minx) minx = x; if (x > maxx) maxx = x; if (y < miny) miny = y; if (y > maxy) maxy = y; }
    if (maxx < -20 || minx > W + 20 || maxy < -20 || miny > H + 20) continue;
    const zAvg = cc.reduce((s, v) => s + v[2], 0) / cc.length;
    const dist = Math.hypot(q.p[0][0] - cam.x, q.p[0][1] - cam.y, q.p[0][2] - cam.z);
    const lit = q.flat ? 1 : P.amb + P.dif * Math.max(0, dot(q.n ?? [0, 1, 0], P.light));
    const jit = 0.95 + hash(i, 77) * 0.1;
    let col = hex(q.c).map((v) => v * lit * jit) as V3;
    col = [col[0] * tint[0] / 255, col[1] * tint[1] / 255, col[2] * tint[2] / 255];
    const fog = Math.min(fogP[2], Math.max(0, (dist - fogP[0]) / fogP[1]));
    col = mix(col, fogC, fog);
    const fill = rgb(col);
    items.push({ g: q.g, o: q.o, z: zAvg - (q.bias ?? (q.obj ? 2.5 : 0)), el: <path key={i} d={'M' + pts.map((p) => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' L') + 'Z'} fill={fill} stroke={fill} strokeWidth={0.7} strokeLinejoin="round" /> });
  }
  actors.forEach((a, i) => {
    const p = project(cam, a.at);
    if (p) items.push({ z: p.z - (a.bias ?? 6), el: <g key={`a${i}`}>{a.render(p.x, p.y, p.k)}</g> });
  });
  // grouped polys (a wall + its bricks) share one depth and keep their build order inside the group
  const gz: Record<number, [number, number]> = {};
  for (const it of items) if (it.g !== undefined) { const a = gz[it.g] ?? (gz[it.g] = [0, 0]); a[0] += it.z; a[1]++; }
  for (const it of items) if (it.g !== undefined) it.z = gz[it.g][0] / gz[it.g][1];
  items.sort((u, v) => (v.z - u.z) || ((u.o ?? 0) - (v.o ?? 0)));
  // sky
  const sid = `wsky${preset}${time}`;
  const horizonY = H / 2 + Math.tan(((cam.pitch ?? -8) * Math.PI) / 180) * b.focal;
  let orb: React.ReactNode = null;
  if (P.orb) {
    const d = P.orb.dir, op = project({ ...cam, x: 0, y: 0, z: 0 }, [d[0] * 1000, d[1] * 1000, d[2] * 1000]);
    if (op) orb = <g transform={`translate(${op.x},${op.y})`}><circle r={P.orb.r * 3.2} fill={P.orb.c} opacity={0.1} /><circle r={P.orb.r * 1.8} fill={P.orb.c} opacity={0.18} /><circle r={P.orb.r} fill={P.orb.c} /></g>;
  }
  return (
    <g>
      <defs><linearGradient id={sid} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={P.sky[0]} /><stop offset={Math.max(0.1, Math.min(0.9, horizonY / H - 0.25))} stopColor={P.sky[1]} /><stop offset={Math.max(0.15, Math.min(0.98, horizonY / H))} stopColor={P.sky[2]} /><stop offset="1" stopColor={P.sky[2]} />
      </linearGradient></defs>
      <rect width={W} height={H} fill={`url(#${sid})`} />
      {P.stars && Array.from({ length: 70 }, (_, i) => <circle key={i} cx={hash(i, 1) * W} cy={hash(i, 2) * Math.max(80, horizonY)} r={0.6 + hash(i, 3) * 1.2} fill="#fff" opacity={0.3 + 0.6 * Math.abs(Math.sin(f / 25 + i))} />)}
      {orb}
      {overSky}
      {!noGroundFill && <rect y={Math.max(0, horizonY)} width={W} height={H} fill={rgb(mix(hex(cfgGround(preset)), fogC, 0.35))} />}
      {items.map((it) => it.el)}
    </g>
  );
};
const cfgGround = (p: Preset) => (p === 'snowpeak' ? '#E6EDF6' : p === 'battlefield' ? '#9A6A40' : p === 'desert' ? '#E0B070' : p === 'forest' ? '#3E7A34' : '#5E9A48');

/** ground height of a preset at (x,z): stand actors on the terrain with at={[x, groundY('himalaya',1,x,z), z]} */
const cache: Record<string, World> = {};
export const groundY = (preset: Preset, seed: number, x: number, z: number) => {
  const k = preset + seed; if (!cache[k]) cache[k] = buildWorld(preset, seed);
  return cache[k].h(x, z);
};

/** helper to draw a 2D puppet standing at a world point: puppet origin = feet; worldH = height in world units (person ~10). natural = puppet height in design px at s=1 (~560 for Figure/RoyalKing). */
export const puppet = (worldH: number, node: (x: number, y: number, s: number) => React.ReactNode, natural = 560) =>
  (sx: number, sy: number, k: number) => node(sx, sy, (worldH * k) / natural);
```

<!-- FILE: src/scenes.world-demo.tsx -->
```tsx
// 3D WORLD DEMO (16 s): low-poly 3D backgrounds with camera fly-throughs + 2D puppets standing in the world.
// To preview: copy to scenes.tsx and set TOTAL = 16, CAPS/TITLES/SFX = [] in data.ts.
import React from 'react';
import { Stage } from './chrome';
import { useT, blinkAt, sp } from './kit';
import { Defs, Shiv, Snow, GodRays } from './deva';
import { RoyalKing } from './royal';
import { World3D, camPath, camOrbit, camLookAt, groundY, puppet } from './world3d';

type SP = { t0: number; dur: number };

// 1. Kedarnath: camera glides in low over the valley toward the stone temple (establishing shot)
const S1: React.FC<SP> = ({ t0, dur }) => {
  const { f } = useT(t0);
  const cam = camPath(f, [[0, { x: 20, y: 46, z: -40, yaw: -4, pitch: -10, fov: 62 }], [dur, { x: 4, y: 30, z: 150, yaw: -1, pitch: -6, fov: 56 }]]);
  return <Stage dur={dur} push={0}><Defs /><World3D f={f} preset="kedarnath" time="day" cam={cam} /><Snow f={f} n={18} /></Stage>;
};

// 2. Himalaya trail: five figures walk up the path toward the camera, which drifts back ahead of them
const S2: React.FC<SP> = ({ t0, dur }) => {
  const { f } = useT(t0);
  const walk = f * 0.35;
  const actors = [0, 1, 2, 3, 4].map((i) => {
    const z = 40 + walk + i * 12, x = -Math.sin(z / 70) * 18 + (i % 2 ? 2 : -2);
    const bob = Math.abs(Math.sin(f / 5 + i)) * 0.6;
    return { at: [x, groundY('himalaya', 1, x, z) + bob, z] as [number, number, number], render: puppet(11, (sx, sy, s) => <RoyalKing x={sx} y={sy} s={s} f={f + i * 9} beard={i === 0} dhoti={i % 2 ? 'purple' : 'crimson'} margin={-999} />) };
  });
  const lead = 40 + walk;
  // camera walks backwards ahead of the group, a little above, looking at them (puppets face the viewer)
  const cz = lead + 95;
  const cam = camLookAt([-Math.sin(cz / 70) * 18 + 6, groundY('himalaya', 1, 0, cz) + 22, cz], [-Math.sin((lead + 20) / 70) * 18, groundY('himalaya', 1, 0, lead + 20) + 4, lead + 20], 56);
  return <Stage dur={dur} push={0}><Defs /><World3D f={f} preset="himalaya" time="day" cam={cam} actors={actors} /><Snow f={f} n={30} /></Stage>;
};

// 3. Meadow: Shiv stands on the green slope, camera slowly orbits around him (hero shot)
const S3: React.FC<SP> = ({ t0, dur }) => {
  const { f } = useT(t0);
  const at: [number, number, number] = [0, groundY('meadow', 2, 0, 120), 120];
  const cam = camOrbit(f, [at[0], at[1] + 9, at[2]], 34, 2, 0.35, 160);
  const k = Math.min(1, sp(f - 6));
  return (
    <Stage dur={dur} push={0}><Defs />
      <World3D f={f} preset="meadow" time="sunset" seed={2} cam={{ ...cam, fov: 58 }}
        actors={[{ at, render: puppet(13, (sx, sy, s) => <Shiv x={sx} y={sy} s={s} f={f} blink={blinkAt(f)} calm halo={k} bless={k} />) }]} />
      <GodRays cx={270} cy={300} f={f} color="#FFE2A0" op={0.06 * k} />
    </Stage>
  );
};

// 4. Snow peaks at night: high crane shot sweeping over the ridges
const S4: React.FC<SP> = ({ t0, dur }) => {
  const { f } = useT(t0);
  const cam = camPath(f, [[0, { x: -60, y: 70, z: -60, yaw: 18, pitch: -14, fov: 60 }], [dur, { x: 30, y: 90, z: 80, yaw: -12, pitch: -10, fov: 60 }]]);
  return <Stage dur={dur} push={0}><Defs /><World3D f={f} preset="snowpeak" time="night" seed={3} cam={cam} /><Snow f={f} n={45} /></Stage>;
};

export const SCENES: { s: number; e: number; C: React.FC<SP> }[] = [
  { s: 0, e: 4, C: S1 }, { s: 4, e: 8, C: S2 }, { s: 8, e: 12, C: S3 }, { s: 12, e: 16, C: S4 },
];
```

<!-- FILE: src/toon/kit3d.tsx -->
```tsx
// REAL 3D (three.js via @remotion/three), toon / cel-shaded look like the reference reels.
// Render with --gl=swiftshader (works headless). Scenes: <Scene3D> = sky gradient + ThreeCanvas + 2D overlay (svg 540x960).
import React, { useLayoutEffect, useMemo } from 'react';
import * as THREE from 'three';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { ThreeCanvas } from '@remotion/three';
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';
import { useThree } from '@react-three/fiber';

export type V3 = [number, number, number];
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const ease = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
export const hash = (a: number, b = 0, c = 0) => { const v = Math.sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453; return v - Math.floor(v); };
const sm = (t: number) => t * t * (3 - 2 * t);
export const noise2 = (x: number, z: number) => {
  const xi = Math.floor(x), zi = Math.floor(z), xf = sm(x - xi), zf = sm(z - zi);
  const a = hash(xi, zi), b = hash(xi + 1, zi), c = hash(xi, zi + 1), d = hash(xi + 1, zi + 1);
  return a + (b - a) * xf + (c - a) * zf + (a - b - c + d) * xf * zf;
};
export const fbm = (x: number, z: number) => noise2(x, z) * 0.55 + noise2(x * 2.07, z * 2.07) * 0.28 + noise2(x * 4.3, z * 4.3) * 0.17;

/* ---------- camera ---------- */
export type Shot = { pos: V3; look: V3; fov?: number };
/** eased camera between keyframes [[frame, shot], ...] */
export const shotPath = (f: number, keys: [number, Shot][]): Shot => {
  if (f <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    const [f0, a] = keys[i - 1], [f1, b] = keys[i];
    if (f <= f1) {
      const t = ease((f - f0) / (f1 - f0));
      return { pos: a.pos.map((v, k) => lerp(v, b.pos[k], t)) as V3, look: a.look.map((v, k) => lerp(v, b.look[k], t)) as V3, fov: lerp(a.fov ?? 50, b.fov ?? 50, t) };
    }
  }
  return keys[keys.length - 1][1];
};
/** cinematic camera: close shots are pulled back a little (characters never too big on a phone screen)
 *  and every shot gets a gentle hand-held float, like a film / game camera. pullback=false to disable. */
export const CamRig: React.FC<{ shot: Shot; pullback?: boolean; float?: number }> = ({ shot, pullback = true, float = 1 }) => {
  const cam = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  const fr = useCurrentFrame();
  useLayoutEffect(() => {
    const [px, py, pz] = shot.pos, [lx, ly, lz] = shot.look;
    let dx = px - lx, dy = py - ly, dz = pz - lz; const d = Math.hypot(dx, dy, dz) || 1;
    const d2 = pullback ? d + 6 * (1 - Math.min(1, d / 30)) : d; dx *= d2 / d; dy *= d2 / d; dz *= d2 / d;
    const a = float * 0.012 * d2, t = fr / 30;
    cam.position.set(lx + dx + Math.sin(t * 0.7) * a, ly + dy + Math.sin(t * 0.93 + 1.3) * a * 0.6, lz + dz + Math.sin(t * 0.51 + 2.1) * a * 0.5);
    cam.fov = shot.fov ?? 50; cam.near = 0.3; cam.far = 6000;
    cam.updateProjectionMatrix(); cam.lookAt(lx + Math.sin(t * 0.61 + 0.5) * a * 0.3, ly + Math.sin(t * 0.83) * a * 0.2, lz);
  });
  return null;
};

/* ---------- toon materials ---------- */
let gradCache: THREE.DataTexture | null = null;
export const toonGrad = () => {
  if (gradCache) return gradCache;
  const t = new THREE.DataTexture(new Uint8Array([70, 70, 70, 255, 140, 140, 140, 255, 205, 205, 205, 255, 255, 255, 255, 255]), 4, 1, THREE.RGBAFormat);
  t.minFilter = THREE.NearestFilter; t.magFilter = THREE.NearestFilter; t.generateMipmaps = false; t.needsUpdate = true;
  return (gradCache = t);
};
const matCache: Record<string, THREE.Material> = {};
/** cached toon material by colour (+ optional map / emissive) */
export const toon = (color: string, o: { map?: THREE.Texture; emissive?: string; ei?: number; vc?: boolean; flat?: boolean; side?: THREE.Side; key?: string } = {}) => {
  const k = o.key ?? `${color}|${o.map?.uuid ?? ''}|${o.emissive ?? ''}|${o.ei ?? ''}|${o.vc ? 1 : 0}|${o.flat ? 1 : 0}|${o.side ?? 0}`;
  if (!matCache[k]) matCache[k] = new THREE.MeshToonMaterial({ color, map: o.map ?? null, gradientMap: toonGrad(), emissive: o.emissive ?? '#000000', emissiveIntensity: o.ei ?? 1, vertexColors: !!o.vc, side: o.side ?? THREE.FrontSide });
  if (o.flat) (matCache[k] as any).flatShading = true;
  return matCache[k];
};
export const outlineMat = new THREE.MeshBasicMaterial({ color: '#1A1214', side: THREE.BackSide });
/** mesh + inverted-hull outline (cartoon edge) */
export const Ink: React.FC<{ geo: THREE.BufferGeometry; mat: THREE.Material; w?: number; position?: V3; rotation?: V3; scale?: V3 | number; cast?: boolean }> = ({ geo, mat, w = 0.06, position, rotation, scale, cast = true }) => (
  <group position={position} rotation={rotation} scale={scale as any}>
    <mesh geometry={geo} material={mat} castShadow={cast} receiveShadow />
    {w > 0 && <mesh geometry={geo} material={outlineMat} scale={1 + w} />}
  </group>
);

/* ---------- canvas textures ---------- */
const texCache: Record<string, THREE.CanvasTexture> = {};
export const canvasTex = (key: string, size: number, draw: (g: CanvasRenderingContext2D, s: number) => void) => {
  if (texCache[key]) return texCache[key];
  const c = document.createElement('canvas'); c.width = c.height = size;
  draw(c.getContext('2d')!, size);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return (texCache[key] = t);
};
/** painted stone / brick blocks with dark mortar + top highlight (tile = 1 texture repeat) */
export const brickTex = (key: string, o: { rows?: number; cols?: number; base: string[]; mortar: string; hi?: string; lo?: string }) => canvasTex('brick' + key, 512, (g, s) => {
  const { rows = 6, cols = 3, base, mortar, hi = 'rgba(255,255,255,0.18)', lo = 'rgba(0,0,0,0.22)' } = o;
  g.fillStyle = mortar; g.fillRect(0, 0, s, s);
  const bh = s / rows, bw = s / cols, gap = s * 0.012;
  for (let r = 0; r < rows; r++) for (let c = -1; c <= cols; c++) {
    const x = c * bw + (r % 2 ? bw / 2 : 0) + gap, y = r * bh + gap, w = bw - gap * 2, h = bh - gap * 2;
    g.fillStyle = base[Math.floor(hash(r, c, 3) * base.length)]; g.fillRect(x, y, w, h);
    g.fillStyle = hi; g.fillRect(x, y, w, h * 0.14);
    g.fillStyle = lo; g.fillRect(x, y + h * 0.82, w, h * 0.18);
    g.strokeStyle = 'rgba(0,0,0,0.12)'; g.lineWidth = 2;
    if (hash(r, c, 9) > 0.6) { g.beginPath(); const cx = x + w * hash(r, c, 4); g.moveTo(cx, y + 3); g.lineTo(cx + w * 0.1, y + h * 0.6); g.stroke(); }
  }
});
export const tileTex = (key: string, base: string[], line: string, n = 4) => canvasTex('tile' + key, 512, (g, s) => {
  g.fillStyle = line; g.fillRect(0, 0, s, s); const t = s / n;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { g.fillStyle = base[Math.floor(hash(i, j, 5) * base.length)]; g.fillRect(i * t + 3, j * t + 3, t - 6, t - 6); g.fillStyle = 'rgba(255,255,255,0.06)'; g.fillRect(i * t + 3, j * t + 3, t - 6, 8); }
});
export const flameTex = () => canvasTex('flame', 128, (g, s) => {
  const r = g.createRadialGradient(s / 2, s * 0.62, 2, s / 2, s * 0.62, s * 0.5);
  r.addColorStop(0, 'rgba(255,250,210,1)'); r.addColorStop(0.25, 'rgba(255,200,80,0.95)'); r.addColorStop(0.55, 'rgba(255,120,30,0.5)'); r.addColorStop(1, 'rgba(255,90,20,0)');
  g.fillStyle = r; g.beginPath(); g.moveTo(s / 2, s * 0.05); g.quadraticCurveTo(s * 0.86, s * 0.6, s / 2, s * 0.95); g.quadraticCurveTo(s * 0.14, s * 0.6, s / 2, s * 0.05); g.fill();
});
export const glowTex = () => canvasTex('glow', 128, (g, s) => {
  const r = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
  r.addColorStop(0, 'rgba(255,200,110,0.9)'); r.addColorStop(0.4, 'rgba(255,170,70,0.35)'); r.addColorStop(1, 'rgba(255,150,60,0)');
  g.fillStyle = r; g.fillRect(0, 0, s, s);
});
/** box with UVs in world units (texture repeats every `tile` units on every face) */
export const worldBox = (w: number, h: number, d: number, tile: number) => {
  const geo = new THREE.BoxGeometry(w, h, d); const uv = geo.attributes.uv as THREE.BufferAttribute;
  const dims: [number, number][] = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
  for (let f = 0; f < 6; f++) for (let k = 0; k < 4; k++) { const i = f * 4 + k; uv.setXY(i, uv.getX(i) * dims[f][0] / tile, uv.getY(i) * dims[f][1] / tile); }
  uv.needsUpdate = true; return geo;
};
export const scaleUV = (geo: THREE.BufferGeometry, k: number) => { const uv = geo.attributes.uv as THREE.BufferAttribute; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * k, uv.getY(i) * k); uv.needsUpdate = true; return geo; };

/* ---------- flames ---------- */
/** flickering flame sprite + soft glow at a point */
export const Flame: React.FC<{ at: V3; f: number; s?: number; seed?: number; glow?: number }> = ({ at, f, s = 1, seed = 0, glow = 1 }) => {
  const fl = 1 + Math.sin(f / 2.1 + seed * 1.7) * 0.1 + Math.sin(f / 1.3 + seed) * 0.05;
  return (
    <group position={at}>
      <sprite scale={[0.9 * s, 1.7 * s * fl, 1]} position={[Math.sin(f / 3 + seed) * 0.05 * s, 0.7 * s, 0]}>
        <spriteMaterial map={flameTex()} transparent depthWrite={false} blending={THREE.AdditiveBlending} />
      </sprite>
      {glow > 0 && <sprite scale={[5 * s * glow, 5 * s * glow, 1]} position={[0, 0.7 * s, 0]}><spriteMaterial map={glowTex()} transparent depthWrite={false} opacity={0.55} blending={THREE.AdditiveBlending} /></sprite>}
    </group>
  );
};

/* ---------- scene wrapper ---------- */
/** sky gradient (css) + 3D canvas + optional 2D overlay in the 540x960 design space; fades in over 5 frames */
export const Scene3D: React.FC<{ sky?: string; children: React.ReactNode; overlay?: React.ReactNode; under?: React.ReactNode; fog?: [string, number, number]; fadeIn?: number; fadeOut?: number; dur?: number; post?: boolean }> = ({ sky = 'linear-gradient(#2A3480,#6A66B8 45%,#E2A8C4 80%,#F4D0C8)', children, overlay, under, fog, fadeIn = 5, fadeOut = 0, dur = 999, post = false }) => {
  const f = useCurrentFrame();
  const op = Math.min(fadeIn > 0 ? interpolate(f, [0, fadeIn], [0, 1], { extrapolateRight: 'clamp' }) : 1, fadeOut ? interpolate(f, [dur - fadeOut, dur], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) : 1);
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <AbsoluteFill style={{ opacity: op }}>
        <AbsoluteFill style={{ background: sky }} />
        {under && <svg width={1080} height={1920} viewBox="0 0 540 960" style={{ position: 'absolute', inset: 0 }}>{under}</svg>}
        <ThreeCanvas width={1080} height={1920} gl={{ antialias: true, alpha: true, preserveDrawingBuffer: true }} shadows flat style={{ position: 'absolute', inset: 0, filter: 'saturate(1.12) contrast(1.06) brightness(0.95)' }}>
          {fog && <fog attach="fog" args={[fog[0], fog[1], fog[2]]} />}
          {children}
          {post && <EffectComposer multisampling={4}><Bloom intensity={0.55} luminanceThreshold={0.82} luminanceSmoothing={0.2} mipmapBlur /></EffectComposer>}
        </ThreeCanvas>
        {/* cinematic vignette */}
        <AbsoluteFill style={{ background: 'radial-gradient(ellipse 75% 60% at 50% 45%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.32) 100%)', pointerEvents: 'none' }} />
        {overlay && <svg width={1080} height={1920} viewBox="0 0 540 960" style={{ position: 'absolute', inset: 0 }}>{overlay}</svg>}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
export const useGeo = <T,>(fn: () => T, deps: any[] = []) => useMemo(fn, deps); // eslint-disable-line

/** SKY-DIVE camera: starts up in the clouds looking at the horizon, circles around the subject while coming down,
 *  tilts down and ends in a front close-up (the subject faces -z, so the move ends on the -z side by default).
 *  target = point to end on (a character's face), turns = how much it circles (0.5 = half a circle). */
export const camSkyDive = (f: number, dur: number, target: V3, o: { startH?: number; startR?: number; endR?: number; endH?: number; turns?: number; endA?: number; fov0?: number; fov1?: number } = {}): Shot => {
  const { startH = 150, startR = 260, endR = 16, endH = target[1] + 0.6, turns = 0.5, endA = 0, fov0 = 62, fov1 = 40 } = o;
  const t = ease(Math.min(1, f / dur));
  const a = endA - turns * Math.PI * 2 * (1 - t);
  const r = lerp(startR, endR, Math.pow(t, 0.7));
  const h = lerp(startH, endH, Math.pow(t, 1.3));
  const pos: V3 = [target[0] + Math.sin(a) * r, h, target[2] - Math.cos(a) * r];
  // look: first far ahead at the horizon / clouds (same height), then down onto the subject
  const dx = target[0] - pos[0], dz = target[2] - pos[2], d = Math.hypot(dx, dz) || 1;
  const horizon: V3 = [pos[0] + (dx / d) * 600, h - 15, pos[2] + (dz / d) * 600];
  const k = Math.min(1, Math.max(0, (t - 0.15) / 0.55));
  const kk = k * k * (3 - 2 * k);
  return { pos, look: [lerp(horizon[0], target[0], kk), lerp(horizon[1], target[1], kk), lerp(horizon[2], target[2], kk)], fov: lerp(fov0, fov1, t) };
};
```

<!-- FILE: src/toon/kedar.tsx -->
```tsx
// Kedarnath sets in real 3D toon style: temple exterior (with Nandi, pilgrims, lamps, prayer flags, snow peaks) and garbhagriha interior.
// Units: a person is ~10 tall. Exterior: courtyard y=0, plinth top y=4, temple facade at z=0 facing -z (camera stays at negative z).
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { toon, Ink, brickTex, tileTex, worldBox, scaleUV, Flame, V3, hash, fbm, toonGrad, glowTex } from './kit3d';

const GOLD = '#E9A92E', GOLD_L = '#F7CB55';
const stoneTex = () => brickTex('kstone', { rows: 6, cols: 3, base: ['#A4A3A6', '#9A999D', '#B0AFB2', '#8F8E93', '#A9A6A4'], mortar: '#55535A' });
const TILE = 12; // world units per texture repeat (6 courses of ~2 units)

/* ---------------- lights ---------------- */
export const ExteriorLights: React.FC = () => (
  <>
    <hemisphereLight args={['#D8DEFF', '#6A5A50', 1.4]} />
    <directionalLight position={[-120, 200, -160]} intensity={2.4} color="#FFF1E2" castShadow
      shadow-mapSize-width={2048} shadow-mapSize-height={2048} shadow-camera-left={-120} shadow-camera-right={120} shadow-camera-top={140} shadow-camera-bottom={-60} shadow-camera-near={10} shadow-camera-far={700} shadow-bias={-0.0006} />
    <ambientLight intensity={0.35} color="#B8B0E0" />
  </>
);

/* ---------------- terrain + mountains ---------------- */
export const Valley: React.FC = () => {
  const geo = useMemo(() => {
    const g = new THREE.PlaneGeometry(3000, 3000, 160, 160); g.rotateX(-Math.PI / 2);
    const p = g.attributes.position as THREE.BufferAttribute; const col: number[] = [];
    const grass = new THREE.Color('#5E9E4A'), grass2 = new THREE.Color('#78B455'), rock = new THREE.Color('#8A8C9A'), snow = new THREE.Color('#EEF1F8');
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), z = p.getZ(i), r = Math.hypot(x, z - 20);
      const rise = Math.max(0, r - 110) / 1300;
      const y = r < 110 ? -0.3 : (fbm(x / 90, z / 90) - 0.35) * 40 * Math.min(1, (r - 110) / 120) + rise * rise * 900;
      p.setY(i, y);
      const c = y > 150 + fbm(x / 40, z / 40) * 60 ? snow : y > 90 ? rock : hash(Math.round(x / 19), Math.round(z / 19)) > 0.5 ? grass : grass2;
      col.push(c.r, c.g, c.b);
    }
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.computeVertexNormals(); return g;
  }, []);
  return <mesh geometry={geo} material={toon('#ffffff', { vc: true, flat: true })} receiveShadow />;
};
const peakGeo = (r: number, h: number, seed: number, snowLine: number) => {
  const g = new THREE.ConeGeometry(r, h, 40, 22, true); const p = g.attributes.position as THREE.BufferAttribute; const col: number[] = [];
  const rock = new THREE.Color('#77799A'), rockD = new THREE.Color('#5E6084'), snow = new THREE.Color('#F4F5FB');
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), t = (y + h / 2) / h, a = Math.atan2(z, x);
    const n = fbm(a * 2.2 + seed, t * 6 + seed) - 0.5, k = 1 + n * 0.55 * (1 - t * 0.6);
    p.setX(i, x * k); p.setZ(i, z * k); p.setY(i, y + n * h * 0.08);
    const snowy = t > snowLine + n * 0.35 || (t > snowLine - 0.25 && fbm(a * 9 + seed, t * 14) > 0.62);
    const c = snowy ? snow : fbm(a * 5, t * 9 + seed) > 0.5 ? rock : rockD; col.push(c.r, c.g, c.b);
  }
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.computeVertexNormals(); return g;
};
export const Peaks: React.FC = () => {
  const list = useMemo(() => [
    { p: [10, 0, 620] as V3, r: 330, h: 620, s: 1, sl: 0.38 }, { p: [-330, 0, 700] as V3, r: 260, h: 470, s: 2, sl: 0.42 },
    { p: [360, 0, 720] as V3, r: 280, h: 520, s: 3, sl: 0.4 }, { p: [-620, 0, 900] as V3, r: 300, h: 420, s: 4, sl: 0.45 }, { p: [650, 0, 940] as V3, r: 300, h: 450, s: 5, sl: 0.45 },
  ].map((q) => ({ ...q, g: peakGeo(q.r, q.h, q.s, q.sl) })), []);
  return <>{list.map((q, i) => <mesh key={i} geometry={q.g} material={toon('#ffffff', { vc: true, flat: true })} position={[q.p[0], q.h / 2 - 20, q.p[2]]} />)}</>;
};

/* ---------------- temple ---------------- */
export const KT = { w: 42, d: 34, h: 28, gh: 16, base: 4 };
const Lathe: React.FC<{ pts: [number, number][]; color: string; position?: V3; seg?: number; ink?: number }> = ({ pts, color, position, seg = 32, ink = 0 }) => {
  const geo = useMemo(() => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg), [JSON.stringify(pts), seg]); // eslint-disable-line
  return <Ink geo={geo} mat={toon(color)} position={position} w={ink} />;
};
export const Bell: React.FC<{ top: V3; s?: number; swing?: number; chain?: number }> = ({ top, s = 1, swing = 0, chain = 4 }) => (
  <group position={top} rotation={[(swing * Math.PI) / 180, 0, 0]}>
    <mesh position={[0, -chain / 2, 0]} material={toon('#8A6A2A')}><cylinderGeometry args={[0.12, 0.12, chain, 6]} /></mesh>
    <group position={[0, -chain, 0]} scale={s}>
      <Lathe pts={[[0.01, 0.2], [0.5, 0.05], [0.8, -0.6], [0.95, -1.6], [1.35, -2.6], [1.5, -2.85], [1.2, -2.8]]} color={GOLD} />
      <mesh position={[0, -2.9, 0]} material={toon('#8A5A1A')}><sphereGeometry args={[0.28, 12, 10]} /></mesh>
    </group>
  </group>
);
export const LampStand: React.FC<{ at: V3; h?: number; f: number; seed?: number; flames?: boolean }> = ({ at, h = 11, f, seed = 0, flames = true }) => {
  const tiers: [number, number][] = [[0.55, 2.2], [0.78, 1.6], [1, 1.1]];
  return (
    <group position={at}>
      <Lathe pts={[[0.01, 0], [2, 0], [2, 0.5], [1.2, 0.9], [0.5, 1.4], [0.45, h], [0.01, h]]} color={GOLD} seg={24} />
      {tiers.map(([k, r], i) => <Lathe key={i} pts={[[0.01, h * k - 0.5], [0.5, h * k - 0.5], [r, h * k], [r * 1.05, h * k + 0.3], [0.01, h * k + 0.3]]} color={GOLD_L} seg={24} />)}
      {flames && tiers.map(([k, r], i) => Array.from({ length: i === 2 ? 1 : 4 }, (_, j) => {
        const a = (j / 4) * Math.PI * 2 + 0.4, rr = i === 2 ? 0 : r * 0.8;
        return <Flame key={`${i}${j}`} at={[Math.cos(a) * rr, h * k + 0.35, Math.sin(a) * rr]} f={f} s={0.55} seed={seed + i * 5 + j} glow={0.7} />;
      }))}
    </group>
  );
};
const emblemTex = () => {
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d')!;
  g.fillStyle = '#7A787E'; g.beginPath(); g.arc(128, 128, 126, 0, 7); g.fill(); g.fillStyle = '#A8A6AB'; g.beginPath(); g.arc(128, 128, 104, 0, 7); g.fill();
  g.strokeStyle = '#D9A02A'; g.lineWidth = 14; g.lineCap = 'round';
  g.beginPath(); g.moveTo(128, 205); g.lineTo(128, 52); g.moveTo(84, 92); g.quadraticCurveTo(84, 150, 128, 150); g.quadraticCurveTo(172, 150, 172, 92); g.moveTo(84, 92); g.lineTo(84, 70); g.moveTo(172, 92); g.lineTo(172, 70); g.stroke();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
};
export const Temple: React.FC<{ f: number }> = ({ f }) => {
  const { w, d, h, gh, base } = KT, hw = w / 2;
  const geos = useMemo(() => {
    const shape = new THREE.Shape([new THREE.Vector2(-hw, 0), new THREE.Vector2(hw, 0), new THREE.Vector2(hw, h), new THREE.Vector2(0, h + gh), new THREE.Vector2(-hw, h)]);
    const hole = new THREE.Path([new THREE.Vector2(-6, 0.01), new THREE.Vector2(-6, 17), new THREE.Vector2(6, 17), new THREE.Vector2(6, 0.01)]); shape.holes.push(hole);
    const facade = scaleUV(new THREE.ExtrudeGeometry(shape, { depth: 2.5, bevelEnabled: false }), 1 / TILE);
    const slope = Math.atan2(gh, hw), len = Math.hypot(hw + 2, gh + 1.5);
    return { facade, slope, len, side: worldBox(2.5, h, d, TILE), back: worldBox(w, h, 2.5, TILE), shBase: worldBox(32, 36, 32, TILE), plinth: worldBox(70, base, 84, TILE), emblem: emblemTex() };
  }, []); // eslint-disable-line
  const st = toon('#ffffff', { map: stoneTex() });
  const roofTex = useMemo(() => brickTex('roof', { rows: 4, cols: 6, base: ['#7E7C84', '#706E76', '#8A8890'], mortar: '#4A4850' }), []);
  // shikhara tiers
  const tiers = Array.from({ length: 9 }, (_, i) => ({ y: base + 36 + i * 5, r0: (31 - i * 2.4) / Math.SQRT2 * 1.06, r1: (31 - (i + 1) * 2.4) / Math.SQRT2 * 1.06 }));
  const topY = base + 36 + 9 * 5;
  const wave = (i: number) => Math.sin(f / 4 + i * 1.3) * 0.6;
  return (
    <group>
      <mesh geometry={geos.plinth} material={st} position={[0, base / 2, 22]} receiveShadow castShadow />
      {[0, 1, 2].map((i) => <mesh key={i} geometry={worldBox(30, base - i * 1.33, 2.6, TILE)} material={st} position={[0, (base - i * 1.33) / 2, -21.3 - i * 2.6]} receiveShadow />)}
      <group position={[0, base, -2.5]}>
        <mesh geometry={geos.facade} material={st} castShadow receiveShadow />
      </group>
      {/* pilasters + gable cornice */}
      {[-1, 1].map((sg) => <mesh key={sg} geometry={worldBox(3.4, h, 3.4, TILE)} material={toon('#B4B2B8', { map: stoneTex() })} position={[sg * (hw + 0.4), base + h / 2, -1.4]} castShadow />)}
      <mesh position={[0, base + h - 0.6, -2.9]} material={toon('#C2C0C6')} castShadow><boxGeometry args={[w + 3, 1.6, 1.4]} /></mesh>
      {[-1, 1].map((sg) => <mesh key={sg} position={[sg * hw / 2, base + h + gh / 2 + 0.6, -2.9]} rotation={[0, 0, sg * -geos.slope]} material={toon('#C2C0C6')} castShadow><boxGeometry args={[geos.len, 1.8, 1.6]} /></mesh>)}
      {/* emblem */}
      <mesh position={[0, base + h + gh * 0.4, -2.75]} rotation={[0, Math.PI, 0]}><circleGeometry args={[4.4, 40]} /><meshToonMaterial map={geos.emblem} gradientMap={toonGrad()} /></mesh>
      {/* side + back walls, roof */}
      {[-1, 1].map((sg) => <mesh key={sg} geometry={geos.side} material={st} position={[sg * (hw - 1.25), base + h / 2, d / 2]} castShadow receiveShadow />)}
      <mesh geometry={geos.back} material={st} position={[0, base + h / 2, d]} castShadow />
      {[-1, 1].map((sg) => <mesh key={sg} position={[sg * hw / 2, base + h + gh / 2 + 0.2, d / 2 - 1]} rotation={[0, 0, sg * -geos.slope]} castShadow receiveShadow>
        <boxGeometry args={[geos.len + 1, 1.2, d + 4]} /><meshToonMaterial color="#9C9AA2" map={roofTex} gradientMap={toonGrad()} />
      </mesh>)}
      {/* doorway: dark inner, warm sanctum glow, gold frame */}
      <mesh position={[0, base + 8.5, 6]} material={toon('#2A170E')}><boxGeometry args={[12, 17, 0.5]} /></mesh>
      <sprite position={[0, base + 6, 5.4]} scale={[16, 16, 1]}><spriteMaterial map={glowTex()} transparent depthWrite={false} opacity={0.9} /></sprite>
      <mesh position={[0, base + 0.9, 5.2]} scale={[3.2, 2.4, 1.2]} material={toon('#2E2826')}><sphereGeometry args={[1, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2]} /></mesh>
      <mesh position={[0, base + 0.5, 5.2]} rotation={[-Math.PI / 2, 0, 0]} material={toon(GOLD)}><ringGeometry args={[3.2, 4, 32]} /></mesh>
      <Flame at={[-4, base + 3.2, 5]} f={f} s={0.6} seed={3} /><Flame at={[4, base + 3.2, 5]} f={f} s={0.6} seed={8} />
      <mesh position={[0, 4 + 0.1, 2.5]} rotation={[-Math.PI / 2, 0, 0]} material={toon('#3A2618')}><planeGeometry args={[12, 8]} /></mesh>
      {[-6.6, 6.6].map((x) => <mesh key={x} position={[x, base + 9, -2.9]} material={toon(GOLD)} castShadow><boxGeometry args={[1.4, 18, 1]} /></mesh>)}
      <mesh position={[0, base + 17.6, -2.9]} material={toon(GOLD)} castShadow><boxGeometry args={[14.6, 1.4, 1]} /></mesh>
      <Bell top={[-4, base + 16.8, -3.4]} s={0.8} swing={Math.sin(f / 9) * 8} chain={1.4} />
      <Bell top={[4, base + 16.8, -3.4]} s={0.8} swing={Math.sin(f / 10 + 1) * 8} chain={1.4} />
      {/* shikhara */}
      <mesh geometry={geos.shBase} material={st} position={[0, base + 18, d + 16]} castShadow receiveShadow />
      {tiers.map((t, i) => (
        <group key={i} position={[0, t.y, d + 16]}>
          <mesh position={[0, 0.5, 0]} rotation={[0, Math.PI / 4, 0]} material={toon('#B0AEB4')} castShadow><cylinderGeometry args={[t.r0 * 1.04, t.r0 * 1.04, 1, 4]} /></mesh>
          <mesh position={[0, 3, 0]} rotation={[0, Math.PI / 4, 0]} material={toon(i % 2 ? '#9C9AA0' : '#A8A6AC', { flat: true })} castShadow><cylinderGeometry args={[t.r1, t.r0, 4, 4]} /></mesh>
        </group>
      ))}
      <mesh position={[0, topY + 1.4, d + 16]} scale={[1, 0.38, 1]} material={toon('#A8A6AC')} castShadow><sphereGeometry args={[6, 24, 14]} /></mesh>
      <Lathe pts={[[0.01, 0], [1.6, 0.2], [2.4, 1.6], [1.4, 3], [0.6, 3.6], [0.9, 4.2], [0.01, 6.5]]} color={GOLD} position={[0, topY + 2.6, d + 16]} />
      <mesh position={[2.4, topY + 9, d + 16]} material={toon('#6A4A2A')}><cylinderGeometry args={[0.2, 0.2, 16, 6]} /></mesh>
      <Flag at={[2.4, topY + 16.5, d + 16]} f={f} />
      {/* prayer flags from the top to the facade corners */}
      {[-1, 1].map((sg) => <Bunting key={sg} a={[0, topY + 8, d + 16]} b={[sg * (hw + 1), base + h + 1, -2]} f={f} n={22} seed={sg} />)}
      {wave(0) > 99 && null}
    </group>
  );
};
export const Flag: React.FC<{ at: V3; f: number; w?: number; h?: number; c?: string }> = ({ at, f, w = 9, h = 5, c = '#F2731C' }) => {
  const geo = useMemo(() => new THREE.PlaneGeometry(w, h, 12, 2), [w, h]);
  const p = geo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i) + w / 2; p.setZ(i, Math.sin(f / 4 - x * 0.6) * 0.5 * (x / w)); p.setY(i, (p.getY(i)) * (1 - (x / w) * 0.85)); }
  p.needsUpdate = true; geo.computeVertexNormals();
  return <mesh geometry={geo} position={[at[0] + w / 2, at[1], at[2]]}><meshToonMaterial color={c} side={THREE.DoubleSide} gradientMap={toonGrad()} /></mesh>;
};
const BCOL = ['#E8402A', '#F2A41E', '#2A78D8', '#F4EEE2', '#3AA04A'];
export const Bunting: React.FC<{ a: V3; b: V3; f: number; n?: number; seed?: number }> = ({ a, b, f, n = 20, seed = 0 }) => (
  <group>
    {Array.from({ length: n }, (_, i) => {
      const t = (i + 0.5) / n, sag = Math.sin(t * Math.PI) * 7;
      const p: V3 = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - sag, a[2] + (b[2] - a[2]) * t];
      return <mesh key={i} position={p} rotation={[Math.sin(f / 5 + i + seed) * 0.4, Math.atan2(b[0] - a[0], b[2] - a[2]) + Math.PI / 2, 0]}>
        <coneGeometry args={[1, 2.4, 3]} /><meshToonMaterial color={BCOL[i % 5]} side={THREE.DoubleSide} gradientMap={toonGrad()} />
      </mesh>;
    })}
  </group>
);

/* ---------------- Nandi (dark stone bull, seated, facing +z) ---------------- */
export const Nandi: React.FC<{ at: V3; s?: number; rotY?: number }> = ({ at, s = 1, rotY = 0 }) => {
  const sph = useMemo(() => new THREE.SphereGeometry(1, 40, 28), []);
  const cap = useMemo(() => new THREE.CapsuleGeometry(1, 2, 10, 24), []);
  const horn = useMemo(() => new THREE.ConeGeometry(0.5, 2.6, 20), []);
  const m = toon('#3E3C46'), mL = toon('#55525E'), red = toon('#C81E2A'), gold = toon(GOLD);
  return (
    <group position={at} rotation={[0, rotY, 0]} scale={s}>
      <mesh position={[0, 1.5, 0]} material={toon('#8E8C92', { map: stoneTex() })} castShadow receiveShadow><boxGeometry args={[12, 3, 19]} /></mesh>
      <mesh position={[0, 3.1, 0]} material={red}><boxGeometry args={[11.4, 0.4, 18.4]} /></mesh>
      <group position={[0, 3.3, 0]}>
        <Ink geo={sph} mat={m} scale={[4.6, 4, 7.4]} position={[0, 4.2, -0.6]} w={0.025} />
        <Ink geo={sph} mat={mL} scale={[3, 2.6, 3.2]} position={[0, 7.2, 3.2]} w={0.03} />
        <Ink geo={sph} mat={m} scale={[2.2, 2.6, 3]} position={[0, 8.4, 7.8]} w={0.04} />
        <Ink geo={sph} mat={mL} scale={[1.6, 1.4, 1.4]} position={[0, 7, 10.4]} w={0.05} />
        {[-1, 1].map((sg) => (
          <group key={sg}>
            <Ink geo={horn} mat={toon('#6A6672')} position={[sg * 1.9, 11.3, 7.6]} rotation={[0, 0, sg * -0.55]} w={0.05} />
            <Ink geo={sph} mat={m} scale={[1, 0.42, 0.7]} position={[sg * 2.4, 9.4, 7]} w={0.06} />
            <Ink geo={cap} mat={mL} scale={[1.25, 1.2, 1.25]} position={[sg * 3.9, 1.3, 3.6]} rotation={[Math.PI / 2, 0, 0]} w={0.04} />
            <Ink geo={sph} mat={mL} scale={[1.8, 2.2, 3.1]} position={[sg * 4, 2.2, -4.4]} w={0.03} />
          </group>
        ))}
        {/* red cloth with gold border over the back */}
        <mesh position={[0, 4.6, -0.8]} scale={[4.75, 4.15, 3.4]} material={red} castShadow><sphereGeometry args={[1, 40, 20, 0, Math.PI * 2, 0, Math.PI * 0.42]} /></mesh>
        <mesh position={[0, 4.6 + 4.15 * Math.cos(Math.PI * 0.42), -0.8]} rotation={[Math.PI / 2, 0, 0]} scale={[4.75 * Math.sin(Math.PI * 0.42), 3.4 * Math.sin(Math.PI * 0.42), 1]} material={gold}><torusGeometry args={[1, 0.06, 8, 48]} /></mesh>
        {/* marigold garland on the neck */}
        {Array.from({ length: 16 }, (_, i) => { const a = (i / 15) * Math.PI; return <mesh key={i} position={[Math.cos(a) * 2.6, 6.2 - Math.sin(a) * 1.6, 6.2 + Math.sin(a) * 0.8]} material={toon(i % 2 ? '#FF8A1E' : '#FFB020')}><sphereGeometry args={[0.5, 10, 8]} /></mesh>; })}
      </group>
    </group>
  );
};

/* ---------------- pilgrim ---------------- */
export const Pilgrim: React.FC<{ at: V3; cloth: string; female?: boolean; rotY?: number; f: number; seed?: number; hair?: string }> = ({ at, cloth, female, rotY = 0, f, seed = 0, hair }) => {
  const sway = Math.sin(f / 18 + seed) * 0.04;
  const skin = toon('#C98A5C');
  return (
    <group position={at} rotation={[0, rotY, sway]}>
      <Ink geo={useMemo(() => new THREE.CylinderGeometry(1.2, female ? 2 : 1.55, 6.2, 20), [female])} mat={toon(cloth)} position={[0, 3.1, 0]} w={0.04} />
      <Ink geo={useMemo(() => new THREE.CapsuleGeometry(1.25, 1.4, 6, 16), [])} mat={toon(cloth)} position={[0, 6.8, 0]} w={0.04} />
      {[-1, 1].map((sg) => <Ink key={sg} geo={useMemo(() => new THREE.CapsuleGeometry(0.38, 2.8, 4, 10), [])} mat={toon(female ? cloth : '#C98A5C')} position={[sg * 1.45, 6.3, 0.2]} rotation={[0.15, 0, sg * 0.12]} w={0.06} />)}
      <Ink geo={useMemo(() => new THREE.SphereGeometry(1, 24, 18), [])} mat={skin} position={[0, 9.4, 0]} scale={[0.95, 1.08, 0.95]} w={0.05} />
      <mesh position={[0, 9.75, 0.05]} scale={[1.02, 0.9, 1.02]} material={toon(hair ?? (female ? cloth : hash(seed, 3) > 0.5 ? '#F2EADA' : '#2A1A14'))}><sphereGeometry args={[1, 24, 14, 0, Math.PI * 2, 0, Math.PI * 0.55]} /></mesh>
    </group>
  );
};

/* ---------------- full exterior set ---------------- */
const PIL: [number, number, string, boolean, number][] = [
  [-9, -6, '#E07A1E', false, 0.2], [-4.5, -8, '#D4283A', true, -0.1], [6.5, -6.5, '#EDE2CC', false, 0], [10.5, -8, '#D84A8A', true, 0.4], [-14, -3, '#2E8050', true, 0.6],
  [15, -3, '#F0A020', false, -0.5], [-4, -34, '#3A5AA8', false, 0.3], [-12, -46, '#E07A1E', true, -0.2], [-22, -38, '#C8202A', false, 0.7], [24, -52, '#F4E8D8', false, -0.6], [18, -30, '#7A3A9A', true, 0.2],
];
export const KedarExterior: React.FC<{ f: number }> = ({ f }) => {
  const court = useMemo(() => { const t = tileTex('court', ['#9A9894', '#8E8C88', '#A4A29E', '#93918D'], '#6A6866', 3); return t; }, []);
  return (
    <>
      <ExteriorLights />
      <Valley />
      <Peaks />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, -20]} receiveShadow><planeGeometry args={[150, 130]} /><meshToonMaterial map={court} color="#ffffff" gradientMap={toonGrad()} /></mesh>
      <Temple f={f} />
      <Nandi at={[8, 0, -46]} s={1} />
      {PIL.map(([x, z, c, fem, r], i) => <Pilgrim key={i} at={[x, z > -21 ? KT.base : 0, z]} cloth={c} female={fem} rotY={r + (z > -21 ? Math.PI : 0)} f={f} seed={i} />)}
      {[-10, 10].map((x, i) => <LampStand key={x} at={[x, KT.base, -4.5]} f={f} seed={i * 9} />)}
    </>
  );
};

/* ---------------- interior: garbhagriha with the triangular shivling ---------------- */
export const shivH = (u: number, w: number, H = 11) => {
  const L = 15, Wd = 8, e = 1 - (u / L) ** 2 - (w / Wd) ** 2;
  if (e <= 0) return -0.6;
  const tri = u < 4 ? (u + L) / (4 + L) : Math.max(0, 1 - ((u - 4) / (L - 4)) * 1.12);
  const ridge = Math.exp(-((w / (Wd * 0.6)) ** 2));
  const rough = (fbm(u * 0.55 + 3, w * 0.55) - 0.5) * 2.2 + (fbm(u * 2.1, w * 2.1) - 0.5) * 0.7;
  return Math.max(0.3, H * tri * ridge * Math.min(1, e * 2.4) + rough * Math.min(1, e * 2.5) + 0.6);
};
export const Shivling: React.FC = () => {
  const geo = useMemo(() => {
    const g = new THREE.PlaneGeometry(31, 17, 124, 68); g.rotateX(-Math.PI / 2);
    const p = g.attributes.position as THREE.BufferAttribute; const col: number[] = [];
    const a = new THREE.Color('#252226'), b = new THREE.Color('#38343A'), c2 = new THREE.Color('#4C464E');
    for (let i = 0; i < p.count; i++) {
      const u = p.getX(i), w = p.getZ(i), y = shivH(u, w); p.setY(i, y + 1);
      const s = fbm(u * 0.9, w * 0.9 + y * 0.3); const c = s > 0.62 ? c2 : s > 0.45 ? b : a; col.push(c.r, c.g, c.b);
    }
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.computeVertexNormals(); return g;
  }, []);
  const ring = useMemo(() => {
    const s = new THREE.Shape(); s.absellipse(0, 0, 17.6, 9.8, 0, Math.PI * 2, false, 0);
    const hole = new THREE.Path(); hole.absellipse(0, 0, 15.2, 8.2, 0, Math.PI * 2, true, 0); s.holes.push(hole);
    const g = new THREE.ExtrudeGeometry(s, { depth: 1.6, bevelEnabled: true, bevelThickness: 0.3, bevelSize: 0.3, bevelSegments: 2, curveSegments: 64 }); g.rotateX(-Math.PI / 2); return g;
  }, []);
  const fill = useMemo(() => { const s = new THREE.Shape(); s.absellipse(0, 0, 15.4, 8.4, 0, Math.PI * 2, false, 0); const g = new THREE.ShapeGeometry(s, 64); g.rotateX(-Math.PI / 2); return g; }, []);
  // marigold garlands draped over the ridge
  const beads = useMemo(() => {
    const lines: [number, number, number, number, number][] = [[-12.5, -2, 4, -1.4, 34], [-6, -6.6, 4.5, -0.4, 22], [1, -7, 9, -0.6, 18], [-14, -4.8, 13, -5.6, 50], [-8, 5.5, 6, 1.2, 24], [3, 6, 11, 2, 16]];
    const out: { p: V3; c: string }[] = [];
    lines.forEach(([u0, w0, u1, w1, n], li) => { for (let i = 0; i <= n; i++) { const t = i / n, u = u0 + (u1 - u0) * t, w = w0 + (w1 - w0) * t; out.push({ p: [u, shivH(u, w) + 1.45, w], c: ['#FF8A1E', '#FFB21E', '#F2581E'][(i + li) % 3] }); } });
    return out;
  }, []);
  const bead = useMemo(() => new THREE.SphereGeometry(0.46, 12, 10), []);
  return (
    <group>
      <mesh geometry={fill} position={[0, 1.05, 0]} material={toon('#2A2224')} />
      <mesh geometry={geo} material={toon('#ffffff', { vc: true })} castShadow receiveShadow />
      <mesh geometry={ring} material={toon(GOLD)} castShadow receiveShadow />
      {beads.map((b, i) => <mesh key={i} geometry={bead} position={b.p} material={toon(b.c)} />)}
      {/* white sandal-paste marks */}
      {[[-4, -3.5], [2, -3], [-8, -2.6]].map(([u, w], i) => <mesh key={i} position={[u, shivH(u, w) + 1.2, w]} rotation={[-0.6, 0, 0]} material={toon('#F4EEE4')}><boxGeometry args={[1.8, 0.1, 0.35]} /></mesh>)}
    </group>
  );
};
export const Diya: React.FC<{ at: V3; f: number; s?: number }> = ({ at, f, s = 1 }) => (
  <group position={at} scale={s}>
    <Lathe pts={[[0.01, 0], [0.7, 0], [1.6, 0.6], [1.8, 0.9], [1.5, 0.8], [0.01, 0.7]]} color="#A8501E" seg={28} />
    <Flame at={[0.9, 0.9, 0]} f={f} s={0.8} glow={1} />
  </group>
);
export const KedarInterior: React.FC<{ f: number }> = ({ f }) => {
  const walls = useMemo(() => brickTex('warm', { rows: 6, cols: 3, base: ['#8A5A34', '#7A4E2C', '#966438', '#6E4628', '#9E6C3E'], mortar: '#3A2212' }), []);
  const floor = useMemo(() => tileTex('floor', ['#6A4428', '#5E3C24', '#74492C'], '#3A2414', 3), []);
  const wm = toon('#ffffff', { map: walls });
  const lamps: V3[] = [[-21, 0, 4], [21, 0, 4], [-26, 0, 14], [26, 0, 14]];
  return (
    <>
      <hemisphereLight args={['#FFE2C0', '#3A2010', 0.7]} />
      <ambientLight intensity={0.3} color="#FFC890" />
      <pointLight position={[0, 20, -14]} intensity={420} distance={140} decay={1.6} color="#FFD49A" castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} />
      <pointLight position={[-20, 14, 6]} intensity={150} distance={60} decay={1.6} color="#FFA040" />
      <pointLight position={[20, 14, 6]} intensity={150} distance={60} decay={1.6} color="#FFA040" />
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow geometry={useMemo(() => scaleUV(new THREE.PlaneGeometry(90, 90), 90 / 14), [])}><meshToonMaterial map={floor} gradientMap={toonGrad()} /></mesh>
      <mesh position={[0, 24, 24]} geometry={useMemo(() => worldBox(90, 48, 1, 14), [])} material={wm} receiveShadow />
      {[-1, 1].map((sg) => <mesh key={sg} position={[sg * 36, 24, 0]} geometry={useMemo(() => worldBox(1, 48, 60, 14), [])} material={wm} receiveShadow />)}
      {/* dark arches on the back wall */}
      {[-20, 0, 20].map((x) => <mesh key={x} position={[x, 18, 23.3]} material={toon('#5A3418')}><circleGeometry args={[8, 32, 0, Math.PI]} /></mesh>)}
      {[16, 27, 38].map((y) => <mesh key={y} position={[0, y, 22.6]} material={toon('#6A3A1A')} castShadow><boxGeometry args={[90, 1.2, 1.4]} /></mesh>)}
      <mesh position={[0, 48, 0]} rotation={[Math.PI / 2, 0, 0]} material={toon('#24160C')}><planeGeometry args={[90, 70]} /></mesh>
      <Shivling />
      {lamps.map((p, i) => <LampStand key={i} at={p} h={15} f={f} seed={i * 7} />)}
      <Bell top={[-11, 48, -6]} s={1.5} swing={Math.sin(f / 11) * 14} chain={14} />
      <Bell top={[12, 48, -2]} s={1.5} swing={Math.sin(f / 13 + 1) * 12} chain={10} />
      <Bell top={[0, 48, 8]} s={1.2} swing={Math.sin(f / 9 + 2) * 10} chain={18} />
      <Diya at={[0, 0, -15]} f={f} s={1.4} />
    </>
  );
};
```

<!-- FILE: src/kedar3d.tsx -->
```tsx
// DETAILED 3D ASSETS (high-detail, reference "Kedarnath ka rahasya" look) for World3D:
// brick-textured Kedarnath temple, seated Nandi statue, pilgrims, triangular Kedarnath shivling with marigold garlands,
// gold lamp stands, temple bells, garbhagriha interior. All are builders that push polygons into `out` (use in World3D extra/dyn),
// plus 2D sprites (flames, beads, birds, petals) placed in the world with actors.
import React from 'react';
import { Poly, V3, ring, loft, fix, box, hash, project, Cam, Actor, peak } from './world3d';

let G = 1000;
const nextG = () => ++G;
export const KEDAR_VALLEY_SEED = 99; // preset="kedarnath" with this seed = the valley without the simple temple

/* ---------- primitives ---------- */
/** smooth-ish ellipsoid (nu x nv facets) */
export const ellipsoid = (out: Poly[], c: V3, r: V3, col: string, nu = 14, nv = 9, rotY = 0) => {
  const cy = Math.cos(rotY), sy = Math.sin(rotY);
  const pt = (u: number, v: number): V3 => {
    const th = (u / nu) * Math.PI * 2, ph = (v / nv) * Math.PI - Math.PI / 2;
    const x = Math.cos(ph) * Math.cos(th) * r[0], y = Math.sin(ph) * r[1], z = Math.cos(ph) * Math.sin(th) * r[2];
    return [c[0] + x * cy + z * sy, c[1] + y, c[2] - x * sy + z * cy];
  };
  for (let v = 0; v < nv; v++) for (let u = 0; u < nu; u++)
    out.push(fix({ p: [pt(u, v), pt(u + 1, v), pt(u + 1, v + 1), pt(u, v + 1)], c: col, obj: true }, c));
};
/** brick-textured planar face. O = origin corner, U/V = unit axes in the plane, outline = region in (u,v), N = outward normal */
export const brickFace = (out: Poly[], O: V3, U: V3, V: V3, N: V3, outline: [number, number][], inside: (u: number, v: number) => boolean,
  o: { bw?: number; bh?: number; gap?: number; mortar?: string; cols?: string[]; bias?: number } = {}) => {
  const { bw = 4.2, bh = 2.1, gap = 0.28, mortar = '#5E5C5E', cols = ['#9A9894', '#A8A6A2', '#8E8C8A', '#B2AFAA', '#A09C98'], bias } = o;
  const g = nextG();
  const P = (u: number, v: number, lift = 0): V3 => [O[0] + U[0] * u + V[0] * v + N[0] * lift, O[1] + U[1] * u + V[1] * v + N[1] * lift, O[2] + U[2] * u + V[2] * v + N[2] * lift];
  out.push({ p: outline.map(([u, v]) => P(u, v)), c: mortar, obj: true, n: N, g, o: 0, bias });
  const us = outline.map((q) => q[0]), vs = outline.map((q) => q[1]);
  const u0 = Math.min(...us), u1 = Math.max(...us), v0 = Math.min(...vs), v1 = Math.max(...vs);
  let row = 0;
  for (let v = v0; v < v1 - 0.01; v += bh, row++) {
    const off = row % 2 ? bw / 2 : 0;
    for (let u = u0 - off; u < u1; u += bw) {
      const a = Math.max(u, u0) + gap / 2, b = Math.min(u + bw, u1) - gap / 2, c = v + gap / 2, d = Math.min(v + bh, v1) - gap / 2;
      if (b - a < 0.6 || d - c < 0.4) continue;
      if (!(inside(a, c) && inside(b, c) && inside(b, d) && inside(a, d))) continue;
      const col = cols[Math.floor(hash(u * 3.1, v * 7.3, row) * cols.length)];
      out.push({ p: [P(a, c, 0.12), P(b, c, 0.12), P(b, d, 0.12), P(a, d, 0.12)], c: col, obj: true, n: N, g, o: 1, bias });
    }
  }
};
const X: V3 = [1, 0, 0], Y: V3 = [0, 1, 0], Z: V3 = [0, 0, 1], NX: V3 = [-1, 0, 0], NZ: V3 = [0, 0, -1];
const goldC = '#E8B23A', goldD = '#B07A1A';

/* ---------- temple bell (hangs from `top`, swings by `ang` degrees around x) ---------- */
export const bell = (out: Poly[], top: V3, s = 1, ang = 0, chain = 6) => {
  const a = (ang * Math.PI) / 180;
  const at = (dy: number): V3 => [top[0], top[1] - Math.cos(a) * dy, top[2] + Math.sin(a) * dy];
  const k = chain;
  box(out, top[0], top[1] - k, top[2], 0.25, k, 0.25, '#7A5A2A');
  const c0 = at(k), rr = (dy: number, r: number) => ring(c0[0], c0[1] - Math.cos(a) * dy, c0[2] + Math.sin(a) * dy, r, 12);
  loft(out, [[[c0[0], c0[1] + 0.2, c0[2]]], rr(0.4 * s, 0.9 * s), rr(1.6 * s, 1.3 * s), rr(3 * s, 1.7 * s), rr(3.6 * s, 2.4 * s)].map((x) => x) as V3[][], [goldC, '#F2C24A', goldC, goldD], c0);
};
/* ---------- gold lamp stand (deepstambh). flames drawn by flameActors(lampTops(...)) ---------- */
export const lampStand = (out: Poly[], x: number, y: number, z: number, h = 16) => {
  loft(out, [ring(x, y, z, 2.2, 10), ring(x, y + 0.8, z, 1.8, 10), ring(x, y + 1.2, z, 0.6, 10), ring(x, y + h, z, 0.45, 10), [[x, y + h + 0.2, z]]], [goldD, goldC, '#F0C048', goldC], [x, y + 2, z]);
  for (const [k, r] of [[0.55, 2.4], [0.78, 1.8], [1, 1.3]] as [number, number][]) {
    const yy = y + h * k;
    loft(out, [ring(x, yy - 0.4, z, 0.5, 10), ring(x, yy, z, r, 10), ring(x, yy + 0.25, z, r, 10), [[x, yy + 0.25, z]]], [goldD, goldC, '#F6CC58'], [x, yy, z]);
  }
};
export const lampTops = (x: number, y: number, z: number, h = 16): V3[] => {
  const t: V3[] = [[x, y + h + 0.6, z]];
  for (const [k, r] of [[0.55, 2.4], [0.78, 1.8]] as [number, number][]) for (let i = 0; i < 4; i++) { const a = (i / 4) * Math.PI * 2 + 0.4; t.push([x + Math.cos(a) * r * 0.85, y + h * k + 0.6, z + Math.sin(a) * r * 0.85]); }
  return t;
};
/** flickering flames at world points */
export const flameActors = (f: number, pts: V3[], size = 1.1): Actor[] => pts.map((p, i) => ({
  at: p, bias: 3, render: (sx, sy, k) => {
    const s = Math.min(size * k, 7), fl = 1 + Math.sin(f / 2.3 + i * 1.7) * 0.12;
    return <g transform={`translate(${sx},${sy}) scale(${s},${s * fl})`}>
      <circle cy={-0.9} r={2.6} fill="#FFB040" opacity={0.18} /><circle cy={-0.9} r={1.5} fill="#FFC860" opacity={0.25} />
      <path d={`M0 0.3 Q-0.75 -0.5 ${Math.sin(f / 3 + i) * 0.15} -2.1 Q0.75 -0.5 0 0.3Z`} fill="#FF9A2A" />
      <path d="M0 0.2 Q-0.4 -0.4 0 -1.2 Q0.4 -0.4 0 0.2Z" fill="#FFF0A0" />
    </g>;
  },
}));
/** marigold / bead garland along a 3D polyline: round 2D beads sized by distance */
export const garland = (pts: V3[], every = 0.75, r = 0.5, cols = ['#FF8A1E', '#FFB020', '#E8501E']): Actor[] => {
  const out: Actor[] = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i], b = pts[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), n = Math.max(1, Math.round(L / every));
    for (let j = 0; j < n; j++) {
      const t = j / n, p: V3 = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
      const c = cols[(i * 7 + j) % cols.length];
      out.push({ at: p, bias: 8, render: (sx, sy, k) => <g><circle cx={sx} cy={sy} r={r * k} fill={c} /><circle cx={sx - r * k * 0.3} cy={sy - r * k * 0.3} r={r * k * 0.35} fill="#FFE08A" opacity={0.7} /></g> });
    }
  }
  return out;
};

/* ---------- KEDARNATH TEMPLE (grey stone slabs, gabled front with emblem, robust conical shikhara) ---------- */
// front facade at z = z0, centred on x, ground (plinth top) at y.
export const KT = { hallW: 42, hallD: 34, wallH: 28, gableH: 16 };
export const kedarTemple = (out: Poly[], x: number, y: number, z0: number) => {
  const { hallW: w, hallD: d, wallH: h, gableH: gh } = KT, hw = w / 2;
  // plinth + front steps
  box(out, x, y - 4, z0 + 20, 66, 4, 74, '#7A7874', '#9A9894');
  for (let i = 0; i < 4; i++) box(out, x, y - 4 + i, z0 - 6 - (3 - i) * 2.4, 30, 1, 2.6, '#8A8884', '#A8A6A2');
  // front facade: rectangle + triangular gable, door hole left out of the bricks
  const door = (u: number, v: number) => Math.abs(u) < 6.2 && v < 17;
  const insideF = (u: number, v: number) => !door(u, v) && Math.abs(u) <= hw + 0.01 && (v <= h + 0.01 || v <= h + gh * (1 - Math.abs(u) / hw) + 0.01);
  brickFace(out, [x, y, z0], X, Y, NZ, [[-hw, 0], [hw, 0], [hw, h], [0, h + gh], [-hw, h], [-hw, 0]], insideF, { bw: 4.6, bh: 2.2 });
  // gable cornice (projecting stone band) + side pilasters
  const cor = (u0: number, v0: number, u1: number, v1: number) => { const g = nextG(); const A: V3 = [x + u0, y + v0, z0 - 1.2], B: V3 = [x + u1, y + v1, z0 - 1.2]; out.push({ p: [A, B, [B[0], B[1] + 1.4, B[2]], [A[0], A[1] + 1.4, A[2]]], c: '#B4B0AA', obj: true, n: NZ, g, o: 0 }); out.push({ p: [A, B, [B[0], B[1], z0], [A[0], A[1], z0]], c: '#7E7A76', obj: true, n: [0, -1, 0], g, o: 0 }); };
  cor(-hw - 1.5, h, 0, h + gh + 0.6); cor(0, h + gh + 0.6, hw + 1.5, h);
  cor(-hw - 1, h - 1.2, hw + 1, h - 1.2);
  box(out, x - hw - 0.6, y, z0 - 0.6, 3, h, 3, '#8E8A86', '#A8A49E'); box(out, x + hw + 0.6, y, z0 - 0.6, 3, h, 3, '#8E8A86', '#A8A49E');
  // side walls (bricks) + back wall
  brickFace(out, [x - hw, y, z0], Z, Y, NX, [[0, 0], [d, 0], [d, h], [0, h]], (u, v) => u >= -0.01 && u <= d + 0.01 && v <= h + 0.01, { bw: 4.6, bh: 2.2 });
  brickFace(out, [x + hw, y, z0], Z, Y, X, [[0, 0], [d, 0], [d, h], [0, h]], (u, v) => u >= -0.01 && u <= d + 0.01 && v <= h + 0.01, { bw: 4.6, bh: 2.2 });
  // roof: two stone-slab slopes from the gable ridge back to the shikhara
  for (const sgn of [-1, 1]) {
    const g = nextG(), N: V3 = [sgn * 0.7, 0.71, 0];
    const A: V3 = [x, y + h + gh, z0], B: V3 = [x + sgn * (hw + 1.5), y + h, z0], C: V3 = [x + sgn * (hw + 1.5), y + h, z0 + d], D: V3 = [x, y + h + gh, z0 + d];
    out.push({ p: [A, B, C, D], c: '#6E6C6A', obj: true, n: N, g, o: 0 });
    for (let i = 0; i < 9; i++) { const t0 = i / 9, t1 = (i + 0.85) / 9; const L = (t: number, s: number): V3 => [A[0] + (B[0] - A[0]) * s, A[1] + (B[1] - A[1]) * s + 0.1, A[2] + d * t]; out.push({ p: [L(0, t0), L(0, t1), L(1, t1), L(1, t0)], c: i % 2 ? '#8A8784' : '#7C7976', obj: true, n: N, g, o: 1 }); }
  }
  // door: dark frame opening with warm glow inside, gold frame
  const gD = nextG();
  out.push({ p: [[x - 6.2, y, z0 + 0.05], [x + 6.2, y, z0 + 0.05], [x + 6.2, y + 17, z0 + 0.05], [x - 6.2, y + 17, z0 + 0.05]], c: '#24160E', flat: true, obj: true, g: gD, o: 0 });
  out.push({ p: [[x - 4, y + 2, z0 + 0.03], [x + 4, y + 2, z0 + 0.03], [x + 4, y + 13, z0 + 0.03], [x - 4, y + 13, z0 + 0.03]], c: '#B8661E', flat: true, obj: true, g: gD, o: 1 });
  out.push({ p: [[x - 2.5, y + 2, z0 + 0.02], [x + 2.5, y + 2, z0 + 0.02], [x + 1, y + 6, z0 + 0.02], [x - 1, y + 4.6, z0 + 0.02]], c: '#3A2A22', flat: true, obj: true, g: gD, o: 2 });
  for (const [bx, by, bw, bh] of [[-6.9, 0, 1.4, 18], [6.9, 0, 1.4, 18], [0, 17, 15.2, 1.4]]) box(out, x + bx, y + by, z0 - 0.5, bw, bh, 1, goldC, '#F4CC5A');
  // SHIKHARA: robust stepped conical tower behind the hall
  const sz = z0 + d + 14, sw = 30;
  brickFace(out, [x - sw / 2, y, sz - sw / 2], X, Y, NZ, [[0, 0], [sw, 0], [sw, h + 6], [0, h + 6]], (u, v) => u > -0.01 && u < sw + 0.01 && v < h + 6.01, { bw: 4.6, bh: 2.2 });
  for (const sgn of [-1, 1]) brickFace(out, [x + sgn * sw / 2, y, sz - sw / 2], Z, Y, [sgn, 0, 0], [[0, 0], [sw, 0], [sw, h + 6], [0, h + 6]], (u, v) => u > -0.01 && u < sw + 0.01 && v < h + 6.01, { bw: 4.6, bh: 2.2 });
  let yy = y + h + 6, ww = sw + 2;
  for (let i = 0; i < 9; i++) {
    box(out, x, yy, sz, ww, 1.1, ww, '#7A7672', '#A6A29C');
    const nw = ww - 2.6;
    const g = nextG();
    // sloped tier faces (4 sides) with a slab line
    const c0: V3[] = [[x - ww / 2 + 1, yy + 1.1, sz - ww / 2 + 1], [x + ww / 2 - 1, yy + 1.1, sz - ww / 2 + 1], [x + ww / 2 - 1, yy + 1.1, sz + ww / 2 - 1], [x - ww / 2 + 1, yy + 1.1, sz + ww / 2 - 1]];
    const c1: V3[] = [[x - nw / 2, yy + 4.6, sz - nw / 2], [x + nw / 2, yy + 4.6, sz - nw / 2], [x + nw / 2, yy + 4.6, sz + nw / 2], [x - nw / 2, yy + 4.6, sz + nw / 2]];
    for (let k = 0; k < 4; k++) out.push(fix({ p: [c0[k], c0[(k + 1) % 4], c1[(k + 1) % 4], c1[k]], c: i % 2 ? '#9C9894' : '#8E8A86', obj: true, g, o: 0 }, [x, yy + 2, sz]));
    yy += 4.6; ww = nw;
  }
  ellipsoid(out, [x, yy + 1.4, sz], [ww * 0.55, 1.8, ww * 0.55], '#8E8A86', 14, 6);
  loft(out, [ring(x, yy + 2.8, sz, 1.4, 12), ring(x, yy + 4.2, sz, 2.2, 12), ring(x, yy + 5.6, sz, 1.2, 12), ring(x, yy + 6.4, sz, 0.5, 12), [[x, yy + 9, sz]]], [goldD, goldC, '#F4CC5A', goldC], [x, yy + 5, sz]);
  // flag on a pole at the top
  box(out, x + 2, yy + 3, sz, 0.35, 16, 0.35, '#6A4A2A');
  out.push({ p: [[x + 2, yy + 19, sz], [x + 11, yy + 16.5, sz - 1], [x + 2, yy + 14, sz]], c: '#F07A1E', obj: true, n: NZ, flat: true });
  return { top: [x, yy + 8, sz] as V3, emblem: [x, y + h + gh * 0.42, z0 - 0.8] as V3, door: [x, y, z0] as V3 };
};
/** prayer-flag strings (small triangles) from a point down to the facade corners */
export const bunting = (out: Poly[], from: V3, to: V3, n = 18, f = 0) => {
  const cols = ['#E8402A', '#F0A020', '#2A7AD8', '#F4E8D8', '#3AA04A'];
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n, sag = Math.sin(t * Math.PI) * 6;
    const p: V3 = [from[0] + (to[0] - from[0]) * t, from[1] + (to[1] - from[1]) * t - sag, from[2] + (to[2] - from[2]) * t];
    const sw = Math.sin(f / 5 + i) * 0.4;
    out.push({ p: [[p[0] - 0.9, p[1], p[2]], [p[0] + 0.9, p[1], p[2]], [p[0] + sw, p[1] - 2.2, p[2] - 0.3]], c: cols[i % cols.length], obj: true, n: NZ, flat: true, bias: 3 });
  }
};
/** round emblem on the gable: stone disc with a gold trishul (2D, sized by distance) */
export const emblemActor = (at: V3, r = 4.2): Actor => ({
  at, bias: 6, render: (sx, sy, k) => <g transform={`translate(${sx},${sy}) scale(${k})`}>
    <circle r={r} fill="#6E6A66" /><circle r={r * 0.82} fill="#9A9690" /><circle r={r * 0.82} fill="none" stroke="#5A5652" strokeWidth={0.25} />
    <path d={`M0 ${r * 0.6} L0 ${-r * 0.55} M${-r * 0.32} ${-r * 0.1} Q${-r * 0.32} ${r * 0.18} 0 ${r * 0.2} Q${r * 0.32} ${r * 0.18} ${r * 0.32} ${-r * 0.1} M${-r * 0.32} ${-r * 0.1} L${-r * 0.32} ${-r * 0.42} M${r * 0.32} ${-r * 0.1} L${r * 0.32} ${-r * 0.42}`} stroke="#D8A030" strokeWidth={r * 0.1} fill="none" strokeLinecap="round" />
  </g>,
});

/* ---------- NANDI statue (dark stone, seated, faces +z toward the temple) ---------- */
export const nandi = (out: Poly[], x: number, y: number, z: number, s = 1) => {
  const st = '#3A3840', stL = '#4E4C56';
  box(out, x, y, z, 11 * s, 3 * s, 17 * s, '#7E7A76', '#9C9894');
  box(out, x, y + 3 * s, z, 10.4 * s, 0.4 * s, 16.4 * s, '#C8202A', '#D8303A');
  const b = y + 3 * s;
  ellipsoid(out, [x, b + 4.4 * s, z - 0.5 * s], [4.6 * s, 4.2 * s, 7.6 * s], st, 24, 14);
  ellipsoid(out, [x, b + 7.6 * s, z + 3.2 * s], [3 * s, 2.4 * s, 3.2 * s], stL, 18, 10); // hump
  ellipsoid(out, [x, b + 8.6 * s, z + 8 * s], [2.4 * s, 2.8 * s, 3.2 * s], st, 18, 12, 0); // head
  ellipsoid(out, [x, b + 7.2 * s, z + 10.6 * s], [1.7 * s, 1.5 * s, 1.4 * s], stL, 10, 6); // muzzle
  for (const sg of [-1, 1]) {
    loft(out, [ring(x + sg * 1.5 * s, b + 10.6 * s, z + 7.6 * s, 0.45 * s, 8), [[x + sg * 2.8 * s, b + 12.6 * s, z + 7.4 * s]]], ['#6A6670'], [x + sg * 2 * s, b + 11.5 * s, z + 7.5 * s]);
    ellipsoid(out, [x + sg * 2.6 * s, b + 9.4 * s, z + 7.0 * s], [0.9 * s, 0.4 * s, 0.6 * s], st, 10, 6);
    ellipsoid(out, [x + sg * 4 * s, b + 1.4 * s, z + 3.6 * s], [1.4 * s, 1.1 * s, 3.2 * s], stL, 16, 8); // folded front legs
    ellipsoid(out, [x + sg * 4.2 * s, b + 2.2 * s, z - 4.4 * s], [1.7 * s, 2 * s, 3 * s], stL, 16, 8); // hind thighs
  }
  // red cloth with gold border over the back
  const g = nextG(), cz0 = z - 3.8 * s, cz1 = z + 2.2 * s;
  for (const sg of [-1, 1]) {
    out.push({ p: [[x, b + 8.7 * s, cz0], [x, b + 8.7 * s, cz1], [x + sg * 5 * s, b + 4.2 * s, cz1], [x + sg * 5 * s, b + 4.2 * s, cz0]], c: '#C8202A', obj: true, n: [sg * 0.7, 0.7, 0], g, o: 0, bias: 4 });
    out.push({ p: [[x + sg * 4.6 * s, b + 4.6 * s, cz0], [x + sg * 4.6 * s, b + 4.6 * s, cz1], [x + sg * 5.1 * s, b + 3.6 * s, cz1], [x + sg * 5.1 * s, b + 3.6 * s, cz0]], c: goldC, obj: true, n: [sg, 0.2, 0], g, o: 1, bias: 4 });
  }
  return { neck: [x, b + 7.4 * s, z + 6.4 * s] as V3 };
};

/* ---------- pilgrim (simple 3D devotee) ---------- */
export const pilgrim = (out: Poly[], x: number, y: number, z: number, cloth: string, s = 1, female = false, seed = 0) => {
  loft(out, [ring(x, y, z, (female ? 1.7 : 1.3) * s, 10), ring(x, y + 4 * s, z, 1.2 * s, 10), ring(x, y + 6.6 * s, z, 1.35 * s, 10), ring(x, y + 7.4 * s, z, 0.7 * s, 10), [[x, y + 7.6 * s, z]]], [cloth, cloth, cloth, cloth], [x, y + 4 * s, z]);
  ellipsoid(out, [x, y + 8.6 * s, z], [1 * s, 1.15 * s, 1 * s], '#C88A5A', 10, 7);
  ellipsoid(out, [x, y + 9.1 * s, z + 0.15 * s], [1.05 * s, 0.85 * s, 1.05 * s], female ? cloth : hash(seed, 5) > 0.5 ? '#F0E8D8' : '#2A1A14', 10, 6);
};

/* ---------- KEDARNATH SHIVLING: rough triangular dark rock (the bull's hump) on a brass base ---------- */
/** height of the rock at (u,w) in local units: ridge rising from left to a peak right of centre, steep right side */
export const shivH = (u: number, w: number, H = 11) => {
  const L = 15, Wd = 8;
  const e = 1 - (u / L) ** 2 - (w / Wd) ** 2; if (e <= 0) return 0;
  const tri = u < 4 ? (u + L) / (4 + L) : Math.max(0, 1 - (u - 4) / (L - 4) * 1.15);
  const ridge = Math.exp(-((w / (Wd * 0.62)) ** 2));
  const rough = (hash(Math.round(u * 1.3), Math.round(w * 1.3), 3) - 0.5) * 0.8;
  return Math.max(0, H * tri * ridge * Math.min(1, e * 2.2) + rough * Math.min(1, e * 3));
};
export const shivling = (out: Poly[], x: number, y: number, z: number, s = 1) => {
  const nu = 30, nw = 16, L = 15, Wd = 8;
  const P = (i: number, j: number): V3 => { const u = -L + (2 * L * i) / nu, w = -Wd + (2 * Wd * j) / nw; return [x + u * s, y + 0.9 * s + shivH(u, w) * s, z + w * s]; };
  const cols = ['#322E2C', '#36312E'];
  for (let i = 0; i < nu; i++) for (let j = 0; j < nw; j++) {
    const a = P(i, j), b = P(i + 1, j), c = P(i + 1, j + 1), d = P(i, j + 1);
    if (a[1] + b[1] + c[1] + d[1] - 4 * (y + 0.9 * s) < 0.05) continue;
    const col = cols[Math.floor(hash(i, j, 11) * cols.length)];
    for (const tri of [[a, b, c], [a, c, d]]) out.push(fix({ p: tri, c: col, obj: true, bias: 2 }, [x, y - 6 * s, z]));
  }
  // brass base ring (jalaheri)
  const ringPts = (r: number, yy: number, n = 28): V3[] => Array.from({ length: n }, (_, i) => { const t = (i / n) * Math.PI * 2; return [x + Math.cos(t) * (L + r) * s, yy, z + Math.sin(t) * (Wd + r) * s]; });
  loft(out, [ringPts(1.6, y, 28), ringPts(1.6, y + 0.9 * s, 28), ringPts(-0.2, y + 0.9 * s, 28)], [goldD, goldC], [x, y - 2, z]);
};
/** garlands draped over the shivling ridge (actors) */
export const shivGarlands = (x: number, y: number, z: number, s = 1): Actor[] => {
  const line = (u0: number, w0: number, u1: number, w1: number, n = 22): V3[] => Array.from({ length: n + 1 }, (_, i) => { const t = i / n, u = u0 + (u1 - u0) * t, w = w0 + (w1 - w0) * t; return [x + u * s, y + 1.2 * s + shivH(u, w) * s, z + w * s]; });
  return [
    ...garland(line(-12, -2.2, 4, -1.6), 0.7 * s, 0.42 * s),
    ...garland(line(-6, -6.6, 4.5, -0.4, 16), 0.7 * s, 0.42 * s, ['#FFB020', '#FF8A1E']),
    ...garland(line(1, -6.8, 9, -0.8, 14), 0.7 * s, 0.42 * s, ['#E8501E', '#FF8A1E', '#FFB020']),
    ...garland(line(-14, -5, 13, -5.5, 30), 0.8 * s, 0.45 * s),
  ];
};

/* ---------- garbhagriha interior: stone-tile floor, warm brick walls with wooden beams, ceiling ---------- */
export const sanctum = (out: Poly[], cz = 25) => {
  const wallCols = ['#8A5A32', '#7E5230', '#94643A', '#734A2A', '#9A6A40'];
  // floor tiles
  for (let i = -6; i < 6; i++) for (let j = -3; j < 7; j++) {
    const x0 = i * 7, z0 = cz - 25 + j * 7, c = ['#5A3A24', '#64422A', '#4E3220'][Math.floor(hash(i, j, 2) * 3)];
    out.push({ p: [[x0 + 0.15, 0, z0 + 0.15], [x0 + 6.85, 0, z0 + 0.15], [x0 + 6.85, 0, z0 + 6.85], [x0 + 0.15, 0, z0 + 6.85]], c, n: [0, 1, 0], bias: -40 });
  }
  brickFace(out, [-42, 0, cz + 20], X, Y, NZ, [[0, 0], [84, 0], [84, 46], [0, 46]], () => true, { bw: 5, bh: 2.4, mortar: '#3A2414', cols: wallCols, bias: -60 });
  brickFace(out, [-36, 0, cz - 30], Z, Y, X, [[0, 0], [50, 0], [50, 46], [0, 46]], () => true, { bw: 5, bh: 2.4, mortar: '#3A2414', cols: wallCols, bias: -50 });
  brickFace(out, [36, 0, cz - 30], Z, Y, NX, [[0, 0], [50, 0], [50, 46], [0, 46]], () => true, { bw: 5, bh: 2.4, mortar: '#3A2414', cols: wallCols, bias: -50 });
  for (const yy of [16, 26, 36]) box(out, 0, yy, cz + 19, 84, 1.2, 1.6, '#6A3A1A', '#C8862E');
  out.push({ p: [[-40, 46, cz - 30], [40, 46, cz - 30], [40, 46, cz + 20], [-40, 46, cz + 20]], c: '#2A1A10', n: [0, -1, 0], bias: -70 });
};
/** small clay diya on the floor (flame via flameActors) */
export const diya = (out: Poly[], x: number, y: number, z: number, s = 1) => {
  loft(out, [ring(x, y, z, 0.6 * s, 10), ring(x, y + 0.5 * s, z, 1.4 * s, 10), ring(x, y + 0.7 * s, z, 1.5 * s, 10), [[x, y + 0.6 * s, z]]], ['#9A4A1E', '#B85A24', '#4A2410'], [x, y + 0.3, z]);
};

/* ---------- 2D overlays ---------- */
/** flock of birds crossing the sky (flapping V shapes) */
export const Birds: React.FC<{ f: number; n?: number; y?: number; speed?: number; dir?: 1 | -1 }> = ({ f, n = 9, y = 260, speed = 2.2, dir = 1 }) => (
  <g>{Array.from({ length: n }, (_, i) => {
    const x = dir > 0 ? -60 + ((f * speed + i * 47 + hash(i, 1) * 80) % 700) : 600 - ((f * speed + i * 47) % 700);
    const yy = y + hash(i, 2) * 160 - i * 6 + Math.sin(f / 9 + i) * 6, s = 0.7 + hash(i, 3) * 0.9, w = Math.sin(f / 2.2 + i * 1.3);
    return <g key={i} transform={`translate(${x},${yy}) scale(${dir * s},${s})`}>
      <path d={`M-14 ${-6 * w} Q-7 ${-2 - 4 * w} 0 0 Q7 ${-2 - 4 * w} 14 ${-6 * w}`} stroke="#3A3440" strokeWidth={3} fill="none" strokeLinecap="round" />
      <path d={`M-13 ${-6 * w} Q-7 ${-3 - 4 * w} 0 -1`} stroke="#E8E4F0" strokeWidth={1.2} fill="none" />
    </g>;
  })}</g>
);
/** falling flower petals (marigold / rose) */
export const Petals: React.FC<{ f: number; n?: number }> = ({ f, n = 26 }) => (
  <g>{Array.from({ length: n }, (_, i) => {
    const sp = 0.8 + hash(i, 4) * 1.3, y = ((f * sp * 2.2 + hash(i, 5) * 1000) % 1020) - 40, x = hash(i, 6) * 540 + Math.sin(f / 14 + i) * 18;
    const c = ['#E8501E', '#FF9A1E', '#C81E3A', '#FFC020'][i % 4];
    return <ellipse key={i} cx={x} cy={y} rx={3 + hash(i, 7) * 2} ry={1.6} fill={c} transform={`rotate(${f * 4 + i * 40},${x},${y})`} opacity={0.9} />;
  })}</g>
);
/** soft light rays behind a point (sky) */
export const SkyRays: React.FC<{ cx: number; cy: number; f: number; op?: number }> = ({ cx, cy, f, op = 0.12 }) => (
  <g opacity={op}>{Array.from({ length: 14 }, (_, i) => <path key={i} transform={`translate(${cx},${cy}) rotate(${i * 25.7 + Math.sin(f / 60) * 4})`} d="M-14 0 L-60 -700 L60 -700 L14 0Z" fill="#FFF4E0" />)}</g>
);
export { peak, project };
export type { Cam };
```

<!-- FILE: src/kedar-sets.tsx -->
```tsx
// Ready "sets" for the Kedarnath reel: exterior (temple + Nandi + pilgrims + lamps + giant snow peak) and interior (garbhagriha + shivling).
import React from 'react';
import { World3D, Cam, Poly, V3, WTime } from './world3d';
import { kedarTemple, nandi, pilgrim, lampStand, lampTops, flameActors, bunting, emblemActor, shivling, shivGarlands, sanctum, bell, diya, peak, KEDAR_VALLEY_SEED, garland } from './kedar3d';

export const Z0 = 250, TY = 12; // facade z, plinth top
const PIL: [number, number, string, boolean][] = [
  [-9, -9, '#E07A1E', false], [-5, -11, '#C8202A', true], [7, -9.5, '#E8D8C0', false], [11, -11, '#D84A8A', true], [-14, -5, '#2A7A4A', true],
  [15, -5, '#F0A020', false], [-3, -26, '#3A5AA8', false], [5, -34, '#E07A1E', true], [-18, -40, '#C8202A', false], [20, -44, '#F4E8D8', false],
];
let extCache: { polys: Poly[]; top: V3; emblem: V3 } | null = null;
const buildExt = () => {
  if (extCache) return extCache;
  const out: Poly[] = [];
  peak(out, 0, 560, 300, 380, 7, '#7C84A2', '#F4F6FB', 0.28);
  peak(out, -260, 600, 220, 300, 8, '#7C84A2', '#F4F6FB', 0.32);
  peak(out, 250, 620, 240, 320, 9, '#7C84A2', '#F4F6FB', 0.3);
  const t = kedarTemple(out, 0, TY, Z0);
  nandi(out, 6, 8, Z0 - 40, 1.0);
  PIL.forEach(([x, dz, c, fem], i) => pilgrim(out, x, dz > -14 ? TY : 8, Z0 + dz, c, 1, fem, i));
  for (const sx of [-10, 10]) lampStand(out, sx, TY, Z0 - 3, 11);
  bunting(out, t.top, [-23, TY + 28, Z0 - 1], 20); bunting(out, t.top, [23, TY + 28, Z0 - 1], 20);
  extCache = { polys: out, top: t.top, emblem: t.emblem };
  return extCache;
};
const extExtra = (o: Poly[]) => { o.push(...buildExt().polys); };

export const KedarExterior: React.FC<{ f: number; cam: Cam; time?: WTime; overSky?: React.ReactNode }> = ({ f, cam, time = 'dusk', overSky }) => {
  const e = buildExt();
  const actors = [
    emblemActor(e.emblem),
    ...flameActors(f, [...lampTops(-10, TY, Z0 - 3, 11), ...lampTops(10, TY, Z0 - 3, 11)], 1.0),
    ...garland([[3.6, 8 + 3 + 7.6, Z0 - 40 + 5.6], [6, 8 + 3 + 6.2, Z0 - 40 + 7.4], [8.4, 8 + 3 + 7.6, Z0 - 40 + 5.6]], 0.55, 0.42),
  ];
  return <World3D f={f} cam={cam} preset="kedarnath" seed={KEDAR_VALLEY_SEED} time={time} extra={extExtra} actors={actors} overSky={overSky} fog={[200, 1400, 0.55]} />;
};

/* interior: shivling at (0,0,25) */
let intCache: Poly[] | null = null;
const intExtra = (o: Poly[]) => {
  if (!intCache) { intCache = []; sanctum(intCache, 25); shivling(intCache, 0, 0, 25, 1); for (const [x, z] of [[-22, 22], [22, 22], [-27, 34], [27, 34]]) lampStand(intCache, x, 0, z, 16); diya(intCache, 0, 0, 6, 1.2); }
  o.push(...intCache);
};
export const KedarInterior: React.FC<{ f: number; cam: Cam; bells?: boolean }> = ({ f, cam, bells = true }) => {
  const dyn: Poly[] = [];
  if (bells) { bell(dyn, [-12, 46, 14], 1.3, Math.sin(f / 11) * 14, 12); bell(dyn, [12, 46, 18], 1.3, Math.sin(f / 13 + 1) * 12, 9); bell(dyn, [0, 46, 30], 1.1, Math.sin(f / 9 + 2) * 10, 16); }
  const flames = [...[[-22, 22], [22, 22], [-27, 34], [27, 34]].flatMap(([x, z]) => lampTops(x, 0, z, 16)), [0, 1.0, 6] as V3];
  const actors = [...shivGarlands(0, 0, 25, 1), ...flameActors(f, flames, 1.3)];
  const glow = <g><defs><radialGradient id="kInGlow"><stop offset="0" stopColor="#FFC060" stopOpacity="0.22" /><stop offset="1" stopColor="#FFC060" stopOpacity="0" /></radialGradient></defs><ellipse cx={270} cy={600} rx={330} ry={300} fill="url(#kInGlow)" /></g>;
  return (
    <g>
      <World3D f={f} cam={cam} preset="void" time="interior" extra={intExtra} dyn={dyn} actors={actors} noGroundFill fog={[60, 400, 0.35]} />
      {glow}
    </g>
  );
};
```

<!-- FILE: src/scenes.kedar-clip.tsx -->
```tsx
// KEDARNATH 10 s TEST CLIP (reference style, real 3D toon): fly from outside over Nandi through the door, into the
// garbhagriha, then a close side shot of the triangular shivling. Voice = first 11.3 s of the reference (test only).
import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { Scene3D, CamRig, shotPath } from './toon/kit3d';
import { KedarExterior, KedarInterior } from './toon/kedar';
import { Birds, Petals, SkyRays } from './kedar3d';
import { Snow } from './deva';

type SP = { t0: number; dur: number };
const flash = (f: number, a: number, b: number, c = '#FFE2B0') => <AbsoluteFill style={{ background: c, opacity: interpolate(f, [a, b], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) }} />;

// 0 - 5.3 s: one continuous move: low behind Nandi -> rise over him -> glide up the steps -> into the doorway
const S1: React.FC<SP> = ({ dur }) => {
  const f = useCurrentFrame();
  const shot = shotPath(f, [
    [0, { pos: [16, 7, -92], look: [0, 40, 10], fov: 62 }],
    [48, { pos: [3, 20, -62], look: [0, 34, 10], fov: 58 }],
    [110, { pos: [1.5, 15, -28], look: [0, 17, 10], fov: 54 }],
    [dur, { pos: [0, 11.5, -16], look: [0, 10, 20], fov: 50 }],
  ]);
  return (
    <AbsoluteFill>
      <Scene3D dur={dur} fadeIn={0} fog={['#C8B4D8', 400, 1800]} under={<SkyRays cx={270} cy={300} f={f} op={0.14} />}
        overlay={<><g opacity={interpolate(f, [70, 105], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}><Birds f={f} y={120} speed={2.6} /></g><Snow f={f} n={22} /></>}>
        <CamRig shot={shot} /><KedarExterior f={f} />
      </Scene3D>
      {flash(f, dur - 10, dur)}
    </AbsoluteFill>
  );
};
// 5.3 - 8.0 s: inside the sanctum, slow push toward the shivling
const S2: React.FC<SP> = ({ dur }) => {
  const f = useCurrentFrame();
  const shot = shotPath(f, [[0, { pos: [0, 19, -50], look: [0, 9, 8], fov: 55 }], [dur, { pos: [0, 15, -34], look: [0, 8, 6], fov: 52 }]]);
  return (
    <AbsoluteFill>
      <Scene3D dur={dur} fadeIn={0} sky="#1A0C06" overlay={<Petals f={f + 40} n={14} />}>
        <CamRig shot={shot} /><KedarInterior f={f} />
      </Scene3D>
      <AbsoluteFill style={{ background: '#FFE2B0', opacity: interpolate(f, [0, 8], [1, 0], { extrapolateRight: 'clamp' }) }} />
    </AbsoluteFill>
  );
};
// 8.0 - 11.6 s: low side angle on the rough triangular rock, bells swinging, petals falling
const S3: React.FC<SP> = ({ dur }) => {
  const f = useCurrentFrame();
  const shot = shotPath(f, [[0, { pos: [-21, 11, -23], look: [2, 5, 0], fov: 50 }], [dur, { pos: [-15, 9, -17], look: [3, 5, 0], fov: 45 }]]);
  return (
    <Scene3D dur={dur} fadeIn={4} sky="#1A0C06" overlay={<Petals f={f + 90} n={24} />}>
      <CamRig shot={shot} /><KedarInterior f={f + 81} />
    </Scene3D>
  );
};

export const SCENES: { s: number; e: number; C: React.FC<SP> }[] = [
  { s: 0, e: 5.3, C: S1 }, { s: 5.3, e: 8.0, C: S2 }, { s: 8.0, e: 11.6, C: S3 },
];
```

<!-- FILE: src/scenes.toon-sheet.tsx -->
```tsx
// 3D TOON ASSET SHEET (Kedarnath): one panel per second.
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Scene3D, CamRig } from './toon/kit3d';
import { KedarExterior, KedarInterior } from './toon/kedar';
import { Birds, Petals, SkyRays } from './kedar3d';

type SP = { t0: number; dur: number };
const Label: React.FC<{ t: string; sub?: string }> = ({ t, sub }) => (
  <g>
    <rect x={100} y={848} width={340} height={sub ? 84 : 62} rx={14} fill="#140610" opacity={0.85} stroke="#C99A3A" strokeWidth={1.5} />
    <text x={270} y={890} textAnchor="middle" fontFamily="Rozha" fontSize={32} fill="#F5C451">{t}</text>
    {sub && <text x={270} y={918} textAnchor="middle" fontFamily="HindD" fontWeight={600} fontSize={16} fill="#E8D9C0">{sub}</text>}
  </g>
);
const ext = (t: string, sub: string, pos: [number, number, number], look: [number, number, number], fov = 50, birds = false): React.FC<SP> => () => {
  const f = useCurrentFrame() + 40;
  return <Scene3D fadeIn={0} fog={['#C8B4D8', 400, 1800]} under={<SkyRays cx={270} cy={300} f={f} op={0.14} />} overlay={<>{birds && <Birds f={f} y={140} />}<Label t={t} sub={sub} /></>}>
    <CamRig shot={{ pos, look, fov }} /><KedarExterior f={f} /></Scene3D>;
};
const int = (t: string, sub: string, pos: [number, number, number], look: [number, number, number], fov = 50): React.FC<SP> => () => {
  const f = useCurrentFrame() + 40;
  return <Scene3D fadeIn={0} sky="#1A0C06" overlay={<><Petals f={f} n={18} /><Label t={t} sub={sub} /></>}>
    <CamRig shot={{ pos, look, fov }} /><KedarInterior f={f} /></Scene3D>;
};
const LIST: React.FC<SP>[] = [
  ext('केदारनाथ मंदिर', 'धूसर पत्थर · त्रिकोण मुख · शिखर', [16, 7, -92], [0, 40, 10], 62, true),
  ext('नंदी', 'काला पत्थर · लाल वस्त्र · गेंदे की माला', [-14, 12, -72], [8, 9, -44], 42),
  ext('मंदिर द्वार', 'दीपस्तंभ · घंटियाँ · श्रद्धालु', [4, 14, -38], [0, 14, 0], 50),
  int('गर्भगृह', 'घंटियाँ · दीप · पीतल का आधार', [0, 15, -40], [0, 9, 8], 55),
  int('त्रिकोणी शिला', 'केदारनाथ ज्योतिर्लिंग', [-16, 10, -20], [2, 5, 0], 48),
  ext('घाटी', 'हिमालय · हिमशिखर', [-90, 70, -220], [0, 60, 200], 55, true),
];
export const SCENES = LIST.map((C, i) => ({ s: i, e: i + 1, C }));
```

<!-- FILE: src/scenes.kedar-sheet.tsx -->
```tsx
// ASSET SHEET for the Kedarnath reel (one panel per second).
import React from 'react';
import { Stage } from './chrome';
import { useT } from './kit';
import { Defs } from './deva';
import { camLookAt, World3D } from './world3d';
import { KedarExterior, KedarInterior, Z0, TY } from './kedar-sets';
import { Birds, SkyRays, Petals } from './kedar3d';

type SP = { t0: number; dur: number };
const Label: React.FC<{ t: string; sub?: string }> = ({ t, sub }) => (
  <g>
    <rect x={100} y={848} width={340} height={sub ? 84 : 62} rx={14} fill="#140610" opacity={0.85} stroke="#C99A3A" strokeWidth={1.5} />
    <text x={270} y={890} textAnchor="middle" fontFamily="Rozha" fontSize={32} fill="#F5C451">{t}</text>
    {sub && <text x={270} y={918} textAnchor="middle" fontFamily="HindD" fontWeight={600} fontSize={16} fill="#E8D9C0">{sub}</text>}
  </g>
);
const mk = (t: string, sub: string, body: (f: number) => React.ReactNode): React.FC<SP> => ({ t0, dur }) => {
  const { f } = useT(t0);
  return <Stage dur={dur} push={0}><Defs />{body(f + 30)}<Label t={t} sub={sub} /></Stage>;
};
const LIST: React.FC<SP>[] = [
  mk('केदारनाथ मंदिर', 'धूसर पत्थर · त्रिकोण मुख · शिखर', (f) => <><KedarExterior f={f} cam={camLookAt([-8, 13, Z0 - 66], [2, 40, Z0], 62)} overSky={<SkyRays cx={270} cy={330} f={f} />} /><Birds f={f} y={150} /></>),
  mk('नंदी', 'काला पत्थर · लाल वस्त्र · गेंदे की माला', (f) => <KedarExterior f={f} cam={camLookAt([-14, 17, Z0 - 64], [6, 15, Z0 - 38], 48)} />),
  mk('मंदिर द्वार', 'दीपस्तंभ · श्रद्धालु', (f) => <KedarExterior f={f} cam={camLookAt([-8, 19, Z0 - 30], [0, 22, Z0], 54)} />),
  mk('गर्भगृह', 'घंटियाँ · दीप · पीतल का आधार', (f) => <><KedarInterior f={f} cam={camLookAt([0, 16, -26], [0, 12, 28], 58)} /><Petals f={f} n={14} /></>),
  mk('त्रिकोणी शिला', 'केदारनाथ ज्योतिर्लिंग', (f) => <><KedarInterior f={f} cam={camLookAt([-14, 13, -6], [2, 6, 25], 52)} /><Petals f={f} n={20} /></>),
  mk('घाटी', 'हिमालय · मंदाकिनी', (f) => <KedarExterior f={f} cam={camLookAt([-70, 70, 60], [0, 40, 300], 60)} />),
];
export const SCENES = LIST.map((C, i) => ({ s: i, e: i + 1, C }));
```


<!-- FILE: src/toon/sky.tsx -->
```tsx
// REALISTIC SKY for the 3D toon reels: natural gradients per time of day + soft white 3D cumulus clouds + a gentle sun / moon glow.
// Rule: never draw "ray fan" stripes in the sky. Use SKY[time] as the Scene3D `sky`, and put <Clouds time /> inside the 3D scene.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { hash, glowTex, V3 } from './kit3d';

export type SkyTime = 'day' | 'morning' | 'sunset' | 'dusk' | 'night' | 'krodh';
/** CSS sky gradients (top -> horizon), tuned to look like a real sky, not purple stripes */
export const SKY: Record<SkyTime, string> = {
  day: 'linear-gradient(#2F6FC4 0%,#5C97DA 30%,#9CC4EC 62%,#D8E8F4 85%,#EEF3F4 100%)',
  morning: 'linear-gradient(#4A7EC8 0%,#88B2E0 35%,#D6E2EE 65%,#F8E2C8 88%,#FCEBD2 100%)',
  sunset: 'linear-gradient(#2E4C8E 0%,#5E78B4 28%,#C8949A 55%,#F2B07A 75%,#FFD49A 90%,#FFE8BC 100%)',
  dusk: 'linear-gradient(#1C2A5A 0%,#3E5090 35%,#9A7EA0 62%,#E8A880 85%,#F6C898 100%)',
  night: 'linear-gradient(#050A1E 0%,#0E1A40 45%,#1E2E5E 80%,#2A3A6A 100%)',
  /** anger / curse / divine wrath: dark storm red */
  krodh: 'linear-gradient(#12040A 0%,#3A0A14 30%,#7A1418 60%,#C8401A 88%,#E8702A 100%)',
};
/** fog colour that matches each sky's horizon */
export const SKY_FOG: Record<SkyTime, string> = { day: '#DCE8F2', morning: '#F2E2D0', sunset: '#F0C8A0', dusk: '#D8B0A0', night: '#1E2A50', krodh: '#5A1414' };

const CLOUD_COL: Record<SkyTime, [string, string]> = {
  day: ['#FFFFFF', '#C9D6E6'], morning: ['#FFFFFF', '#DCDCE6'], sunset: ['#FFFFFF', '#E2D2D6'], dusk: ['#FFFFFF', '#C8C0D4'], night: ['#5A6A9A', '#2A365E'], krodh: ['#5A2A30', '#24080E'],
};
let puff: THREE.SphereGeometry | null = null;
const toonCache: Record<string, THREE.MeshToonMaterial> = {};
const cloudMat = (c: string) => {
  if (!toonCache[c]) {
    const t = new THREE.DataTexture(new Uint8Array([150, 150, 150, 255, 215, 215, 215, 255, 255, 255, 255, 255]), 3, 1, THREE.RGBAFormat);
    t.minFilter = t.magFilter = THREE.LinearFilter; t.needsUpdate = true;
    toonCache[c] = new THREE.MeshToonMaterial({ color: c, gradientMap: t, fog: true });
  }
  return toonCache[c];
};

/** one cumulus: a flat-bottomed cluster of soft puffs; bottom puffs darker (shade colour) */
const Cumulus: React.FC<{ at: V3; s: number; seed: number; top: string; base: string }> = ({ at, s, seed, top, base }) => {
  const g = puff ?? (puff = new THREE.SphereGeometry(1, 20, 14));
  const parts = useMemo(() => {
    const n = 7 + Math.floor(hash(seed, 1) * 6), out: { p: V3; r: number; low: boolean }[] = [];
    for (let i = 0; i < n; i++) {
      const x = (hash(seed, i, 2) - 0.5) * 3.2, z = (hash(seed, i, 3) - 0.5) * 1.4;
      const r = 0.55 + hash(seed, i, 4) * 0.75 * (1 - Math.abs(x) / 2.2);
      out.push({ p: [x, r * 0.55 + hash(seed, i, 5) * 0.4, z], r, low: false });
    }
    for (let i = 0; i < 4; i++) out.push({ p: [(i - 1.5) * 0.9, 0.18, 0], r: 0.6, low: true }); // flat dark base
    return out;
  }, [seed]);
  return (
    <group position={at} scale={[s, s * 0.62, s]}>
      {parts.map((q, i) => <mesh key={i} geometry={g} material={cloudMat(q.low ? base : top)} position={q.p} scale={[q.r * 1.15, q.r, q.r]} />)}
    </group>
  );
};

/** a field of drifting clouds in a wide ring far from the camera. centre = where the action is; n = how many */
export const Clouds: React.FC<{ f: number; time?: SkyTime; centre?: V3; n?: number; radius?: number; height?: number; drift?: number }> = ({ f, time = 'day', centre = [0, 0, 0], n = 16, radius = 520, height = 120, drift = 0.06 }) => {
  const [top, base] = CLOUD_COL[time];
  const list = useMemo(() => Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2 + hash(i, 9) * 0.5, r = radius * (0.65 + hash(i, 8) * 0.6);
    return { a, r, y: height * (0.7 + hash(i, 7) * 0.7), s: 18 + hash(i, 6) * 26 };
  }), [n, radius, height]);
  const near = useMemo(() => Array.from({ length: Math.round(n * 0.6) }, (_, i) => {
    const a = (i / (n * 0.6)) * Math.PI * 2 + hash(i, 19), r = radius * (0.22 + hash(i, 18) * 0.3);
    return { a, r, y: height * (0.85 + hash(i, 17) * 0.5), s: 10 + hash(i, 16) * 14 };
  }), [n, radius, height]);
  if (time === 'night' && n > 6) return null;
  return (
    <group position={centre}>
      {near.map((c, i) => <Cumulus key={'n' + i} seed={i + 40} top={top} base={base} s={c.s}
        at={[Math.sin(c.a) * c.r + f * drift, c.y, Math.cos(c.a) * c.r]} />)}
      {list.map((c, i) => <Cumulus key={i} seed={i + 1} top={top} base={base} s={c.s}
        at={[Math.sin(c.a + f * drift * 0.001) * c.r + f * drift, c.y, Math.cos(c.a) * c.r]} />)}
    </group>
  );
};

/** soft sun (or moon) glow low on the horizon, no rays */
export const SunGlow: React.FC<{ at: V3; time?: SkyTime; size?: number }> = ({ at, time = 'sunset', size = 60 }) => {
  const c = time === 'night' ? '#E8ECFF' : time === 'day' ? '#FFFBEA' : '#FFE0A8';
  return (
    <group position={at}>
      <sprite scale={[size * 5, size * 5, 1]}><spriteMaterial map={glowTex()} color={c} transparent opacity={0.45} depthWrite={false} fog={false} /></sprite>
      <mesh><sphereGeometry args={[size * 0.35, 24, 16]} /><meshBasicMaterial color={c} fog={false} /></mesh>
    </group>
  );
};
```

<!-- FILE: src/scenes.sky-demo.tsx -->
```tsx
// DEMO: realistic sky (gradient + white 3D clouds, no ray stripes) and the sky-dive camera (clouds -> circle down -> close-up)
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Scene3D, CamRig, camSkyDive } from './toon/kit3d';
import { Character, KARTIKEYA } from './toon/people';
import { SeaShrine, Battlefield } from './toon/stam';
import { SKY, SKY_FOG } from './toon/sky';
import { blinkAt } from './kit';

type SP = { t0: number; dur: number };
const A: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  return <Scene3D sky={SKY.sunset} fog={[SKY_FOG.sunset, 400, 1800]}><CamRig shot={camSkyDive(f, dur, [0, 3.4, 0], { endR: 14, endH: 4.6, turns: 0.5 })} /><SeaShrine f={f} tide={-0.6} /></Scene3D>; };
const B: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  return <Scene3D sky={'linear-gradient(#2A2A52 0%,#5A4A6E 30%,#B4787A 58%,#E8A070 80%,#F6C48A 100%)'} fog={['#D8A088', 300, 1500]}>
    <CamRig shot={camSkyDive(f, dur, [0, 10.6, 0], { endR: 15, endH: 10.8, turns: 0.5 })} /><Battlefield f={f} />
    <Character look={KARTIKEYA} f={f} blink={blinkAt(f)} pose={{ arms: [{ sz: 10, el: 15 }, { sx: 25, sz: 18, el: 70, item: 'spear', itemRot: [85, 0, 0] }] }} /></Scene3D>; };
const C: React.FC<SP> = () => { const f = useCurrentFrame() + 40;
  return <Scene3D sky={SKY.day} fog={[SKY_FOG.day, 400, 1800]}><CamRig shot={{ pos: [-60, 40, -150], look: [0, 30, 100], fov: 55 }} /><SeaShrine f={f} tide={-1} time="day" pilgrims /></Scene3D>; };
export const SCENES = [{ s: 0, e: 5, C: A }, { s: 5, e: 10, C: B }, { s: 10, e: 11, C: C }];
```

<!-- FILE: src/toon/people.tsx -->
```tsx
// 3D TOON CHARACTERS: one parametric humanoid rig (smooth capsules + spheres, cel-shaded, ink outlines) used for every deity / asura / sage.
// Faces -z (toward the camera, which stays at negative z). Origin = between the feet. A deity is ~12 units tall at s=1.
import React, { useMemo, useRef, useLayoutEffect } from 'react';
import * as THREE from 'three';
import { toon, Ink, V3, glowTex, canvasTex } from './kit3d';

const GOLD = '#E9A92E', GOLD_L = '#F7CB55', GOLD_D = '#B07A1A';
/* ---------- shared geometry ---------- */
let G: Record<string, THREE.BufferGeometry> | null = null;
const geo = () => {
  if (G) return G;
  G = {
    sph: new THREE.SphereGeometry(1, 32, 24),
    cap: new THREE.CapsuleGeometry(1, 1, 8, 20),
    cyl: new THREE.CylinderGeometry(1, 1, 1, 24),
    cone: new THREE.ConeGeometry(1, 1, 24),
    tor: new THREE.TorusGeometry(1, 0.12, 10, 40),
    box: new THREE.BoxGeometry(1, 1, 1),
    disc: new THREE.CircleGeometry(1, 32),
    halfS: new THREE.SphereGeometry(1, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2),
  };
  return G;
};
/** leopard / mrig-chhaal print: golden tan with dark rosettes */
export const leopardTex = () => canvasTex('leopard', 256, (c, S) => {
  c.fillStyle = '#D99A3A'; c.fillRect(0, 0, S, S);
  let r = 7; const rnd = () => ((r = (r * 9301 + 49297) % 233280) / 233280);
  for (let i = 0; i < 34; i++) { const x = rnd() * S, y = rnd() * S, w = 9 + rnd() * 9;
    c.fillStyle = '#B87420'; c.beginPath(); c.ellipse(x, y, w * 1.1, w * 0.9, rnd() * 3, 0, 7); c.fill();
    c.strokeStyle = '#2A1608'; c.lineWidth = 4; for (let k = 0; k < 3; k++) { const a = rnd() * 6.28; c.beginPath(); c.arc(x, y, w, a, a + 1.4); c.stroke(); } }
  for (let i = 0; i < 40; i++) { c.fillStyle = '#2A1608'; c.beginPath(); c.arc(rnd() * S, rnd() * S, 2.5 + rnd() * 3, 0, 7); c.fill(); }
});
/** tiger hide print: orange with black stripes */
export const tigerTex = () => canvasTex('tiger', 256, (c, S) => {
  c.fillStyle = '#E2852A'; c.fillRect(0, 0, S, S);
  let r = 11; const rnd = () => ((r = (r * 9301 + 49297) % 233280) / 233280);
  c.fillStyle = '#1A0E08';
  for (let i = 0; i < 22; i++) { const x = (i / 22) * S + rnd() * 6, w = 3 + rnd() * 4; c.beginPath(); c.moveTo(x, 0);
    for (let y = 0; y <= S * (0.35 + rnd() * 0.3); y += 8) c.lineTo(x + Math.sin(y / 18 + i) * 5 + w * (1 - y / S), y); for (let y = S * 0.6; y >= 0; y -= 8) c.lineTo(x + Math.sin(y / 18 + i) * 5 - w * (1 - y / S) * 0.4, Math.min(y, S)); c.fill(); }
});
const lathe = (pts: [number, number][], seg = 28) => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg);
/** lathe with soft cloth folds (radius ripples around the axis, stronger toward the hem) */
const foldLathe = (pts: [number, number][], folds = 14, amp = 0.045) => {
  const geom = lathe(pts, 72), pos = geom.attributes.position as THREE.BufferAttribute;
  const ys = pts.map((q) => q[1]), y0 = Math.max(...ys), y1 = Math.min(...ys);
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = pos.getZ(i), y = pos.getY(i), a = Math.atan2(z, x), k = (y0 - y) / (y0 - y1 || 1);
    const m = 1 + amp * k * Math.sin(a * folds + k * 1.5);
    pos.setX(i, x * m); pos.setZ(i, z * m);
  }
  geom.computeVertexNormals(); return geom;
};
/* soft 5-step skin shading + warm rim light so characters look polished, not plastic */
let skinGrad: THREE.DataTexture | null = null;
const skinCache: Record<string, THREE.MeshToonMaterial> = {};
export const skinMat = (color: string, rim = '#FFE6C0', rs = 0.45) => {
  const k = color + rim + rs;
  if (skinCache[k]) return skinCache[k];
  if (!skinGrad) { skinGrad = new THREE.DataTexture(new Uint8Array([105, 105, 105, 255, 160, 160, 160, 255, 205, 205, 205, 255, 238, 238, 238, 255, 255, 255, 255, 255]), 5, 1, THREE.RGBAFormat); skinGrad.minFilter = skinGrad.magFilter = THREE.NearestFilter; skinGrad.generateMipmaps = false; skinGrad.needsUpdate = true; }
  const m = new THREE.MeshToonMaterial({ color, gradientMap: skinGrad });
  m.onBeforeCompile = (sh) => {
    sh.uniforms.rimC = { value: new THREE.Color(rim) }; sh.uniforms.rimS = { value: rs };
    sh.fragmentShader = 'uniform vec3 rimC; uniform float rimS;\n' + sh.fragmentShader.replace('#include <opaque_fragment>',
      'float rimF = pow(1.0 - clamp(abs(dot(normalize(normal), normalize(vViewPosition))), 0.0, 1.0), 3.0);\n outgoingLight += rimC * rimF * rimS;\n#include <opaque_fragment>');
  };
  m.customProgramCacheKey = () => 'skinrim' + rs;
  return (skinCache[k] = m);
};
/** gold border tube along one edge (sign ±1) of a ribbon() path */
const ribbonEdge = (pts: V3[], w: number, sign: number, r = 0.06, seg = 60) => {
  const c = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))); const E: THREE.Vector3[] = [];
  for (let i = 0; i <= seg; i++) { const t = i / seg, p = c.getPoint(t), tg = c.getTangent(t), side = new THREE.Vector3().crossVectors(tg, new THREE.Vector3(0, 0, 1)).normalize(); if (side.lengthSq() < 0.01) side.set(1, 0, 0);
    const ww = w * (0.8 + 0.2 * Math.sin(t * 9)); E.push(p.clone().addScaledVector(side, sign * ww / 2)); }
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(E), seg * 2, r, 6);
};
/** flat cloth ribbon along a 3D path (uttariya / scarf / sash) */
const ribbon = (pts: V3[], w = 0.45, seg = 60) => {
  const c = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)));
  const P: number[] = [], I: number[] = [];
  for (let i = 0; i <= seg; i++) {
    const t = i / seg, p = c.getPoint(t), tg = c.getTangent(t), side = new THREE.Vector3().crossVectors(tg, new THREE.Vector3(0, 0, 1)).normalize();
    if (side.lengthSq() < 0.01) side.set(1, 0, 0);
    const ww = w * (0.8 + 0.2 * Math.sin(t * 9));
    P.push(p.x + side.x * ww / 2, p.y + side.y * ww / 2, p.z + side.z * ww / 2, p.x - side.x * ww / 2, p.y - side.y * ww / 2, p.z - side.z * ww / 2);
    if (i < seg) { const a = i * 2; I.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  }
  const UV: number[] = []; for (let i = 0; i <= seg; i++) UV.push(i / seg * 4, 0, i / seg * 4, w / 2);
  const geom = new THREE.BufferGeometry(); geom.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); geom.setAttribute('uv', new THREE.Float32BufferAttribute(UV, 2)); geom.setIndex(I); geom.computeVertexNormals(); return geom;
};
const arc = (r: number, tube: number, a: number) => new THREE.TorusGeometry(r, tube, 8, 28, a);

/* ---------- items held in a hand (hand origin, item hangs along -y of the forearm unless rotated) ---------- */
export type Item = 'spear' | 'shankh' | 'chakra' | 'gada' | 'padma' | 'sword' | 'hammer' | 'chisel' | 'scale' | 'book' | 'danda' | 'pasha' | 'bundle' | 'mala' | 'kamandal' | 'bow' | 'arrow' | 'flute' | 'trishul' | 'damru' | 'agni' | 'kapal' | 'none';
/** keeps its children flat (horizontal) in WORLD space whatever the arm pose, e.g. Sudarshan chakra spinning on the fingertip */
const Level: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const r = useRef<THREE.Group>(null);
  useLayoutEffect(() => {
    const g = r.current; if (!g || !g.parent) return;
    g.parent.updateWorldMatrix(true, false);
    const q = new THREE.Quaternion(); g.parent.getWorldQuaternion(q);
    g.quaternion.copy(q.invert());
  });
  return <group ref={r}>{children}</group>;
};
/** recurve bow held at the grip; long axis = the forearm axis (y). Limbs curve toward +x (sideways, visible from the front), string on the +x side */
const BowItem: React.FC = () => {
  const g = geo();
  const limb = useMemo(() => new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(1.0, 3.4, 0), new THREE.Vector3(0.2, 2.6, 0), new THREE.Vector3(-0.35, 1.2, 0), new THREE.Vector3(-0.45, 0, 0), new THREE.Vector3(-0.35, -1.2, 0), new THREE.Vector3(0.2, -2.6, 0), new THREE.Vector3(1.0, -3.4, 0)]), 40, 0.13, 8), []);
  return (
    <group position={[0, -0.4, 0]}>
      <mesh geometry={limb} material={toon('#6A3A1A')} />
      <mesh geometry={g.cyl} scale={[0.2, 1.0, 0.2]} position={[-0.45, 0, 0]} material={toon(GOLD)} />
      {[-1, 1].map((sd) => <mesh key={sd} geometry={g.sph} scale={0.2} position={[1.05, sd * 3.45, 0]} material={toon(GOLD_L)} />)}
      <mesh geometry={g.cyl} scale={[0.025, 6.8, 0.025]} position={[1.0, 0, 0]} material={toon('#F4EEE2')} />
    </group>
  );
};
/** damru: two drum cones meeting at the waist, cord with beads */
const Damru: React.FC<{ f: number }> = ({ f }) => {
  const g = geo();
  return <group scale={0.8}>
    {[-1, 1].map((sd) => <group key={sd}><mesh geometry={g.cone} scale={[0.55, 0.7, 0.55]} position={[0, sd * 0.35, 0]} rotation={[sd > 0 ? Math.PI : 0, 0, 0]} material={toon('#B07A3A')} />
      <mesh geometry={g.cyl} scale={[0.56, 0.06, 0.56]} position={[0, sd * 0.7, 0]} material={toon('#F2E6C8')} /></group>)}
    <mesh geometry={g.tor} scale={[0.14, 0.14, 1.2]} rotation={[Math.PI / 2, 0, 0]} material={toon('#C8202A')} />
    {[-1, 1].map((sd) => <mesh key={'b' + sd} geometry={g.sph} scale={0.1} position={[sd * (0.45 + Math.sin(f / 3) * 0.1), -0.05, 0]} material={toon('#3A2A1A')} />)}
  </group>;
};
export const HandItem: React.FC<{ item: Item; f: number }> = ({ item, f }) => {
  const g = geo();
  const blade = useMemo(() => { const s = new THREE.Shape(); s.moveTo(0, 0); s.quadraticCurveTo(0.9, 1.2, 0, 3.2); s.quadraticCurveTo(-0.9, 1.2, 0, 0); return new THREE.ExtrudeGeometry(s, { depth: 0.12, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.04, bevelSegments: 1 }); }, []);
  const conch = useMemo(() => lathe([[0.01, -0.9], [0.35, -0.6], [0.6, 0], [0.55, 0.5], [0.3, 0.9], [0.01, 1.1]]), []);
  const bell = useMemo(() => lathe([[0.01, 0], [0.25, 0.3], [0.5, 1.2], [0.6, 1.6], [0.01, 1.7]]), []);
  switch (item) {
    case 'trishul': return ( // Shiva's trident: bronze-gold, three wavy prongs, damru tied crosswise with long red ribbons
      <group rotation={[Math.PI, 0, 0]}>
        <mesh geometry={g.cyl} scale={[0.11, 14, 0.11]} position={[0, 2.5, 0]} material={toon('#7A4E22')} />
        <group position={[0, 9.4, 0]}>
          <mesh geometry={g.box} scale={[2.0, 0.22, 0.16]} material={toon(GOLD_D)} />
          <mesh geometry={g.cone} scale={[0.26, 2.5, 0.12]} position={[0, 1.35, 0]} material={toon(GOLD, { emissive: '#7A4A00', ei: 0.25 })} />
          <mesh geometry={g.sph} scale={[0.22, 0.32, 0.12]} position={[0, 0.45, 0]} material={toon(GOLD_L)} />
          {[-1, 1].map((sd) => <group key={sd}><mesh geometry={g.cap} scale={[0.12, 0.6, 0.12]} position={[sd * 0.95, 0.6, 0]} rotation={[0, 0, -sd * 0.2]} material={toon(GOLD_D)} /><mesh geometry={g.cone} scale={[0.22, 1.3, 0.11]} position={[sd * 0.85, 1.65, 0]} rotation={[0, 0, sd * 0.18]} material={toon(GOLD, { emissive: '#7A4A00', ei: 0.25 })} /></group>)}
          <mesh geometry={g.sph} scale={[0.3, 0.3, 0.3]} position={[0, -0.25, 0]} material={toon(GOLD)} />
        </group>
        <group position={[0, 8.0, -0.15]} rotation={[0, 0, Math.PI / 2]}><Damru f={f} /></group>
        {/* red cloth wrapped round the shaft below the damru, with three thin ribbon ends fluttering in the wind */}
        {[0, 1, 2].map((k) => <mesh key={'w' + k} geometry={g.tor} scale={[0.17, 0.17, 1.6]} position={[0, 7.55 - k * 0.2, 0]} rotation={[Math.PI / 2, 0, k * 0.4]} material={toon('#C8202A')} />)}
        {[0, 1, 2].map((k) => { const pts = Array.from({ length: 7 }, (_, j) => new THREE.Vector3(0.12 + j * 0.28 + Math.sin(f / 6 + j * 0.9 + k) * 0.06 * j, 7.4 - k * 0.15 - j * (0.42 + k * 0.08), Math.sin(f / 5 + j * 1.1 + k * 2) * 0.12 * j));
          return <mesh key={'r' + k} geometry={new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, 0.045 - k * 0.008, 5)} material={toon('#D8202A')} />; })}
      </group>);
    case 'agni': return ( // fire in a small gold bowl held on the palm
      <group position={[0, -0.75, -0.35]}>
        <mesh geometry={g.halfS} scale={[0.45, 0.3, 0.45]} rotation={[Math.PI, 0, 0]} material={toon(GOLD)} />
        {[0, 1, 2].map((k) => <mesh key={k} geometry={g.cone} scale={[0.32 - k * 0.08, 0.8 + k * 0.25 + Math.sin(f / 3 + k) * 0.1, 0.32 - k * 0.08]} position={[Math.sin(k * 2) * 0.05, 0.45 + k * 0.12, 0]} material={toon(['#FF7A1A', '#FFB020', '#FFF0A0'][k], { emissive: ['#FF5A00', '#FF9A00', '#FFE080'][k], ei: 0.8 })} />)}
        <sprite scale={[2.4, 2.4, 1]} position={[0, 0.6, 0]}><spriteMaterial map={glowTex()} color="#FFA030" transparent opacity={0.7} depthWrite={false} blending={THREE.AdditiveBlending} /></sprite>
      </group>);
    case 'kapal': return ( // skull bowl with a small flame
      <group position={[0, -0.75, -0.35]}>
        <mesh geometry={g.sph} scale={[0.42, 0.36, 0.42]} material={toon('#EDE4CC')} />
        {[-1, 1].map((sd) => <mesh key={sd} geometry={g.sph} scale={[0.1, 0.09, 0.05]} position={[sd * 0.14, -0.02, -0.38]} material={toon('#2A1A10')} />)}
        <mesh geometry={g.cone} scale={[0.2, 0.6 + Math.sin(f / 3) * 0.08, 0.2]} position={[0, 0.55, 0]} material={toon('#FFB020', { emissive: '#FF8A00', ei: 0.8 })} />
      </group>);
    case 'damru': return <group position={[0, -0.7, -0.3]}><Damru f={f} /></group>;
    case 'spear': return (
      <group rotation={[Math.PI, 0, 0]}>
        <mesh geometry={g.cyl} scale={[0.09, 13, 0.09]} position={[0, 2, 0]} material={toon('#8A5A2A')} />
        <mesh geometry={blade} position={[0, 8.4, -0.06]} material={toon(GOLD_L, { emissive: '#7A4A00', ei: 0.3 })} />
        <mesh geometry={g.sph} scale={[0.22, 0.22, 0.22]} position={[0, 8.4, 0]} material={toon(GOLD)} />
      </group>);
    case 'sword': return (
      <group rotation={[Math.PI, 0, 0]}>
        <mesh geometry={g.box} scale={[0.25, 5, 0.06]} position={[0, 3.2, 0]} material={toon('#D8DEE8')} />
        <mesh geometry={g.box} scale={[1.2, 0.18, 0.25]} position={[0, 0.6, 0]} material={toon(GOLD)} />
        <mesh geometry={g.cyl} scale={[0.12, 1, 0.12]} position={[0, 0, 0]} material={toon('#5A3418')} />
      </group>);
    case 'shankh': return <mesh geometry={conch} scale={0.9} position={[0, -0.9, -0.2]} rotation={[0, 0, 0.5]} material={toon('#F6F0E6')} />;
    case 'chakra': return (
      // Sudarshan: spins FLAT (horizontal) just above the raised index finger
      <group>
        <mesh geometry={g.cyl} scale={[0.09, 0.9, 0.09]} position={[0, -0.75, 0]} material={toon('#3A6FC8')} />
        <group position={[0, -1.45, 0]}><Level>
          <group rotation={[-0.3, 0, 0]}><group rotation={[0, f * 0.15, 0]}><group rotation={[-Math.PI / 2, 0, 0]}>
            <mesh geometry={g.tor} scale={1.1} material={toon(GOLD, { emissive: '#FFB020', ei: 0.35 })} />
            {Array.from({ length: 8 }, (_, i) => <mesh key={i} geometry={g.box} scale={[0.06, 2.1, 0.06]} rotation={[0, 0, (i * Math.PI) / 8]} material={toon(GOLD_D)} />)}
            {Array.from({ length: 12 }, (_, i) => <mesh key={'t' + i} geometry={g.box} scale={[0.22, 0.22, 0.08]} position={[Math.cos(i * 0.5236) * 1.3, Math.sin(i * 0.5236) * 1.3, 0]} rotation={[0, 0, i * 0.5236 + 0.785]} material={toon(GOLD_L)} />)}
            <mesh geometry={g.sph} scale={0.25} material={toon('#C81E2A')} />
          </group></group></group>
          <sprite scale={[5, 5, 1]}><spriteMaterial map={glowTex()} color="#FFD060" transparent opacity={0.6} depthWrite={false} blending={THREE.AdditiveBlending} /></sprite>
        </Level></group>
      </group>);
    case 'gada': return (
      <group rotation={[Math.PI, 0, 0]}>
        <mesh geometry={g.cyl} scale={[0.14, 5, 0.14]} position={[0, 2.2, 0]} material={toon(GOLD_D)} />
        <mesh geometry={g.sph} scale={[0.9, 1.1, 0.9]} position={[0, 5, 0]} material={toon(GOLD)} />
      </group>);
    case 'padma': return ( // open lotus facing UP on a green stalk, held upright in the fist
      <group rotation={[Math.PI, 0, 0]}>
        <mesh geometry={g.cyl} scale={[0.07, 2.2, 0.07]} position={[0, 0.6, 0]} material={toon('#2E8A3A')} />
        <group position={[0, 1.75, 0]}>
          <mesh geometry={g.halfS} scale={[0.5, 0.2, 0.5]} rotation={[Math.PI, 0, 0]} material={toon('#3A9A4A')} />
          {Array.from({ length: 10 }, (_, i) => { const a = i * 0.628; return <mesh key={i} geometry={g.sph} scale={[0.22, 0.6, 0.1]} position={[Math.cos(a) * 0.5, 0.2, Math.sin(a) * 0.5]} rotation={[Math.sin(a) * 1.15, 0, -Math.cos(a) * 1.15]} material={toon('#F48AB0')} />; })}
          {Array.from({ length: 8 }, (_, i) => { const a = i * 0.785 + 0.3; return <mesh key={'m' + i} geometry={g.sph} scale={[0.18, 0.5, 0.1]} position={[Math.cos(a) * 0.32, 0.32, Math.sin(a) * 0.32]} rotation={[Math.sin(a) * 0.75, 0, -Math.cos(a) * 0.75]} material={toon('#F79CBC')} />; })}
          {Array.from({ length: 6 }, (_, i) => { const a = i * 1.047 + 0.4; return <mesh key={'in' + i} geometry={g.sph} scale={[0.15, 0.42, 0.1]} position={[Math.cos(a) * 0.16, 0.42, Math.sin(a) * 0.16]} rotation={[Math.sin(a) * 0.3, 0, -Math.cos(a) * 0.3]} material={toon('#FBC2D6')} />; })}
          <mesh geometry={g.cyl} scale={[0.15, 0.08, 0.15]} position={[0, 0.4, 0]} material={toon(GOLD_L)} />
        </group>
      </group>);
    case 'hammer': return (
      <group rotation={[Math.PI, 0, 0]}>
        <mesh geometry={g.cyl} scale={[0.1, 3, 0.1]} position={[0, 1.2, 0]} material={toon('#7A4A22')} />
        <mesh geometry={g.box} scale={[1.3, 0.55, 0.55]} position={[0, 2.8, 0]} material={toon('#8A8E98')} />
      </group>);
    case 'chisel': return <mesh geometry={g.box} scale={[0.14, 1.8, 0.1]} position={[0, -1, -0.1]} material={toon('#9AA0AA')} />;
    case 'scale': return <mesh geometry={g.box} scale={[0.12, 4.2, 0.18]} position={[0, -1.6, -0.1]} rotation={[0, 0, 0.3]} material={toon('#C8A060')} />;
    case 'book': return <mesh geometry={g.box} scale={[1.2, 0.9, 0.35]} position={[0, -0.7, -0.3]} material={toon('#B5462E')} />;
    case 'danda': return ( // Yama's staff of judgement: dark shaft, gold bands, gold knob
      <group rotation={[Math.PI, 0, 0]}>
        <mesh geometry={g.cyl} scale={[0.16, 12, 0.16]} position={[0, 2.5, 0]} material={toon('#2A1E24')} />
        {[-2.6, 6.4, 7.6].map((y, i) => <mesh key={i} geometry={g.cyl} scale={[0.24, 0.35, 0.24]} position={[0, y, 0]} material={toon(GOLD)} />)}
        <mesh geometry={g.sph} scale={[0.6, 0.75, 0.6]} position={[0, 8.6, 0]} material={toon(GOLD_L, { emissive: '#7A4A00', ei: 0.25 })} />
        <mesh geometry={g.cone} scale={[0.3, 0.8, 0.3]} position={[0, 9.6, 0]} material={toon(GOLD)} />
      </group>);
    case 'pasha': return ( // noose: coiled rope loop hanging from the fist
      <group position={[0, -1.3, -0.2]}>
        <mesh geometry={g.tor} scale={[1.0, 1.25, 1.6]} position={[0, -0.6, 0]} material={toon('#B08A4A')} />
        <mesh geometry={g.tor} scale={[0.75, 0.95, 1.6]} position={[0.15, -0.5, 0.1]} rotation={[0, 0.4, 0]} material={toon('#9A7438')} />
        <mesh geometry={g.cyl} scale={[0.08, 1.6, 0.08]} position={[0, -2.3, 0]} material={toon('#9A7438')} />
      </group>);
    case 'bundle': return <group position={[0, -1.4, -0.3]}><mesh geometry={g.sph} scale={[1.1, 0.95, 0.9]} material={toon('#7A5A3A')} /><mesh geometry={g.cone} scale={[0.35, 0.6, 0.35]} position={[0, 0.95, 0]} material={toon('#6A4A2A')} /></group>;
    case 'bow': return <BowItem />;
    case 'arrow': return (
      <group rotation={[Math.PI, 0, 0]}>
        <mesh geometry={g.cyl} scale={[0.06, 6, 0.06]} position={[0, 1.5, 0]} material={toon('#8A6A3A')} />
        <mesh geometry={g.cone} scale={[0.18, 0.6, 0.18]} position={[0, 4.8, 0]} material={toon('#B8B8C0')} />
        {[0, 1, 2].map((k) => <mesh key={k} geometry={g.box} scale={[0.02, 0.8, 0.3]} position={[0, -1.2, 0]} rotation={[0, k * 2.09, 0]} material={toon('#E8E0D0')} />)}
      </group>);
    case 'flute': return <group position={[0, -0.5, -0.3]} rotation={[0, 0, Math.PI / 2]}><mesh geometry={g.cyl} scale={[0.12, 4.2, 0.12]} material={toon('#B8822E')} />{[-1.4, 1.4].map((y) => <mesh key={y} geometry={g.cyl} scale={[0.14, 0.18, 0.14]} position={[0, y, 0]} material={toon('#C8202A')} />)}</group>;
    case 'kamandal': return ( // water pot with handle and spout
      <group position={[0, -1.6, -0.2]}>
        <mesh geometry={g.sph} scale={[0.85, 0.75, 0.85]} material={toon(GOLD)} />
        <mesh geometry={g.cyl} scale={[0.35, 0.45, 0.35]} position={[0, 0.75, 0]} material={toon(GOLD_L)} />
        <mesh geometry={g.tor} scale={[0.55, 0.55, 1.2]} position={[0, 0.95, 0]} rotation={[0, Math.PI / 2, 0]} material={toon('#B07A1A')} />
        <mesh geometry={g.cyl} scale={[0.1, 0.7, 0.1]} position={[0.75, 0.25, 0]} rotation={[0, 0, -0.9]} material={toon(GOLD)} />
      </group>);
    case 'mala': return <group position={[0, -1.2, -0.25]}>{Array.from({ length: 14 }, (_, i) => { const a = (i / 14) * Math.PI * 2; return <mesh key={i} geometry={g.sph} scale={0.13} position={[Math.sin(a) * 0.5, -Math.cos(a) * 0.9 - 0.3, 0]} material={toon('#6E3A1E')} />; })}</group>;
    default: return <mesh geometry={bell} visible={false} />;
  }
};

/* ---------- arm: shoulder angles (deg): sx = raise forward(-)/back, sz = out to the side; elbow bend (deg) ---------- */
export type ArmPose = { sx?: number; sz?: number; sy?: number; el?: number; item?: Item; itemRot?: V3; mudra?: 'gyan' }; // sx + = raise forward, sz + = out to the side, el + = bend forward
const Arm: React.FC<{ side: 1 | -1; at: V3; pose: ArmPose; skin: THREE.Material; f: number; len?: number; band?: boolean; rudra?: boolean; sleeve?: string }> = ({ side, at, pose, skin, f, len = 1, band = true, rudra, sleeve }) => {
  const g = geo(), d = Math.PI / 180;
  const { sx = 0, sz = 8, sy = 0, el = 10, item = 'none', itemRot = [0, 0, 0], mudra } = pose;
  return (
    <group position={at} rotation={[sx * d, sy * d * side, side * sz * d, 'ZYX'] as any}>
      {/* slimmer, natural arms (not body-builder): shoulder ball, tapered upper arm, elbow, tapered forearm */}
      <mesh geometry={g.sph} scale={[0.6 * len, 0.62 * len, 0.6 * len]} material={skin} />
      <Ink geo={g.cap} mat={skin} position={[0, -1.25 * len, 0]} scale={[0.45 * len, 0.98 * len, 0.43 * len]} w={0.045} />
      {sleeve && <><mesh geometry={g.sph} scale={[0.66 * len, 0.85 * len, 0.64 * len]} position={[0, -0.45 * len, 0]} material={toon(sleeve)} /><mesh geometry={g.tor} scale={[0.5 * len, 0.5 * len, 1.4]} position={[0, -1.05 * len, 0]} rotation={[Math.PI / 2, 0, 0]} material={toon(GOLD)} /></>}
      {rudra && [-0.85, -1.05].map((y) => <group key={y} position={[0, y * len, 0]}>{Array.from({ length: 14 }, (_, i) => { const a = (i / 14) * Math.PI * 2; return <mesh key={i} geometry={g.sph} scale={0.09 * len} position={[Math.cos(a) * 0.47 * len, 0, Math.sin(a) * 0.45 * len]} material={toon('#7A3A1A')} />; })}</group>)}
      {band && !rudra && <><mesh geometry={g.tor} scale={[0.49 * len, 0.49 * len, 1.3]} position={[0, -0.95 * len, 0]} rotation={[Math.PI / 2, 0, 0]} material={toon(GOLD)} />
        <mesh geometry={g.cone} scale={[0.17 * len, 0.3 * len, 0.08]} position={[0, -0.7 * len, -0.47 * len]} material={toon(GOLD_L)} /><mesh geometry={g.sph} scale={0.08 * len} position={[0, -0.78 * len, -0.53 * len]} material={toon('#D3162A')} /></>}
      <group position={[0, -2.45 * len, 0]} rotation={[el * d, 0, 0]}>
        <mesh geometry={g.sph} scale={0.39 * len} material={skin} />
        <Ink geo={g.cap} mat={skin} position={[0, -1.15 * len, 0]} scale={[0.37 * len, 0.92 * len, 0.35 * len]} w={0.045} />
        {rudra ? [-1.82, -2.0].map((y) => <group key={y} position={[0, y * len, 0]}>{Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2; return <mesh key={i} geometry={g.sph} scale={0.085 * len} position={[Math.cos(a) * 0.38 * len, 0, Math.sin(a) * 0.37 * len]} material={toon('#7A3A1A')} />; })}</group>) : <mesh geometry={g.tor} scale={[0.4 * len, 0.4 * len, 1.5]} position={[0, -1.95 * len, 0]} rotation={[Math.PI / 2, 0, 0]} material={toon(GOLD)} />}
        <group position={[0, -2.35 * len, 0]}>
          <group rotation={mudra ? [-0.5, side * 1.4, 0] : [0, 0, 0]}><Hand skin={skin} side={side} len={len} grip={item !== 'none'} mudra={mudra} /></group>
          <group rotation={itemRot.map((v) => v * d) as unknown as V3}><HandItem item={item} f={f} /></group>
        </group>
      </group>
    </group>
  );
};


/* ---------- realistic lips + moustache (extruded outlines, rounded, wrapped round the face) ---------- */
const _shapeCache: Record<string, THREE.BufferGeometry> = {};
const extrudeWrapped = (key: string, pts: [number, number][], depth: number, bevel: number, wrap: number, bendY = 0) => {
  if (_shapeCache[key]) return _shapeCache[key];
  const sh = new THREE.Shape(); pts.forEach(([x, y], i) => (i ? sh.lineTo(x, y) : sh.moveTo(x, y))); sh.closePath();
  const g = new THREE.ExtrudeGeometry(sh, { depth, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel * 0.8, bevelSegments: 4, curveSegments: 24 });
  g.translate(0, 0, -depth / 2);
  const p = g.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i); p.setZ(i, p.getZ(i) + wrap * x * x); p.setY(i, p.getY(i) + bendY * x * x); }
  g.computeVertexNormals(); return (_shapeCache[key] = g);
};
const curvePts = (a: [number, number][], n = 10): [number, number][] => { // smooth polyline through control points (Catmull-Rom)
  const c = new THREE.SplineCurve(a.map(([x, y]) => new THREE.Vector2(x, y)));
  return c.getPoints(n * a.length).map((v) => [v.x, v.y] as [number, number]);
};
/** upper lip with a cupid's bow; mouth line at y=0 */
const upperLip = (bend: number) => extrudeWrapped('ul' + bend, [
  ...curvePts([[-0.19, 0.0], [-0.1, -0.004], [0, -0.012], [0.1, -0.004], [0.19, 0.0]]),
  ...curvePts([[0.19, 0.0], [0.13, 0.035], [0.065, 0.068], [0.0, 0.05], [-0.065, 0.068], [-0.13, 0.035], [-0.19, 0.0]]).slice(1),
], 0.035, 0.018, 1.3, bend);
/** fuller lower lip */
const lowerLip = (bend: number) => extrudeWrapped('ll' + bend, [
  ...curvePts([[-0.17, 0.0], [0, -0.008], [0.17, 0.0]]),
  ...curvePts([[0.17, 0.0], [0.13, -0.045], [0.05, -0.078], [-0.05, -0.078], [-0.13, -0.045], [-0.17, 0.0]]).slice(1),
], 0.04, 0.022, 1.3, bend);
/** one half of a moustache: starts under the nose centre, drapes out and down past the mouth corner */
const moustacheHalf = () => extrudeWrapped('mu3', [
  ...curvePts([[-0.01, 0.0], [0.1, 0.0], [0.22, -0.04], [0.34, -0.14], [0.42, -0.3], [0.44, -0.42]]),
  ...curvePts([[0.44, -0.42], [0.35, -0.33], [0.26, -0.23], [0.16, -0.16], [0.07, -0.135], [-0.01, -0.13]]).slice(1),
], 0.08, 0.04, 1.1);

const Hand: React.FC<{ skin: THREE.Material; side: 1 | -1; len: number; grip: boolean; mudra?: 'gyan' }> = ({ skin, side, len, grip, mudra }) => {
  const g = geo(), c = grip ? 1.1 : mudra ? 0.12 : 0.35; // finger curl
  return (
    <group scale={len}>
      <Ink geo={g.sph} mat={skin} scale={[0.22, 0.4, 0.36]} position={[0, -0.05, 0]} w={0.05} />
      {mudra === 'gyan' && <>{/* gyan mudra: index finger tip touches the thumb tip -> a clear ring */}
        <mesh geometry={g.tor} scale={[0.2, 0.2, 0.7]} position={[0, -0.5, -0.36]} rotation={[0, Math.PI / 2, 0]} material={skin} />
        <mesh geometry={g.sph} scale={0.1} position={[0, -0.68, -0.38]} material={skin} /></>}
      {[-0.27, -0.09, 0.09, 0.26].map((z, i) => mudra === 'gyan' && i === 0 ? null : (
        <group key={i} position={[0, -0.36, z * 0.95]} rotation={[0, 0, -side * c * 0.6]}>
          <mesh geometry={g.cap} scale={[0.085, 0.13 + (i === 1 || i === 2 ? 0.03 : 0), 0.085]} position={[0, -0.16, 0]} material={skin} />
          <group position={[0, -0.32, 0]} rotation={[0, 0, -side * c * 0.7]}><mesh geometry={g.cap} scale={[0.078, 0.09, 0.078]} position={[0, -0.1, 0]} material={skin} /></group>
        </group>
      ))}
      {mudra !== 'gyan' && <group position={[0, -0.05, -0.36]} rotation={[0.7, 0, -side * 0.4]}><mesh geometry={g.cap} scale={[0.1, 0.16, 0.1]} position={[0, -0.18, 0]} material={skin} /></group>}
      <mesh geometry={g.tor} scale={[0.3, 0.4, 1.4]} position={[0, 0.33, 0]} rotation={[Math.PI / 2, 0, 0]} material={toon(GOLD_L)} />
    </group>
  );
};

/* ---------- face ---------- */
export type Expr = 'calm' | 'angry' | 'sad' | 'anguish' | 'smile' | 'fierce' | 'shock';
const Face: React.FC<{ blind?: boolean; skin: THREE.Material; skinD: string; expr: Expr; talk: number; blink: boolean; tilak: 'vaishnav' | 'tripundra' | 'red' | 'none'; beard?: string; mustache?: string; look?: number; fangs?: boolean; eyeC?: string; tears?: number; f?: number; beardLong?: boolean; third?: boolean; tilakC?: string; fem?: boolean }> = ({ fem, tilakC = '#F4F1EA', third, beardLong, blind, skin, skinD, expr, talk, blink: blink0, tilak, beard, mustache, look = 0, fangs, eyeC = '#1A1210', tears = 0, f = 0 }) => {
  const g = geo();
  const brow = { calm: [0.05, 0], angry: [-0.28, -0.12], fierce: [-0.32, -0.15], sad: [0.3, 0.12], anguish: [0.38, 0.18], smile: [0.1, 0.05], shock: [0.18, 0.2] }[expr];
  const blink = blink0 || !!blind;
  const lid = blink ? 0.08 : expr === 'sad' ? 0.55 : expr === 'calm' ? 0.8 : expr === 'shock' ? 1.25 : 1;
  const mo = Math.max(talk, expr === 'anguish' ? 0.75 : expr === 'shock' ? 0.55 : 0);
  const white = toon('#FBF8F2'), dark = toon('#0E0808'), ink = toon('#1A1012'), hi = toon('#FFFFFF', { emissive: '#FFFFFF', ei: 0.6 });
  const lidArc = useMemo(() => arc(1, 0.11, Math.PI), []), browArc = useMemo(() => { const sh = new THREE.Shape(); const top = (t: number) => [-0.3 + t * 0.62, 0.035 + Math.sin(t * Math.PI * 0.9) * 0.075 - t * 0.03], bot = (t: number) => [-0.3 + t * 0.62, -0.03 + Math.sin(t * Math.PI * 0.9) * 0.06 - t * 0.0 + t * 0.03];
    sh.moveTo(...(bot(0) as [number, number])); for (let i = 1; i <= 16; i++) sh.lineTo(...(bot(i / 16) as [number, number])); for (let i = 16; i >= 0; i--) sh.lineTo(...(top(i / 16) as [number, number]));
    return new THREE.ExtrudeGeometry(sh, { depth: 0.14, bevelEnabled: false }); }, []);
  const lipC = useMemo(() => fem ? '#C42A3A' : '#' + new THREE.Color(skinD).lerp(new THREE.Color('#A8464E'), beard ? 0.6 : 0.5).getHexString(), [skinD, beard, fem]);
  const beardD = useMemo(() => beard ? '#' + new THREE.Color(beard).multiplyScalar(0.78).getHexString() : '#888', [beard]);
  const beardL = useMemo(() => beard ? '#' + new THREE.Color(beard).lerp(new THREE.Color('#FFFFFF'), 0.35).getHexString() : '#AAA', [beard]);
  const lipD = useMemo(() => '#' + new THREE.Color(lipC).multiplyScalar(0.82).getHexString(), [lipC]);
  const lipH = useMemo(() => '#' + new THREE.Color(lipC).lerp(new THREE.Color('#FFFFFF'), 0.08).getHexString(), [lipC]);
  const tearM = useMemo(() => new THREE.MeshToonMaterial({ color: '#BFE6FF', emissive: '#6AB8FF', emissiveIntensity: 0.35, transparent: true, opacity: 0.85 }), []);
  const nostril = useMemo(() => toon('#' + new THREE.Color(skinD).multiplyScalar(0.45).getHexString()), [skinD]);
  const shade = useMemo(() => new THREE.MeshBasicMaterial({ color: '#000000', transparent: true, opacity: 0.12, depthWrite: false }), []);
  const blush = useMemo(() => new THREE.MeshBasicMaterial({ color: '#FF7A7A', transparent: true, opacity: 0.16, depthWrite: false }), []);
  return (
    <group>
      <Ink geo={g.sph} mat={skin} scale={[1.02, 1.2, 1.0]} w={0.03} />
      {[-1, 1].map((s) => <mesh key={s} geometry={g.sph} scale={[0.18, 0.32, 0.16]} position={[s * 1.0, 0, 0.05]} material={skin} />)}
      {/* eyes: almond whites, warm iris, pupil, two catch-lights, kajal lines (classic Indian-art eyes) */}
      {[-1, 1].map((s) => (
        <group key={s} position={[s * 0.38, 0.12, -0.9]} rotation={[0, s * 0.12, 0]}>
          <mesh geometry={g.sph} scale={[0.26, 0.15 * lid, 0.06]} material={white} />
          {!blink && <mesh geometry={g.sph} scale={[0.12, 0.13 * Math.min(1, lid + 0.15), 0.05]} position={[look * 0.08, -0.005, -0.03]} material={toon(eyeC === '#1A1210' ? '#4A2A16' : eyeC)} />}
          {!blink && <mesh geometry={g.sph} scale={[0.065, 0.075 * Math.min(1, lid + 0.2), 0.05]} position={[look * 0.08, -0.005, -0.045]} material={dark} />}
          {!blink && <mesh geometry={g.sph} scale={0.032} position={[look * 0.08 + 0.045, 0.045, -0.085]} material={hi} />}
          {!blink && <mesh geometry={g.sph} scale={0.016} position={[look * 0.08 - 0.04, -0.04, -0.085]} material={hi} />}
          {/* upper kajal lid (arc) with a small wing, lower lash line */}
          <mesh geometry={lidArc} scale={[0.27, 0.17 * lid + 0.02, 0.4]} position={[0, -0.01, -0.035]} material={ink} />
          <mesh geometry={g.box} scale={[0.09, 0.03, 0.03]} position={[s * 0.29, 0.03, -0.03]} rotation={[0, 0, s * 0.35]} material={ink} />
          {!blink && <mesh geometry={lidArc} scale={[0.24, -0.11 * lid, 0.25]} position={[0, -0.01, -0.03]} material={toon(skinD)} />}
          {/* arched brow */}
          <group position={[s * 0.02, 0.3 + brow[1] * 0.4, -0.06]} rotation={[0, 0, s * brow[0]]}><mesh geometry={browArc} position={[0, 0, -0.1]} scale={[s, 1, 1]} material={toon('#1A1210', { side: THREE.DoubleSide })} /></group>
        </group>
      ))}
      {/* soft cheek blush */}
      {[-1, 1].map((s) => <mesh key={'b' + s} geometry={g.sph} scale={[0.2, 0.11, 0.05]} position={[s * 0.52, -0.2, -0.86]} material={blush} />)}
      {/* nose */}
      {/* human nose: bridge sloping out, rounded tip, nostril wings (alae), nostril openings, soft shadow under it */}
      <group>
        <mesh geometry={g.cap} scale={[0.058, 0.17, 0.07]} position={[0, -0.035, -1.035]} rotation={[0.39, 0, 0]} material={skin} />
        <mesh geometry={g.cap} scale={[0.02, 0.15, 0.01]} position={[0.07, -0.06, -1.055]} rotation={[0.39, 0, 0.12]} material={shade} />
        <mesh geometry={g.sph} scale={[0.105, 0.092, 0.095]} position={[0, -0.25, -1.115]} material={skin} />
        {[-1, 1].map((s) => <mesh key={'al' + s} geometry={g.sph} scale={[0.06, 0.055, 0.07]} position={[s * 0.088, -0.282, -1.06]} rotation={[0, s * 0.5, s * 0.3]} material={skin} />)}
        {[-1, 1].map((s) => <mesh key={'ns' + s} geometry={g.sph} scale={[0.04, 0.019, 0.03]} position={[s * 0.052, -0.322, -1.1]} rotation={[0, 0, s * 0.35]} material={nostril} />)}
        {[-1, 1].map((s) => <mesh key={'cr' + s} geometry={g.box} scale={[0.012, 0.07, 0.01]} position={[s * 0.142, -0.275, -1.03]} rotation={[0, 0, s * -0.5]} material={nostril} />)}
        <mesh geometry={g.sph} scale={[0.15, 0.04, 0.03]} position={[0, -0.375, -1.0]} material={shade} />
      </group>
      {/* tears: drops slide down from the lower lids, wet streak stays */}
      {tears > 0 && [-1, 1].map((sd) => (
        <group key={'tr' + sd} position={[sd * 0.4, 0, -0.93]}>
          <mesh geometry={g.box} scale={[0.035, 0.3 * tears, 0.01]} position={[0, -0.12 - 0.15 * tears, 0]} material={tearM} />
          {[0, 1].map((k) => { const ph = ((f / 40 + k * 0.5 + (sd > 0 ? 0.25 : 0)) % 1); return <mesh key={k} geometry={g.sph} scale={[0.05, 0.075, 0.04]} position={[0, -0.05 - ph * 0.5 * tears, -0.02]} material={tearM} />; })}
        </group>))}
      {/* mouth: real lip shapes (cupid's bow upper lip, fuller lower lip); talking parts the lips over a dark mouth with teeth + tongue */}
      <group position={[0, -0.565, beard ? -0.975 : -0.93]}>
        {(() => {
          const bend = expr === 'smile' ? 1.6 : expr === 'sad' || expr === 'angry' || expr === 'fierce' ? -1.1 : 0.3;
          const up = mo * 0.045, dn = mo * 0.15;
          return <>
            {mo > 0.06 && <>
              <mesh geometry={g.sph} scale={[0.17 + mo * 0.02, 0.012 + mo * 0.09, 0.03]} position={[0, -dn * 0.45 + up * 0.5, 0.03]} material={toon('#3A0E12')} />
              <mesh geometry={g.sph} scale={[0.13, 0.025, 0.03]} position={[0, up - 0.01, 0.01]} material={white} />
              {mo > 0.35 && <mesh geometry={g.sph} scale={[0.1, 0.04 * mo, 0.03]} position={[0, -dn + 0.03, 0.02]} material={toon('#C8505A')} />}</>}
            <mesh geometry={upperLip(bend)} position={[0, up, 0]} material={toon(lipD)} />
            <mesh geometry={lowerLip(bend)} position={[0, -dn, 0]} material={toon(lipC)} />
            <mesh geometry={g.sph} scale={[0.045, 0.01, 0.008]} position={[0.02, -dn - 0.03, -0.05]} material={toon(lipH)} />
          </>;
        })()}
        {fangs && <>{[-1, 1].map((s) => <mesh key={s} geometry={g.cone} scale={[0.05, 0.16, 0.05]} position={[s * 0.12, -0.1, -0.04]} rotation={[Math.PI, 0, 0]} material={white} />)}</>}
      </group>
      {mustache && <group position={[0, -0.385, beard ? -1.0 : -0.95]}>{[-1, 1].map((s) => <group key={s} scale={[s, 1, 1]}>
          <mesh geometry={moustacheHalf()} material={toon(mustache, { side: THREE.DoubleSide } as any)} />
          {[0, 1, 2].map((k) => <mesh key={k} geometry={g.box} scale={[0.012, 0.16 + k * 0.03, 0.01]} position={[0.1 + k * 0.1, -0.08 - k * 0.05, -0.06 - k * 0.01]} rotation={[0, 0, 0.5 + k * 0.25]} material={toon(beard ? beardD : '#000000')} />)}
        </group>)}</group>}
      {beard && <>{/* full wavy beard (reference: rishi): base mass round the jaw + layered tapering locks in 3 shades,
            joined to the sideburns and the moustache, tapering to a point (chest for rishis, short for others) */}
        <Ink geo={g.sph} mat={toon(beard)} scale={[0.9, 0.62, 0.58]} position={[0, -1.02, -0.47]} w={0.03} />
        {[-1, 1].map((sd) => <mesh key={'sb' + sd} geometry={g.sph} scale={[0.2, 0.62, 0.36]} position={[sd * 0.83, -0.45, -0.28]} rotation={[0, sd * 0.35, sd * 0.1]} material={toon(beard)} />)}
        {/* back layer: wide, shorter locks give fullness */}
        {Array.from({ length: 7 }, (_, i) => {
          const u = (i - 3) / 3, au = Math.abs(u), L = (beardLong ? 2.0 : 1.0) * (1 - au * 0.5) + 0.5;
          return <mesh key={'bk' + i} geometry={g.sph} material={toon(i % 2 ? beardD : beard)} scale={[0.36, L / 2, 0.32]} position={[u * 0.72, -0.85 - L / 2 + au * 0.3, -0.55 - (1 - au) * 0.12]} rotation={[(beardLong ? 0.22 : 0.1), 0, u * 0.28]} />;
        })}
        {/* front layer: wavy tapering locks in 3 shades */}
        {Array.from({ length: 9 }, (_, i) => {
          const u = (i - 4) / 4, au = Math.abs(u);
          const L = (beardLong ? 2.45 : 1.2) * (1 - au * 0.55) + 0.4, w = 0.22 + (1 - au) * 0.06;
          const tint = [beard, beardL, beard, beardD][i % 4];
          return <group key={'lk' + i} position={[u * 0.6, -0.85 + au * 0.28, -0.74 - (1 - au) * 0.2]} rotation={[(beardLong ? 0.3 : 0.12), 0, u * 0.3 + Math.sin(i * 1.9) * 0.05]}>
            <mesh geometry={g.sph} material={toon(tint)} scale={[w, L * 0.42, 0.24]} position={[0, -L * 0.4, 0]} />
            <mesh geometry={g.cone} material={toon(tint)} scale={[w * 0.85, L * 0.35, 0.2]} position={[0, -L * 0.88, 0]} rotation={[Math.PI, 0, Math.sin(i * 2.3) * 0.15]} />
          </group>;
        })}</>}
      {fem && <><mesh geometry={g.sph} scale={[0.065, 0.075, 0.03]} position={[0, 0.5, -1.0]} material={toon('#D8141E')} />
        <group position={[0.13, -0.38, -0.97]} rotation={[0, 0.45, 0]} scale={0.6}><mesh geometry={g.tor} scale={[0.17, 0.17, 0.35]} material={toon(GOLD)} />{Array.from({ length: 5 }, (_, i) => { const a = -0.6 - i * 0.45; return <mesh key={i} geometry={g.sph} scale={0.035} position={[Math.cos(a) * 0.17, Math.sin(a) * 0.17, -0.02]} material={toon(i === 2 ? '#D3162A' : '#FFF8EA')} />; })}</group>

        {[-1, 1].map((s) => <mesh key={'lash' + s} geometry={g.box} scale={[0.11, 0.035, 0.03]} position={[s * 0.68, 0.18, -0.92]} rotation={[0, 0, s * 0.45]} material={toon('#1A1012')} />)}</>}
      {third && <group position={[0, 0.62, -1.0]} rotation={[0.08, 0, 0]}>{/* third eye: vertical almond eye over the tripundra */}
        <mesh geometry={g.sph} scale={[0.085, 0.17, 0.03]} material={toon('#1A1210')} />
        <mesh geometry={g.sph} scale={[0.068, 0.15, 0.035]} position={[0, 0, -0.005]} material={toon('#FBF6EE')} />
        <mesh geometry={g.sph} scale={[0.05, 0.06, 0.03]} position={[0, 0, -0.02]} material={toon('#7A2A14', { emissive: '#C83A10', ei: 0.35 })} />
        <mesh geometry={g.sph} scale={[0.026, 0.032, 0.03]} position={[0, 0, -0.03]} material={toon('#0E0806')} />
        <mesh geometry={g.sph} scale={0.012} position={[0.014, 0.018, -0.045]} material={toon('#FFFFFF')} />
        {[-1, 1].map((sd) => <mesh key={sd} geometry={g.cone} scale={[0.012, 0.05, 0.012]} position={[0, sd * 0.19, -0.01]} rotation={[0, 0, sd > 0 ? 0 : Math.PI]} material={toon('#1A1210')} />)}</group>}
      {/* tilak */}
      {tilak === 'vaishnav' && <group position={[0, 0.62, -0.94]}>{[-1, 1].map((s) => <mesh key={s} geometry={g.box} scale={[0.05, 0.38, 0.02]} position={[s * 0.09, 0, 0]} rotation={[0, 0, s * -0.12]} material={toon('#FFFFFF')} />)}<mesh geometry={g.box} scale={[0.05, 0.3, 0.02]} material={toon('#E01E2A')} /></group>}
      {tilak === 'tripundra' && <group position={[0, 0.62, -0.92]}>{[0, 1, 2].map((i) => <mesh key={i} geometry={g.box} scale={[0.6, 0.045, 0.02]} position={[0, i * 0.09 - 0.09, 0]} material={toon(tilakC)} />)}{!third && <mesh geometry={g.sph} scale={0.06} position={[0, 0, -0.02]} material={toon('#E01E2A')} />}</group>}
      {tilak === 'red' && <mesh geometry={g.box} scale={[0.07, 0.34, 0.02]} position={[0, 0.62, -0.95]} material={toon('#E01E2A')} />}
    </group>
  );
};

/* ---------- headwear ---------- */
export type Head = 'kirit' | 'mukut' | 'asura' | 'sage' | 'deva' | 'helmet' | 'scarf' | 'band' | 'yama' | 'feather' | 'locks' | 'jata' | 'devi';
const Headwear: React.FC<{ kind: Head; hair: string; open?: boolean; hoops?: boolean; simple?: boolean }> = ({ kind, hair, open, hoops, simple }) => {
  const g = geo();
  const hairM = toon(hair);
  const moonG = useMemo(() => { const R = 0.6, r = 0.56, d = 0.18, xi = (d * d + R * R - r * r) / (2 * d), yi = Math.sqrt(R * R - xi * xi), t0 = Math.atan2(yi, xi), t1 = Math.atan2(yi, xi - d);
    const sh = new THREE.Shape(); const N = 40; for (let i = 0; i <= N; i++) { const t = t0 + (i / N) * (Math.PI * 2 - 2 * t0); i ? sh.lineTo(R * Math.cos(t), R * Math.sin(t)) : sh.moveTo(R * Math.cos(t), R * Math.sin(t)); }
    for (let i = N; i >= 0; i--) { const t = t1 + (i / N) * (Math.PI * 2 - 2 * t1); sh.lineTo(d + r * Math.cos(t), r * Math.sin(t)); }
    return new THREE.ExtrudeGeometry(sh, { depth: 0.08, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 2 }); }, []);
  const gangaG = useMemo(() => new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 0.55, 0), new THREE.Vector3(0.12, 0.95, 0), new THREE.Vector3(0.45, 1.05, 0), new THREE.Vector3(0.78, 0.8, 0), new THREE.Vector3(1.0, 0.25, 0), new THREE.Vector3(1.12, -0.4, 0)]), 40, 0.07, 8), []);
  const kirit = useMemo(() => lathe([[1.08, 0], [1.12, 0.35], [0.95, 1.2], [0.75, 2.1], [0.45, 2.8], [0.2, 3.2], [0.01, 3.4]]), []);
  const dome = useMemo(() => lathe([[1.08, 0], [1.14, 0.4], [1.0, 1.0], [0.6, 1.5], [0.25, 1.75], [0.01, 2.2]]), []);
  return (
    <group>
      {kind !== 'sage' && kind !== 'band' && kind !== 'scarf' && kind !== 'locks' && kind !== 'jata' && kind !== 'devi' && <mesh geometry={g.halfS} scale={[1.07, 0.95, 1.05]} position={[0, 0.3, 0.2]} rotation={[-0.5, 0, 0]} material={hairM} />}
      {(kind === 'kirit' || kind === 'mukut' || kind === 'deva' || kind === 'asura') && <mesh geometry={g.sph} scale={[1.05, 1.3, 0.8]} position={[0, -0.4, 0.45]} material={hairM} />}
      {kind === 'kirit' && <group position={[0, 0.55, 0]}><Ink geo={kirit} mat={toon(GOLD)} w={0.03} />
        {[0.25, 1.0, 1.9, 2.7].map((y, i) => <mesh key={i} geometry={g.tor} scale={[[1.13, 0.97, 0.77, 0.47][i], [1.13, 0.97, 0.77, 0.47][i], 1.2]} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]} material={toon(GOLD_L)} />)}
        {Array.from({ length: 7 }, (_, i) => { const a = (i - 3) * 0.42; return <mesh key={'p' + i} geometry={g.sph} scale={0.09} position={[Math.sin(a) * 1.15, 0.25, -Math.cos(a) * 1.15]} material={toon('#FFF8EA')} />; })}
        {[-1, 1].map((sd) => <mesh key={'w' + sd} geometry={g.cone} scale={[0.35, 1.1, 0.1]} position={[sd * 1.05, 0.8, -0.3]} rotation={[0, 0, sd * -0.35]} material={toon(GOLD_L)} />)}
        <mesh geometry={g.sph} scale={0.16} position={[0, 3.45, 0]} material={toon('#D3162A')} /><mesh geometry={g.sph} scale={0.22} position={[0, 1.2, -0.96]} material={toon('#D3162A')} /><mesh geometry={g.sph} scale={0.14} position={[0, 2.1, -0.72]} material={toon('#1E9A52')} /></group>}
      {(kind === 'mukut' || kind === 'deva') && <group position={[0, 0.55, 0]}><Ink geo={dome} mat={toon(GOLD)} w={0.03} /><mesh geometry={g.sph} scale={0.2} position={[0, 0.7, -1.02]} material={toon('#D3162A')} />{kind === 'mukut' && <mesh geometry={g.cone} scale={[0.25, 0.9, 0.25]} position={[0, 2.5, 0]} material={toon(GOLD_L)} />}</group>}
      {kind === 'asura' && <group position={[0, 0.55, 0]}><Ink geo={dome} mat={toon('#3A2A3A')} w={0.03} /><mesh geometry={g.tor} scale={[1.12, 1.12, 2]} rotation={[Math.PI / 2, 0, 0]} position={[0, 0.2, 0]} material={toon(GOLD_D)} />{[-1, 1].map((s) => <mesh key={s} geometry={g.cone} scale={[0.25, 1.3, 0.25]} position={[s * 0.8, 1.2, 0]} rotation={[0, 0, s * -0.5]} material={toon('#E8DCC8')} />)}</group>}
      {kind === 'feather' && <group position={[0, 0.55, 0]}>{/* Krishna: gold crown + peacock feather */}
        <Ink geo={dome} mat={toon(GOLD)} w={0.03} /><mesh geometry={g.tor} scale={[1.12, 1.12, 1.3]} position={[0, 0.25, 0]} rotation={[Math.PI / 2, 0, 0]} material={toon(GOLD_L)} />
        <mesh geometry={g.sph} scale={0.2} position={[0, 0.5, -1.08]} material={toon('#1E9A52')} />
        <group position={[0.3, 0.9, 0.25]} rotation={[0.35, 0, -0.35]}>
          <mesh geometry={g.cyl} scale={[0.04, 1.2, 0.04]} position={[0, 0.5, 0]} material={toon('#C8B070')} />
          <mesh geometry={g.sph} scale={[0.55, 0.95, 0.1]} position={[0, 1.35, 0]} material={toon('#1E7A4A')} />
          <mesh geometry={g.sph} scale={[0.34, 0.46, 0.12]} position={[0, 1.5, -0.02]} material={toon('#1E6AB8')} />
          <mesh geometry={g.sph} scale={[0.2, 0.26, 0.14]} position={[0, 1.55, -0.04]} material={toon('#E8B020')} />
          <mesh geometry={g.sph} scale={[0.1, 0.13, 0.16]} position={[0, 1.58, -0.06]} material={toon('#0E1A5A')} />
        </group>
        <mesh geometry={g.sph} scale={[1.05, 1.25, 0.8]} position={[0, -0.95, 0.45]} material={hairM} /></group>}
      {kind === 'locks' && <>{/* Ekalavya: matted locks, cloth headband with a feather */}
        <mesh geometry={g.halfS} scale={[1.1, 1.0, 1.08]} position={[0, 0.25, 0.1]} rotation={[-0.35, 0, 0]} material={hairM} />
        {Array.from({ length: 9 }, (_, k) => { const a = (k / 8) * Math.PI - Math.PI / 2; return <mesh key={k} geometry={g.cap} scale={[0.2, 0.9 + (k % 3) * 0.2, 0.2]} position={[Math.sin(a) * 0.95, -0.9 - (k % 2) * 0.2, 0.45 + Math.cos(a) * 0.5]} rotation={[0.15, 0, -Math.sin(a) * 0.2]} material={hairM} />; })}
        <mesh geometry={g.tor} scale={[1.08, 1.08, 1.6]} position={[0, 0.42, 0.05]} rotation={[Math.PI / 2 - 0.12, 0, 0]} material={toon('#B8281E')} />
        <group position={[0.75, 1.0, 0.6]} rotation={[0.3, 0, -0.5]}><mesh geometry={g.sph} scale={[0.14, 0.75, 0.05]} material={toon('#F2E8D8')} /><mesh geometry={g.box} scale={[0.02, 1.3, 0.02]} material={toon('#5A3A1A')} /></group></>}
      {kind === 'jata' && <>{/* Shiva: tall coiled matted-hair bun (jata-mukut) with rudraksh band, crescent moon, Ganga springing from the top, long locks on back and shoulders */}
        <mesh geometry={g.halfS} scale={[1.06, 0.92, 1.06]} position={[0, 0.34, 0.2]} rotation={[-0.62, 0, 0]} material={hairM} />
        {[0, 1, 2, 3].map((k) => <mesh key={k} geometry={g.tor} scale={[0.78 - k * 0.13, 0.78 - k * 0.13, 1.9]} position={[0, 1.15 + k * 0.42, 0.25]} rotation={[Math.PI / 2, 0, k * 0.6]} material={hairM} />)}
        <mesh geometry={g.sph} scale={[0.62, 1.0, 0.6]} position={[0, 1.6, 0.25]} material={hairM} />
        <mesh geometry={g.sph} scale={[0.32, 0.4, 0.32]} position={[0, 2.75, 0.25]} material={hairM} />
        {Array.from({ length: 46 }, (_, i) => { const t = i / 46, a = t * Math.PI * 2 * 2.6, rr = 0.8 - t * 0.42; return <mesh key={'r' + i} geometry={g.sph} scale={0.1} position={[Math.cos(a) * rr, 1.05 + t * 1.5, 0.25 + Math.sin(a) * rr]} material={toon('#7A3A1A')} />; })}
        {!simple && <group position={[1.05, 1.5, -0.62]} rotation={[0, -0.35, 0]} scale={[-1.15, 1.15, 1.15]}><mesh geometry={moonG} rotation={[0, 0, 3.3]} material={toon('#F4F6FF', { emissive: '#C8D8FF', ei: 0.5 })} /></group>}
        {!simple && <group position={[0, 2.95, 0.25]}>{[0].map((k) => <mesh key={k} geometry={gangaG} scale={[-0.85, 0.9, 0.85]} rotation={[0, 0.5, 0]} material={toon('#9CD8FF', { emissive: '#5AB0F0', ei: 0.45 })} />)}
          <mesh geometry={g.sph} scale={[0.2, 0.14, 0.2]} material={toon('#E4F4FF', { emissive: '#9AD0F8', ei: 0.5 })} />
          {Array.from({ length: 7 }, (_, i) => <mesh key={'d' + i} geometry={g.sph} scale={0.05 + (i % 3) * 0.015} position={[Math.cos(i * 0.9) * 0.28, 0.55 + (i % 4) * 0.14, Math.sin(i * 0.9) * 0.2]} material={toon('#E4F4FF', { emissive: '#9AD0F8', ei: 0.5 })} />)}</group>}
        <mesh geometry={g.sph} scale={[1.35, 3.4, 0.7]} position={[0, -2.6, 0.85]} material={hairM} />
        {[-1, 1].map((sd) => <group key={sd}>{[0, 1, 2, 3].map((k) => <mesh key={k} geometry={g.cap} scale={[0.22, 1.9 + k * 0.35, 0.22]} position={[sd * (1.05 + k * 0.17), -2.4 - k * 0.3, 0.45 + k * 0.2]} rotation={[0.12, 0, sd * (0.1 + k * 0.08)]} material={hairM} />)}</group>)}
      </>}
      {kind === 'devi' && <>{/* Devi: neat black hair with a middle parting filled with sindoor, small jewelled gold crown, long hair to the waist, gold maang-tikka */}
        <mesh geometry={g.halfS} scale={[1.07, 0.97, 1.07]} position={[0, 0.28, 0.12]} rotation={[-0.5, 0, 0]} material={hairM} />
        <mesh geometry={g.box} scale={[0.06, 0.02, 0.3]} position={[0, 0.98, -0.82]} rotation={[-1.0, 0, 0]} material={toon('#D8141E')} />
        <mesh geometry={g.sph} scale={[1.2, 2.9, 0.62]} position={[0, -2.1, 0.8]} material={hairM} />
        {[-1, 1].map((sd) => <group key={sd}><mesh geometry={g.cap} scale={[0.26, 1.7, 0.24]} position={[sd * 0.98, -1.75, 0.65]} rotation={[0.1, 0, sd * 0.08]} material={hairM} /><mesh geometry={g.cap} scale={[0.3, 1.5, 0.22]} position={[sd * 1.25, -2.4, 0.25]} rotation={[0.2, 0, sd * 0.2]} material={hairM} /></group>)}
        <group position={[0, 0.55, 0.1]}>{/* Devi mukut: rounded gold cap with a tall arched front crest (prabha), red centre jewel, pearls, small finial */}
          <Ink geo={dome} mat={toon(GOLD)} w={0.03} />
          <mesh geometry={g.tor} scale={[1.12, 1.12, 1.4]} position={[0, 0.2, 0]} rotation={[Math.PI / 2, 0, 0]} material={toon(GOLD_L)} />
          <group position={[0, 0.45, -0.85]} rotation={[-0.2, 0, 0]} scale={0.78}>
            <mesh geometry={g.cyl} scale={[1.15, 0.08, 1.15]} position={[0, 0.25, 0]} rotation={[Math.PI / 2, 0, 0]} material={toon(GOLD)} />
            <mesh geometry={g.tor} scale={[1.2, 1.2, 1.2]} position={[0, 0.25, -0.05]} material={toon(GOLD_L)} />
            <mesh geometry={g.tor} scale={[0.8, 0.8, 1.0]} position={[0, 0.25, -0.08]} material={toon(GOLD_D)} />
            {Array.from({ length: 11 }, (_, i) => { const a = Math.PI * (i / 10); return <mesh key={i} geometry={g.cone} scale={[0.1, 0.32, 0.06]} position={[Math.cos(a) * 1.32, 0.25 + Math.sin(a) * 1.32, -0.05]} rotation={[0, 0, a - Math.PI / 2]} material={toon(GOLD_L)} />; })}
            <mesh geometry={g.sph} scale={[0.26, 0.32, 0.1]} position={[0, 0.55, -0.1]} material={toon('#D3162A')} />
            {[-1, 1].map((sd) => <mesh key={sd} geometry={g.sph} scale={[0.12, 0.15, 0.07]} position={[sd * 0.55, 0.45, -0.1]} material={toon('#1E9A52')} />)}
            {Array.from({ length: 9 }, (_, i) => { const a = Math.PI * (0.1 + 0.8 * i / 8); return <mesh key={'pp' + i} geometry={g.sph} scale={0.05} position={[Math.cos(a) * 1.0, 0.25 + Math.sin(a) * 1.0, -0.1]} material={toon('#FFF8EA')} />; })}
          </group>
          <mesh geometry={g.cone} scale={[0.22, 0.9, 0.22]} position={[0, 2.45, 0]} material={toon(GOLD_L)} /><mesh geometry={g.sph} scale={0.13} position={[0, 2.95, 0]} material={toon('#D3162A')} />
          <group position={[0, 0.9, 0.95]}>{/* prabha: round gold chakra behind the crown */}
            <mesh geometry={g.cyl} scale={[1.95, 0.08, 1.95]} rotation={[Math.PI / 2, 0, 0]} material={toon(GOLD_D)} />
            <mesh geometry={g.tor} scale={[1.95, 1.95, 1.4]} material={toon(GOLD_L)} /><mesh geometry={g.tor} scale={[1.45, 1.45, 1.0]} position={[0, 0, -0.05]} material={toon(GOLD)} />
            {Array.from({ length: 20 }, (_, i) => { const a = (i / 20) * Math.PI * 2; return <mesh key={i} geometry={g.cone} scale={[0.16, 0.42, 0.06]} position={[Math.cos(a) * 2.2, Math.sin(a) * 2.2, 0]} rotation={[0, 0, a - Math.PI / 2]} material={toon(GOLD_L)} />; })}
            {Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2; return <mesh key={'g' + i} geometry={g.sph} scale={0.09} position={[Math.cos(a) * 1.7, Math.sin(a) * 1.7, -0.06]} material={toon(i % 2 ? '#D3162A' : '#1E9A52')} />; })}
          </group>
          {Array.from({ length: 9 }, (_, i) => { const a = (i - 4) * 0.28; return <mesh key={'p' + i} geometry={g.sph} scale={0.08} position={[Math.sin(a) * 1.15, 0.12, -Math.cos(a) * 1.15]} material={toon('#FFF8EA')} />; })}
        </group>
        <mesh geometry={g.box} scale={[0.03, 0.4, 0.03]} position={[0, 0.88, -0.98]} rotation={[0.35, 0, 0]} material={toon(GOLD)} />
        <mesh geometry={g.sph} scale={[0.1, 0.12, 0.06]} position={[0, 0.66, -1.03]} material={toon(GOLD_L)} /><mesh geometry={g.sph} scale={0.05} position={[0, 0.66, -1.09]} material={toon('#D3162A')} />
      </>}
      {kind === 'helmet' && <group position={[0, 0.35, 0]}><mesh geometry={g.halfS} scale={[1.16, 1.1, 1.16]} material={toon('#8A6A3A')} /><mesh geometry={g.tor} scale={[1.16, 1.16, 2]} rotation={[Math.PI / 2, 0, 0]} material={toon('#5A4022')} /><mesh geometry={g.cone} scale={[0.18, 0.7, 0.18]} position={[0, 1.4, 0]} material={toon('#5A4022')} /><mesh geometry={g.box} scale={[0.14, 0.9, 0.12]} position={[0, -0.25, -1.12]} material={toon('#5A4022')} /></group>}
      {kind === 'scarf' && <group><mesh geometry={g.halfS} scale={[1.12, 1.05, 1.1]} position={[0, 0.25, 0.1]} rotation={[-0.3, 0, 0]} material={hairM} /><mesh geometry={g.sph} scale={[1.08, 1.0, 0.95]} position={[0, -0.75, 0.15]} material={hairM} /><mesh geometry={g.sph} scale={[0.4, 0.3, 0.8]} position={[0.8, 0.6, 0.8]} rotation={[0.3, 0.3, 0.5]} material={hairM} /></group>}
      {kind === 'band' && <><mesh geometry={g.halfS} scale={[1.07, 0.9, 1.05]} position={[0, 0.3, 0.2]} rotation={[-0.5, 0, 0]} material={hairM} /><mesh geometry={g.sph} scale={[0.55, 0.62, 0.55]} position={[0, 1.2, 0.25]} material={hairM} /><mesh geometry={g.tor} scale={[0.5, 0.5, 1.5]} position={[0, 1.0, 0.25]} rotation={[Math.PI / 2, 0, 0]} material={toon(GOLD)} /><mesh geometry={g.tor} scale={[1.1, 1.1, 1.3]} position={[0, 0.45, 0.05]} rotation={[Math.PI / 2 - 0.15, 0, 0]} material={toon(GOLD)} /><mesh geometry={g.sph} scale={0.13} position={[0, 0.5, -1.1]} material={toon('#1E9A52')} /><mesh geometry={g.sph} scale={[1.05, 1.2, 0.75]} position={[0, -0.6, 0.5]} material={hairM} /></>}
      {kind === 'yama' && <group position={[0, 0.55, 0]}><Ink geo={dome} mat={toon('#C8901E')} w={0.03} />{[0.3, 1.0].map((y, i) => <mesh key={i} geometry={g.tor} scale={[[1.15, 1.0][i], [1.15, 1.0][i], 1.3]} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]} material={toon(GOLD_L)} />)}
        {Array.from({ length: 5 }, (_, i) => { const a = (i - 2) * 0.5; return <mesh key={i} geometry={g.cone} scale={[0.2, 0.9, 0.12]} position={[Math.sin(a) * 1.0, 1.55, -Math.cos(a) * 1.0]} rotation={[-0.25, 0, -a * 0.4]} material={toon(GOLD)} />; })}
        <mesh geometry={g.sph} scale={0.24} position={[0, 0.75, -1.06]} material={toon('#D3162A')} /><mesh geometry={g.cone} scale={[0.3, 1.1, 0.3]} position={[0, 2.6, 0]} material={toon(GOLD_L)} />
        {[-1, 1].map((sd) => <mesh key={sd} geometry={g.cone} scale={[0.22, 0.9, 0.22]} position={[sd * 1.05, 1.2, 0.1]} rotation={[0, 0, sd * -0.9]} material={toon('#E8DCC8')} />)}
        <mesh geometry={g.sph} scale={[1.05, 1.3, 0.8]} position={[0, -0.95, 0.45]} material={hairM} /></group>}
      {kind === 'sage' && <><mesh geometry={g.halfS} scale={[1.07, 0.9, 1.05]} position={[0, 0.3, 0.2]} rotation={[-0.5, 0, 0]} material={hairM} /><mesh geometry={g.sph} scale={[0.5, 0.6, 0.5]} position={[0, 1.15, 0.2]} material={hairM} /><mesh geometry={g.sph} scale={[1.05, 1.35, 0.8]} position={[0, -0.5, 0.45]} material={hairM} />
        <mesh geometry={g.tor} scale={[0.46, 0.46, 1.6]} position={[0, 0.88, 0.2]} rotation={[Math.PI / 2, 0, 0]} material={toon('#5A2E16')} />
        {open && <>{/* long open hair down the back + a lock over each shoulder */}
          <mesh geometry={g.sph} scale={[1.12, 2.0, 0.62]} position={[0, -1.55, 0.72]} material={hairM} />
          {[-1, 1].map((sd) => <group key={sd}><mesh geometry={g.cap} scale={[0.26, 1.25, 0.24]} position={[sd * 1.05, -1.75, -0.05]} rotation={[0.12, 0, sd * 0.12]} material={hairM} /><mesh geometry={g.cap} scale={[0.2, 1.05, 0.2]} position={[sd * 1.3, -1.85, 0.15]} rotation={[0.1, 0, sd * 0.22]} material={hairM} /></group>)}</>}</>}
      {/* earrings */}
      {[-1, 1].map((s) => kind === 'devi' ? <group key={s} position={[s * 1.06, -0.3, 0.05]}><mesh geometry={g.sph} scale={0.09} material={toon(GOLD_L)} /><mesh geometry={g.cone} scale={[0.17, 0.25, 0.17]} position={[0, -0.25, 0]} rotation={[Math.PI, 0, 0]} material={toon(GOLD)} />{Array.from({ length: 6 }, (_, i) => <mesh key={i} geometry={g.sph} scale={0.035} position={[Math.cos(i) * 0.17, -0.4, Math.sin(i) * 0.17]} material={toon('#FFF8EA')} />)}</group> : hoops ? <mesh key={s} geometry={g.tor} scale={[0.22, 0.26, 0.55]} position={[s * 1.0, -0.72, -0.1]} rotation={[0, s * 0.5, 0]} material={toon(GOLD)} /> : <mesh key={s} geometry={g.tor} scale={[0.22, 0.22, 2]} position={[s * 1.02, -0.45, 0.05]} rotation={[0, Math.PI / 2, 0]} material={toon(GOLD)} />)}
    </group>
  );
};

/* ---------- full character ---------- */
export type Look = {
  skin: string; skinD: string; build?: number; height?: number;
  head: Head; hair: string; tilak: 'vaishnav' | 'tripundra' | 'red' | 'none'; beard?: string; mustache?: string; fangs?: boolean; eyeC?: string; blind?: boolean; beardLong?: boolean;
  dhoti: string; dhotiD: string; sash?: string; chest?: 'bare' | 'armor' | 'kavach' | 'robe' | 'drape'; robe?: string; drape?: string; quiver?: boolean; janeu?: boolean; mono?: string; malas?: number; heads?: number; hairOpen?: boolean; thirdEye?: boolean; rudraArms?: boolean; print?: 'leopard'; belt?: string; hoops?: boolean; faceSkins?: string[]; tilakC?: string; female?: boolean; blouse?: string; border?: string; neckC?: string; snake?: boolean; tiger?: boolean;
  necklace?: 'gold' | 'rudraksh' | 'vaijayanti' | 'garland' | 'none'; halo?: string; haloStyle?: 'ring' | 'sun' | 'glow';
};
export type Pose = { arms: ArmPose[]; kneel?: number; sit?: number; bench?: 'shiva' | 'devi'; benchH?: number; walk?: number; lean?: number; headTilt?: number; headTurn?: number; bob?: number };
/** Vasuki: a cobra coiled around the neck, hood raised over the right shoulder */
const SnakeNeck: React.FC<{ b: number; h: number; f: number; hood?: boolean }> = ({ b, h, f, hood = true }) => {
  const g = geo();
  const y0 = 3.95 * h;
  const body = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    // tail hangs over the left chest, rises to the neck, one full coil around the neck, head rises on the right side
    pts.push(new THREE.Vector3(-0.55 * b, 2.6 * h, -1.05 * b), new THREE.Vector3(-0.75 * b, 3.2 * h, -0.95 * b));
    for (let i = 0; i <= 80; i++) { const t = i / 80, a = Math.PI * 1.25 + t * Math.PI * 6.05; pts.push(new THREE.Vector3(Math.cos(a) * (0.66 + t * 0.12), y0 - 0.15 + t * 0.42, Math.sin(a) * (0.64 + t * 0.12))); }
    if (hood) pts.push(new THREE.Vector3(1.0, y0 + 0.35, -0.45), new THREE.Vector3(1.38, y0 + 0.75, -0.55), new THREE.Vector3(1.53, y0 + 1.05, -0.6));
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 260, 0.12, 10);
  }, [b, h, hood]);
  const tail = useMemo(() => new THREE.ConeGeometry(0.15, 0.7, 10), []);
  const sway = Math.sin(f / 24) * 0.05;
  return <group>
    <mesh geometry={body} material={toon('#1F7A5E')} />
    {Array.from({ length: 60 }, (_, i) => { const t = i / 60, a = Math.PI * 1.25 + t * Math.PI * 6.05; return <mesh key={'sc' + i} geometry={g.sph} scale={[0.07, 0.035, 0.07]} position={[Math.cos(a) * (0.77 + t * 0.12), y0 - 0.12 + t * 0.42 + 0.06, Math.sin(a) * (0.75 + t * 0.12)]} material={toon(i % 2 ? '#A8D84A' : '#0E3A2A')} />; })}
    <mesh geometry={tail} position={[-0.5 * b, 2.3 * h, -1.07 * b]} rotation={[0.15, 0, 3.0]} material={toon('#1F7A5E')} />
    {hood && <>{/* hood: upright beside the face (below eye level), cobra hood with dark rim, pale belly scales + spectacle mark; tapered head, yellow slit eyes, forked red tongue */}
    <group position={[1.55, y0 + 1.45, -0.62]} rotation={[0.08, sway - 0.15, -0.08]}>
      <mesh geometry={g.sph} scale={[0.36, 0.55, 0.1]} material={toon('#0E3A2A')} />
      <mesh geometry={g.sph} scale={[0.31, 0.5, 0.11]} position={[0, 0, -0.02]} material={toon('#1F7A5E')} />
      <mesh geometry={g.sph} scale={[0.18, 0.42, 0.07]} position={[0, -0.06, -0.08]} material={toon('#E2D49A')} />
      {[-0.32, -0.2, -0.08, 0.04].map((y) => <mesh key={y} geometry={g.box} scale={[0.3, 0.012, 0.02]} position={[0, y, -0.18]} material={toon('#B8A870')} />)}
      <mesh geometry={g.tor} scale={[0.08, 0.06, 0.4]} position={[0, 0.2, -0.15]} material={toon('#1E3A2A')} />
      <group position={[0, 0.58, -0.14]} rotation={[-0.2, 0, 0]} scale={1.35}>
        <mesh geometry={g.sph} scale={[0.15, 0.11, 0.26]} material={toon('#1F7A5E')} />
        <mesh geometry={g.sph} scale={[0.1, 0.06, 0.12]} position={[0, -0.02, -0.18]} material={toon('#1F7A5E')} />
        {[-1, 1].map((sd) => <group key={sd}><mesh geometry={g.sph} scale={[0.04, 0.035, 0.035]} position={[sd * 0.1, 0.04, -0.1]} material={toon('#F2C020')} /><mesh geometry={g.box} scale={[0.008, 0.03, 0.01]} position={[sd * 0.1, 0.04, -0.13]} material={toon('#111111')} /></group>)}
        <group position={[0, -0.04, -0.29]} scale={[1.6, 1.6, 1.4 * (0.6 + 0.4 * Math.abs(Math.sin(f / 4)))]}>
          <mesh geometry={g.box} scale={[0.022, 0.014, 0.16]} position={[0, 0, -0.08]} material={toon('#D81E2A')} />
          {[-1, 1].map((sd) => <mesh key={sd} geometry={g.box} scale={[0.016, 0.012, 0.09]} position={[sd * 0.025, 0, -0.2]} rotation={[0, sd * 0.45, 0]} material={toon('#D81E2A')} />)}
        </group>
      </group>
    </group></>}
  </group>;
};
/** capsule limb between two points (r0 at a, r1 at b, built from two tapered halves) */
const Limb: React.FC<{ a: V3; b: V3; r: number; r1?: number; mat: THREE.Material; w?: number }> = ({ a, b, r, r1, mat, w = 0.04 }) => {
  const g = geo();
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), len = d.length();
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize());
  const e = new THREE.Euler().setFromQuaternion(q);
  const rr = r1 ?? r, half = len / 2;
  return <group position={[A.x, A.y, A.z]} rotation={[e.x, e.y, e.z]}>
    <Ink geo={g.cap} mat={mat} position={[0, half * 0.5, 0]} scale={[r, Math.max(0.05, half * 0.5), r]} w={w} />
    <Ink geo={g.cap} mat={mat} position={[0, half * 1.5, 0]} scale={[(r + rr) / 2, Math.max(0.05, half * 0.5), (r + rr) / 2]} w={w} />
    <Ink geo={g.sph} mat={mat} position={[0, len, 0]} scale={rr} w={w} />
  </group>;
};
/** human foot at the ankle: heel, arch, ball and five toes; dir = yaw (0 = toes toward -z), pitch tilts the sole */
const Foot: React.FC<{ at: V3; skin: THREE.Material; yaw?: number; pitch?: number; roll?: number; anklet?: boolean; alta?: boolean; mirror?: boolean }> = ({ at, skin, yaw = 0, pitch = 0, roll = 0, anklet = true, alta, mirror }) => {
  const g = geo();
  return <group position={at} rotation={[pitch, yaw, roll, 'YXZ'] as any} scale={[mirror ? -1 : 1, 1, 1]}>
    <Ink geo={g.sph} mat={skin} position={[0, -0.12, 0.14]} scale={[0.32, 0.3, 0.38]} w={0.035} />
    <Ink geo={g.sph} mat={skin} position={[0, -0.22, -0.45]} scale={[0.37, 0.2, 0.78]} w={0.035} />
    {/* big toe (inner side) + four smaller toes, with pale nails */}
    {[[-0.24, 0.13, 0.11, 0.17], [-0.06, 0.09, 0.085, 0.13], [0.07, 0.085, 0.08, 0.12], [0.19, 0.078, 0.072, 0.1], [0.29, 0.07, 0.065, 0.09]].map(([x, r, ry, rz], i) => <group key={i}>
      <Ink geo={g.sph} mat={skin} position={[x as number, -0.26, -1.2 + (i === 0 ? -0.04 : i * 0.06)]} scale={[r as number, ry as number, rz as number]} w={0.02} />
      <mesh geometry={g.sph} position={[x as number, -0.2, -1.2 + (i === 0 ? -0.08 : i * 0.06 - 0.05)]} scale={[(r as number) * 0.6, 0.03, (rz as number) * 0.45]} material={toon('#F4C8C0')} />
      {alta && i === 1 && <mesh geometry={g.tor} position={[x as number, -0.26, -1.1]} scale={[0.1, 0.1, 0.5]} rotation={[Math.PI / 2, 0, 0]} material={toon(GOLD_L)} />}</group>)}
    {alta && <mesh geometry={g.sph} position={[0, -0.36, -0.4]} scale={[0.35, 0.04, 0.75]} material={toon('#C8141E')} />}
    {anklet && <mesh geometry={g.tor} scale={[0.36, 0.36, 1.6]} position={[0, 0.12, 0.08]} rotation={[Math.PI / 2, 0, 0]} material={toon(GOLD_L)} />}
  </group>;
};
export const Character: React.FC<{ look: Look; pose: Pose; f: number; at?: V3; rotY?: number; s?: number; expr?: Expr; talk?: number; blink?: boolean; look2?: number; tears?: number }> = ({ look: L, pose, f, at = [0, 0, 0], rotY = 0, s = 1, expr = 'calm', talk = 0, blink = false, look2 = 0, tears = 0 }) => {
  const g = geo();
  const skin = skinMat(L.skin, L.halo ? '#FFF2C8' : '#FFE0C0'), b = L.build ?? 1, h = L.height ?? 1;
  const breathe = Math.sin(f / 22) * 0.06;
  const kneel = pose.kneel ?? 0;
  const sit = pose.sit ?? 0;
  const bench = pose.bench, benchH = pose.benchH ?? 4.4;
  const hipY = bench ? 0.9 : sit ? 1.15 : 5.2 * h - kneel * 2.4;
  const dhoti = useMemo(() => foldLathe(([[1.25 * b, 0], [1.32 * b, -0.6], [1.45 * b, -2.5 * h], [1.52 * b, -4.4 * h], [1.32 * b, -4.75 * h], [0.01, -4.75 * h]] as [number, number][]).reverse()), [b, h]);
  const scarf = useMemo(() => ribbon([[-2.7 * b, -2.2, 0.2], [-2.5 * b, 0.3, 0.6], [-2.1 * b, 2.4, 1.0], [-1.2 * b, 3.6 * h, 1.2], [0, 3.9 * h, 1.25], [1.2 * b, 3.6 * h, 1.2], [2.1 * b, 2.4, 1.0], [2.5 * b, 0.3, 0.6], [2.7 * b, -2.2, 0.2]], 0.55), [b, h]);
  const clothM = L.print === 'leopard' ? (() => { const t = leopardTex(); t.repeat.set(2.2, 1.4); return toon('#FFFFFF', { map: t, key: 'leo' }); })() : toon(L.dhoti);
  const stripeG = useMemo(() => arc(1.0, 0.045, 0.45), []);
  const PALLU: V3[] = [[1.25 * b, 0.1, -1.18 * b], [0.6 * b, 1.5 * h, -1.32 * b], [-0.3 * b, 2.7 * h, -1.28 * b], [-1.1 * b, 3.6 * h, -0.75 * b], [-1.45 * b, 3.95 * h, 0.1], [-1.5 * b, 3.3 * h, 0.95 * b], [-1.55 * b, 0.5, 1.15 * b], [-1.6 * b, -2.6, 1.15 * b]];
  const sareeG = useMemo(() => L.female ? { f: ribbon(PALLU, 2.3, 80), e1: ribbonEdge(PALLU, 2.3, 1, 0.13), e2: ribbonEdge(PALLU, 2.3, -1, 0.09) } : null, [b, h, L.female]);
  const drapeF = useMemo(() => ribbon([[-1.65 * b, 3.75 * h, 0.2], [-1.3 * b, 3.75 * h, -0.65], [-0.55 * b, 2.9 * h, -1.2 * b], [0.35 * b, 1.7 * h, -1.25 * b], [1.15 * b, 0.55, -1.05 * b], [1.35 * b, -0.1, -0.6]], L.print ? 0.95 : 1.9), [b, h, L.print]);
  const drapeB = useMemo(() => ribbon([[-1.65 * b, 3.75 * h, 0.2], [-1.0 * b, 3.3 * h, 1.05 * b], [0.2 * b, 1.9 * h, 1.15 * b], [1.2 * b, 0.4, 0.9 * b]], L.print ? 0.95 : 1.9), [b, h, L.print]);
  const janeuG = useMemo(() => new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(-1.3 * b, 3.75 * h, -0.2), new THREE.Vector3(-0.6 * b, 3.0 * h, -1.22 * b), new THREE.Vector3(0.4 * b, 1.6 * h, -1.25 * b), new THREE.Vector3(1.25 * b, 0.6, -0.95 * b), new THREE.Vector3(1.4 * b, 0.4, 0.4), new THREE.Vector3(0.4 * b, 2.0 * h, 1.15 * b), new THREE.Vector3(-1.3 * b, 3.75 * h, 0.4)], true), 80, 0.05, 6, true), [b, h]);
  const walk = pose.walk ?? 0, wph = f * 0.32;
  const four = pose.arms.length > 2;
  const shoulderY = 3.15 * h;
  const armAt = (i: number): V3 => { const side = i % 2 === 0 ? -1 : 1, p = Math.floor(i / 2); if (pose.arms.length > 4 && p >= 1) return [side * (1.5 - p * 0.03) * b, shoulderY + 0.15 - (p - 1) * 0.28, 0.3 + p * 0.12]; const upper = i >= 2; return [side * 1.55 * b, shoulderY - (upper ? -0.1 : 0), upper ? 0.35 : 0]; };
  const bob = walk ? Math.abs(Math.sin(wph)) * 0.28 * walk : 0;
  const sway = walk ? Math.sin(wph) * 0.035 * walk : Math.sin(f / 50) * 0.012; // walking sway / idle weight shift
  return (
    <group position={[at[0], at[1] + bob, at[2]]} rotation={[0, rotY, sway]} scale={s}>
      {L.halo && <group position={[0, hipY + 6.3 * h, 1.0]}>
        <sprite scale={[7.5, 7.5, 1]}><spriteMaterial map={glowTex()} color={L.halo} transparent opacity={0.55} depthWrite={false} /></sprite>
        {L.haloStyle !== 'glow' && <mesh geometry={g.tor} scale={[2.5, 2.5, 0.6]} material={toon(GOLD_L, { emissive: '#FFC040', ei: 0.45 })} />}
        {L.haloStyle === 'glow' ? <mesh geometry={g.tor} scale={[3.1, 3.1, 0.06]} material={toon('#FFFFFF', { emissive: '#FFFFFF', ei: 0.6 })} /> : L.haloStyle === 'sun'
          ? <>{Array.from({ length: 16 }, (_, i) => { const a = i * 0.3927 + f * 0.004; return <mesh key={i} geometry={g.cone} scale={[0.42, 1.9, 0.08]} position={[Math.cos(a) * 3.6, Math.sin(a) * 3.6, 0.05]} rotation={[0, 0, a - Math.PI / 2]} material={toon(GOLD_L, { emissive: '#FFB020', ei: 0.35 })} />; })}
              {Array.from({ length: 16 }, (_, i) => { const a = i * 0.3927 + 0.196 - f * 0.003; return <mesh key={'b' + i} geometry={g.cone} scale={[0.3, 1.1, 0.06]} position={[Math.cos(a) * 3.1, Math.sin(a) * 3.1, 0.1]} rotation={[0, 0, a - Math.PI / 2]} material={toon('#D3162A')} />; })}
              <mesh geometry={g.tor} scale={[3.0, 3.0, 0.8]} material={toon(GOLD)} /></>
          : Array.from({ length: 24 }, (_, i) => <mesh key={i} geometry={g.cone} scale={[0.14, 0.45, 0.05]} position={[Math.cos(i * 0.2618) * 2.8, Math.sin(i * 0.2618) * 2.8, 0]} rotation={[0, 0, i * 0.2618 - Math.PI / 2]} material={toon(GOLD)} />)}
      </group>}
      {/* legs: dhoti skirt (standing) or kneeling thighs */}
      {bench === 'shiva' ? <group position={[0, hipY, 0]}>{/* seated on a bench: right leg (+x) over the front edge down to a flat foot on the floor; left leg folded on the seat with the foot resting on the right thigh; mrigchhaal wrap with fur edge */}
            <Ink geo={g.sph} mat={clothM} scale={[1.75 * b, 0.7, 1.45]} position={[0, -0.45, -0.35]} w={0.03} />
            {/* right leg: thigh over the front edge, knee a little out to the side, shin slanting in toward the centre down to the floor */}
            <Limb a={[0.78, -0.5, -0.3]} b={[1.3, -0.3, -2.95]} r={0.8} r1={0.62} mat={clothM} />
            <mesh geometry={g.tor} scale={[0.72, 0.72, 1.4]} position={[1.2, -0.33, -2.4]} rotation={[0, 0.2, 0]} material={toon('#F6F2EA')} />
            <Limb a={[1.3, -0.35, -3.05]} b={[0.35, (-(benchH + 0.9)) + 0.65, -3.75]} r={0.5} r1={0.36} mat={skin} />
            <Foot at={[0.3, (-(benchH + 0.9)) + 0.52, -3.8]} skin={skin} yaw={-0.25} />
            {/* left leg folded on the seat: thigh out to the side, shin along the front of the seat, sole resting just below the right knee */}
            <Limb a={[-0.78, -0.5, -0.3]} b={[-2.0, -0.8, -2.3]} r={0.8} r1={0.6} mat={clothM} />
            <mesh geometry={g.tor} scale={[0.7, 0.7, 1.4]} position={[-1.65, -0.72, -1.7]} rotation={[0, -0.55, 0]} material={toon('#F6F2EA')} />
            <Limb a={[-2.0, -0.95, -2.4]} b={[0.45, -1.0, -3.05]} r={0.46} r1={0.34} mat={skin} />
            <Foot at={[0.7, -0.95, -3.15]} skin={skin} yaw={-Math.PI / 2 - 0.15} pitch={0.1} roll={-1.35} anklet={false} />
          </group>
      : bench === 'devi' ? <group position={[0, hipY, 0]}>{/* seated on a bench in a saree: thighs together under the saree, smooth knees at the edge, saree falling in pleats to the floor with a gold border, feet with anklets and alta peeping out */}
            <Ink geo={g.cap} mat={clothM} position={[0, -0.5, -1.45]} rotation={[Math.PI / 2, 0, 0]} scale={[1.5 * b, 1.3, 0.72]} w={0.02} />
            <mesh geometry={useMemo(() => lathe([[0.01, 0.35], [1.0, 0.25], [1.42, -0.2], [1.5, -1.6], [1.8, -(benchH + 0.1)], [0.01, -(benchH + 0.1)]].reverse() as [number, number][], 40), [benchH])} position={[0, -0.5, -2.65]} scale={[1.15, 1, 0.75]} material={clothM} />
            {Array.from({ length: 9 }, (_, k) => <mesh key={'dp' + k} geometry={g.box} scale={[0.13, benchH - 0.6, 0.05]} position={[-0.6 + k * 0.15, -0.55 - (benchH - 0.6) / 2, -3.6 - Math.abs(k - 4) * 0.015]} rotation={[-0.08, 0, (k - 4) * 0.025]} material={toon(k % 2 ? L.dhoti : L.dhotiD)} />)}
            <mesh geometry={g.box} scale={[0.22, benchH - 0.4, 0.06]} position={[0.72, -0.55 - (benchH - 0.4) / 2, -3.62]} rotation={[-0.08, 0, 0.06]} material={toon(L.border ?? GOLD)} />
            <mesh geometry={g.tor} scale={[2.0, 1.27, 2.0]} position={[0, (-(benchH + 0.9)) + 0.3, -2.75]} rotation={[Math.PI / 2, 0, 0]} material={toon(L.border ?? GOLD)} />
            {[-1, 1].map((sd) => <Foot key={sd} at={[sd * 0.48, (-(benchH + 0.9)) + 0.42, -4.05]} skin={skin} yaw={sd * -0.1} alta mirror={sd < 0} />)}
          </group>
      : sit ? <group position={[0, hipY, 0]}>{/* padmasana: crossed legs, knees out, feet resting sole-up on the thighs */}
            <Ink geo={g.sph} mat={toon(L.dhoti)} scale={[2.55 * b, 0.75, 1.75]} position={[0, -0.45, -0.85]} w={0.03} />
            {[-1, 1].map((sd) => <Ink key={'k' + sd} geo={g.sph} mat={toon(L.dhoti)} scale={[0.95, 0.68, 0.95]} position={[sd * 2.15 * b, -0.5, -1.25]} w={0.03} />)}
            {[-1, 1].map((sd) => <Ink key={'sh' + sd} geo={g.cap} mat={toon(L.dhotiD)} scale={[0.55, 1.3, 0.5]} position={[sd * 0.9, -0.3, -1.95]} rotation={[0, 0, Math.PI / 2 + sd * 0.25]} w={0.03} />)}
            {[-1, 1].map((sd) => <group key={'ft' + sd} position={[sd * -0.95, 0.12, -1.75]} rotation={[0.9, sd * 0.4, 0]}><Ink geo={g.sph} mat={skin} scale={[0.36, 0.62, 0.24]} w={0.04} /><mesh geometry={g.tor} scale={[0.36, 0.36, 1.4]} position={[0, 0.55, 0]} rotation={[Math.PI / 2, 0, 0]} material={toon(GOLD_L)} /></group>)}
            <mesh geometry={g.box} scale={[0.14, 0.12, 2.6]} position={[0.5, -0.05, -1.4]} material={toon(GOLD)} />
          </group>
      : kneel < 0.5
        ? <group position={[0, hipY, 0]}><Ink geo={dhoti} mat={clothM} w={0.02} />{L.border && <mesh geometry={g.tor} scale={[1.48 * b, 1.48 * b, 2.2]} position={[0, -4.55 * h, 0]} rotation={[Math.PI / 2, 0, 0]} material={toon(L.border)} />}{L.female && Array.from({ length: 7 }, (_, k) => { const x = (k - 3) * 0.16; return <group key={'pl' + k}><mesh geometry={g.box} scale={[0.13, 4.0 * h, 0.06]} position={[x - 0.25, -2.55 * h, -1.42 * b - 0.04 * (k % 2) - (2.55 / 4.4) * 0.2]} rotation={[-0.045, 0, 0]} material={toon(k % 2 ? L.dhoti : L.dhotiD)} /><mesh geometry={g.box} scale={[0.14, 0.22, 0.07]} position={[x - 0.25, -4.45 * h, -1.53 * b - 0.04 * (k % 2)]} material={toon(L.border ?? GOLD)} /></group>; })}{[-1, 1].map((sd) => <Ink key={sd} geo={g.sph} mat={skin} scale={[0.45, 0.28, 0.8]} position={[sd * 0.6, -4.85 * h + (walk ? Math.max(0, Math.sin(wph) * sd) * 0.35 * walk : 0), -0.35 - (walk ? Math.sin(wph) * sd * 0.9 * walk : 0)]} w={0.04} />)}
            <mesh geometry={g.box} scale={[0.9, 3.6 * h, 0.1]} position={[0, -2.4 * h, -1.42 * b]} material={toon(L.dhotiD)} />
            <mesh geometry={g.box} scale={[0.14, 3.6 * h, 0.12]} position={[0.45, -2.4 * h, -1.44 * b]} material={toon(GOLD)} />
            <mesh geometry={g.tor} scale={[1.42 * b, 1.42 * b, 2.2]} position={[0, -4.55 * h, 0]} rotation={[Math.PI / 2, 0, 0]} material={toon(GOLD)} />
            {[-1, 1].map((sd) => <mesh key={'a' + sd} geometry={g.tor} scale={[0.36, 0.36, 1.6]} position={[sd * 0.6, -4.72 * h, -0.1]} rotation={[Math.PI / 2, 0, 0]} material={toon(GOLD_L)} />)}</group>
        : <group position={[0, hipY, 0]}>{[-1, 1].map((sd) => <group key={sd}><Ink geo={g.cap} mat={toon(L.dhoti)} position={[sd * 0.75, -0.6, -1.4]} rotation={[Math.PI / 2.2, 0, 0]} scale={[0.85, 1.1, 0.85]} w={0.03} />
            <Ink geo={g.cap} mat={toon(L.dhoti)} position={[sd * 0.75, -2.0, -2.4]} scale={[0.75, 0.9, 0.75]} w={0.03} /></group>)}</group>}
      {/* torso */}
      <group position={[0, hipY + breathe * 0.3, 0]} rotation={[(pose.lean ?? 0) * Math.PI / 180, 0, 0]}>
        <mesh geometry={g.tor} scale={[1.3 * b, 1.3 * b, 3]} rotation={[Math.PI / 2, 0, 0]} position={[0, 0.05, 0]} material={toon(L.belt ?? GOLD)} />
        {L.belt ? <mesh geometry={g.box} scale={[0.35, 1.6, 0.08]} position={[0.4, -0.7, -1.38 * b]} rotation={[0, 0, 0.15]} material={toon(L.belt)} /> : <><mesh geometry={g.sph} scale={[0.32, 0.26, 0.14]} position={[0, 0.05, -1.36 * b]} material={toon(GOLD_L)} /><mesh geometry={g.sph} scale={0.14} position={[0, 0.05, -1.46 * b]} material={toon('#1E9A52')} /></>}
        <Ink geo={g.sph} mat={skin} scale={[1.2 * b, 1.1, 0.95 * b]} position={[0, 0.7, 0]} w={0.03} />
        <Ink geo={g.sph} mat={L.chest === 'robe' ? toon(L.robe ?? L.dhoti) : skin} scale={[1.6 * b, 1.75 * h, 1.15 * b]} position={[0, 2.35 * h, 0]} w={0.03} />
        {L.female && <><mesh geometry={g.sph} scale={[1.5 * b, 0.95, 1.12 * b]} position={[0, 3.05 * h, 0]} material={toon(L.blouse ?? '#C8202A')} />
          <mesh geometry={g.tor} scale={[1.38 * b, 1.38 * b, 1.2]} position={[0, 2.2 * h, 0]} rotation={[Math.PI / 2, 0, 0]} material={toon(GOLD)} />
          <mesh geometry={g.cyl} scale={[1.42 * b, 0.55, 1.3 * b]} position={[0, 0.35, 0]} material={toon(GOLD)} />{Array.from({ length: 9 }, (_, i) => { const a = (i - 4) * 0.3; return <mesh key={'kb' + i} geometry={g.sph} scale={0.09} position={[Math.sin(a) * 1.42 * b, 0.35, -Math.cos(a) * 1.32 * b]} material={toon(i % 2 ? '#D3162A' : '#1E9A52')} />; })}</>}
        {L.female && <>
          <mesh geometry={g.tor} scale={[0.62, 0.62, 1.4]} position={[0, 3.98 * h, -0.05]} rotation={[Math.PI / 2 - 0.15, 0, 0]} material={toon(GOLD)} />
          {Array.from({ length: 9 }, (_, i) => { const t = (i / 8) * Math.PI; return <mesh key={'ck' + i} geometry={g.sph} scale={0.07} position={[Math.cos(t) * 0.62, 3.9 * h, -Math.sin(t) * 0.6 - 0.12]} material={toon('#D3162A')} />; })}
          {[[25, 1.7, GOLD, 0.13, 0], [31, 2.6, '#1E8A3A', 0.11, 0.08]].map(([n, dep, c, r, dz], m) => <group key={'hr' + m} position={[0, 3.55 * h, -0.25]}>{Array.from({ length: n as number }, (_, i) => { const t = (i / ((n as number) - 1)) * Math.PI; return <mesh key={i} geometry={g.sph} scale={r as number} position={[Math.cos(t) * 0.95 * b, -Math.sin(t) * (dep as number), -Math.sin(t) * (0.95 + (dz as number)) * b - 0.42]} material={toon(c as string)} />; })}</group>)}
          <mesh geometry={g.sph} scale={[0.2, 0.26, 0.1]} position={[0, 3.55 * h - 1.95, -1.52 * b]} material={toon(GOLD_L)} /><mesh geometry={g.sph} scale={0.11} position={[0, 3.55 * h - 1.95, -1.62 * b]} material={toon('#D3162A')} />
        </>}
        {L.chest === 'armor' && <mesh geometry={g.sph} scale={[1.65 * b, 1.6 * h, 1.2 * b]} position={[0, 2.5 * h, -0.02]} material={toon('#3E3A4A')} />}
        {L.chest === 'kavach' && <><mesh geometry={g.sph} scale={[1.64 * b, 1.55 * h, 1.19 * b]} position={[0, 2.5 * h, -0.02]} material={toon(GOLD)} /><mesh geometry={g.sph} scale={[0.45, 0.45, 0.2]} position={[0, 2.7 * h, -1.15 * b]} material={toon('#D3162A')} /></>}
        {sareeG && <><mesh geometry={sareeG.f} material={toon(L.drape ?? L.dhoti, { side: THREE.DoubleSide })} /><mesh geometry={sareeG.e1} material={toon(L.border ?? GOLD)} /><mesh geometry={sareeG.e2} material={toon(L.border ?? GOLD)} /></>}
        {L.chest === 'drape' && !L.female && <><mesh geometry={drapeF} material={L.print ? toon('#FFFFFF', { map: leopardTex(), side: THREE.DoubleSide, key: 'leoD' }) : toon(L.drape ?? L.dhoti, { side: THREE.DoubleSide })} /><mesh geometry={drapeB} material={L.print ? toon('#FFFFFF', { map: leopardTex(), side: THREE.DoubleSide, key: 'leoD' }) : toon(L.drape ?? L.dhoti, { side: THREE.DoubleSide })} />
          <Ink geo={g.sph} mat={L.print ? toon('#FFFFFF', { map: leopardTex(), key: 'leoD' }) : toon(L.drape ?? L.dhoti)} scale={L.print ? [0.5, 0.6, 0.5] : [0.75, 0.95, 0.75]} position={[-1.55 * b, 3.05 * h, 0]} w={0.03} /></>}
        {L.quiver && <group position={[0.7 * b, 2.6 * h, 1.15 * b]} rotation={[0.15, 0, -0.5]}>
          <mesh geometry={g.cyl} scale={[0.55, 4.4, 0.55]} material={toon('#6A3A1E')} />
          {[-1.9, 1.9].map((y) => <mesh key={y} geometry={g.cyl} scale={[0.6, 0.25, 0.6]} position={[0, y, 0]} material={toon(GOLD)} />)}
          {Array.from({ length: 6 }, (_, k) => <group key={k} position={[Math.cos(k) * 0.25, 2.6 + (k % 2) * 0.25, Math.sin(k) * 0.25]}><mesh geometry={g.cyl} scale={[0.05, 1.2, 0.05]} material={toon('#8A6A3A')} /><mesh geometry={g.box} scale={[0.03, 0.6, 0.28]} position={[0, 0.6, 0]} rotation={[0, k, 0]} material={toon(k % 2 ? '#E8E0D0' : '#C8202A')} /></group>)}
          <mesh geometry={g.box} scale={[0.12, 5.2, 0.06]} position={[0.1, 0, -0.62]} rotation={[0, 0, 0.9]} material={toon('#4A2A14')} />
        </group>}
        {L.janeu && <mesh geometry={janeuG} material={toon('#FBF6EA')} />}
        {(L.malas ?? 0) > 1 && Array.from({ length: (L.malas ?? 2) - 1 }, (_, m) => <group key={'ml' + m} position={[0, 3.25 * h, -0.2]}>{Array.from({ length: 23 + m * 6 }, (_, i, ) => { const t = (i / (22 + m * 6)) * Math.PI, dep = 2.3 + m * 0.75; return <mesh key={i} geometry={g.sph} scale={0.13} position={[Math.cos(t) * (0.95 - m * 0.05) * b, -Math.sin(t) * dep, -Math.sin(t) * (0.85 + m * 0.12) * b - 0.4 - m * 0.05]} material={toon('#4A2412')} />; })}</group>)}
        {L.sash && L.chest !== 'robe' && L.chest !== 'drape' && <mesh geometry={scarf} material={toon(L.sash, { side: THREE.DoubleSide })} />}
        {L.sash && L.chest !== 'drape' && <mesh geometry={g.box} scale={[0.5, 4.2 * h, 0.12]} position={[0, 2.3 * h, -1.05 * b]} rotation={[0, 0, 0.62]} material={toon(L.sash)} />}
        {/* necklace */}
        {L.necklace !== 'none' && <group position={[0, 3.2 * h, -0.25]}>{Array.from({ length: L.necklace === 'garland' ? 25 : 13 }, (_, i) => { const t = (i / (L.necklace === 'garland' ? 24 : 12)) * Math.PI; const c = L.necklace === 'rudraksh' ? '#6E3A1E' : L.necklace === 'vaijayanti' ? ['#E8402A', '#F4EEE2', '#E8A020', '#3AA04A'][i % 4] : L.necklace === 'garland' ? ['#F27AA6', '#FFFFFF', '#E8508A', '#FFE0EA'][i % 4] : GOLD; return <mesh key={i} geometry={g.sph} scale={L.necklace === 'garland' ? 0.24 : 0.17} position={[Math.cos(t) * 1.0 * b, -Math.sin(t) * (L.necklace === 'vaijayanti' ? 2.4 : L.necklace === 'garland' ? 2.7 : 1.0), -Math.sin(t) * 0.75 * b - 0.35]} material={toon(c)} />; })}</group>}
        {L.snake && <SnakeNeck b={b} h={h} f={f} hood={L.heads !== 5} />}
        {L.tiger && <group>{Array.from({ length: 14 }, (_, i) => { const k = i % 7, y = -0.9 - k * 0.47 * h, r = (1.33 + (1.52 - 1.33) * Math.min(1, (-y - 0.6) / (3.8 * h))) * b + 0.03, a = i < 7 ? -2.3 + (k % 3) * 0.45 : -1.25 - (k % 2) * 0.5; return <mesh key={i} geometry={stripeG} position={[0, y - (i < 7 ? 0 : 0.25), 0]} rotation={[Math.PI / 2 + (k % 2 ? 0.14 : -0.12), 0, a]} scale={[r, r, 1]} material={toon('#1E140C')} />; })}</group>}
        {/* neck + head */}
        <mesh geometry={g.cyl} scale={[0.5, 0.9, 0.5]} position={[0, 4.2 * h, 0]} material={L.neckC ? skinMat(L.neckC, '#FFE0C0') : skin} />
        <group position={[0, 5.3 * h + Math.sin(f / 30) * 0.03, 0]} rotation={[(pose.headTilt ?? 0) * Math.PI / 180, (pose.headTurn ?? 0) * Math.PI / 180, 0]}>
          <Face fem={L.female} tilakC={L.tilakC} third={L.thirdEye} beardLong={L.beardLong ?? L.head === 'sage'} blind={L.blind} skin={skin} skinD={L.skinD} expr={expr} talk={talk} blink={blink} tilak={L.tilak} beard={L.beard} mustache={L.mustache} look={look2} fangs={L.fangs} eyeC={L.eyeC} tears={tears} f={f} />
          <Headwear kind={L.head} hair={L.hair} hoops={L.hoops} open={L.hairOpen ?? L.head === 'sage'} />
          {(L.heads ?? 1) >= 3 && (L.heads === 5 ? [[-1, 0], [1, 0], [-1, 1], [1, 1]] : [[-1, 0], [1, 0]]).map(([sd, o], k) => {
            const five = L.heads === 5, fs = five && L.faceSkins ? skinMat(L.faceSkins[k], '#FFE0C0') : skin;
            const pos: V3 = five ? (o ? [sd * 2.35, 0.25, 1.35] : [sd * 1.35, 0.05, 0.55]) : [sd * 1.7, -0.15, 0.55];
            return <group key={'hd' + k} position={pos} rotation={[0, -sd * (five ? (o ? 1.15 : 0.55) : 0.85), 0]} scale={five ? (o ? 0.78 : 0.86) : 0.82}>
              <Face tilakC={L.tilakC} third={L.thirdEye} beardLong={L.beardLong} skin={fs} skinD={L.skinD} expr={expr} talk={0} blink={blink} tilak={L.tilak} beard={L.beard} mustache={L.mustache} eyeC={L.eyeC} f={f} />
              <Headwear kind={L.head} hair={L.hair} hoops={L.hoops} simple />
            </group>; })}
        </group>
        {/* arms */}
        {pose.arms.map((a, i) => <Arm key={i} side={i % 2 === 0 ? -1 : 1} at={armAt(i)} pose={walk && i < 2 ? { ...a, sx: (a.sx ?? 0) + Math.sin(wph) * 22 * walk * (i % 2 ? -1 : 1) } : a} skin={skin} f={f} rudra={L.rudraArms} sleeve={L.female ? L.blouse : undefined} len={(four && i >= 2 ? 0.92 : 1) * h} />)}
      </group>
    </group>
  );
};

/* ---------- looks (researched) ---------- */
// Kartikeya: ever-youthful, red/golden complexion, red garment, gold crown, vel (spear) — single head (most common form)
export const KARTIKEYA: Look = { skin: '#E2A26A', skinD: '#C47E4A', head: 'mukut', hair: '#1A1210', tilak: 'red', dhoti: '#C81E2A', dhotiD: '#9A1420', sash: '#F2A41E', chest: 'kavach', necklace: 'gold', build: 1.0 };
// Tarakasura: towering asura king, dark skin, horned dark crown, armour; a Shiva devotee (tripundra + rudraksh)
export const TARAKA: Look = { skin: '#4E4A6A', skinD: '#3A3654', head: 'asura', hair: '#140E14', tilak: 'tripundra', mustache: '#140E14', fangs: true, eyeC: '#B01E14', dhoti: '#5A1A2A', dhotiD: '#3A0E1A', chest: 'armor', necklace: 'rudraksh', build: 1.25, height: 1.12 };
// Vishnu: blue, four arms (shankh, chakra, gada, padma), yellow pitambar, kirit mukut, vaishnav tilak, vaijayanti mala
export const VISHNU: Look = { skin: '#4A72C8', skinD: '#3558A8', head: 'kirit', hair: '#141428', tilak: 'vaishnav', dhoti: '#F2B82A', dhotiD: '#C88A14', sash: '#F2B82A', necklace: 'vaijayanti', halo: '#FFE7A0', build: 1.05 };
// Vishwakarma: aged, white hair + long white beard, four arms with tools
export const VISHWAKARMA: Look = { skin: '#D9A27A', skinD: '#BE845A', head: 'sage', hair: '#F2EEE6', tilak: 'red', beard: '#F2EEE6', mustache: '#F2EEE6', dhoti: '#E8822A', dhotiD: '#B8601A', chest: 'robe', robe: '#F0A040', necklace: 'rudraksh', build: 1.05 };
export const DEVA = (c: string): Look => ({ skin: '#E8B88A', skinD: '#C8966A', head: 'deva', hair: '#1A1210', tilak: 'red', dhoti: c, dhotiD: '#8A6A3A', sash: '#F4EEE2', necklace: 'gold' });
export const POSE_STAND: Pose = { arms: [{ sz: 8, el: 12 }, { sz: 8, el: 12 }] };

/* ---------- Vidura reel (researched): Yama = rain-cloud dark complexion, red + gold garments, crown, danda + pasha, buffalo; sages; Kuru court ---------- */
export const YAMA: Look = { skin: '#3E4E6E', skinD: '#2C3854', head: 'yama', hair: '#0E0A12', tilak: 'red', mustache: '#0E0A12', eyeC: '#6A1A14', dhoti: '#A8141E', dhotiD: '#78101A', sash: '#E9A92E', chest: 'kavach', necklace: 'gold', halo: '#FF7A3A', build: 1.15, height: 1.05 };
export const MANDAVYA: Look = { skin: '#C8936A', skinD: '#A87650', head: 'sage', hair: '#CFCAC0', tilak: 'tripundra', beard: '#D9D4CA', mustache: '#D9D4CA', dhoti: '#E8822A', dhotiD: '#C8641A', chest: 'drape', drape: '#EE8A2A', necklace: 'rudraksh', malas: 2, build: 0.9 };
export const VIDURA: Look = { skin: '#D2A07A', skinD: '#B08060', head: 'band', hair: '#8A8680', tilak: 'vaishnav', beard: '#8A8680', mustache: '#8A8680', dhoti: '#F2EEE4', dhotiD: '#D8CFBE', sash: '#E9D9B0', chest: 'robe', robe: '#F4F0E6', necklace: 'rudraksh', build: 0.98 };
export const YUDHISHTHIRA: Look = { skin: '#D8A47C', skinD: '#B8845C', head: 'mukut', hair: '#1A1210', tilak: 'vaishnav', mustache: '#1A1210', dhoti: '#F2E2B0', dhotiD: '#C8A860', sash: '#2A6AB8', necklace: 'gold', build: 1.02 };
export const DHRITARASHTRA: Look = { skin: '#D6A27C', skinD: '#B6825C', head: 'mukut', hair: '#E8E4DC', tilak: 'red', beard: '#E8E4DC', mustache: '#E8E4DC', blind: true, dhoti: '#7A2A8A', dhotiD: '#5A1A6A', sash: '#E9A92E', necklace: 'gold', build: 1.15 };
export const KING: Look = { skin: '#D6A07A', skinD: '#B6805A', head: 'mukut', hair: '#1A1210', tilak: 'red', mustache: '#1A1210', dhoti: '#C81E2A', dhotiD: '#9A1420', sash: '#E9A92E', necklace: 'gold', build: 1.1 };
export const SOLDIER: Look = { skin: '#B67A50', skinD: '#965E3A', head: 'helmet', hair: '#1A1210', tilak: 'none', mustache: '#1A1210', dhoti: '#6A4A2A', dhotiD: '#4A321C', chest: 'armor', necklace: 'none', build: 1.08 };
export const THIEF: Look = { skin: '#A8704A', skinD: '#88543A', head: 'scarf', hair: '#2A2A30', tilak: 'none', mustache: '#1A1210', dhoti: '#3A3A44', dhotiD: '#2A2A32', necklace: 'none', build: 0.95 };

/** gasp: one hand pressed to the chest. Use as one arm of pose.arms with expr="shock" */
export const GASP: ArmPose = { sx: 58, sz: -22, el: 72 };
export const BRAHMA_OLD: Look = { skin: '#E0A878', skinD: '#C08858', head: 'mukut', hair: '#F2EEE6', tilak: 'red', beard: '#F2EEE6', mustache: '#F2EEE6', dhoti: '#F4F0E6', dhotiD: '#D8CFBE', sash: '#E9A92E', necklace: 'gold', halo: '#FFD060', haloStyle: 'sun', beardLong: true, build: 1.05 };

/* ---------- rishis + Brahma from the user's reference images (Dec 2026) ---------- */
export const BRAHMA: Look = { skin: '#E0A878', skinD: '#C08858', head: 'mukut', hair: '#F2EEE6', tilak: 'vaishnav', beard: '#F2EEE6', mustache: '#F2EEE6', beardLong: true, heads: 4, dhoti: '#F0A020', dhotiD: '#C8781A', chest: 'drape', drape: '#C8202A', necklace: 'garland', halo: '#FFD060', haloStyle: 'sun', build: 1.08 };
/** both hands resting on the knees in gyan mudra (use with pose.sit) */
export const GYAN: ArmPose[] = [{ sx: 14, sz: 16, el: 56, mudra: 'gyan' }, { sx: 14, sz: 16, el: 56, mudra: 'gyan' }];
/** old rishi: long white open hair + top knot with rudraksh band, long white beard, saffron cloth draped over the left shoulder, two rudraksh malas */
export const RISHI: Look = { skin: '#C8936A', skinD: '#A87650', head: 'sage', hair: '#CFCAC0', tilak: 'tripundra', beard: '#D9D4CA', mustache: '#D9D4CA', dhoti: '#E8822A', dhotiD: '#C8641A', chest: 'drape', drape: '#EE8A2A', necklace: 'rudraksh', malas: 2, build: 0.92 };
/** middle-aged rishi: dark brown hair + bun, dark beard, tripundra, saffron dhoti + yellow uttariya, rudraksh */
export const RISHI_YUVA: Look = { skin: '#C98A5C', skinD: '#A96E44', head: 'sage', hair: '#3A2418', tilak: 'tripundra', beard: '#3A2418', mustache: '#3A2418', beardLong: true, dhoti: '#E8822A', dhotiD: '#C8641A', chest: 'drape', drape: '#F2B630', necklace: 'rudraksh', malas: 2, build: 1.0 };
/** Brahma: four heads (three faces visible), golden crowns, white beards, four arms (lotus, Vedas, mala, kamandal), flower garland, red-orange garments; usually seated on a pink lotus with his hamsa */
export const BRAHMA4: Look = { skin: '#E0A878', skinD: '#C08858', head: 'mukut', hair: '#F2EEE6', tilak: 'vaishnav', beard: '#F2EEE6', mustache: '#F2EEE6', beardLong: true, heads: 4, dhoti: '#F0A020', dhotiD: '#C8781A', chest: 'drape', drape: '#C8202A', necklace: 'garland', halo: '#FFD060', haloStyle: 'sun', build: 1.08 };
export const BRAHMA_ARMS: ArmPose[] = [{ sx: 14, sz: 18, el: 56, item: 'mala' }, { sx: 14, sz: 18, el: 56, item: 'kamandal' }, { sz: 62, sy: 90, el: -95, item: 'padma' }, { sz: 62, sy: 90, el: -95, item: 'book' }];

/* ---------- Ekalavya reel (researched Dec 2026) ---------- */
/** Ekalavya: young Nishada prince-archer, dark complexion, matted locks with a red cloth band + feather, forest/bark garments, bow + quiver */
export const EKALAVYA: Look = { skin: '#7A4A2C', skinD: '#5E3820', head: 'locks', hair: '#1A120E', tilak: 'red', dhoti: '#8A5A2E', dhotiD: '#6A4220', chest: 'drape', drape: '#A87A44', necklace: 'rudraksh', quiver: true, build: 1.0 };
/** Dronacharya: austere old brahmin-warrior teacher in white, white top-knot + long white beard, janeu, bow + quiver */
export const DRONA: Look = { skin: '#D2A07A', skinD: '#B08060', head: 'sage', hair: '#E8E4DC', tilak: 'vaishnav', beard: '#E8E4DC', mustache: '#E8E4DC', beardLong: true, dhoti: '#F4F0E6', dhotiD: '#D8CFBE', chest: 'drape', drape: '#F8F4EA', janeu: true, quiver: true, necklace: 'rudraksh', build: 1.0, height: 1.02 };
/** Arjuna: young prince archer, kirit crown (Kiriti), golden armour, Gandiva bow + quiver */
export const ARJUNA: Look = { skin: '#C8906A', skinD: '#A8704A', head: 'kirit', hair: '#1A1210', tilak: 'vaishnav', mustache: '#1A1210', dhoti: '#F2E6C0', dhotiD: '#C8B080', chest: 'kavach', sash: '#2A6AB8', necklace: 'gold', quiver: true, build: 1.05 };
/** Shri Krishna: dark-blue skin, gold crown with peacock feather, yellow pitambar, vaijayanti mala, flute */
export const KRISHNA: Look = { skin: '#3E5AA8', skinD: '#2E4488', head: 'feather', hair: '#0E0A14', tilak: 'vaishnav', dhoti: '#F2C020', dhotiD: '#C8961A', sash: '#F2C020', necklace: 'vaijayanti', build: 1.0 };
/** Drona's clay idol made by Ekalavya (everything in clay colours) */
export const DRONA_CLAY: Look = { ...DRONA, skin: '#B8743E', skinD: '#9A5E30', hair: '#A8683A', beard: '#A8683A', mustache: '#A8683A', dhoti: '#B07040', dhotiD: '#8E5A32', drape: '#B87A44', tilak: 'none', necklace: 'none', quiver: false, janeu: false };
/** Ekalavya's murti in the Khandsa temple (stone/bronze) */
export const EKALAVYA_MURTI: Look = { ...EKALAVYA, skin: '#5A4A3E', skinD: '#463A30', hair: '#3A3028', dhoti: '#E8822A', dhotiD: '#C8641A', drape: '#E8822A' };

/** Lord Shiva: light ash-blue skin, Neelkanth throat, jata with crescent moon + Ganga, third eye + tripundra, Vasuki, rudraksh, tiger-skin dhoti, trishul + damru */
export const SHIVA: Look = { skin: '#7FA4D8', skinD: '#5E84BC', neckC: '#3E5AA8', head: 'jata', hair: '#4A2C1A', tilak: 'tripundra', thirdEye: true, snake: true, rudraArms: true, print: 'leopard', belt: '#C8202A', hoops: true, chest: 'drape', dhoti: '#D99A3A', dhotiD: '#B87420', necklace: 'rudraksh', malas: 4, build: 1.05 };

/** Sadashiva (Panchamukha, the supreme form): five faces of different complexions, ten arms, same Shiva attire */
export const SADASHIVA: Look = { ...SHIVA, skin: '#F4F0E8', skinD: '#D6CEC2', neckC: '#8FA8D0', tilakC: '#8E949E', heads: 5, faceSkins: ['#F2EEE8', '#F6ECE6', '#F4EEDF', '#EEF0F4'], snake: true, build: 1.1, height: 1.04 }; // karpur-gauram: camphor-white

/** Mata Parvati (Gauri, with Shiva on Kailash): fair, two arms, red saree with gold border + pallu, red blouse, gold crown, sindoor, bindi, maang-tikka, nath, jhumkas, gold necklace and bangles */
export const PARVATI: Look = { skin: '#F2C6A2', skinD: '#D8A282', head: 'devi', hair: '#140C0A', tilak: 'none', female: true, dhoti: '#E2401E', dhotiD: '#C02A14', blouse: '#1E9A3A', border: '#E8B02A', chest: 'drape', drape: '#D8281E', necklace: 'none', malas: 0, build: 0.86, height: 0.96 };
```

<!-- FILE: src/toon/vidura.tsx -->
```tsx
// Vidura / Mandavya reel sets (real 3D toon): forest ashram, execution ground with wooden stakes (shool),
// Yamlok court (dark, fire, Yama's throne + black water buffalo), Hastinapur palace hall, maid's hut with cradle, deep forest.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { toon, Ink, brickTex, tileTex, Flame, V3, fbm, hash, glowTex, worldBox } from './kit3d';
import { Clouds, SunGlow, SkyTime } from './sky';
import { Birds3D } from './fx';

const GOLD = '#E9A92E', GOLD_L = '#F7CB55';

/* ---------- ground: flat play area, hills beyond, vertex colours ---------- */
const useGround = (cols: string[], flat = 70, hill = 26, size = 1400) => useMemo(() => {
  const g = new THREE.PlaneGeometry(size, size, 140, 140); g.rotateX(-Math.PI / 2);
  const p = g.attributes.position as THREE.BufferAttribute, col: number[] = [], C = cols.map((c) => new THREE.Color(c));
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), z = p.getZ(i), r = Math.hypot(x, z);
    p.setY(i, r < flat ? 0 : (fbm(x / 60, z / 60) - 0.35) * hill * Math.min(1, (r - flat) / 160) + Math.max(0, r - 320) * 0.3);
    const n = fbm(x / 9, z / 9), k = n > 0.62 ? C[2] : n > 0.45 ? C[0] : C[1]; col.push(k.r, k.g, k.b);
  }
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.computeVertexNormals(); return g;
}, [cols.join(), flat, hill, size]); // eslint-disable-line

const DayLights: React.FC<{ time?: SkyTime }> = ({ time = 'morning' }) => {
  const warm = time === 'sunset' || time === 'dusk';
  return (<>
    <hemisphereLight args={[warm ? '#FFC8A0' : '#CFE4FF', warm ? '#4A3030' : '#4A5A3A', 1.05]} />
    <directionalLight position={warm ? [220, 70, 300] : [120, 200, 160]} intensity={warm ? 2.1 : 2.3} color={warm ? '#FFA070' : '#FFF2DA'} castShadow
      shadow-mapSize-width={2048} shadow-mapSize-height={2048} shadow-camera-left={-60} shadow-camera-right={60} shadow-camera-top={60} shadow-camera-bottom={-60} shadow-camera-near={10} shadow-camera-far={900} />
    <directionalLight position={[-150, 100, -200]} intensity={0.5} color={warm ? '#8A7AC8' : '#A8C8FF'} />
    <ambientLight intensity={0.28} />
  </>);
};

/* ---------- tree: trunk + clustered foliage ---------- */
export const Tree: React.FC<{ at: V3; s?: number; seed?: number; kind?: 'round' | 'banyan' | 'pine'; dark?: boolean }> = ({ at, s = 1, seed = 1, kind = 'round', dark }) => {
  const greens = dark ? ['#2E5A2E', '#244A26', '#3A6A34'] : ['#4E8A3A', '#3E7430', '#62A044'];
  const sph = useMemo(() => new THREE.IcosahedronGeometry(1, 2), []);
  const h = 9 + hash(seed, 1) * 5;
  return (
    <group position={at} scale={s} rotation={[0, hash(seed, 2) * 6, 0]}>
      <Ink geo={useMemo(() => new THREE.CylinderGeometry(0.55, 1.0, h, 10), [h])} mat={toon('#6A4A2E')} position={[0, h / 2, 0]} w={0.04} />
      {kind === 'banyan' && Array.from({ length: 6 }, (_, i) => <mesh key={i} position={[Math.cos(i) * 3.5, h * 0.45, Math.sin(i) * 3.5]} material={toon('#7A5A3A')}><cylinderGeometry args={[0.12, 0.12, h * 0.9, 5]} /></mesh>)}
      {kind === 'pine'
        ? [0, 1, 2, 3].map((k) => <Ink key={k} geo={useMemo(() => new THREE.ConeGeometry(1, 1, 10), [])} mat={toon(greens[k % 3], { flat: true })} position={[0, h * 0.5 + k * 2.6, 0]} scale={[4.6 - k * 0.9, 4.2, 4.6 - k * 0.9]} w={0.03} />)
        : Array.from({ length: kind === 'banyan' ? 9 : 6 }, (_, i) => {
            const a = hash(seed, i, 3) * 6.28, r = (kind === 'banyan' ? 4.5 : 2.6) * hash(seed, i, 4);
            const sz = (kind === 'banyan' ? 3.6 : 2.8) + hash(seed, i, 5) * 1.8;
            return <Ink key={i} geo={sph} mat={toon(greens[i % 3], { flat: true })} position={[Math.cos(a) * r, h + (hash(seed, i, 6) - 0.3) * 3, Math.sin(a) * r]} scale={[sz * 1.15, sz * 0.85, sz * 1.15]} w={0.025} />;
          })}
    </group>
  );
};

/* ---------- kutiya (hut) ---------- */
export const Hut: React.FC<{ at: V3; s?: number; rotY?: number }> = ({ at, s = 1, rotY = 0 }) => (
  <group position={at} scale={s} rotation={[0, rotY, 0]}>
    <Ink geo={useMemo(() => new THREE.CylinderGeometry(5, 5.3, 6, 24, 1), [])} mat={toon('#B8865A')} position={[0, 3, 0]} w={0.02} />
    <Ink geo={useMemo(() => new THREE.ConeGeometry(7.4, 6.5, 24, 3), [])} mat={toon('#C8A060', { flat: true })} position={[0, 9.1, 0]} w={0.03} />
    {Array.from({ length: 24 }, (_, i) => { const a = (i / 24) * Math.PI * 2; return <mesh key={i} position={[Math.cos(a) * 7.2, 5.9, Math.sin(a) * 7.2]} rotation={[0, -a, 0]} material={toon('#A8844A')}><boxGeometry args={[0.15, 0.8, 1.9]} /></mesh>; })}
    <mesh position={[0, 2.4, -5.15]} material={toon('#2A1A12')}><boxGeometry args={[2.4, 4.4, 0.4]} /></mesh>
    <mesh position={[0, 0.1, -6.5]} rotation={[-Math.PI / 2, 0, 0]} material={toon('#9A7A50')}><circleGeometry args={[2.2, 20]} /></mesh>
  </group>
);

/* ---------- wooden stake (shool) ---------- */
export const Stake: React.FC<{ at: V3; h?: number; tilt?: number }> = ({ at, h = 14, tilt = 0 }) => (
  <group position={at} rotation={[0, 0, tilt]}>
    <Ink geo={useMemo(() => new THREE.CylinderGeometry(0.35, 0.55, h, 8), [h])} mat={toon('#5A3C22')} position={[0, h / 2, 0]} w={0.05} />
    <Ink geo={useMemo(() => new THREE.ConeGeometry(0.35, 1.8, 8), [])} mat={toon('#4A3018')} position={[0, h + 0.9, 0]} w={0.05} />
    <mesh position={[0, 0.4, 0]} material={toon('#5A4A3A', { flat: true })}><dodecahedronGeometry args={[1.4, 0]} /></mesh>
  </group>
);

/* ---------- treasure: chest + spilled coins ---------- */
export const Treasure: React.FC<{ at: V3; open?: number }> = ({ at, open = 0.6 }) => (
  <group position={at}>
    <Ink geo={useMemo(() => new THREE.BoxGeometry(3.4, 2, 2.2), [])} mat={toon('#6A3A1E')} position={[0, 1, 0]} w={0.04} />
    <group position={[0, 2, 1.1]} rotation={[-open * 1.4, 0, 0]}><Ink geo={useMemo(() => new THREE.BoxGeometry(3.4, 0.5, 2.2), [])} mat={toon('#7A4424')} position={[0, 0.25, -1.1]} w={0.04} /></group>
    {[0, 1].map((i) => <mesh key={i} position={[0, 1, 0]} material={toon(GOLD)}><boxGeometry args={[3.5, 0.2, 2.3 - i * 0.01]} /></mesh>)}
    <mesh position={[0, 1.95, 0]} material={toon(GOLD_L, { emissive: '#7A4A00', ei: 0.4 })}><sphereGeometry args={[1.3, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2]} /></mesh>
    {Array.from({ length: 14 }, (_, i) => <mesh key={i} position={[(hash(i, 1) - 0.5) * 6, 0.08, -1.5 - hash(i, 2) * 2.5]} rotation={[-Math.PI / 2, 0, 0]} material={toon(GOLD_L)}><cylinderGeometry args={[0.3, 0.3, 0.1, 12]} /></mesh>)}
    <sprite position={[0, 2.6, 0]} scale={[6, 6, 1]}><spriteMaterial map={glowTex()} color="#FFD060" transparent opacity={0.35} depthWrite={false} /></sprite>
  </group>
);

/* ---------- forest ashram (morning) ---------- */
export const Ashram: React.FC<{ f: number; time?: SkyTime; chest?: boolean; bare?: boolean }> = ({ f, time = 'morning', chest, bare }) => {
  const ground = useGround(['#6E9A44', '#5A8638', '#8AAE56']);
  const trees: [number, number, number, 'round' | 'banyan' | 'pine'][] = [[-28, 18, 1.2, 'round'], [30, 22, 1.1, 'round'], [-45, 55, 1.4, 'pine'], [48, 60, 1.3, 'round'], [-14, 70, 1.5, 'round'], [20, 85, 1.6, 'pine'], [-70, 30, 1.6, 'round'], [75, 35, 1.5, 'pine'], [-60, 100, 2, 'round'], [70, 110, 2, 'round'], [0, 120, 2.2, 'pine'], [-35, -30, 1.3, 'round'], [38, -34, 1.2, 'round']];
  return (
    <group>
      <DayLights time={time} />
      <Clouds f={f} time={time} radius={620} height={150} />
      <Birds3D f={f} centre={[0, 0, 25]} n={14} r={26} h={13} />
      <mesh geometry={ground} material={toon('#ffffff', { vc: true, flat: true })} receiveShadow />
      <mesh position={[0, 0.05, 6]} rotation={[-Math.PI / 2, 0, 0]} material={toon('#B89A6A')} receiveShadow><circleGeometry args={[18, 40]} /></mesh>
      {!bare && <><Hut at={[16, 0, 26]} rotY={-0.5} />
      <Tree at={[-9, 0, 9]} s={1.25} seed={7} kind="banyan" /></>}
      {trees.filter(([x, z]) => !bare || Math.abs(x) > 40 || z < 0).map(([x, z, s, k], i) => <Tree key={i} at={[x, 0, z]} s={s} seed={i + 2} kind={k} />)}
      {/* deer-skin seat + small yagya kund with fire */}
      <mesh position={[0, 0.12, 0]} rotation={[-Math.PI / 2, 0, 0.3]} material={toon('#C89A6A')}><circleGeometry args={[3.2, 7]} /></mesh>
      <group position={[-6, 0, -6]}><mesh position={[0, 0.5, 0]} material={toon('#9A6A44')}><boxGeometry args={[3, 1, 3]} /></mesh><Flame at={[0, 1.1, 0]} f={f} s={0.7} /></group>
      {/* kamandal */}
      <mesh position={[3.4, 0.9, -1.5]} material={toon('#8A4A20')}><sphereGeometry args={[0.8, 16, 12]} /></mesh>
      {chest && <Treasure at={[8, 0, 14]} />}
      {/* butterflies / leaves drifting */}
      {Array.from({ length: 10 }, (_, i) => <mesh key={i} position={[Math.sin(f / 50 + i) * 20, 6 + Math.sin(f / 30 + i * 2) * 3, 10 + Math.cos(f / 60 + i) * 15]} material={toon(i % 2 ? '#F2C040' : '#FFFFFF')}><boxGeometry args={[0.4, 0.05, 0.3]} /></mesh>)}
    </group>
  );
};

/* ---------- execution ground: dry field at dusk, row of stakes ---------- */
export const StakeGround: React.FC<{ f: number; centre?: boolean }> = ({ f, centre = true }) => {
  const ground = useGround(['#9A7A52', '#866846', '#AE8E62'], 70, 34);
  return (
    <group>
      <DayLights time="sunset" />
      <Clouds f={f} time="sunset" radius={650} height={140} />
      <SunGlow at={[200, 60, 1250]} time="sunset" size={75} />
      <mesh geometry={ground} material={toon('#ffffff', { vc: true, flat: true })} receiveShadow />
      {[-24, -16, 16, 24].map((x, i) => <Stake key={i} at={[x, 0, 12 + (i % 2) * 6]} h={13} tilt={(hash(i, 3) - 0.5) * 0.08} />)}
      {centre && <Stake at={[0, 0, 0]} h={15} />}
      {[[-40, 40], [44, 50], [-70, 90], [80, 100]].map(([x, z], i) => <Tree key={i} at={[x, 0, z]} s={1.3} seed={i + 30} dark />)}
      {Array.from({ length: 22 }, (_, i) => <mesh key={i} position={[(hash(i, 1) - 0.5) * 140, 0.5, 10 + hash(i, 2) * 120]} material={toon('#6A5A4A', { flat: true })}><dodecahedronGeometry args={[0.8 + hash(i, 4) * 1.8, 0]} /></mesh>)}
      {/* crows */}
      {Array.from({ length: 5 }, (_, i) => { const a = f / 60 + i * 1.25; return <mesh key={i} position={[Math.cos(a) * 22, 30 + i * 2, 20 + Math.sin(a) * 22]} rotation={[0, -a, Math.sin(f / 4 + i) * 0.5]} material={toon('#1A1416')}><boxGeometry args={[2.2, 0.1, 0.6]} /></mesh>; })}
    </group>
  );
};

/* ---------- water buffalo (Yama's vahan) ---------- */
export const Buffalo: React.FC<{ at: V3; s?: number; rotY?: number; f: number }> = ({ at, s = 1, rotY = 0, f }) => {
  const sph = useMemo(() => new THREE.SphereGeometry(1, 32, 22), []);
  const leg = useMemo(() => new THREE.CapsuleGeometry(0.7, 3.2, 6, 14), []);
  const horn = useMemo(() => new THREE.TorusGeometry(2.2, 0.38, 10, 24, Math.PI * 1.05), []);
  const m = toon('#24222A'), mL = toon('#34323C'), breathe = Math.sin(f / 20) * 0.05;
  return (
    <group position={at} rotation={[0, rotY, 0]} scale={s}>
      <Ink geo={sph} mat={m} scale={[4.2, 3.4 + breathe, 7]} position={[0, 6.2, 0]} w={0.025} />
      <Ink geo={sph} mat={mL} scale={[3.4, 3.2, 3]} position={[0, 7, -5]} w={0.03} />
      <group position={[0, 7.2, -8.2]} rotation={[0.5 + Math.sin(f / 35) * 0.05, 0, 0]}>
        <Ink geo={sph} mat={m} scale={[2, 2.2, 2.6]} position={[0, 0, -1]} w={0.04} />
        <Ink geo={sph} mat={mL} scale={[1.5, 1.3, 1.3]} position={[0, -1.2, -3]} w={0.05} />
        {[-1, 1].map((sg) => <mesh key={sg} position={[sg * 0.6, -1.3, -4.2]} material={toon('#0E0C10')}><sphereGeometry args={[0.22, 10, 8]} /></mesh>)}
        {[-1, 1].map((sg) => <mesh key={'e' + sg} position={[sg * 1.1, 0.5, -2.7]} material={toon('#E84A2A', { emissive: '#A01A0A', ei: 0.8 })}><sphereGeometry args={[0.22, 10, 8]} /></mesh>)}
        {[-1, 1].map((sg) => <Ink key={'h' + sg} geo={horn} mat={toon('#C8B8A0')} position={[sg * 2.4, 1.2, 0]} rotation={[Math.PI / 2 - 0.3, 0, sg > 0 ? Math.PI * 0.95 : 0.05]} w={0.05} />)}
        <mesh position={[0, 1.6, -1.6]} material={toon(GOLD)}><torusGeometry args={[1.3, 0.12, 8, 24]} /></mesh>
        <mesh position={[0, 2.0, -2.4]} material={toon('#D3162A')}><sphereGeometry args={[0.35, 12, 10]} /></mesh>
      </group>
      {[[-2.4, -4.5], [2.4, -4.5], [-2.4, 4.5], [2.4, 4.5]].map(([x, z], i) => <Ink key={i} geo={leg} mat={mL} position={[x, 2.4, z]} w={0.04} />)}
      <mesh position={[0, 9.4, 0]} rotation={[0, 0, 0]} material={toon('#A8141E')} castShadow><boxGeometry args={[8.6, 0.4, 7.5]} /></mesh>
      {[-1, 1].map((sg) => <mesh key={sg} position={[sg * 4.35, 7.4, 0]} material={toon('#A8141E')}><boxGeometry args={[0.2, 4, 7.5]} /></mesh>)}
      {Array.from({ length: 10 }, (_, i) => { const a = (i / 9) * Math.PI; return <mesh key={i} position={[Math.cos(a) * 3, 5.2 - Math.sin(a) * 1.8, -6.6]} material={toon(GOLD_L)}><sphereGeometry args={[0.35, 10, 8]} /></mesh>; })}
      <mesh position={[0, 6.5, 7.2]} rotation={[0.6 + Math.sin(f / 15) * 0.2, 0, 0]} material={m}><cylinderGeometry args={[0.18, 0.1, 5, 6]} /></mesh>
    </group>
  );
};

/* ---------- throne on steps (front = -z toward camera). Seat top = h + 4; sit a kneel-pose character at [0, h + 3.2, 0] ---------- */
export const Throne: React.FC<{ h?: number; seat?: string; canopy?: boolean; step?: [string, string] }> = ({ h = 3.6, seat = '#8A1018', canopy, step = ['#4A3440', '#3A2A30'] }) => (
  <group>
    {Array.from({ length: Math.round(h / 1.2) }, (_, k) => <mesh key={k} position={[0, 0.6 + k * 1.2, -1 - (Math.round(h / 1.2) - 1 - k) * 2]} material={toon(step[k % 2])} receiveShadow castShadow><boxGeometry args={[20 - k * 3, 1.2, 10 + (Math.round(h / 1.2) - 1 - k) * 4]} /></mesh>)}
    <group position={[0, h, 0]}>
      <mesh position={[0, 2, 0]} material={toon(GOLD)} castShadow><boxGeometry args={[9, 4, 5]} /></mesh>
      <mesh position={[0, 4.15, -0.2]} material={toon(seat)}><boxGeometry args={[8.4, 0.5, 4.4]} /></mesh>
      <mesh position={[0, 9, 2.9]} material={toon('#B07A1A')} castShadow><boxGeometry args={[9.5, 14, 1.2]} /></mesh>
      <mesh position={[0, 9, 2.2]} material={toon(seat)}><boxGeometry args={[7.6, 10, 0.3]} /></mesh>
      <mesh position={[0, 16, 2.9]} material={toon(GOLD_L)}><sphereGeometry args={[4.8, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2]} /></mesh>
      {[-1, 1].map((sd) => <group key={sd} position={[sd * 4.9, 4.6, -0.5]}><mesh material={toon(GOLD)}><boxGeometry args={[0.9, 1.6, 4.6]} /></mesh><mesh position={[0, 1.1, -2.2]} material={toon(GOLD_L)}><sphereGeometry args={[0.7, 12, 10]} /></mesh></group>)}
      {canopy && <mesh position={[0, 22, 0]} material={toon('#F4F0E6')}><cylinderGeometry args={[6, 9, 1, 24, 1, true]} /></mesh>}
    </group>
  </group>
);

/* ---------- Yamlok court: dark stone, fire bowls, lava river glow, throne on steps ---------- */
export const Yamlok: React.FC<{ f: number; throne?: boolean }> = ({ f, throne = true }) => {
  const stone = useMemo(() => brickTex('yam', { rows: 6, cols: 3, base: ['#3A2A30', '#2E2228', '#44323A', '#352830'], mortar: '#1A1014' }), []);
  const floor = useMemo(() => tileTex('yamfloor', ['#2A1E24', '#241A20', '#30222A', '#281C22'], '#120A0E', 4), []);
  return (
    <group>
      <hemisphereLight args={['#FF7A5A', '#3A1A20', 0.95]} />
      <pointLight position={[0, 30, 30]} intensity={260} distance={220} decay={1.4} color="#FF7A3A" castShadow />
      <pointLight position={[0, 14, -5]} intensity={140} distance={120} decay={1.5} color="#FFB070" />
      <ambientLight intensity={0.25} color="#C86A8A" />
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow material={toon('#ffffff', { map: floor })}><planeGeometry args={[240, 240]} /></mesh>
      {/* lava river channels */}
      {[-1, 1].map((sd) => <mesh key={sd} position={[sd * 34, 0.06, 40]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[7, 200]} /><meshBasicMaterial color="#FF6A1A" /></mesh>)}
      {[-1, 1].map((sd) => Array.from({ length: 6 }, (_, i) => <sprite key={sd + '' + i} position={[sd * 34, 2, -10 + i * 22]} scale={[22, 10, 1]}><spriteMaterial map={glowTex()} color="#FF5A1A" transparent opacity={0.5 + 0.15 * Math.sin(f / 6 + i)} depthWrite={false} /></sprite>))}
      {/* pillars with fire bowls */}
      {[-1, 1].map((sd) => [0, 1, 2, 3].map((k) => (
        <group key={sd + '' + k} position={[sd * 24, 0, -40 + k * 22]}>
          <mesh position={[0, 16, 0]} material={toon('#ffffff', { map: stone })} castShadow geometry={useMemo(() => worldBox(4.5, 32, 4.5, 6), [])} />
          <mesh position={[0, 32.6, 0]} material={toon('#7A5A2A')}><boxGeometry args={[6, 1.2, 6]} /></mesh>
          <mesh position={[0, 34, 0]} material={toon('#5A3A1A')}><cylinderGeometry args={[2.2, 1.2, 1.6, 12]} /></mesh>
          <Flame at={[0, 34.8, 0]} f={f} s={1.6} seed={k + sd * 7} />
        </group>
      )))}
      {/* back wall + arch */}
      <mesh position={[0, 26, 30]} material={toon('#ffffff', { map: stone })} geometry={useMemo(() => worldBox(110, 52, 3, 6), [])} />
      <mesh position={[0, 30, 28.2]} material={toon('#C8901E', { emissive: '#5A3000', ei: 0.3 })}><torusGeometry args={[16, 0.8, 10, 40, Math.PI]} /></mesh>
      {throne && <group position={[0, 0, 16]}><Throne h={3.6} seat="#8A1018" /></group>}
      {/* floating embers */}
      {Array.from({ length: 40 }, (_, i) => { const t = (f * 0.004 + hash(i, 1)) % 1; return <mesh key={i} position={[(hash(i, 2) - 0.5) * 80, t * 40, -30 + hash(i, 3) * 60]}><sphereGeometry args={[0.18 * (1 - t), 6, 6]} /><meshBasicMaterial color="#FFB060" /></mesh>; })}
    </group>
  );
};

/* ---------- Hastinapur palace hall ---------- */
export const PalaceHall: React.FC<{ f: number }> = ({ f }) => {
  const floor = useMemo(() => tileTex('marble', ['#EDE6DA', '#E2DACC', '#F2ECE2', '#E6DED0'], '#B8A88E', 3), []);
  const stone = useMemo(() => brickTex('pal', { rows: 4, cols: 2, base: ['#E8D8B8', '#DCCAA6', '#F0E2C4'], mortar: '#B89A6A' }), []);
  return (
    <group>
      <hemisphereLight args={['#FFE8C8', '#5A3A2A', 0.9]} />
      <directionalLight position={[60, 90, 80]} intensity={1.6} color="#FFE2B0" castShadow shadow-mapSize-width={2048} shadow-mapSize-height={2048} shadow-camera-left={-60} shadow-camera-right={60} shadow-camera-top={60} shadow-camera-bottom={-60} />
      <pointLight position={[0, 20, 0]} intensity={140} distance={120} decay={1.5} color="#FFC070" />
      <ambientLight intensity={0.3} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow material={toon('#ffffff', { map: floor })}><planeGeometry args={[200, 200]} /></mesh>
      <mesh position={[0, 0.04, -20]} rotation={[-Math.PI / 2, 0, 0]} material={toon('#A8141E')}><planeGeometry args={[10, 60]} /></mesh>
      {[-1, 1].map((sd) => [0, 1, 2, 3].map((k) => (
        <group key={sd + '' + k} position={[sd * 18, 0, -36 + k * 16]}>
          <mesh position={[0, 15, 0]} material={toon('#ffffff', { map: stone })} castShadow><cylinderGeometry args={[1.8, 2.1, 30, 16]} /></mesh>
          {[1, 29].map((y) => <mesh key={y} position={[0, y, 0]} material={toon(GOLD)}><boxGeometry args={[5, 2, 5]} /></mesh>)}
          <mesh position={[sd * -2.5, 26, 0]} material={toon('#B8202A')}><boxGeometry args={[0.2, 10, 5]} /></mesh>
          <group position={[sd * -2.5, 0, -5]}><mesh position={[0, 3, 0]} material={toon(GOLD)}><cylinderGeometry args={[0.3, 0.6, 6, 8]} /></mesh><Flame at={[0, 6.3, 0]} f={f} s={0.6} seed={k} /></group>
        </group>
      )))}
      <mesh position={[0, 20, 24]} material={toon('#ffffff', { map: stone })} geometry={useMemo(() => worldBox(80, 40, 2, 6), [])} />
      <group position={[0, 0, 14]}><Throne h={2.4} seat="#6A1A7A" canopy step={['#D8C8A8', '#C8B490']} /></group>
    </group>
  );
};

/* ---------- maid's hut interior with cradle and diya ---------- */
export const MaidHut: React.FC<{ f: number }> = ({ f }) => {
  const wall = useMemo(() => brickTex('mud', { rows: 3, cols: 2, base: ['#B8865A', '#A87A50', '#C49264'], mortar: '#8A6040' }), []);
  return (
    <group>
      <hemisphereLight args={['#FFD0A0', '#3A2418', 0.55]} />
      <pointLight position={[-4, 5, -2]} intensity={90} distance={60} decay={1.6} color="#FFA850" castShadow />
      <pointLight position={[8, 14, -14]} intensity={30} distance={60} decay={1.6} color="#88A8FF" />
      <ambientLight intensity={0.22} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow material={toon('#8A6A48')}><planeGeometry args={[80, 80]} /></mesh>
      <mesh position={[0, 12, 14]} material={toon('#ffffff', { map: wall })} geometry={useMemo(() => worldBox(60, 24, 1, 6), [])} />
      <mesh position={[-16, 12, 0]} material={toon('#ffffff', { map: wall })} geometry={useMemo(() => worldBox(1, 24, 40, 6), [])} />
      <mesh position={[16, 12, 0]} material={toon('#ffffff', { map: wall })} geometry={useMemo(() => worldBox(1, 24, 40, 6), [])} />
      <mesh position={[9, 13, 13.4]} material={toon('#1A2440')}><boxGeometry args={[5, 4, 0.2]} /></mesh>
      {/* cradle (jhoola) hanging from a beam */}
      <group position={[0, 0, 4]}>
        <mesh position={[0, 15, 0]} material={toon('#5A3A22')}><boxGeometry args={[14, 0.8, 0.8]} /></mesh>
        <group position={[0, 15, 0]} rotation={[Math.sin(f / 22) * 0.12, 0, 0]}>
          {[-1, 1].map((sd) => <mesh key={sd} position={[sd * 3, -4.5, 0]} material={toon('#C8A060')}><cylinderGeometry args={[0.07, 0.07, 9, 4]} /></mesh>)}
          <group position={[0, -9.5, 0]}>
            <mesh material={toon('#7A4A2A')} castShadow><cylinderGeometry args={[2.2, 1.6, 1.6, 20, 1, true]} /></mesh>
            <mesh position={[0, -0.7, 0]} rotation={[-Math.PI / 2, 0, 0]} material={toon('#7A4A2A')}><circleGeometry args={[1.6, 20]} /></mesh>
            <mesh position={[0, 0.1, 0]} scale={[1.7, 0.6, 1]} material={toon('#F4EEE2')}><sphereGeometry args={[1, 20, 14]} /></mesh>
            <mesh position={[0.9, 0.5, 0]} material={toon('#D8A47C')}><sphereGeometry args={[0.55, 20, 14]} /></mesh>
            <sprite position={[0.5, 0.8, 0]} scale={[6, 6, 1]}><spriteMaterial map={glowTex()} color="#FFE7A0" transparent opacity={0.55} depthWrite={false} /></sprite>
          </group>
        </group>
      </group>
      <group position={[-4, 0, -2]}><mesh position={[0, 0.6, 0]} material={toon('#6A4A2E')}><cylinderGeometry args={[1.2, 1.4, 1.2, 12]} /></mesh><mesh position={[0, 1.4, 0]} material={toon('#A8642A')}><sphereGeometry args={[0.6, 12, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]} /></mesh><Flame at={[0, 1.6, 0]} f={f} s={0.35} glow={1.2} /></group>
    </group>
  );
};

/* ---------- deep forest (late afternoon) ---------- */
export const DeepForest: React.FC<{ f: number }> = ({ f }) => {
  const ground = useGround(['#4E7A34', '#3E662A', '#6A8E40'], 50, 20);
  return (
    <group>
      <DayLights time="sunset" />
      <Clouds f={f} time="sunset" radius={600} height={160} />
      <mesh geometry={ground} material={toon('#ffffff', { vc: true, flat: true })} receiveShadow />
      <Birds3D f={f} centre={[0, 0, 10]} n={14} r={26} h={13} />
      <Tree at={[0, 0, 4]} s={1.5} seed={11} kind="banyan" />
      {Array.from({ length: 34 }, (_, i) => { const a = hash(i, 9) * 6.28, r = 22 + hash(i, 8) * 110; const x = Math.cos(a) * r, z = Math.sin(a) * r + 20; if (Math.hypot(x, z) < 26 || (z < 0 && Math.abs(x) < 30)) return null; return <Tree key={i} at={[x, 0, z]} s={1.1 + hash(i, 7)} seed={i + 50} kind={i % 3 ? 'round' : 'pine'} dark={i % 2 === 0} />; })}
      {Array.from({ length: 30 }, (_, i) => <mesh key={i} position={[(hash(i, 1) - 0.5) * 40, 2 + hash(i, 2) * 10 + Math.sin(f / 40 + i) * 1.5, (hash(i, 3) - 0.5) * 40]}><sphereGeometry args={[0.12, 6, 6]} /><meshBasicMaterial color="#FFF0B0" /></mesh>)}
    </group>
  );
};

/* ---------- soul light flowing from one body into another (Vidura -> Yudhishthira) ---------- */
export const SoulFlow: React.FC<{ from: V3; to: V3; t: number }> = ({ from, to, t }) => {
  const n = 14;
  return (
    <group>
      {Array.from({ length: n }, (_, i) => {
        const k = Math.min(1, Math.max(0, t * 1.4 - i * 0.03));
        if (k <= 0 || k >= 1) return null;
        const p: V3 = [from[0] + (to[0] - from[0]) * k, from[1] + (to[1] - from[1]) * k + Math.sin(k * Math.PI) * 1.5, from[2] + (to[2] - from[2]) * k];
        return <sprite key={i} position={p} scale={[3 - i * 0.15, 3 - i * 0.15, 1]}><spriteMaterial map={glowTex()} color="#FFE7A0" transparent opacity={0.9 - i * 0.05} depthWrite={false} blending={THREE.AdditiveBlending} /></sprite>;
      })}
    </group>
  );
};
```

<!-- FILE: src/toon/fx.tsx -->
```tsx
// Story FX for the 3D toon reels (learned from the Puran Paper reference):
// Impact (cold-open hit: shockwave rings + speed lines + petal burst), camera shake, character NameTag pills,
// Follow pill for the end, 3D embers for anger scenes, falling 3D petals for divine scenes.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { interpolate } from 'remotion';
import { V3, hash } from './kit3d';

const cl = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;

/** SVG overlay (540x960): a big hit at screen point (x,y) starting at frame `at` */
export const Impact: React.FC<{ f: number; at?: number; x?: number; y?: number; color?: string }> = ({ f, at = 0, x = 270, y = 420, color = '#FFE7A0' }) => {
  const t = f - at;
  if (t < 0 || t > 30) return null;
  const k = t / 30;
  return (
    <g>
      <rect width={540} height={960} fill="#FFF8E0" opacity={Math.max(0, 0.55 - t * 0.09)} />
      {[0, 1, 2].map((i) => { const r = 20 + (t - i * 4) * 26; return r > 0 ? <circle key={i} cx={x} cy={y} r={r} fill="none" stroke={i === 1 ? '#FFFFFF' : color} strokeWidth={Math.max(0.5, 9 - (t - i * 4) * 0.5)} opacity={Math.max(0, 1 - (t - i * 4) / 18)} /> : null; })}
      {Array.from({ length: 22 }, (_, i) => {
        const a = (i / 22) * Math.PI * 2 + hash(i, 1) * 0.2, r0 = 60 + t * 18, r1 = r0 + 60 + hash(i, 2) * 90;
        return <line key={i} x1={x + Math.cos(a) * r0} y1={y + Math.sin(a) * r0} x2={x + Math.cos(a) * r1} y2={y + Math.sin(a) * r1} stroke="#FFFFFF" strokeWidth={3 + hash(i, 3) * 3} strokeLinecap="round" opacity={Math.max(0, 0.9 - k * 1.3)} />;
      })}
      {Array.from({ length: 18 }, (_, i) => {
        const a = hash(i, 4) * Math.PI * 2, v = 8 + hash(i, 5) * 14, px = x + Math.cos(a) * v * t, py = y + Math.sin(a) * v * t + 0.5 * t * t * 0.6;
        return <ellipse key={'p' + i} cx={px} cy={py} rx={7} ry={4} transform={`rotate(${t * 20 + i * 40} ${px} ${py})`} fill={['#E8501E', '#FF9A1E', '#C81E3A', '#FFC020'][i % 4]} opacity={Math.max(0, 1 - k)} />;
      })}
    </g>
  );
};

/** add to a camera position for a hit: shake(f, at, amp) -> [dx,dy,dz] */
export const shake = (f: number, at: number, amp = 0.6, len = 14): V3 => {
  const t = f - at;
  if (t < 0 || t > len) return [0, 0, 0];
  const d = amp * (1 - t / len);
  return [Math.sin(t * 2.7) * d, Math.cos(t * 3.3) * d, Math.sin(t * 1.9) * d * 0.5];
};
export const addV = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];

/** small name pill that pops in next to a character: "• विष्णु" with a thin pointer to (px,py) */
export const NameTag: React.FC<{ f: number; text: string; x: number; y: number; px?: number; py?: number; at?: number; hold?: number }> = ({ f, text, x, y, px, py, at = 6, hold = 200 }) => {
  const k = interpolate(f, [at, at + 7, at + hold, at + hold + 8], [0, 1, 1, 0], cl);
  if (k <= 0) return null;
  const w = text.length * 10.5 + 34, s = 0.6 + 0.4 * k;
  return (
    <g opacity={k}>
      {px !== undefined && py !== undefined && <><line x1={x + w / 2} y1={y + 15} x2={px} y2={py} stroke="#FBEBC6" strokeWidth={2} /><circle cx={px} cy={py} r={4} fill="#FBEBC6" stroke="#4A2C12" strokeWidth={1.5} /></>}
      <g transform={`translate(${x + w / 2},${y + 15}) scale(${s}) translate(${-w / 2},-15)`}>
        <rect x={3} y={4} width={w} height={30} rx={8} fill="#1A0C04" opacity={0.45} />
        <rect width={w} height={30} rx={8} fill="#FBEBC6" stroke="#4A2C12" strokeWidth={2} />
        <circle cx={15} cy={15} r={4} fill="#4A2C12" />
        <text x={26} y={21} fontFamily="HindD" fontWeight={700} fontSize={17} fill="#2A1808">{text}</text>
      </g>
    </g>
  );
};

/** end-card follow pill: "@handle 🔔" near the top */
export const FollowPill: React.FC<{ f: number; handle?: string; at?: number }> = ({ f, handle = '@sanatan_rahasya2', at = 0 }) => {
  const k = interpolate(f, [at, at + 8], [0, 1], cl), ring = Math.sin((f - at) / 3) * 12 * Math.max(0, 1 - (f - at) / 40);
  const w = handle.length * 10 + 70;
  return (
    <g transform={`translate(${270 - w / 2},${110 - (1 - k) * 14})`} opacity={k}>
      <rect x={3} y={5} width={w} height={40} rx={12} fill="#1A0C04" opacity={0.45} />
      <rect width={w} height={40} rx={12} fill="#FBEBC6" stroke="#4A2C12" strokeWidth={2.5} />
      <circle cx={18} cy={20} r={5} fill="#C8202A" />
      <text x={32} y={27} fontFamily="HindD" fontWeight={700} fontSize={20} fill="#2A1808">{handle}</text>
      <text x={w - 30} y={29} fontSize={22} transform={`rotate(${ring} ${w - 19} 12)`}>🔔</text>
    </g>
  );
};

/** 3D embers rising (anger / curse / Yamlok). centre = where; r = radius */
export const Embers: React.FC<{ f: number; centre?: V3; r?: number; h?: number; n?: number; color?: string }> = ({ f, centre = [0, 0, 0], r = 30, h = 40, n = 60, color = '#FFB060' }) => {
  const geo = useMemo(() => new THREE.SphereGeometry(1, 6, 6), []);
  const mat = useMemo(() => new THREE.MeshBasicMaterial({ color }), [color]);
  return (
    <group position={centre}>
      {Array.from({ length: n }, (_, i) => {
        const t = (f * (0.004 + hash(i, 6) * 0.004) + hash(i, 1)) % 1;
        return <mesh key={i} geometry={geo} material={mat} scale={0.22 * (1 - t) + 0.04} position={[(hash(i, 2) - 0.5) * 2 * r + Math.sin(f / 20 + i) * 1.5, t * h, (hash(i, 3) - 0.5) * 2 * r]} />;
      })}
    </group>
  );
};

/** 3D flower petals drifting down around a point (divine scenes, blessings, weddings) */
export const Petals3D: React.FC<{ f: number; centre?: V3; r?: number; h?: number; n?: number }> = ({ f, centre = [0, 0, 0], r = 18, h = 30, n = 70 }) => {
  const geo = useMemo(() => new THREE.CircleGeometry(0.35, 6), []);
  const mats = useMemo(() => ['#E8501E', '#FF9A1E', '#C81E3A', '#FFC020'].map((c) => new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide })), []);
  return (
    <group position={centre}>
      {Array.from({ length: n }, (_, i) => {
        const t = (f * (0.003 + hash(i, 7) * 0.003) + hash(i, 1)) % 1;
        return <mesh key={i} geometry={geo} material={mats[i % 4]} scale={[1, 0.6, 1]}
          position={[(hash(i, 2) - 0.5) * 2 * r + Math.sin(f / 25 + i) * 2, h * (1 - t), (hash(i, 3) - 0.5) * 2 * r]} rotation={[f / 15 + i, f / 20 + i * 2, 0]} />;
      })}
    </group>
  );
};

/** realistic 3D birds flying overhead: green parrots (long tail, red beak) and sparrows, flapping wings, circling.
 *  Put in every grass / forest / garden / village set. centre = middle of the flight area. */
export const Birds3D: React.FC<{ f: number; centre?: V3; n?: number; r?: number; h?: number }> = ({ f, centre = [0, 0, 20], n = 9, r = 40, h = 22 }) => {
  const sph = useMemo(() => new THREE.SphereGeometry(1, 16, 12), []);
  const mats = useMemo(() => ({
    parrot: new THREE.MeshToonMaterial({ color: '#3AB04A' }), parrotD: new THREE.MeshToonMaterial({ color: '#2A8A3A' }), ring: new THREE.MeshToonMaterial({ color: '#E8506A' }),
    beak: new THREE.MeshToonMaterial({ color: '#D8282A' }), sparrow: new THREE.MeshToonMaterial({ color: '#8A6A4A' }), sparrowL: new THREE.MeshToonMaterial({ color: '#D8C0A0' }),
    sbeak: new THREE.MeshToonMaterial({ color: '#E89A2A' }), eye: new THREE.MeshBasicMaterial({ color: '#111111' }),
  }), []);
  return (
    <group position={centre}>
      {Array.from({ length: n }, (_, i) => {
        const parrot = i % 3 !== 2, sp = (0.006 + hash(i, 1) * 0.006) * (i % 2 ? 1 : -1);
        const a = f * sp + hash(i, 2) * 6.28, R = r * (0.5 + hash(i, 3) * 0.7);
        const x = Math.cos(a) * R, z = Math.sin(a) * R * 0.7 - 6, y = h * (0.6 + hash(i, 4) * 0.8) + Math.sin(f / 25 + i) * 2;
        const dx = -Math.sin(a) * Math.sign(sp), dz = Math.cos(a) * Math.sign(sp);
        const flap = Math.sin(f * (parrot ? 0.75 : 1.1) + i * 1.3) * (parrot ? 0.9 : 1.1);
        const s = parrot ? 1.6 : 1.0;
        const body = parrot ? mats.parrot : mats.sparrow, wing = parrot ? mats.parrotD : mats.sparrow;
        return (
          <group key={i} position={[x, y, z]} rotation={[0, Math.atan2(-dx, -dz), Math.sin(f / 30 + i) * 0.2]} scale={s}>
            <mesh geometry={sph} material={body} scale={[0.26, 0.26, 0.6]} />
            {!parrot && <mesh geometry={sph} material={mats.sparrowL} scale={[0.22, 0.18, 0.45]} position={[0, -0.09, -0.05]} />}
            <mesh geometry={sph} material={body} scale={0.21} position={[0, 0.12, -0.55]} />
            {parrot && <mesh geometry={sph} material={mats.ring} scale={[0.22, 0.05, 0.1]} position={[0, 0.02, -0.42]} />}
            <mesh position={[0, 0.07, -0.8]} rotation={[-Math.PI / 2 - (parrot ? 0.4 : 0), 0, 0]} material={parrot ? mats.beak : mats.sbeak}><coneGeometry args={[0.08, 0.22, 8]} /></mesh>
            {[-1, 1].map((sd) => <mesh key={'e' + sd} geometry={sph} material={mats.eye} scale={0.035} position={[sd * 0.15, 0.18, -0.66]} />)}
            <mesh geometry={sph} material={wing} scale={[0.09, 0.04, parrot ? 0.75 : 0.42]} position={[0, 0, parrot ? 0.95 : 0.6]} rotation={[0.08, 0, 0]} />
            {[-1, 1].map((sd) => <group key={sd} position={[sd * 0.18, 0.08, -0.05]} rotation={[0, 0, sd * flap]}>
              <mesh geometry={sph} material={wing} scale={[0.6, 0.04, 0.26]} position={[sd * 0.55, 0, 0.05]} /></group>)}
          </group>
        );
      })}
    </group>
  );
};
```

<!-- FILE: src/toon/lok.tsx -->
```tsx
// Bright divine realms + crowds (learned from the Puran Paper reference, built in our own 3D toon style):
// SwargLok = central floating island with terraced gardens and a golden dome pavilion, smaller floating islands with
// shrines and waterfalls, clouds below; Crowd = rows of devotees walking (temple / festival / ending scenes).
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { toon, Ink, V3, hash } from './kit3d';
import { Clouds, SunGlow } from './sky';
import { Tree } from './vidura';
import { Pilgrim } from './kedar';
import { Birds3D } from './fx';

const GOLD = '#E9A92E', GOLD_L = '#F7CB55';

/** golden dome pavilion: pillars ring + dome + spire */
export const Pavilion: React.FC<{ at: V3; s?: number; dome?: string }> = ({ at, s = 1, dome = GOLD_L }) => (
  <group position={at} scale={s}>
    <mesh position={[0, 0.6, 0]} material={toon('#F2ECE0')} castShadow receiveShadow><cylinderGeometry args={[7, 7.6, 1.2, 32]} /></mesh>
    {Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * Math.PI * 2; return <mesh key={i} position={[Math.cos(a) * 5.8, 4.6, Math.sin(a) * 5.8]} material={toon('#FFF6E4')} castShadow><cylinderGeometry args={[0.38, 0.45, 7, 10]} /></mesh>; })}
    <mesh position={[0, 8.4, 0]} material={toon(GOLD)}><cylinderGeometry args={[6.8, 6.8, 0.9, 32]} /></mesh>
    <Ink geo={useMemo(() => new THREE.SphereGeometry(6.2, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), [])} mat={toon(dome, { emissive: '#6A3A00', ei: 0.15 })} position={[0, 8.8, 0]} w={0.02} />
    <mesh position={[0, 15.6, 0]} material={toon(GOLD)}><coneGeometry args={[0.7, 3, 12]} /></mesh>
    <mesh position={[0, 17.4, 0]} material={toon('#D3162A')}><sphereGeometry args={[0.45, 12, 10]} /></mesh>
  </group>
);

/** spire shrine (green or white shikhara) */
const Shrine: React.FC<{ at: V3; s?: number; c?: string }> = ({ at, s = 1, c = '#2E9A5A' }) => (
  <group position={at} scale={s}>
    <mesh position={[0, 2, 0]} material={toon('#F4EEE2')} castShadow><boxGeometry args={[5, 4, 5]} /></mesh>
    {[0, 1, 2, 3].map((k) => <mesh key={k} position={[0, 4.6 + k * 1.8, 0]} material={toon(k % 2 ? GOLD : c, { flat: true })}><cylinderGeometry args={[2.8 - k * 0.6, 3.1 - k * 0.6, 1.8, 12]} /></mesh>)}
    <mesh position={[0, 12.4, 0]} material={toon(GOLD_L)}><coneGeometry args={[0.6, 2.4, 10]} /></mesh>
  </group>
);

/** one floating island: grass top + hanging rock + optional waterfall */
const Island: React.FC<{ at: V3; r: number; seed: number; f: number; fall?: boolean; children?: React.ReactNode }> = ({ at, r, seed, f, fall, children }) => {
  const rock = useMemo(() => { const g = new THREE.ConeGeometry(r, r * 1.6, 10, 3); g.rotateX(Math.PI); const p = g.attributes.position as THREE.BufferAttribute; for (let i = 0; i < p.count; i++) { const k = 1 + (hash(seed, i, 2) - 0.5) * 0.25; p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k); } g.computeVertexNormals(); return g; }, [r, seed]);
  const bob = Math.sin(f / 45 + seed) * 0.6;
  return (
    <group position={[at[0], at[1] + bob, at[2]]}>
      <Ink geo={rock} mat={toon('#9A7A5A', { flat: true })} position={[0, -r * 0.8, 0]} w={0.02} />
      <mesh position={[0, 0.3, 0]} material={toon('#5EA844')} receiveShadow><cylinderGeometry args={[r * 1.02, r * 0.98, 0.8, 24]} /></mesh>
      {fall && <mesh position={[r * 0.95, -r * 0.9, 0]} rotation={[0, Math.PI / 2, 0]}><planeGeometry args={[r * 0.25, r * 1.9]} /><meshBasicMaterial color="#EAF6FF" transparent opacity={0.75 + 0.1 * Math.sin(f / 4)} /></mesh>}
      {children}
    </group>
  );
};

/** Swarg / Vaikunth: bright floating realm. Main island centre at (0,0,0), top surface y≈0.7 */
export const SwargLok: React.FC<{ f: number }> = ({ f }) => (
  <group>
    <hemisphereLight args={['#DDEEFF', '#8A7A5A', 1.15]} />
    <directionalLight position={[120, 200, -160]} intensity={2.3} color="#FFF4DE" castShadow shadow-mapSize-width={2048} shadow-mapSize-height={2048} shadow-camera-left={-80} shadow-camera-right={80} shadow-camera-top={80} shadow-camera-bottom={-80} shadow-camera-far={900} />
    <ambientLight intensity={0.35} />
    <Clouds f={f} time="day" radius={500} height={60} n={18} />
    <Clouds f={f} time="day" radius={160} height={-30} n={14} />
    <SunGlow at={[-300, 260, 1200]} time="day" size={60} />
    {/* main island with terraces */}
    <Island at={[0, 0, 0]} r={46} seed={1} f={0}>
      {[0, 1, 2, 3].map((k) => (
        <group key={k} position={[0, 0.7 + k * 3, 6]}>
          <mesh material={toon(k % 2 ? '#F2ECE0' : '#E8DCC6')} receiveShadow castShadow><cylinderGeometry args={[30 - k * 6.5, 30 - k * 6.5, 3, 40]} /></mesh>
          <mesh position={[0, 1.6, 0]} material={toon('#6AB84E')} receiveShadow><cylinderGeometry args={[29.4 - k * 6.5, 29.4 - k * 6.5, 0.3, 40]} /></mesh>
          {Array.from({ length: 26 - k * 5 }, (_, i) => { const a = (i / (26 - k * 5)) * Math.PI * 2; return <mesh key={i} position={[Math.cos(a) * (28 - k * 6.5), 2.6, Math.sin(a) * (28 - k * 6.5)]} material={toon(i % 2 ? '#3E8A34' : '#4E9A3C', { flat: true })}><icosahedronGeometry args={[1.3, 1]} /></mesh>; })}
          {Array.from({ length: 30 - k * 5 }, (_, i) => { const a = (i / (30 - k * 5)) * Math.PI * 2; return <mesh key={'r' + i} position={[Math.cos(a) * (29.6 - k * 6.5), 2.2, Math.sin(a) * (29.6 - k * 6.5)]} material={toon(GOLD)}><cylinderGeometry args={[0.18, 0.18, 1.6, 6]} /></mesh>; })}
        </group>
      ))}
      <Pavilion at={[0, 12.7, 6]} s={0.9} />
      <mesh position={[0, 1, -22]} rotation={[-Math.PI / 2, 0, 0]} material={toon('#F4EEE2')}><planeGeometry args={[7, 30]} /></mesh>
      {[-1, 1].map((sd) => [0, 1, 2].map((k) => <Tree key={sd + '' + k} at={[sd * (36 + k * 2), 0.7, -10 + k * 14]} s={0.8} seed={k + (sd > 0 ? 5 : 0)} />))}
    </Island>
    {/* satellite islands */}
    <Island at={[-70, 26, 60]} r={14} seed={2} f={f} fall><Shrine at={[0, 0.7, 0]} s={0.9} /></Island>
    <Island at={[78, 38, 80]} r={16} seed={3} f={f} fall><Pavilion at={[0, 0.7, 0]} s={0.6} /></Island>
    <Island at={[40, 55, 160]} r={12} seed={4} f={f}><Shrine at={[0, 0.7, 0]} s={0.8} c="#F4EEE2" /></Island>
    <Island at={[-50, 64, 170]} r={10} seed={5} f={f} fall><Tree at={[0, 0.7, 0]} s={0.9} seed={9} /></Island>
    <Island at={[-110, 10, -20]} r={9} seed={6} f={f}><Tree at={[0, 0.7, 0]} s={0.7} seed={3} /></Island>
    <Island at={[112, 6, -10]} r={8} seed={7} f={f} fall />
    <Birds3D f={f} centre={[0, 10, 10]} n={14} r={26} h={13} />
    {/* birds */}
    {Array.from({ length: 6 }, (_, i) => { const a = f / 80 + i; return <mesh key={i} position={[Math.cos(a) * 50, 40 + i * 3, 40 + Math.sin(a) * 50]} rotation={[0, -a, Math.sin(f / 4 + i) * 0.5]} material={toon('#FFFFFF')}><boxGeometry args={[2, 0.1, 0.5]} /></mesh>; })}
  </group>
);

/** rows of devotees walking toward +z (away from a camera at -z) or toward -z (dir=-1) */
export const Crowd: React.FC<{ f: number; at?: V3; rows?: number; cols?: number; gap?: number; dir?: 1 | -1; speed?: number }> = ({ f, at = [0, 0, 0], rows = 6, cols = 5, gap = 4.2, dir = 1, speed = 0.05 }) => {
  const CL = ['#E07A1E', '#D4283A', '#F4E8D8', '#D84A8A', '#2E8050', '#F0A020', '#3A5AA8', '#7A3A9A', '#FFFFFF'];
  return (
    <group position={at}>
      {Array.from({ length: rows * cols }, (_, i) => {
        const r = Math.floor(i / cols), c = i % cols;
        const z = r * gap * 1.3 + dir * f * speed * (0.8 + hash(i, 3) * 0.4) * 10;
        const x = (c - (cols - 1) / 2) * gap + (hash(i, 1) - 0.5) * 1.6;
        return <Pilgrim key={i} f={f} seed={i} at={[x, Math.abs(Math.sin(f / 5 + i)) * 0.25, z]} rotY={dir > 0 ? Math.PI : 0} cloth={CL[i % CL.length]} female={hash(i, 2) > 0.55} />;
      })}
    </group>
  );
};

/** lotus seat: rings of petals around a seed disc. colour 'pink' (Brahma / Lakshmi) or 'gold' (rishi). Top surface y ≈ 1.6*s */
export const LotusSeat: React.FC<{ at: V3; s?: number; kind?: 'pink' | 'gold' }> = ({ at, s = 1, kind = 'pink' }) => {
  const petal = useMemo(() => { const g = new THREE.SphereGeometry(1, 16, 12); g.scale(0.55, 1, 0.22); g.translate(0, 1, 0); return g; }, []);
  const [c1, c2, c3] = kind === 'pink' ? ['#F48AB4', '#E8609A', '#FFC8DC'] : ['#F7CB55', '#E9A92E', '#FFE8A0'];
  return (
    <group position={at} scale={s}>
      {kind === 'gold' && <mesh position={[0, 0.25, 0]} material={toon('#C88A1E')}><cylinderGeometry args={[4.6, 4.2, 0.5, 32]} /></mesh>}
      {([[16, 2.0, 1.15, c2, 0.3], [12, 1.5, 0.75, c1, 0.6], [9, 0.9, 0.35, c3, 0.9]] as [number, number, number, string, number][]).map(([n, r, tilt, c, y], k) =>
        Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2 + k * 0.25; return (
          <group key={k + '-' + i} rotation={[0, a, 0]}><mesh geometry={petal} material={toon(c)} position={[r, y, 0]} rotation={[0, 0, -tilt]} scale={[1.5 - k * 0.3, 1.6 - k * 0.45, 1.5]} /></group>); }))}
      <mesh position={[0, 1.0, 0]} material={toon(kind === 'pink' ? '#F2C040' : '#FFF0B0')}><cylinderGeometry args={[1.9, 1.7, 0.5, 28]} /></mesh>
    </group>
  );
};

/** hamsa (swan), Brahma's vahan */
export const Hamsa: React.FC<{ at: V3; s?: number; rotY?: number; f: number }> = ({ at, s = 1, rotY = 0, f }) => {
  const neck = useMemo(() => new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0.6, -1.4), new THREE.Vector3(0, 1.8, -1.9), new THREE.Vector3(0, 3.0, -1.4), new THREE.Vector3(0, 3.6, -1.9)]), 20, 0.32, 10), []);
  return (
    <group position={at} rotation={[0, rotY, 0]} scale={s}>
      <Ink geo={useMemo(() => new THREE.SphereGeometry(1, 24, 16), [])} mat={toon('#FFFFFF')} scale={[1.3, 1.0, 2.0]} position={[0, 0.9, 0]} w={0.04} />
      {[-1, 1].map((sd) => <mesh key={sd} position={[sd * 1.0, 1.3, 0.3]} rotation={[0.3, 0, sd * 0.4 + Math.sin(f / 20) * 0.05 * sd]} scale={[0.4, 0.9, 1.6]} material={toon('#F2F2F6')}><sphereGeometry args={[1, 16, 12]} /></mesh>)}
      <mesh geometry={neck} material={toon('#FFFFFF')} />
      <mesh position={[0, 3.65, -2.0]} material={toon('#FFFFFF')}><sphereGeometry args={[0.48, 16, 12]} /></mesh>
      <mesh position={[0, 3.55, -2.6]} rotation={[-Math.PI / 2, 0, 0]} material={toon('#F08A1E')}><coneGeometry args={[0.18, 0.7, 10]} /></mesh>
      {[-1, 1].map((sd) => <mesh key={'e' + sd} position={[sd * 0.3, 3.75, -2.25]} material={toon('#14100E')}><sphereGeometry args={[0.07, 8, 6]} /></mesh>)}
      <mesh position={[0, 4.15, -2.0]} material={toon(GOLD)}><coneGeometry args={[0.22, 0.5, 8]} /></mesh>
    </group>
  );
};
```

<!-- FILE: src/scenes.fx-demo.tsx -->
```tsx
// DEMO of the Puran-Paper-inspired upgrades: cold-open Impact + shake, krodh sky + embers, SwargLok floating realm,
// sun halo, NameTag pills, Petals3D, tears + shock, Crowd, FollowPill.
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Scene3D, CamRig, shotPath, camSkyDive } from './toon/kit3d';
import { Character, MANDAVYA, VIDURA, YUDHISHTHIRA, BRAHMA, GASP } from './toon/people';
import { Ashram } from './toon/vidura';
import { SwargLok, Crowd, Pavilion } from './toon/lok';
import { Impact, shake, addV, NameTag, FollowPill, Embers, Petals3D } from './toon/fx';
import { SKY, SKY_FOG, Clouds } from './toon/sky';

type SP = { t0: number; dur: number };
const DHYAN = [{ sx: 40, sz: 14, el: 70 }, { sx: 40, sz: 14, el: 70 }];
/* A · cold open on the biggest moment: the curse hits */
const A: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  const sh = shake(f, 4, 0.7);
  const shot = shotPath(f, [[0, { pos: [-3, 10, -16], look: [0, 9, 0], fov: 42 }], [dur, { pos: [-2, 9.6, -11], look: [0, 9.2, 0], fov: 40 }]]);
  return <Scene3D sky={SKY.krodh} fog={[SKY_FOG.krodh, 120, 600]} fadeIn={0} overlay={<Impact f={f} at={4} x={330} y={330} />}>
    <CamRig shot={{ ...shot, pos: addV(shot.pos, sh) }} />
    <Ashram f={f} /><Clouds f={f} time="krodh" n={14} radius={300} height={90} /><Embers f={f} r={25} />
    <Character look={MANDAVYA} f={f} s={0.95} expr="fierce" talk={0.5} pose={{ arms: [{ sz: 10, el: 15 }, { sx: 88, sz: 8, el: 4 }] }} /></Scene3D>; };
/* B · sky-dive into the bright floating Swarg, Brahma with sun halo + name tag + petals */
const B: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  return <Scene3D sky={SKY.day} fog={[SKY_FOG.day, 300, 1400]} overlay={<NameTag f={f} text="ब्रह्मा · सृष्टि के रचयिता" x={150} y={250} px={270} py={330} at={dur - 45} />}>
    <CamRig shot={camSkyDive(f, dur - 30, [0, 20, -2.5], { startH: 170, startR: 260, endR: 22, endH: 21, turns: 0.45, fov1: 44 })} />
    <SwargLok f={f} /><Petals3D f={f} centre={[0, 10, -2]} r={16} h={26} />
    <Character look={BRAHMA} f={f} at={[0, 11.6, -2.5]} s={0.95} expr="calm" pose={{ arms: [{ sx: 40, sz: 12, el: 40, item: 'book' }, { sx: 60, sz: 10, el: 30 }] }} /></Scene3D>; };
/* C · calm → anger: flash, sky turns krodh red, embers rise */
const C: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  const angry = f > dur * 0.4;
  const shot = shotPath(f, [[0, { pos: [-14, 9, -26], look: [0, 6, 0], fov: 46 }], [dur, { pos: [-8, 8, -16], look: [0, 6.5, 0], fov: 42 }]]);
  return <Scene3D sky={angry ? SKY.krodh : SKY.morning} fog={angry ? [SKY_FOG.krodh, 120, 600] : [SKY_FOG.morning, 220, 1300]} overlay={<Impact f={f} at={Math.round(dur * 0.4)} x={270} y={380} color="#FF7A3A" />}>
    <CamRig shot={shot} /><Ashram f={f} /><Clouds f={f} time={angry ? 'krodh' : 'morning'} n={14} radius={300} height={100} />
    {angry && <Embers f={f} r={22} />}
    <Character look={MANDAVYA} f={f} s={0.9} expr={angry ? 'fierce' : 'calm'} blink={!angry} pose={angry ? { arms: [{ sx: 30, sz: 18, el: 50 }, { sx: 30, sz: 18, el: 50 }] } : { kneel: 1, arms: DHYAN }} /></Scene3D>; };
/* D · emotions: tears (Vidura) and shock with hand to mouth (Yudhishthira), with name tags */
const D: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  const shot = shotPath(f, [[0, { pos: [0, 9.6, -24], look: [0, 8.6, 0], fov: 40 }], [dur, { pos: [0, 9.6, -21], look: [0, 8.8, 0], fov: 38 }]]);
  return <Scene3D sky={SKY.sunset} fog={[SKY_FOG.sunset, 200, 900]} overlay={<><NameTag f={f} text="विदुर" x={355} y={300} px={360} py={370} at={4} /><NameTag f={f} text="युधिष्ठिर" x={40} y={300} px={150} py={370} at={10} /></>}>
    <CamRig shot={shot} /><Ashram f={f} time="sunset" />
    <Character look={VIDURA} f={f} at={[-2.3, 0, 0]} rotY={-0.3} s={0.85} expr="sad" tears={Math.min(1, f / 30)} pose={{ headTilt: 6, arms: [{ sz: 8, el: 12 }, { sz: 8, el: 12 }] }} />
    <Character look={YUDHISHTHIRA} f={f} at={[2.3, 0, 0]} rotY={0.3} s={0.85} expr="shock" pose={{ arms: [GASP, { sz: 8, el: 12 }] }} /></Scene3D>; };
/* E · ending: crowd walking to the temple + follow pill */
const E: React.FC<SP> = ({ dur }) => { const f = useCurrentFrame();
  const shot = shotPath(f, [[0, { pos: [0, 24, -34], look: [0, 8, 34], fov: 50 }], [dur, { pos: [0, 28, -30], look: [0, 8, 40], fov: 52 }]]);
  return <Scene3D sky={SKY.morning} fog={[SKY_FOG.morning, 200, 1200]} fadeOut={20} dur={dur} overlay={<FollowPill f={f} at={10} />}>
    <CamRig shot={shot} /><Ashram f={f} bare /><Pavilion at={[0, 0, 42]} s={1.5} />
    <Crowd f={f} at={[0, 0, -6]} rows={7} cols={5} /><Petals3D f={f} centre={[0, 0, 10]} r={20} h={24} /></Scene3D>; };
export const SCENES = [{ s: 0, e: 2.5, C: A }, { s: 2.5, e: 7, C: B }, { s: 7, e: 9.5, C: C }, { s: 9.5, e: 12, C: D }, { s: 12, e: 15, C: E }];
```

<!-- FILE: src/scenes.rishi-sheet.tsx -->
```tsx
// Sheet: old rishi (standing + padmasana on gold lotus), middle-aged rishi, Brahma (4 heads) on pink lotus with hamsa, Brahma walking
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Scene3D, CamRig } from './toon/kit3d';
import { Character, RISHI, RISHI_YUVA, BRAHMA, BRAHMA_ARMS, GYAN } from './toon/people';
import { LotusSeat, Hamsa } from './toon/lok';
type SP = { t0: number; dur: number };
const Label: React.FC<{ t: string; sub?: string }> = ({ t, sub }) => (
  <g><rect x={70} y={850} width={400} height={sub ? 84 : 62} rx={14} fill="#140610" opacity={0.85} stroke="#C99A3A" strokeWidth={1.5} />
    <text x={270} y={892} textAnchor="middle" fontFamily="Rozha" fontSize={32} fill="#F5C451">{t}</text>
    {sub && <text x={270} y={920} textAnchor="middle" fontFamily="HindD" fontWeight={600} fontSize={15} fill="#E8D9C0">{sub}</text>}</g>);
const SKY = 'linear-gradient(#1A1830,#3A3460 50%,#8A7088)';
const mk = (t: string, sub: string, body: (f: number) => React.ReactNode, cam: [number, number, number], look: [number, number, number], fov = 42): React.FC<SP> => () => {
  const f = useCurrentFrame() + 30;
  return <Scene3D fadeIn={0} sky={SKY} overlay={<Label t={t} sub={sub} />}><CamRig shot={{ pos: cam, look, fov }} />
    <hemisphereLight args={['#FFE8D0', '#4A3A50', 1.3]} /><directionalLight position={[-60, 80, -100]} intensity={2.2} color="#FFF0E0" /><ambientLight intensity={0.35} />{body(f)}</Scene3D>;
};
const LIST: React.FC<SP>[] = [
  mk('वृद्ध ऋषि', 'खुली सफ़ेद जटा · लंबी दाढ़ी · भगवा उत्तरीय · दो रुद्राक्ष माला', (f) => <Character look={RISHI} f={f} expr="calm" pose={{ arms: [{ sx: 35, sz: 10, el: 60, item: 'mala' }, { sx: 15, sz: 10, el: 25 }] }} />, [0, 9, -30], [0, 7.5, 0]),
  mk('ऋषि · पद्मासन', 'स्वर्ण कमल पर ध्यान · ज्ञान मुद्रा', (f) => <><LotusSeat at={[0, 0, 0]} s={1.3} kind="gold" /><Character look={RISHI} f={f} at={[0, 2.6, 0]} expr="calm" blink pose={{ sit: 1, arms: GYAN }} /></>, [0, 9, -24], [0, 6.5, 0]),
  mk('मध्यम आयु के ऋषि', 'काली जटा-दाढ़ी · त्रिपुंड · पीला उत्तरीय', (f) => <><mesh position={[0, 0.8, 0]}><boxGeometry args={[9, 1.6, 6]} /><meshToonMaterial color="#8A8680" /></mesh><Character look={RISHI_YUVA} f={f} at={[0, 1.6, 0]} expr="calm" blink pose={{ sit: 1, arms: GYAN }} /></>, [0, 8.5, -22], [0, 6, 0]),
  mk('ब्रह्मा जी', 'चार मुख · कमल, वेद, माला, कमंडल · गुलाबी कमल · हंस', (f) => <><LotusSeat at={[0, 0, 0]} s={1.5} kind="pink" /><Character look={BRAHMA} f={f} at={[0, 3.0, 0]} expr="calm" pose={{ sit: 1, arms: BRAHMA_ARMS }} /><Hamsa at={[-3.6, 0, -8]} s={0.85} rotY={0.7} f={f} /></>, [0, 11, -30], [0, 8, 0], 44),
  mk('ब्रह्मा जी (चलते हुए)', 'चलने वाले सीन में पैर', (f) => <Character look={BRAHMA} f={f} expr="calm" pose={{ arms: [{ sz: 10, el: 30, item: 'mala' }, { sx: 20, sz: 12, el: 40, item: 'kamandal' }, { sz: 62, sy: 90, el: -95, item: 'padma' }, { sz: 62, sy: 90, el: -95, item: 'book' }] }} />, [0, 9.5, -34], [0, 8, 0], 44),
];
export const SCENES = LIST.map((C, i) => ({ s: i, e: i + 1, C }));
```

<!-- FILE: src/toon/ekl.tsx -->
```tsx
// Ekalavya reel sets: Hastinapur archery ground, hunting dog (with the 7 arrows), Kurukshetra camp at night,
// Ekalavya's temple at Khandsa (Gurugram). Own 3D toon style.
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { toon, Ink, Flame, V3, fbm, hash } from './kit3d';
import { Clouds, SunGlow, SkyTime } from './sky';
import { Tree } from './vidura';
import { Pavilion } from './lok';
import { Flag } from './kedar';
import { Birds3D } from './fx';

const GOLD = '#E9A92E';

const useGround = (cols: string[], flat = 70, hill = 26) => useMemo(() => {
  const g = new THREE.PlaneGeometry(1400, 1400, 140, 140); g.rotateX(-Math.PI / 2);
  const p = g.attributes.position as THREE.BufferAttribute, col: number[] = [], C = cols.map((c) => new THREE.Color(c));
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), z = p.getZ(i), r = Math.hypot(x, z);
    p.setY(i, r < flat ? 0 : (fbm(x / 60, z / 60) - 0.35) * hill * Math.min(1, (r - flat) / 160) + Math.max(0, r - 320) * 0.3);
    const n = fbm(x / 9, z / 9), k = n > 0.62 ? C[2] : n > 0.45 ? C[0] : C[1]; col.push(k.r, k.g, k.b);
  }
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.computeVertexNormals(); return g;
}, [cols.join(), flat, hill]); // eslint-disable-line

const Sun: React.FC<{ time: SkyTime }> = ({ time }) => {
  const warm = time === 'sunset' || time === 'dusk';
  return (<>
    <hemisphereLight args={[warm ? '#FFC8A0' : '#CFE4FF', warm ? '#4A3030' : '#4A5A3A', 1.05]} />
    <directionalLight position={warm ? [220, 70, 300] : [120, 200, 160]} intensity={warm ? 2.1 : 2.3} color={warm ? '#FFA070' : '#FFF2DA'} castShadow
      shadow-mapSize-width={2048} shadow-mapSize-height={2048} shadow-camera-left={-60} shadow-camera-right={60} shadow-camera-top={60} shadow-camera-bottom={-60} shadow-camera-near={10} shadow-camera-far={900} />
    <directionalLight position={[-150, 100, -200]} intensity={0.5} color={warm ? '#8A7AC8' : '#A8C8FF'} />
    <ambientLight intensity={0.28} />
  </>);
};

/** straw target on a stand */
const Target: React.FC<{ at: V3; rotY?: number }> = ({ at, rotY = 0 }) => (
  <group position={at} rotation={[0, rotY, 0]}>
    {[-1, 1].map((sd) => <mesh key={sd} position={[sd * 1.4, 2.4, 0.4]} rotation={[0.15, 0, 0]} material={toon('#6A4A2A')}><cylinderGeometry args={[0.15, 0.18, 5, 6]} /></mesh>)}
    {[['#E8D8A0', 2.2], ['#C8202A', 1.6], ['#F4EEE2', 1.05], ['#C8202A', 0.5]].map(([c, r], i) => <mesh key={i} position={[0, 4, -0.1 - i * 0.05]} rotation={[Math.PI / 2, 0, 0]} material={toon(c as string)}><cylinderGeometry args={[r as number, r as number, 0.5, 28]} /></mesh>)}
  </group>
);

/** Hastinapur archery ground: targets, banners, palace domes beyond */
export const ArcheryGround: React.FC<{ f: number; time?: SkyTime }> = ({ f, time = 'day' }) => {
  const ground = useGround(['#7AA448', '#6A9440', '#94B85A']);
  return (
    <group>
      <Sun time={time} /><Clouds f={f} time={time} radius={620} height={150} />
      <mesh geometry={ground} material={toon('#ffffff', { vc: true, flat: true })} receiveShadow />
      <Birds3D f={f} centre={[0, 0, 30]} n={14} r={26} h={13} />
      <mesh position={[0, 0.05, 20]} rotation={[-Math.PI / 2, 0, 0]} material={toon('#C8A878')} receiveShadow><planeGeometry args={[30, 70]} /></mesh>
      {[-8, 0, 8].map((x, i) => <Target key={i} at={[x, 0, 46]} />)}
      {[-1, 1].map((sd) => [0, 1, 2, 3].map((k) => <Flag key={sd + '' + k} at={[sd * 17, 10, 4 + k * 14]} f={f + k * 7} w={5} h={3} c={k % 2 ? '#C8202A' : '#F2A020'} />))}
      {[-1, 1].map((sd) => [0, 1, 2, 3].map((k) => <mesh key={'p' + sd + k} position={[sd * 17, 5, 4 + k * 14]} material={toon('#6A4A2A')}><cylinderGeometry args={[0.18, 0.2, 10, 6]} /></mesh>))}
      {/* palace of Hastinapur beyond */}
      <group position={[0, 0, 120]}>
        <mesh position={[0, 6, 0]} material={toon('#E8D8B8')}><boxGeometry args={[110, 12, 8]} /></mesh>
        {Array.from({ length: 12 }, (_, i) => <mesh key={i} position={[-52 + i * 9.5, 13, -4.2]} material={toon('#C8A878')}><boxGeometry args={[4, 2, 0.6]} /></mesh>)}
        <Pavilion at={[0, 12, 0]} s={1.8} /><Pavilion at={[-34, 12, 0]} s={1.1} /><Pavilion at={[34, 12, 0]} s={1.1} />
      </group>
      {[[-32, 30], [34, 36], [-40, 70], [44, 80], [-70, 20], [72, 26]].map(([x, z], i) => <Tree key={i} at={[x, 0, z]} s={1.3} seed={i + 60} />)}
    </group>
  );
};

/** realistic hunting dog (Indian pariah type): deep chest, tucked waist, articulated legs with real joints and paws,
 *  long muzzle, erect ears, curled tail, tan coat with pale chest/belly and darker saddle. Faces -z.
 *  walk = walking cycle; bark 0..1 opens the jaw; arrows = seven arrows packed across the mouth, keeping it shut. */
export const Dog: React.FC<{ at: V3; f: number; rotY?: number; s?: number; bark?: number; arrows?: boolean; walk?: boolean }> = ({ at, f, rotY = 0, s = 1, bark = 0, arrows, walk }) => {
  const sph = useMemo(() => new THREE.SphereGeometry(1, 28, 20), []);
  const tan = toon('#B07A44'), pale = toon('#EAD3AE'), saddle = toon('#7A4E28'), dark = toon('#1E1410');
  const tube = (pts: [number, number, number][], r: number) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((q) => new THREE.Vector3(...q))), 24, r, 10);
  const tail = useMemo(() => tube([[0, 0, 0], [0, 0.6, 0.6], [0, 1.6, 0.9], [0, 2.3, 0.5], [0, 2.4, -0.1]], 0.2), []);
  const neck = useMemo(() => tube([[0, -0.3, 0.3], [0, 0.35, -0.35], [0, 0.8, -0.95]], 0.46), []);
  const jaw = arrows ? 0 : bark * Math.abs(Math.sin(f / 2.5)) * 0.45;
  const ph = f / 4;
  /* one leg: thigh (thick, tapered) -> lower leg -> pastern -> paw. front legs nearly straight, hind legs with a hock */
  const Leg: React.FC<{ x: number; z: number; hind?: boolean; phase: number }> = ({ x, z, hind, phase }) => {
    const sw = walk ? Math.sin(ph + phase) * 0.35 : 0;
    // one continuous limb: hip -> knee/elbow -> hock/wrist -> paw (no separate balloon segments)
    const geoL = useMemo(() => tube(hind
      ? [[0, 0, 0], [0, -0.9, -0.35], [0, -1.7, 0.25], [0, -2.5, 0.35], [0, -2.95, 0.2]]
      : [[0, 0, 0], [0, -1.0, 0.05], [0, -2.0, 0.0], [0, -2.7, -0.05], [0, -2.95, -0.15]], 0.17), [hind]);
    return (
      <group position={[x, 3.0, z]} rotation={[sw, 0, 0]}>
        <mesh geometry={sph} material={tan} scale={hind ? [0.38, 0.9, 0.62] : [0.3, 0.8, 0.45]} position={[0, -0.45, hind ? -0.05 : 0]} />
        <mesh geometry={geoL} material={tan} />
        <mesh geometry={sph} material={pale} scale={[0.22, 0.12, 0.32]} position={[0, -2.98, hind ? 0.05 : -0.3]} />
      </group>
    );
  };
  return (
    <group position={at} rotation={[0, rotY, 0]} scale={s}>
      {/* torso: deep chest + tucked waist + rump */}
      <Ink geo={sph} mat={tan} scale={[0.82, 0.98, 1.3]} position={[0, 3.45, -1.05]} w={0.03} />
      <Ink geo={sph} mat={tan} scale={[0.7, 0.72, 2.3]} position={[0, 3.55, 0.05]} w={0.03} />
      <Ink geo={sph} mat={tan} scale={[0.72, 0.82, 1.1]} position={[0, 3.6, 1.15]} w={0.03} />
      <mesh geometry={sph} material={saddle} scale={[0.62, 0.36, 2.1]} position={[0, 4.12, 0.1]} />
      <mesh geometry={sph} material={pale} scale={[0.56, 0.72, 0.6]} position={[0, 3.2, -1.9]} />
      <mesh geometry={sph} material={pale} scale={[0.5, 0.3, 1.3]} position={[0, 2.82, -0.2]} />
      {/* neck + head */}
      <group position={[0, 4.0, -1.75]}>
        <mesh geometry={neck} material={tan} />
        <group position={[0, 1.0, -1.3]} rotation={[-0.1 + (walk ? Math.sin(ph * 2) * 0.03 : 0), 0, 0]}>
          <Ink geo={sph} mat={tan} scale={[0.72, 0.68, 0.82]} w={0.03} />
          {/* muzzle (upper) */}
          <mesh geometry={sph} material={tan} scale={[0.4, 0.32, 0.78]} position={[0, -0.18, -0.95]} />
          <mesh geometry={sph} material={pale} scale={[0.36, 0.22, 0.62]} position={[0, -0.3, -1.08]} />
          <mesh geometry={sph} material={dark} scale={[0.17, 0.13, 0.12]} position={[0, -0.08, -1.7]} />
          {/* lower jaw */}
          <group position={[0, -0.38, -0.55]} rotation={[jaw, 0, 0]}><mesh geometry={sph} material={pale} scale={[0.3, 0.13, 0.62]} position={[0, -0.04, -0.5]} />
            {jaw > 0.05 && <mesh geometry={sph} material={toon('#C8505A')} scale={[0.2, 0.06, 0.4]} position={[0, 0.06, -0.55]} />}</group>
          {/* eyes with catch-light, brows */}
          {[-1, 1].map((sd) => <group key={sd} position={[sd * 0.34, 0.12, -0.62]}>
            <mesh geometry={sph} material={toon('#3A220E')} scale={[0.11, 0.1, 0.06]} />
            <mesh geometry={sph} material={toon('#FFFFFF')} scale={0.03} position={[0.03, 0.03, -0.05]} />
            <mesh geometry={sph} material={saddle} scale={[0.14, 0.04, 0.05]} position={[0, 0.13, 0.01]} rotation={[0, 0, sd * 0.2]} /></group>)}
          {/* erect ears */}
          {[-1, 1].map((sd) => <group key={'e' + sd} position={[sd * 0.42, 0.55, 0.05]} rotation={[0.15, 0, sd * -0.25]}>
            <mesh material={tan}><coneGeometry args={[0.28, 0.75, 4]} /></mesh>
            <mesh position={[0, -0.05, -0.06]} material={toon('#E8B898')}><coneGeometry args={[0.16, 0.5, 4]} /></mesh></group>)}
          {/* seven arrows packed across the mouth (shut) */}
          {arrows && Array.from({ length: 7 }, (_, k) => <group key={k} position={[0, -0.34 + (k % 2) * 0.07, -0.72 - k * 0.12]} rotation={[0, 0, Math.PI / 2 + (k - 3) * 0.09]}>
            <mesh material={toon('#8A6A3A')}><cylinderGeometry args={[0.035, 0.035, 2.6, 5]} /></mesh>
            <mesh position={[0, 1.38, 0]} material={toon('#B8B8C0')}><coneGeometry args={[0.07, 0.22, 6]} /></mesh>
            <mesh position={[0, -1.2, 0]} material={toon(k % 2 ? '#E8E0D0' : '#C8202A')}><boxGeometry args={[0.02, 0.4, 0.18]} /></mesh></group>)}
        </group>
      </group>
      {/* legs */}
      <Leg x={-0.5} z={-1.45} phase={0} /><Leg x={0.5} z={-1.45} phase={Math.PI} />
      <Leg x={-0.5} z={1.4} hind phase={Math.PI} /><Leg x={0.5} z={1.4} hind phase={0} />
      {/* curled tail */}
      <group position={[0, 3.95, 2.15]} rotation={[0.2 + (walk ? Math.sin(ph * 2) * 0.15 : Math.sin(f / 6) * 0.1), 0, 0]}><mesh geometry={tail} material={tan} /><mesh geometry={sph} material={pale} scale={0.24} position={[0, 2.4, -0.1]} /></group>
    </group>
  );
};

/** Kurukshetra camp at night: dark field, tents, torches, campfires, chariots, flags */
export const KurukshetraNight: React.FC<{ f: number }> = ({ f }) => {
  const ground = useGround(['#4A3A30', '#3A2E26', '#5A4636'], 80, 30);
  const tent = useMemo(() => new THREE.ConeGeometry(5, 7, 6), []);
  return (
    <group>
      <hemisphereLight args={['#5A6AB8', '#1A1018', 0.55]} />
      <directionalLight position={[-120, 200, 120]} intensity={0.6} color="#9AB0FF" />
      <pointLight position={[0, 6, 10]} intensity={160} distance={90} decay={1.6} color="#FF9A40" castShadow />
      <ambientLight intensity={0.2} color="#8A8AC8" />
      <Clouds f={f} time="night" n={6} radius={600} height={150} />
      <mesh geometry={ground} material={toon('#ffffff', { vc: true, flat: true })} receiveShadow />
      {[[-24, 30], [-10, 42], [12, 38], [28, 26], [-36, 60], [36, 64], [0, 70]].map(([x, z], i) => <group key={i} position={[x, 3.5, z]}>
        <Ink geo={tent} mat={toon(i % 2 ? '#E8DCC0' : '#D8C8A0', { flat: true })} w={0.03} />
        <mesh position={[0, 4.6, 0]} material={toon('#6A4A2A')}><cylinderGeometry args={[0.1, 0.1, 3, 5]} /></mesh>
        <Flag at={[0.1, 6.4, 0]} f={f + i * 9} w={2.4} h={1.4} c={i % 2 ? '#C8202A' : '#F2A020'} /></group>)}
      {[[-8, 6], [9, 8], [-16, 18], [18, 20]].map(([x, z], i) => <group key={'t' + i} position={[x, 0, z]}>
        <mesh position={[0, 3, 0]} material={toon('#4A3020')}><cylinderGeometry args={[0.15, 0.2, 6, 6]} /></mesh>
        <Flame at={[0, 6.4, 0]} f={f} s={0.6} seed={i} glow={1.3} /></group>)}
      <group position={[0, 0, 12]}><mesh position={[0, 0.4, 0]} material={toon('#3A2A20')}><cylinderGeometry args={[2.2, 2.4, 0.8, 10]} /></mesh><Flame at={[0, 1, 0]} f={f} s={1.1} seed={5} glow={1.5} /></group>
      {[[-30, 12], [30, 14]].map(([x, z], i) => <group key={'c' + i} position={[x, 0, z]} rotation={[0, i ? -0.5 : 0.5, 0]}>
        <mesh position={[0, 3.2, 0]} material={toon('#6A4220')}><boxGeometry args={[5, 2.4, 4]} /></mesh>
        {[-1, 1].map((sd) => <mesh key={sd} position={[sd * 2.8, 2.2, 0]} rotation={[0, 0, Math.PI / 2]} material={toon('#5A3418')}><torusGeometry args={[2.1, 0.25, 6, 20]} /></mesh>)}
        <mesh position={[0, 7.5, 1.6]} material={toon('#6A4A2A')}><cylinderGeometry args={[0.1, 0.1, 6, 5]} /></mesh>
        <Flag at={[0.1, 10, 1.6]} f={f} w={3} h={2} c={GOLD} /></group>)}
      {Array.from({ length: 40 }, (_, i) => <mesh key={'s' + i} position={[(hash(i, 1) - 0.5) * 900, 180 + hash(i, 2) * 200, 500 + hash(i, 3) * 300]}><sphereGeometry args={[0.8 + hash(i, 4), 6, 6]} /><meshBasicMaterial color="#FFF6D8" fog={false} /></mesh>)}
    </group>
  );
};

/** Ekalavya's temple at Khandsa (Gurugram): small one-room white shrine with saffron flag, murti inside, village around */
export const KhandsaTemple: React.FC<{ f: number; children?: React.ReactNode }> = ({ f, children }) => {
  const ground = useGround(['#B89A6A', '#A88A5A', '#C8AA7A'], 60, 20);
  return (
    <group>
      <Sun time="day" /><Clouds f={f} time="day" radius={600} height={150} /><SunGlow at={[-300, 260, 1200]} time="day" size={60} />
      <Birds3D f={f} centre={[0, 0, 25]} n={14} r={26} h={13} />
      <mesh geometry={ground} material={toon('#ffffff', { vc: true, flat: true })} receiveShadow />
      <group position={[0, 0, 14]}>
        <mesh position={[0, 0.6, 0]} material={toon('#E8E2D6')} receiveShadow castShadow><boxGeometry args={[14, 1.2, 12]} /></mesh>
        {/* walls with an open front */}
        <mesh position={[0, 5.2, 4]} material={toon('#F6F2EA')} castShadow><boxGeometry args={[10, 8, 0.8]} /></mesh>
        {[-1, 1].map((sd) => <mesh key={sd} position={[sd * 4.6, 5.2, 0]} material={toon('#F6F2EA')} castShadow><boxGeometry args={[0.8, 8, 8.8]} /></mesh>)}
        {[-1, 1].map((sd) => <mesh key={'pl' + sd} position={[sd * 3.6, 5.2, -4.2]} material={toon('#F0E6D0')}><boxGeometry args={[1.6, 8, 0.8]} /></mesh>)}
        <mesh position={[0, 9.6, -0.2]} material={toon('#EFE8DA')}><boxGeometry args={[10.6, 1, 9.6]} /></mesh>
        {[0, 1, 2].map((k) => <mesh key={k} position={[0, 10.8 + k * 1.5, 0]} material={toon(k === 2 ? '#E8822A' : '#F6F2EA', { flat: true })}><cylinderGeometry args={[3.6 - k * 1.1, 4.2 - k * 1.1, 1.6, 8]} /></mesh>)}
        <mesh position={[0, 15.4, 0]} material={toon(GOLD)}><coneGeometry args={[0.6, 2.2, 8]} /></mesh>
        <mesh position={[0, 18, 0]} material={toon('#6A4A2A')}><cylinderGeometry args={[0.08, 0.08, 6, 5]} /></mesh>
        <Flag at={[0.1, 20, 0]} f={f} w={3.4} h={2} c="#F2731C" />
        <mesh position={[0, 1.4, -5.6]} material={toon('#D8CFC0')}><boxGeometry args={[6, 0.4, 2]} /></mesh>
        <pointLight position={[0, 6, -1]} intensity={20} distance={20} decay={1.6} color="#FFC070" />
        {children}
      </group>
      {[[-26, 30, 0.6], [24, 34, -0.4], [-38, 6, 0.3], [40, 10, -0.2]].map(([x, z, r], i) => <group key={i} position={[x, 0, z]} rotation={[0, r, 0]}>
        <mesh position={[0, 3, 0]} material={toon(['#E8C8A0', '#D8B890', '#F0D8B0', '#C8A880'][i])} castShadow><boxGeometry args={[9, 6, 7]} /></mesh>
        <mesh position={[0, 6.4, 0]} material={toon('#9A5A3A', { flat: true })}><boxGeometry args={[9.6, 0.8, 7.6]} /></mesh></group>)}
      {[[-14, 34], [16, 40], [-48, 40], [50, 46], [0, 60]].map(([x, z], i) => <Tree key={'tr' + i} at={[x, 0, z]} s={1.2} seed={i + 80} kind={i === 4 ? 'banyan' : 'round'} />)}
    </group>
  );
};
```

<!-- FILE: src/toon/coast.tsx -->
```tsx
// Coastal / temple-ground environment kit (Puran Paper style): sand ground, rangoli, coconut palms, smoke puffs, falling leaves, snow, god-ray beam
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { toon, canvasTex, glowTex, V3 } from './kit3d';
const hash = (i: number, k = 1) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };
/** warm sand with soft streaks and pebbles */
export const sandTex = () => canvasTex('sand', 512, (c, S) => {
  c.fillStyle = '#D9A86A'; c.fillRect(0, 0, S, S);
  for (let i = 0; i < 900; i++) { c.fillStyle = i % 3 ? 'rgba(170,115,60,0.18)' : 'rgba(245,205,150,0.25)'; c.beginPath(); c.ellipse(hash(i) * S, hash(i, 2) * S, 6 + hash(i, 3) * 26, 2 + hash(i, 4) * 5, hash(i, 5) * 3, 0, 7); c.fill(); }
  for (let i = 0; i < 160; i++) { c.fillStyle = 'rgba(120,80,45,0.5)'; c.beginPath(); c.arc(hash(i, 6) * S, hash(i, 7) * S, 1 + hash(i, 8) * 2.5, 0, 7); c.fill(); }
});
export const SandGround: React.FC<{ size?: number }> = ({ size = 900 }) => {
  const t = sandTex(); t.repeat.set(size / 40, size / 40);
  return <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow material={toon('#FFFFFF', { map: t, key: 'sandG' })}><planeGeometry args={[size, size]} /></mesh>;
};
/** big ritual rangoli: concentric red / white / green rings, petals and diyas around */
export const Rangoli: React.FC<{ at?: V3; r?: number; f: number }> = ({ at = [0, 0, 0], r = 9, f }) => <group position={at}>
  {[[r, r - 0.5, '#C8202A'], [r - 0.9, r - 1.3, '#FBF7EE'], [r - 2.2, r - 2.8, '#2E9A4A'], [r - 3.6, r - 4.0, '#F2C020'], [r - 5.2, r - 5.8, '#C8202A']].map(([a, b, c], i) =>
    <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03 + i * 0.002, 0]} material={toon(c as string)}><ringGeometry args={[b as number, a as number, 64]} /></mesh>)}
  {Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * Math.PI * 2, rr = r - 3.0; return <mesh key={'p' + i} rotation={[-Math.PI / 2, 0, -a]} position={[Math.cos(a) * rr, 0.04, Math.sin(a) * rr]} scale={[0.5, 1.1, 1]} material={toon(i % 2 ? '#E8501E' : '#FBF7EE')}><circleGeometry args={[0.6, 12]} /></mesh>; })}
  {Array.from({ length: 20 }, (_, i) => { const a = (i / 20) * Math.PI * 2; return <group key={'d' + i} position={[Math.cos(a) * (r + 0.8), 0, Math.sin(a) * (r + 0.8)]}>
    <mesh position={[0, 0.2, 0]} material={toon('#A8501E')}><cylinderGeometry args={[0.35, 0.2, 0.4, 12]} /></mesh>
    <mesh position={[0, 0.65 + Math.sin(f / 4 + i) * 0.04, 0]} scale={[0.14, 0.32, 0.14]} material={toon('#FFC040', { emissive: '#FF9A20', ei: 0.9 })}><coneGeometry args={[1, 1, 8]} /></mesh></group>; })}
</group>;
/** coconut palm: curved segmented trunk, drooping fronds, coconuts; sways in the wind */
export const Palm: React.FC<{ at: V3; h?: number; lean?: number; rotY?: number; f: number; seed?: number }> = ({ at, h = 18, lean = 0.25, rotY = 0, f, seed = 0 }) => {
  const trunk = useMemo(() => new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0, 0), new THREE.Vector3(lean * h * 0.15, h * 0.35, 0), new THREE.Vector3(lean * h * 0.45, h * 0.7, 0), new THREE.Vector3(lean * h * 0.6, h, 0)]), 30, 0.45, 8), [h, lean]);
  const frond = useMemo(() => { const s = new THREE.Shape(); s.moveTo(0, 0); s.quadraticCurveTo(0.9, 3.5, 0, 7.5); s.quadraticCurveTo(-0.9, 3.5, 0, 0); return new THREE.ShapeGeometry(s, 8); }, []);
  const sway = Math.sin(f / 35 + seed) * 0.05;
  const top: V3 = [lean * h * 0.6, h, 0];
  return <group position={at} rotation={[0, rotY, sway]}>
    <mesh geometry={trunk} material={toon('#8A6A44')} castShadow />
    {Array.from({ length: Math.floor(h / 1.4) }, (_, i) => { const t = i / (h / 1.4); return <mesh key={i} position={[lean * h * 0.6 * t * t, t * h, 0]} rotation={[Math.PI / 2, 0, 0]} material={toon('#6E5232')}><torusGeometry args={[0.47, 0.07, 6, 16]} /></mesh>; })}
    <group position={top}>
      {Array.from({ length: 9 }, (_, i) => { const a = (i / 9) * Math.PI * 2 + seed; return <group key={'f' + i} rotation={[0, a, 0]}><mesh geometry={frond} rotation={[-(1.0 + hash(i, seed + 3) * 0.6) - Math.sin(f / 22 + i) * 0.05, 0, 0]} material={toon(i % 2 ? '#3E9A3A' : '#2E8030', { side: THREE.DoubleSide })} /></group>; })}
      {[0, 1, 2].map((k) => <mesh key={'c' + k} position={[Math.cos(k * 2.1) * 0.55, -0.6, Math.sin(k * 2.1) * 0.55]} material={toon('#6A8A2E')}><sphereGeometry args={[0.42, 12, 10]} /></mesh>)}
    </group>
  </group>;
};
/** grove of palms placed in a ring / band around a centre, leaving the middle open */
export const PalmGrove: React.FC<{ f: number; n?: number; r0?: number; r1?: number; centre?: V3; seed?: number; arc?: [number, number] }> = ({ f, n = 30, r0 = 26, r1 = 70, centre = [0, 0, 0], seed = 1, arc = [0, Math.PI * 2] }) => <>
  {Array.from({ length: n }, (_, i) => { const a = arc[0] + hash(i, seed) * (arc[1] - arc[0]), r = r0 + hash(i, seed + 1) * (r1 - r0);
    return <Palm key={i} f={f} seed={i} at={[centre[0] + Math.cos(a) * r, 0, centre[2] + Math.sin(a) * r]} h={14 + hash(i, seed + 2) * 10} lean={0.1 + hash(i, seed + 3) * 0.35} rotY={hash(i, seed + 4) * 6.28} />; })}
</>;
/** cartoon smoke puffs rising from a point */
export const SmokePuffs: React.FC<{ at: V3; f: number; n?: number; s?: number }> = ({ at, f, n = 6, s = 1 }) => <group position={at}>
  {Array.from({ length: n }, (_, i) => { const t = ((f / 90 + i / n) % 1); return <mesh key={i} position={[Math.sin(i * 2.3) * 0.8 * s + t * 1.5 * s, t * 9 * s, Math.cos(i * 1.7) * 0.6 * s]} scale={(0.9 + t * 1.8) * s} material={toon(t > 0.6 ? '#C8C8CC' : '#9A9AA2')}><sphereGeometry args={[1, 12, 10]} /></mesh>; })}
</group>;
/** falling, tumbling leaves (green + yellow) around a centre */
export const Leaves3D: React.FC<{ f: number; centre?: V3; r?: number; h?: number; n?: number }> = ({ f, centre = [0, 0, 0], r = 16, h = 26, n = 60 }) => {
  const geo = useMemo(() => { const s = new THREE.Shape(); s.moveTo(0, 0); s.quadraticCurveTo(0.35, 0.5, 0, 1.1); s.quadraticCurveTo(-0.35, 0.5, 0, 0); return new THREE.ShapeGeometry(s, 4); }, []);
  const mats = useMemo(() => ['#4E9A3A', '#7AB43A', '#E8B030', '#C8902A'].map((c) => new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide })), []);
  return <group position={centre}>{Array.from({ length: n }, (_, i) => { const t = ((f / 260 + hash(i, 9)) % 1);
    return <mesh key={i} geometry={geo} material={mats[i % 4]} position={[(hash(i) - 0.5) * r * 2 + Math.sin(f / 30 + i) * 1.5, h * (1 - t), (hash(i, 2) - 0.5) * r * 2]} rotation={[f / 20 + i, f / 27 + i * 2, f / 33]} />; })}</group>;
};
/** snow / sleet streaks for Kailash weather */
export const Snow: React.FC<{ f: number; centre?: V3; r?: number; h?: number; n?: number }> = ({ f, centre = [0, 0, 0], r = 20, h = 30, n = 160 }) => {
  const geo = useMemo(() => new THREE.BoxGeometry(0.06, 0.9, 0.06), []), mat = useMemo(() => new THREE.MeshBasicMaterial({ color: '#FFFFFF', transparent: true, opacity: 0.8 }), []);
  return <group position={centre}>{Array.from({ length: n }, (_, i) => { const t = ((f / 40 + hash(i, 4)) % 1); return <mesh key={i} geometry={geo} material={mat} position={[(hash(i) - 0.5) * r * 2 + t * 4, h * (1 - t), (hash(i, 2) - 0.5) * r * 2]} rotation={[0, 0, 0.35]} />; })}</group>;
};
/** divine light column from the sky onto a point */
export const GodRay: React.FC<{ at: V3; f: number; k?: number; h?: number }> = ({ at, f, k = 1, h = 120 }) => <group position={at}>
  <mesh position={[0, h / 2, 0]}><cylinderGeometry args={[3.2 * k, 5.5 * k, h, 32, 1, true]} /><meshBasicMaterial color="#FFF6D8" transparent opacity={0.16 * k} side={THREE.DoubleSide} depthWrite={false} blending={THREE.AdditiveBlending} /></mesh>
  <mesh position={[0, h / 2, 0]}><cylinderGeometry args={[1.4 * k, 2.4 * k, h, 24, 1, true]} /><meshBasicMaterial color="#FFFFFF" transparent opacity={0.22 * k} side={THREE.DoubleSide} depthWrite={false} blending={THREE.AdditiveBlending} /></mesh>
  <sprite position={[0, 6, 0]} scale={[26 * k, 26 * k, 1]}><spriteMaterial map={glowTex()} color="#FFF0C0" transparent opacity={0.4 * k} depthWrite={false} blending={THREE.AdditiveBlending} /></sprite>
</group>;
```

<!-- FILE: src/toon/storm.tsx -->
```tsx
// Stylised storm (latest Mahadev reference reel): flat layered cloud puffs with glowing rim lines, rain streaks, branching lightning + flash
import React, { useMemo } from 'react';
import * as THREE from 'three';
import { V3, glowTex } from './kit3d';
const hash = (i: number, k = 1) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };
const basic = (c: string, o = 1, add = false) => new THREE.MeshBasicMaterial({ color: c, transparent: o < 1 || add, opacity: o, depthWrite: !add, side: THREE.DoubleSide, blending: add ? THREE.AdditiveBlending : THREE.NormalBlending });
/** one bank of cartoon cloud puffs facing the camera (-z), with a glowing rim on each puff's upper edge */
export const CloudBank: React.FC<{ at?: V3; w?: number; n?: number; r?: number; fill?: string; dark?: string; rim?: string; f: number; seed?: number; drift?: number }> =
  ({ at = [0, 0, 0], w = 60, n = 14, r = 5, fill = '#E07A34', dark = '#A84A1E', rim = '#FFF08A', f, seed = 1, drift = 0.02 }) => {
  const disc = useMemo(() => new THREE.CircleGeometry(1, 40), []);
  const arcG = useMemo(() => new THREE.RingGeometry(0.93, 1.0, 40, 1, Math.PI * 0.08, Math.PI * 0.84), []);
  const mFill = useMemo(() => basic(fill), [fill]), mDark = useMemo(() => basic(dark), [dark]), mRim = useMemo(() => basic(rim), [rim]);
  return <group position={[at[0] + Math.sin(f / 90 + seed) * drift * 40, at[1], at[2]]}>
    {Array.from({ length: n }, (_, i) => {
      const x = (i / (n - 1) - 0.5) * w + (hash(i, seed) - 0.5) * r, y = Math.abs(Math.sin(i * 1.7 + seed)) * r * 0.9, s = r * (0.7 + hash(i, seed + 2) * 0.6), z = -hash(i, seed + 3) * 0.6;
      return <group key={i} position={[x, y, z]}>
        <mesh geometry={disc} material={mDark} position={[0.25 * s, -0.25 * s, 0.05]} scale={s * 1.02} />
        <mesh geometry={disc} material={mFill} scale={s} />
        <mesh geometry={arcG} material={mRim} position={[0, 0, -0.02]} scale={s} />
      </group>;
    })}
    <mesh material={mFill} position={[0, -r * 0.9, 0.1]} scale={[w + r * 2, r * 1.6, 1]}><planeGeometry /></mesh>
  </group>;
};
/** several banks at different depths = parallax storm sky */
export const StormSky: React.FC<{ f: number; centre?: V3; mood?: 'krodh' | 'dark' }> = ({ f, centre = [0, 0, 0], mood = 'krodh' }) => {
  const P = mood === 'krodh' ? { fill: '#D9702E', dark: '#9A4018', rim: '#FFE98A', fill2: '#B8561E', dark2: '#7A3010' } : { fill: '#5A5A78', dark: '#3A3A54', rim: '#C8D8FF', fill2: '#46465E', dark2: '#2E2E44' };
  return <group position={centre}>
    <CloudBank f={f} at={[0, 34, 70]} w={150} n={16} r={11} fill={P.fill2} dark={P.dark2} rim={P.rim} seed={7} />
    <CloudBank f={f} at={[0, 18, 45]} w={110} n={14} r={8} fill={P.fill} dark={P.dark} rim={P.rim} seed={3} />
    <CloudBank f={f} at={[0, -2, 22]} w={70} n={12} r={5.5} fill={P.fill} dark={P.dark} rim={P.rim} seed={11} />
  </group>;
};
/** diagonal rain streaks */
export const Rain: React.FC<{ f: number; centre?: V3; r?: number; h?: number; n?: number; color?: string }> = ({ f, centre = [0, 0, 0], r = 30, h = 40, n = 220, color = '#FFD8B0' }) => {
  const geo = useMemo(() => new THREE.BoxGeometry(0.05, 2.2, 0.05), []), mat = useMemo(() => basic(color, 0.45), [color]);
  return <group position={centre}>{Array.from({ length: n }, (_, i) => { const t = ((f / 14 + hash(i, 4)) % 1); return <mesh key={i} geometry={geo} material={mat} position={[(hash(i) - 0.5) * r * 2 + t * 5, h * (1 - t) - 5, (hash(i, 2) - 0.2) * r]} rotation={[0, 0, 0.2]} />; })}</group>;
};
/** branching lightning bolt from (top) to (bottom); visible while f is inside [at, at+len], flickering */
export const Lightning: React.FC<{ f: number; from: V3; to: V3; at: number; len?: number; seed?: number; color?: string }> = ({ f, from, to, at, len = 10, seed = 1, color = '#FFF6D0' }) => {
  const segs = useMemo(() => {
    const pts: THREE.Vector3[] = []; const A = new THREE.Vector3(...from), B = new THREE.Vector3(...to); const N = 14;
    for (let i = 0; i <= N; i++) { const p = A.clone().lerp(B, i / N); if (i > 0 && i < N) p.x += (hash(i, seed) - 0.5) * 6; pts.push(p); }
    const branches: THREE.Vector3[][] = [];
    for (let b = 0; b < 3; b++) { const k = 3 + Math.floor(hash(b, seed + 9) * 8); const s = pts[k].clone(); const br = [s];
      for (let j = 1; j < 5; j++) br.push(s.clone().add(new THREE.Vector3((hash(j + b, seed) - 0.3) * 5 * j * (b % 2 ? 1 : -1), -j * 3, 0))); branches.push(br); }
    const strip = (P: THREE.Vector3[], w: number) => { const pos: number[] = []; for (let i = 0; i < P.length - 1; i++) { const a = P[i], c = P[i + 1]; const d = c.clone().sub(a); const nrm = new THREE.Vector3(-d.y, d.x, 0).normalize().multiplyScalar(w);
      pos.push(a.x - nrm.x, a.y - nrm.y, a.z, a.x + nrm.x, a.y + nrm.y, a.z, c.x + nrm.x, c.y + nrm.y, c.z, a.x - nrm.x, a.y - nrm.y, a.z, c.x + nrm.x, c.y + nrm.y, c.z, c.x - nrm.x, c.y - nrm.y, c.z); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); return g; };
    return { main: strip(pts, 0.32), glow: strip(pts, 0.95), br: branches.map((b) => strip(b, 0.14)) };
  }, [from[0], from[1], to[0], to[1], seed]);
  const k = f - at; if (k < 0 || k > len) return null;
  const vis = k < 2 || (k > 3 && k < 6) || (k > 7 && k < 8.5) ? 1 : 0.25;
  return <group>
    <mesh geometry={segs.glow} material={basic('#FFD890', 0.5 * vis, true)} />
    <mesh geometry={segs.main} material={basic(color, vis)} />
    {segs.br.map((g, i) => <mesh key={i} geometry={g} material={basic(color, 0.85 * vis)} />)}
    <sprite position={[to[0], to[1] + 2, to[2]]} scale={[18, 18, 1]}><spriteMaterial map={glowTex()} color="#FFE8B0" transparent opacity={0.6 * vis} depthWrite={false} blending={THREE.AdditiveBlending} /></sprite>
  </group>;
};
```
