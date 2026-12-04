import React from 'react';
import { FONT_CJK, FONT_CONDENSED_ITALIC } from '../fonts';

interface TopBadgeProps {
  zh: string;
  en: string;
}

export const TopBadge: React.FC<TopBadgeProps> = ({ zh, en }) => {
  return (
    <div
      style={{
        position: 'absolute',
        top: 28,
        left: 0,
        right: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        zIndex: 30,
      }}
    >
      <div
        style={{
          minWidth: 216,
          height: 50,
          padding: '0 32px',
          borderRadius: 999,
          backgroundColor: '#6630F6',
          border: '2px solid #FFFFFF',
          boxShadow: '0 0 22px rgba(102, 48, 246, 0.38)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxSizing: 'border-box',
        }}
      >
        <span
          style={{
            fontFamily: FONT_CJK,
            fontSize: 31,
            fontWeight: 900,
            color: '#FFFFFF',
            lineHeight: 1,
            letterSpacing: '0.03em',
            transform: 'translateY(-1px)',
          }}
        >
          {zh}
        </span>
      </div>
      <div
        style={{
          marginTop: 5,
          fontFamily: FONT_CONDENSED_ITALIC,
          fontStyle: 'italic',
          fontWeight: 700,
          fontSize: 25,
          lineHeight: 1,
          letterSpacing: '0.03em',
          color: '#6C42FF',
          textShadow: '0 0 10px rgba(104, 61, 255, 0.35)',
        }}
      >
        {en}
      </div>
    </div>
  );
};
