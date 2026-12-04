import React, { useMemo } from 'react';
import { AbsoluteFill, random, useCurrentFrame, useVideoConfig } from 'remotion';

interface Star {
  x0: number;
  y0: number;
  vx: number;
  vy: number;
  size: number;
  baseOpacity: number;
  twinkleSpeed: number;
  twinklePhase: number;
  isBright: boolean;
}

const STAR_COUNT = 82;

export const StarfieldBackground: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const fieldHeight = height - 38;

  const stars = useMemo<Star[]>(() => {
    return Array.from({ length: STAR_COUNT }, (_, idx) => {
      const r = (salt: string) => random(`star-${idx}-${salt}`);
      const isBright = r('bright') > 0.78;
      return {
        x0: r('x') * width,
        y0: r('y') * fieldHeight,
        vx: (r('vx') - 0.5) * 1.9,
        vy: (r('vy') - 0.62) * 1.6,
        size: isBright ? 2.6 + r('sz') * 1.4 : 1.4 + r('sz') * 1.3,
        baseOpacity: isBright ? 0.55 + r('op') * 0.35 : 0.16 + r('op') * 0.36,
        twinkleSpeed: 0.06 + r('ts') * 0.14,
        twinklePhase: r('tp') * Math.PI * 2,
        isBright,
      };
    });
  }, [width, fieldHeight]);

  return (
    <AbsoluteFill
      style={{
        background:
          'linear-gradient(180deg, #000000 0%, #000000 50%, #0A0A0A 69%, #171717 83%, #1E1E1E 92%, #202020 100%)',
        overflow: 'hidden',
      }}
    >
      {stars.map((star, idx) => {
        const x = (((star.x0 + star.vx * frame) % width) + width) % width;
        const y =
          (((star.y0 + star.vy * frame) % fieldHeight) + fieldHeight) %
          fieldHeight;
        const twinkle =
          0.55 + 0.45 * Math.sin(frame * star.twinkleSpeed + star.twinklePhase);
        const opacity = Math.min(1, star.baseOpacity * twinkle);

        return (
          <div
            key={idx}
            style={{
              position: 'absolute',
              left: x,
              top: y,
              width: star.size,
              height: star.size,
              borderRadius: '50%',
              backgroundColor: '#FFFFFF',
              opacity,
              boxShadow: star.isBright
                ? '0 0 5px rgba(255, 255, 255, 0.65)'
                : '0 0 2px rgba(255, 255, 255, 0.3)',
            }}
          />
        );
      })}
    </AbsoluteFill>
  );
};
