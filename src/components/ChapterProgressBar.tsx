import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { FONT_CJK } from '../fonts';

interface ChapterProgressBarProps {
  chapters: string[];
  activeIndex: number;
  progressStart: number;
  progressEnd: number;
}

export const ChapterProgressBar: React.FC<ChapterProgressBarProps> = ({
  chapters,
  activeIndex,
  progressStart,
  progressEnd,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const progress = interpolate(
    frame,
    [0, Math.max(1, durationInFrames - 1)],
    [progressStart, progressEnd],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        height: 38,
        backgroundColor: '#646464',
        overflow: 'hidden',
        zIndex: 50,
      }}
    >
      {/* Lavender-purple elapsed progress fill */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          bottom: 0,
          width: `${progress * 100}%`,
          backgroundColor: '#736892',
        }}
      />

      {/* Chapters & vertical dividers */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
        }}
      >
        {chapters.map((label, idx) => {
          const isActive = idx === activeIndex;
          return (
            <React.Fragment key={`${label}-${idx}`}>
              <div
                style={{
                  flex: 1,
                  height: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <span
                  style={{
                    fontFamily: FONT_CJK,
                    fontSize: 21,
                    fontWeight: 900,
                    fontStyle: 'italic',
                    transform: 'skewX(-7deg)',
                    color: isActive ? '#FFFFFF' : '#CFCFCF',
                    letterSpacing: '0.02em',
                    lineHeight: 1,
                    whiteSpace: 'nowrap',
                    textShadow: isActive
                      ? '0 1px 4px rgba(0, 0, 0, 0.35)'
                      : 'none',
                  }}
                >
                  {label}
                </span>
              </div>
              {idx < chapters.length - 1 && (
                <div
                  style={{
                    width: 3,
                    height: 22,
                    backgroundColor: '#FFFFFF',
                    flexShrink: 0,
                  }}
                />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};
