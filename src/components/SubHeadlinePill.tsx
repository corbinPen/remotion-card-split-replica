import React from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';
import { FONT_CJK } from '../fonts';

interface SubHeadlinePillProps {
  text: string;
  stageOpacity: number;
}

export const SubHeadlinePill: React.FC<SubHeadlinePillProps> = ({
  text,
  stageOpacity,
}) => {
  const frame = useCurrentFrame();

  const introOpacity = interpolate(frame, [0, 7], [0.25, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const zoomProgress = interpolate(frame, [8, 35], [0, 1], {
    easing: Easing.inOut(Easing.quad),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const scale = interpolate(zoomProgress, [0, 1], [1.2, 1]);
  const translateY = interpolate(zoomProgress, [0, 1], [-27, 0]);

  return (
    <div
      style={{
        position: 'absolute',
        top: 145,
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'center',
        opacity: introOpacity * stageOpacity,
        transform: `translateY(${translateY}px) scale(${scale})`,
        transformOrigin: 'center center',
        zIndex: 20,
      }}
    >
      <div
        style={{
          minWidth: 340,
          height: 48,
          padding: '0 32px',
          borderRadius: 999,
          backgroundColor: '#6630F8',
          border: '2px solid #FFFFFF',
          boxShadow: '0 0 18px rgba(102, 48, 248, 0.32)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxSizing: 'border-box',
        }}
      >
        <span
          style={{
            fontFamily: FONT_CJK,
            fontSize: 26,
            fontWeight: 700,
            color: '#FFFFFF',
            lineHeight: 1,
            letterSpacing: '0.02em',
            transform: 'translateY(-1px)',
          }}
        >
          {text}
        </span>
      </div>
    </div>
  );
};
