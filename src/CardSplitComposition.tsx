import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { StarfieldBackground } from './components/StarfieldBackground';
import { TopBadge } from './components/TopBadge';
import { SubHeadlinePill } from './components/SubHeadlinePill';
import { SplitCards } from './components/SplitCards';
import { SubtitleOverlay } from './components/SubtitleOverlay';
import { ChapterProgressBar } from './components/ChapterProgressBar';
import { CardSplitProps } from './types';

export const CardSplitComposition: React.FC<CardSplitProps> = ({
  topBadgeZh,
  topBadgeEn,
  subHeadline,
  initialCardTitle,
  leftCardTitle,
  leftCardSubtitle,
  rightCardTitle,
  rightCardSubtitle,
  centerAccent,
  subtitles,
  chapters,
  activeChapterIndex,
  progressStart,
  progressEnd,
}) => {
  const frame = useCurrentFrame();

  // Phase 5: Smooth stage fade-out on f=81..86 while HUD, stars, and progress bar persist
  const stageOpacity = interpolate(frame, [81, 86], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ backgroundColor: '#000000' }}>
      <StarfieldBackground />
      <TopBadge zh={topBadgeZh} en={topBadgeEn} />
      <SubHeadlinePill text={subHeadline} stageOpacity={stageOpacity} />
      <SplitCards
        initialCardTitle={initialCardTitle}
        leftCardTitle={leftCardTitle}
        leftCardSubtitle={leftCardSubtitle}
        rightCardTitle={rightCardTitle}
        rightCardSubtitle={rightCardSubtitle}
        centerAccent={centerAccent}
        stageOpacity={stageOpacity}
      />
      <SubtitleOverlay subtitles={subtitles} />
      <ChapterProgressBar
        chapters={chapters}
        activeIndex={activeChapterIndex}
        progressStart={progressStart}
        progressEnd={progressEnd}
      />
    </AbsoluteFill>
  );
};
