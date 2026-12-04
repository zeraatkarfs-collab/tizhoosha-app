import React from 'react';
import { motion } from 'motion/react';
import { ThemeId } from '../types/app';

export const ThemeBackdropDecorations: React.FC<{ theme: ThemeId }> = ({ theme }) => {
  return (
    <div className="theme-ambiance" aria-hidden="true">
      {theme === 'garden' && (
        <>
          <motion.svg
            className="theme-corner theme-corner-tr"
            viewBox="0 0 260 260"
            fill="none"
            animate={{ y: [0, 6, 0], rotate: [0, 1.5, 0] }}
            transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          >
            <path d="M260 0C220 42 185 88 158 146" stroke="#b66d8a" strokeOpacity=".24" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M235 15C205 28 190 52 192 78C214 68 232 45 235 15Z" fill="#d989aa" fillOpacity=".22" />
            <path d="M192 65C165 62 145 78 135 102C162 103 182 88 192 65Z" fill="#8bb58e" fillOpacity=".24" />
            {/* Layered delicate blossom */}
            <g transform="translate(206, 56)">
              <circle cx="0" cy="-14" r="11" fill="#f3b6cd" fillOpacity=".55" />
              <circle cx="13" cy="-4" r="11" fill="#eab0c8" fillOpacity=".5" />
              <circle cx="8" cy="12" r="11" fill="#f3b6cd" fillOpacity=".52" />
              <circle cx="-9" cy="12" r="11" fill="#e69db9" fillOpacity=".46" />
              <circle cx="-13" cy="-4" r="11" fill="#f3b6cd" fillOpacity=".52" />
              <circle cx="0" cy="0" r="6" fill="#f5cf7a" fillOpacity=".75" />
            </g>
            <g transform="translate(152, 128) scale(0.75)">
              <circle cx="0" cy="-14" r="11" fill="#f3b6cd" fillOpacity=".45" />
              <circle cx="13" cy="-4" r="11" fill="#eab0c8" fillOpacity=".4" />
              <circle cx="8" cy="12" r="11" fill="#f3b6cd" fillOpacity=".42" />
              <circle cx="-9" cy="12" r="11" fill="#e69db9" fillOpacity=".38" />
              <circle cx="-13" cy="-4" r="11" fill="#f3b6cd" fillOpacity=".42" />
              <circle cx="0" cy="0" r="5" fill="#f5cf7a" fillOpacity=".7" />
            </g>
          </motion.svg>

          <motion.svg
            className="theme-corner theme-corner-bl"
            viewBox="0 0 240 240"
            fill="none"
            animate={{ y: [0, -5, 0], rotate: [0, -1.5, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          >
            <path d="M0 240C42 200 72 162 98 112" stroke="#b66d8a" strokeOpacity=".2" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M24 214C44 195 52 170 46 146C24 162 18 188 24 214Z" fill="#8bb58e" fillOpacity=".22" />
            <g transform="translate(64, 174) scale(0.85)">
              <circle cx="0" cy="-14" r="11" fill="#f3b6cd" fillOpacity=".48" />
              <circle cx="13" cy="-4" r="11" fill="#eab0c8" fillOpacity=".44" />
              <circle cx="8" cy="12" r="11" fill="#f3b6cd" fillOpacity=".48" />
              <circle cx="-9" cy="12" r="11" fill="#e69db9" fillOpacity=".42" />
              <circle cx="-13" cy="-4" r="11" fill="#f3b6cd" fillOpacity=".45" />
              <circle cx="0" cy="0" r="5.5" fill="#f5cf7a" fillOpacity=".75" />
            </g>
          </motion.svg>
        </>
      )}

      {theme === 'ocean' && (
        <motion.svg
          className="theme-corner theme-corner-tr"
          viewBox="0 0 280 220"
          fill="none"
          animate={{ x: [0, -8, 0], y: [0, 4, 0] }}
          transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path d="M40 0C95 55 170 42 280 95" stroke="#187f88" strokeOpacity=".13" strokeWidth="2.5" />
          <path d="M90 0C140 72 205 68 280 132" stroke="#187f88" strokeOpacity=".09" strokeWidth="2" />
          <circle cx="222" cy="48" r="34" fill="#187f88" fillOpacity=".06" />
        </motion.svg>
      )}

      {theme === 'nature' && (
        <motion.svg
          className="theme-corner theme-corner-tr"
          viewBox="0 0 250 250"
          fill="none"
          animate={{ rotate: [0, 2, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path d="M250 10C200 45 165 95 142 150" stroke="#54865e" strokeOpacity=".22" strokeWidth="2" />
          <path d="M210 42C182 32 162 45 152 68C178 72 198 60 210 42Z" fill="#54865e" fillOpacity=".16" />
          <path d="M180 86C150 82 134 98 128 122C154 120 172 106 180 86Z" fill="#7fb084" fillOpacity=".18" />
          <path d="M232 78C236 108 220 130 198 142C200 116 212 94 232 78Z" fill="#54865e" fillOpacity=".15" />
        </motion.svg>
      )}

      {theme === 'galaxy' && (
        <motion.svg
          className="theme-corner theme-corner-tr"
          viewBox="0 0 260 260"
          fill="none"
          animate={{ opacity: [0.65, 1, 0.65] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        >
          <circle cx="195" cy="64" r="52" stroke="#7163a7" strokeOpacity=".15" strokeDasharray="4 7" strokeWidth="1.8" />
          <circle cx="195" cy="64" r="82" stroke="#7163a7" strokeOpacity=".1" strokeWidth="1.4" />
          <path d="M195 28L199 42L213 46L199 50L195 64L191 50L177 46L191 42Z" fill="#7163a7" fillOpacity=".28" />
          <circle cx="136" cy="96" r="3" fill="#7163a7" fillOpacity=".35" />
          <circle cx="228" cy="118" r="2.5" fill="#7163a7" fillOpacity=".3" />
        </motion.svg>
      )}

      {(theme === 'sunset' || theme === 'sky' || theme === 'knowledge' || theme === 'aurora') && (
        <motion.svg
          className="theme-corner theme-corner-tr"
          viewBox="0 0 260 220"
          fill="none"
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        >
          <circle
            cx="210"
            cy="52"
            r="56"
            fill={
              theme === 'sunset'
                ? '#c47a50'
                : theme === 'sky'
                ? '#5487b7'
                : theme === 'knowledge'
                ? '#a18448'
                : '#4d8c91'
            }
            fillOpacity=".08"
          />
          <circle
            cx="210"
            cy="52"
            r="84"
            stroke={
              theme === 'sunset'
                ? '#c47a50'
                : theme === 'sky'
                ? '#5487b7'
                : theme === 'knowledge'
                ? '#a18448'
                : '#4d8c91'
            }
            strokeOpacity=".13"
            strokeDasharray="6 8"
            strokeWidth="1.6"
          />
        </motion.svg>
      )}
    </div>
  );
};

export const ThemePreviewArt: React.FC<{ id: ThemeId; accent: string }> = ({ id, accent }) => {
  switch (id) {
    case 'garden':
      return (
        <svg viewBox="0 0 200 120" fill="none">
          <path d="M18 106C54 78 96 64 156 26" stroke={accent} strokeOpacity=".35" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M74 72C68 52 84 40 100 44C96 62 84 70 74 72Z" fill="#79ae83" fillOpacity=".55" />
          <g transform="translate(132,48)">
            <circle cx="0" cy="-12" r="9" fill="#eb8fb3" />
            <circle cx="11" cy="-3" r="9" fill="#f3a6c5" />
            <circle cx="7" cy="10" r="9" fill="#eb8fb3" />
            <circle cx="-7" cy="10" r="9" fill="#e17ea5" />
            <circle cx="-11" cy="-3" r="9" fill="#f3a6c5" />
            <circle cx="0" cy="0" r="5" fill="#f6d277" />
          </g>
          <g transform="translate(54,84) scale(0.7)">
            <circle cx="0" cy="-12" r="9" fill="#f3a6c5" />
            <circle cx="11" cy="-3" r="9" fill="#eb8fb3" />
            <circle cx="7" cy="10" r="9" fill="#f3a6c5" />
            <circle cx="-7" cy="10" r="9" fill="#eb8fb3" />
            <circle cx="-11" cy="-3" r="9" fill="#e17ea5" />
            <circle cx="0" cy="0" r="5" fill="#f6d277" />
          </g>
        </svg>
      );
    case 'ocean':
      return (
        <svg viewBox="0 0 200 120" fill="none">
          <path d="M0 84C35 66 65 96 105 78C145 60 175 88 200 72V120H0Z" fill={accent} fillOpacity=".2" />
          <path d="M0 96C42 78 78 106 122 90C158 76 178 96 200 88V120H0Z" fill={accent} fillOpacity=".35" />
          <circle cx="152" cy="36" r="14" fill="#ffffff" fillOpacity=".7" />
        </svg>
      );
    case 'nature':
      return (
        <svg viewBox="0 0 200 120" fill="none">
          <path d="M40 105Q95 60 148 25" stroke={accent} strokeWidth="2.5" strokeLinecap="round" />
          <path d="M98 62C75 45 70 25 94 18C112 32 108 50 98 62Z" fill={accent} fillOpacity=".45" />
          <path d="M118 48C136 32 158 34 166 52C146 66 130 60 118 48Z" fill={accent} fillOpacity=".6" />
          <path d="M72 80C52 68 48 48 68 40C84 52 82 68 72 80Z" fill={accent} fillOpacity=".35" />
        </svg>
      );
    case 'galaxy':
      return (
        <svg viewBox="0 0 200 120" fill="none">
          <circle cx="100" cy="60" r="38" stroke={accent} strokeOpacity=".35" strokeDasharray="4 6" strokeWidth="2" />
          <ellipse cx="100" cy="60" rx="68" ry="22" transform="rotate(-18 100 60)" stroke={accent} strokeOpacity=".5" strokeWidth="2" />
          <circle cx="100" cy="60" r="16" fill={accent} fillOpacity=".75" />
          <circle cx="44" cy="32" r="3" fill={accent} />
          <circle cx="162" cy="40" r="2.5" fill={accent} />
        </svg>
      );
    case 'sunset':
      return (
        <svg viewBox="0 0 200 120" fill="none">
          <circle cx="100" cy="72" r="30" fill="#e5975c" fillOpacity=".7" />
          <path d="M0 86C55 72 120 96 200 82V120H0Z" fill={accent} fillOpacity=".38" />
          <path d="M0 100C68 88 138 108 200 96V120H0Z" fill={accent} fillOpacity=".55" />
        </svg>
      );
    case 'sky':
      return (
        <svg viewBox="0 0 200 120" fill="none">
          <path d="M36 68a16 16 0 0 1 28-10a20 20 0 0 1 36 4a14 14 0 0 1 4 26H40a14 14 0 0 1-4-20Z" fill="#ffffff" fillOpacity=".82" />
          <path d="M126 42l26-9l-10 24l-5-10l-11-5Z" fill={accent} fillOpacity=".7" />
        </svg>
      );
    case 'knowledge':
      return (
        <svg viewBox="0 0 200 120" fill="none">
          <path d="M44 36c22-8 44-4 56 6v52c-14-10-34-14-56-6V36Z" fill="#fffaf0" stroke={accent} strokeWidth="2.5" />
          <path d="M156 36c-22-8-44-4-56 6v52c14-10 34-14 56-6V36Z" fill="#fffdf8" stroke={accent} strokeWidth="2.5" />
          <path d="M58 54h26M58 66h22M116 54h26M116 66h22" stroke={accent} strokeOpacity=".5" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'aurora':
      return (
        <svg viewBox="0 0 200 120" fill="none">
          <path d="M0 78C45 35 110 92 200 32V68C115 114 48 64 0 102Z" fill={accent} fillOpacity=".28" />
          <path d="M0 54C60 22 130 72 200 18V38C130 88 60 40 0 70Z" fill="#70b9a9" fillOpacity=".35" />
        </svg>
      );
  }
};
