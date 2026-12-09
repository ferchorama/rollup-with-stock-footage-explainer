import React from 'react';
import {Composition} from 'remotion';
import {Film, TOTAL} from './Film';
export const Root: React.FC = () => (
  <Composition id="Film" component={Film} durationInFrames={Math.round(TOTAL * 30)} fps={30} width={1080} height={1920} />
);
