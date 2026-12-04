import React from 'react';
import {
  Easing,
  interpolate,
  interpolateColors,
  random,
  useCurrentFrame,
} from 'remotion';
import { FONT_CJK, FONT_LATIN } from '../fonts';

interface SplitCardsProps {
  initialCardTitle: string;
  leftCardTitle: string;
  leftCardSubtitle: string;
  rightCardTitle: string;
  rightCardSubtitle: string;
  centerAccent: string;
  stageOpacity: number;
}

const DECODE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

const decodeText = (
  target: string,
  frame: number,
  startFrame: number,
  endFrame: number
): string => {
  if (frame >= endFrame) {
    return target;
  }
  const progress = Math.max(
    0,
    Math.min(1, (frame - startFrame) / Math.max(1, endFrame - startFrame))
  );
  const resolvedCount = Math.floor(progress * target.length);
  return target
    .split('')
    .map((ch, idx) => {
      if (ch === ' ' || idx < resolvedCount) {
        return ch;
      }
      const pick = Math.floor(
        random(`decode-${frame}-${idx}`) * DECODE_CHARS.length
      );
      return DECODE_CHARS[pick];
    })
    .join('');
};

const FLICKER_TABLE: Record<number, number> = {
  44: 1.0,
  45: 0.62,
  46: 0.06,
  47: 0.62,
  48: 0.08,
  49: 0.65,
  50: 1.0,
  51: 0.85,
  52: 0.65,
  53: 0.9,
};

const getCenterAccentOpacity = (frame: number): number => {
  if (frame < 44) return 0;
  if (frame >= 54) return 1;
  return FLICKER_TABLE[frame] ?? 1;
};

export const SplitCards: React.FC<SplitCardsProps> = ({
  initialCardTitle,
  leftCardTitle,
  leftCardSubtitle,
  rightCardTitle,
  rightCardSubtitle,
  centerAccent,
  stageOpacity,
}) => {
  const frame = useCurrentFrame();

  // Phase 1: Stage zoom-out from 1.22x to 1.00x (f=0..35)
  const introCardOpacity = interpolate(frame, [0, 5], [0.62, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const introZoom = interpolate(frame, [0, 35], [1.22, 1], {
    easing: Easing.inOut(Easing.quad),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Phase 3: Split transition (f=45..62)
  const splitT = interpolate(frame, [45, 62], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Phase 4: Subtle emphasis breathing pulse (f=61..80)
  const rightPulsePhase = interpolate(frame, [61, 80], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const rightPulse = Math.sin(rightPulsePhase * Math.PI);
  const rightScale = 1 + 0.052 * rightPulse;

  const leftPulsePhase = interpolate(frame, [62, 82], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const leftPulse = Math.sin(leftPulsePhase * Math.PI);
  const leftBreathScale = 1 + 0.025 * leftPulse;

  // Left card geometry (morphs from initial centered card)
  const leftWidth = interpolate(splitT, [0, 1], [600, 345]);
  const leftHeight = interpolate(splitT, [0, 1], [278, 275]);
  const leftCenterX = interpolate(splitT, [0, 1], [640, 281]);
  const leftCenterY = 380;

  const leftBorderColor = interpolateColors(
    splitT,
    [0.15, 0.85],
    ['#FFFFFF', '#9C9C9C']
  );
  const leftGlowOpacity = interpolate(splitT, [0, 0.65], [0.28, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Left card typography transitions
  const leftTopFontSize = interpolate(splitT, [0, 1], [72, 52]);
  const leftTopColor = interpolateColors(
    splitT,
    [0.15, 0.85],
    ['#FFFFFF', '#C1C1C1']
  );
  const leftTopOffsetY = interpolate(splitT, [0, 1], [54, 48]);

  const leftExtraOpacity = interpolate(frame, [53, 59], [0, 1], {
    easing: Easing.out(Easing.quad),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const leftExtraTranslateY = interpolate(frame, [53, 59], [8, 0], {
    easing: Easing.out(Easing.quad),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Slightly translucent fill during overlap so emerging right card hints through
  const leftBgAlpha = interpolate(frame, [45, 50, 56], [1, 0.68, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Right card geometry (emerges from center behind left card and slides right)
  const rightWidth = interpolate(splitT, [0, 1], [540, 352]);
  const rightHeight = 276;
  const rightCenterX = interpolate(splitT, [0, 1], [670, 1001]);
  const rightCenterY = 380;
  const rightOpacity = interpolate(frame, [46, 58], [0, 1], {
    easing: Easing.out(Easing.quad),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const decodedRightSubtitle = decodeText(rightCardSubtitle, frame, 46, 51);

  // Center neon accent ("两种错误")
  const centerAccentOpacity = getCenterAccentOpacity(frame);

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        opacity: stageOpacity,
        pointerEvents: 'none',
      }}
    >
      {/* RIGHT CARD (behind during emergence, glowing purple highlight) */}
      {frame >= 45 && (
        <div
          style={{
            position: 'absolute',
            left: rightCenterX - rightWidth / 2,
            top: rightCenterY - rightHeight / 2,
            width: rightWidth,
            height: rightHeight,
            borderRadius: 18,
            backgroundColor: '#000000',
            border: '2.5px solid #967FE7',
            boxShadow: `0 0 ${26 + 16 * rightPulse}px rgba(102, 48, 248, ${
              0.55 + 0.22 * rightPulse
            }), 0 0 ${62 + 28 * rightPulse}px rgba(73, 33, 254, ${
              0.38 + 0.16 * rightPulse
            }), inset 0 0 22px rgba(102, 48, 248, 0.14)`,
            opacity: rightOpacity,
            transform: `scale(${rightScale})`,
            transformOrigin: 'center center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'flex-start',
            paddingTop: 64,
            boxSizing: 'border-box',
            zIndex: 8,
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              fontFamily: FONT_CJK,
              fontSize: 54,
              fontWeight: 900,
              color: '#FFFFFF',
              lineHeight: 1.1,
              letterSpacing: '0.02em',
              whiteSpace: 'nowrap',
              textShadow:
                '0 4px 0 #4921FE, 2px 3px 0 rgba(73, 33, 254, 0.85), 0 0 18px rgba(73, 33, 254, 0.75)',
            }}
          >
            {rightCardTitle}
          </div>
          <div
            style={{
              marginTop: 46,
              fontFamily: FONT_LATIN,
              fontSize: 25,
              fontWeight: 700,
              color: '#FF6C65',
              lineHeight: 1.1,
              letterSpacing: '0.03em',
              whiteSpace: 'nowrap',
              textShadow: '0 0 12px rgba(255, 108, 101, 0.25)',
            }}
          >
            {decodedRightSubtitle}
          </div>
        </div>
      )}

      {/* MAIN -> LEFT CARD */}
      <div
        style={{
          position: 'absolute',
          left: leftCenterX - leftWidth / 2,
          top: leftCenterY - leftHeight / 2,
          width: leftWidth,
          height: leftHeight,
          borderRadius: 18,
          backgroundColor: `rgba(0, 0, 0, ${leftBgAlpha})`,
          border: `2px solid ${leftBorderColor}`,
          boxShadow:
            leftGlowOpacity > 0.005
              ? `0 0 34px rgba(102, 48, 248, ${leftGlowOpacity}), 0 0 68px rgba(73, 33, 254, ${
                  leftGlowOpacity * 0.55
                })`
              : 'none',
          opacity: introCardOpacity,
          transform: `scale(${introZoom * leftBreathScale})`,
          transformOrigin: 'center center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'flex-start',
          paddingTop: leftTopOffsetY,
          boxSizing: 'border-box',
          zIndex: 10,
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            fontFamily: FONT_CJK,
            fontSize: leftTopFontSize,
            fontWeight: 900,
            color: leftTopColor,
            lineHeight: 1.05,
            letterSpacing: '0.02em',
            whiteSpace: 'nowrap',
          }}
        >
          {initialCardTitle}
        </div>

        {leftExtraOpacity > 0.01 && (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              marginTop: 32,
              opacity: leftExtraOpacity,
              transform: `translateY(${leftExtraTranslateY}px)`,
            }}
          >
            <div
              style={{
                fontFamily: FONT_CJK,
                fontSize: 45,
                fontWeight: 900,
                color: '#C1C1C1',
                lineHeight: 1.1,
                letterSpacing: '0.02em',
                whiteSpace: 'nowrap',
              }}
            >
              {leftCardTitle}
            </div>
            <div
              style={{
                marginTop: 20,
                fontFamily: FONT_LATIN,
                fontSize: 20,
                fontWeight: 700,
                color: '#C3C3C5',
                lineHeight: 1.1,
                letterSpacing: '0.02em',
                whiteSpace: 'nowrap',
              }}
            >
              {leftCardSubtitle}
            </div>
          </div>
        )}
      </div>

      {/* CENTER NEON ACCENT ("两种错误") */}
      {centerAccentOpacity > 0 && (
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: 486,
            display: 'flex',
            justifyContent: 'center',
            opacity: centerAccentOpacity,
            zIndex: 20,
          }}
        >
          <div
            style={{
              fontFamily: FONT_CJK,
              fontSize: 56,
              fontWeight: 900,
              color: '#FFFFFF',
              lineHeight: 1.05,
              letterSpacing: '0.03em',
              whiteSpace: 'nowrap',
              textShadow:
                '0 4px 0 #4417FF, 2px 4px 0 rgba(68, 23, 255, 0.9), 0 0 18px rgba(68, 23, 255, 0.95), 0 0 36px rgba(68, 23, 255, 0.55)',
            }}
          >
            {centerAccent}
          </div>
        </div>
      )}
    </div>
  );
};
