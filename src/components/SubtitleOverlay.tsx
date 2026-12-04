import React from 'react';
import { useCurrentFrame } from 'remotion';
import { FONT_CJK } from '../fonts';

interface SubtitleItem {
  text: string;
  startFrame: number;
  endFrame: number;
}

interface SubtitleOverlayProps {
  subtitles: SubtitleItem[];
}

export const SubtitleOverlay: React.FC<SubtitleOverlayProps> = ({
  subtitles,
}) => {
  const frame = useCurrentFrame();
  const active = subtitles.find(
    (s) => frame >= s.startFrame && frame < s.endFrame
  );

  if (!active) {
    return null;
  }

  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 36,
        display: 'flex',
        justifyContent: 'center',
        zIndex: 40,
        pointerEvents: 'none',
      }}
    >
      <span
        style={{
          fontFamily: FONT_CJK,
          fontSize: 38,
          fontWeight: 900,
          color: '#FFFFFF',
          lineHeight: 1.12,
          letterSpacing: '0.02em',
          WebkitTextStroke: '8px #000000',
          paintOrder: 'stroke fill',
          textShadow: '0 2px 6px rgba(0, 0, 0, 0.9)',
          whiteSpace: 'nowrap',
        }}
      >
        {active.text}
      </span>
    </div>
  );
};
