import React from 'react';
import { Composition } from 'remotion';
import { Sadashiv2DSheet, SADA2D_SHEET_N } from './sadashiv2d';
import { RamLak2DSheet, RAMLAK2D_SHEET_N } from './ramlak2d';
import { TridevSheet2D, TRIDEV2D_SHEET_N, BreathTest } from './sheet-tridev2d';
import { Video } from './Video';
import { FPS, T } from './theme';
import { TOTAL } from './data';
import { CosmosDemo, COSMOS_TOTAL } from './cosmos';
import { BadriDemo, BADRI_TOTAL } from './badri-demo';
import { HanumanSheet, HANUMAN_SHEET_N } from './sheet-hanuman';
import { PanchSheet, PANCH_SHEET_N } from './sheet-panch';
import { ShaniThumb } from './thumb-shani';
import { AnnaThumb } from './thumb-anna';
import { VaishnoThumb } from './thumb-vaishno';
import { CutoutTest } from './cutout-test';
import { RamLakThumb } from './thumb-ramlak';
import { RamLak2DThumb } from './thumb-ramlak2d';
import { CutoutExport, CUTOUTS } from './cutout-export';
import { PPTest, PP_TOTAL } from './pp-test';
import { AnnapurnaSheet, ANNA_SHEET_N } from './sheet-annapurna';
import { AnnaFxTest, ANNA_FX_TOTAL } from './anna-fx-test';
import { VaishnoSheet, VAISHNO_SHEET_N } from './sheet-vaishno';
export const Root: React.FC = () => (<>
  <Composition id="Sadashiv2DSheet" component={Sadashiv2DSheet} durationInFrames={SADA2D_SHEET_N * 10} fps={30} width={1080} height={1920} />
  <Composition id="TridevSheet2D" component={TridevSheet2D} durationInFrames={TRIDEV2D_SHEET_N * 10} fps={30} width={1080} height={1920} />
  <Composition id="BreathTest" component={BreathTest} durationInFrames={240} fps={30} width={1080} height={1920} />
  <Composition id="RamLak2DSheet" component={RamLak2DSheet} durationInFrames={RAMLAK2D_SHEET_N * 10} fps={30} width={1080} height={1920} />
  <Composition id="StoryVideo" component={Video} durationInFrames={T(TOTAL)} fps={FPS} width={1080} height={1920} />
  <Composition id="CosmosDemo" component={CosmosDemo} durationInFrames={COSMOS_TOTAL} fps={30} width={1080} height={1920} />
  <Composition id="BadriDemo" component={BadriDemo} durationInFrames={BADRI_TOTAL} fps={30} width={1080} height={1920} />
  <Composition id="PanchSheet" component={PanchSheet} durationInFrames={PANCH_SHEET_N * 10} fps={30} width={1080} height={1920} />
  <Composition id="HanumanSheet" component={HanumanSheet} durationInFrames={HANUMAN_SHEET_N * 10} fps={30} width={1080} height={1920} />
  <Composition id="AnnaFxTest" component={AnnaFxTest} durationInFrames={ANNA_FX_TOTAL} fps={30} width={1080} height={1920} />
  <Composition id="AnnapurnaSheet" component={AnnapurnaSheet} durationInFrames={ANNA_SHEET_N * 10} fps={30} width={1080} height={1920} />
  <Composition id="PPTest" component={PPTest} durationInFrames={PP_TOTAL} fps={30} width={1080} height={1920} />
  <Composition id="CutoutExport" component={CutoutExport} durationInFrames={CUTOUTS.length} fps={30} width={1080} height={1920} />
  <Composition id="RamLak2DThumb" component={RamLak2DThumb} durationInFrames={10} fps={30} width={1080} height={1920} />
  <Composition id="RamLakThumb" component={RamLakThumb} durationInFrames={10} fps={30} width={1080} height={1920} />
  <Composition id="CutoutTest" component={CutoutTest} durationInFrames={90} fps={30} width={1080} height={1920} />
  <Composition id="VaishnoThumb" component={VaishnoThumb} durationInFrames={10} fps={30} width={1080} height={1920} />
  <Composition id="AnnaThumb" component={AnnaThumb} durationInFrames={10} fps={30} width={1080} height={1920} />
  <Composition id="ShaniThumb" component={ShaniThumb} durationInFrames={10} fps={30} width={1080} height={1920} />
  <Composition id="VaishnoSheet" component={VaishnoSheet} durationInFrames={VAISHNO_SHEET_N * 10} fps={30} width={1080} height={1920} />
</>);
