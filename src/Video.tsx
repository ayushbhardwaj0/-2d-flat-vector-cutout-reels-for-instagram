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
