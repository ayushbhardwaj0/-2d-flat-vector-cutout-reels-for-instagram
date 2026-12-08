import React from 'react';
import { Composition } from 'remotion';
import { Video } from './Video';
import { FPS, T } from './theme';
import { TOTAL } from './data';
import { CosmosDemo, COSMOS_TOTAL } from './cosmos';
import { BadriDemo, BADRI_TOTAL } from './badri-demo';
export const Root: React.FC = () => (<>
  <Composition id="StoryVideo" component={Video} durationInFrames={T(TOTAL)} fps={FPS} width={1080} height={1920} />
  <Composition id="CosmosDemo" component={CosmosDemo} durationInFrames={COSMOS_TOTAL} fps={30} width={1080} height={1920} />
  <Composition id="BadriDemo" component={BadriDemo} durationInFrames={BADRI_TOTAL} fps={30} width={1080} height={1920} />
</>);
