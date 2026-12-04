import React from 'react';
import { Composition } from 'remotion';
import { CardSplitComposition } from './CardSplitComposition';
import { cardSplitSchema, DEFAULT_CARD_SPLIT_PROPS } from './types';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="CardSplitReplica"
      component={CardSplitComposition}
      durationInFrames={87}
      fps={30}
      width={1280}
      height={720}
      schema={cardSplitSchema}
      defaultProps={DEFAULT_CARD_SPLIT_PROPS}
    />
  );
};
