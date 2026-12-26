# Camera, transitions, VFX and sound of a strong 2.5D reel

Measured from a 73 s, 9:16 Hindi mythology reel the user sent on 26 Dec 2026 and asked to use as the level for the next videos. **Take the craft, never its characters, pictures, wording, watermark or audio.** Everything here is made with our own code.

## Rhythm
- About 25 shots in 73 s, a new picture every 2-4 s, and something moves inside every one of them: a ring, a burst, a turn of the head, a push of the camera.
- The most shocking picture is the first frame (0-3 s), already in motion. The source book comes only after it, at 8 s.
- The last second dives through light streaks back into the first picture, so the reel loops.
- Loud and quiet alternate: explosion, then a dark still shot held 3-4 s with only a heartbeat, then the bright entrance of the goddess. Hold one long silence per reel at the saddest or most shocking point.

## Close-ups: one every 3-4 shots
| Kind | How it is framed | When |
|---|---|---|
| Macro object | A rope 1/3 of the frame wide, insects as big as a fist, blurred leaves and bokeh behind | the small thing the story turns on |
| Eye only | One eye fills the frame, iris glows, flames rise off the lid, slow push in | rage, the reveal of power |
| Face, chest up | Face in the upper half, title at the chest | first look at a character, shock, grief |
| Weapon and hand | Hand and disc in front, face half out of the frame, camera slides hand -> face | four arms, weapons |
| Giant foot | A foot slams from the top, small people jump aside | crushing, pride |
| Hero from the feet up | Starts at the boots in dust, tilts up 1.2 s to the face, ends in a close-up | entrance of a villain |

## Camera
- Every shot has a slow push in or pull out (5-12 % in 2 s). No frame is ever still.
- Tilt up for power, slide sideways from one shocked face to the next, pull back from a body to show it is alone.
- On a hit the camera shakes for 0.2-0.3 s and stops. After a dive (`warp`) the new shot starts 15 % too close and settles.
- Depth: something blurred and close to the lens (branch, chain, shoulder), the figure sharp, the place soft behind.

## Places and light
- One place, two moods: the same garden is gold and green with sun rays, and teal-black when the lights go out, lit only by one light in the picture. Reuse the set, change the light.
- Each place owns a colour: garden green-gold, demon grey-green with fire orange, heaven turquoise and red, goddess pink-gold, final temple night blue with small oil lamps. Neighbouring shots never share a colour.
- One light source in the picture explains the light on the figures; thin bright rim on hair and shoulders.
- Rings of small lamps on the floor, hanging lamps that go out one after another, mist over water, banners, petals.

## VFX inside a shot
Ring of light that spreads on every key word; burst with sparks at a hit; bubble shield that later breaks like glass; threads of light forming a net; wave rings from a mouth for a roar; silhouette in the dark that lightning reveals; white silhouette that turns into the character; body crumbling into pieces; dust at the feet with glowing cracks in the ground.

## Transitions: chosen by the story, never at random
Write them in `web/story.js` on the NEW shot (`in`) and give the shot before it `out:'none'`. Both pictures stay alive during the change. `'portal'`, or with centre and seconds `'portal@.5,.62@.6'` (x,y from the bottom left).

| Name | What happens | Use it for |
|---|---|---|
| `portal` | a spark bursts and burns a hole open | light, magic, out of a lamp |
| `swirl` | the picture turns into a whirlpool | boon, time, dream |
| `tear` | lightning splits the picture | anger, enter the enemy |
| `smoke` | a cloud rolls across | fear, silence, someone appears |
| `eye` | an eyelid of light opens | out of an eye close-up, memory |
| `flower` | a lotus blooms and opens | a goddess |
| `cloth` | a red cloth with gold border sweeps past | grace, journey |
| `warp` | dive through streaks of light | into a close-up, far place, loop end |
| `rings` | golden rings spread | voice, order, mantra |
| `burn` | fire climbs from the ground | destruction |

- Length 0.4-0.7 s. It starts on the last word of the old sentence, so the new picture is open when its word is said.
- Put the centre on the thing that causes it: the lamp, the eye, the hand, the wound.
- Do not use the same one twice within 20 s. A plain cut is fine 3-5 times per reel, always on a hit.
- No title may run through a transition: end the old one 0.1 s before, start the new one 0.3 s after.

## Sound
- Measured: background about 11 dB under the voice, jumping up 7-15 dB for a few tenths of a second at hits, with real near-silence between them.
- Clearly heard: heartbeat over the dark still shot (31-35 s), bells and chimes at the goddess (38-40 s), dry tearing and nibbling in the insect close-up (24-28 s), breaking glass when the shield goes (66 s). Low booms and drums carry the rest.
- Every transition has its own sound: `["trans", start, volume, "portal"]` in `story.json` `sfx`, starting 0.1 s before the shot. Volume .15-.3, below the voice; no other whoosh on top of it.
- Action sounds in `sfx.py`: `whoosh suck rip twang shatter gallop swing clang nibble` (string snaps, shield breaks, horse, sword through air, sword hit, insects), with the older `boom crack roar fire heartbeat bell conch damru dhol`.
- The user wants a calm bed: effects belong to things that happen in the picture, lowest while a character speaks.

## Titles in the reel
1-3 words, two colours, below the chest (about 72 % of the height), pop in with blur, stay about 1 s; red for danger, green for a boon, blue and violet for places. Never over a face.

## Check before the final render
`node still.js` at 20, 45 and 70 % of every transition. Look for thin lines, flat blots and a title caught in the middle.
