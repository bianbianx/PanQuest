/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

export interface AnimatedTalkingPandaProps {
  isTalking?: boolean;
  mood?: 'wave' | 'excited' | 'scholar' | 'calligraphy' | 'celebrate';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  onClick?: (e: React.MouseEvent) => void;
}

export const AnimatedTalkingPanda: React.FC<AnimatedTalkingPandaProps> = ({
  isTalking = false,
  mood = 'wave',
  size = 'md',
  className = '',
  onClick,
}) => {
  const sizeClass =
    size === 'sm'
      ? 'w-12 h-12'
      : size === 'md'
      ? 'w-20 h-20'
      : size === 'lg'
      ? 'w-28 h-28'
      : 'w-36 h-36';

  return (
    <div
      onClick={onClick}
      className={`relative inline-flex items-center justify-center select-none ${sizeClass} ${
        onClick ? 'cursor-pointer group' : ''
      } ${className}`}
      role={onClick ? 'button' : 'img'}
      tabIndex={onClick ? 0 : undefined}
      aria-label="Animated Panda Coach Mascot"
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onClick(e as any);
              }
            }
          : undefined
      }
    >
      {/* Sound-wave aura rings when talking */}
      {isTalking && (
        <>
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full border-2 border-emerald-400/60 dark:border-emerald-400/50 animate-panda-soundwave pointer-events-none"
          />
          <span
            aria-hidden="true"
            className="absolute inset-1 rounded-full border-2 border-amber-400/50 dark:border-amber-400/40 animate-panda-soundwave-delayed pointer-events-none"
          />
        </>
      )}

      <svg
        viewBox="0 0 180 180"
        className={`w-full h-full drop-shadow-md transition-transform duration-300 ${
          isTalking ? 'animate-panda-talk-bob' : 'animate-float-gentle group-hover:scale-105'
        }`}
      >
        {/* Soft background glow circle */}
        <circle
          cx="90"
          cy="94"
          r="66"
          fill={isTalking ? '#d1fae5' : '#ecfdf5'}
          stroke={isTalking ? '#10b981' : '#34d399'}
          strokeWidth="3.5"
        />

        {/* Panda Body / Torso */}
        <path
          d="M52 152 C52 122 128 122 128 152 Z"
          fill="#1e293b"
          stroke="#0f172a"
          strokeWidth="3"
        />
        {/* White Belly Patch */}
        <ellipse cx="90" cy="145" rx="24" ry="16" fill="#ffffff" />
        {/* Emerald Scholar Scarf */}
        <path
          d="M64 126 Q90 138 116 126 L112 135 Q90 145 68 135 Z"
          fill="#059669"
          stroke="#047857"
          strokeWidth="1.5"
        />
        <path d="M98 133 L106 150 L95 148 Z" fill="#10b981" />

        {/* Left Arm */}
        <ellipse
          cx="48"
          cy="128"
          rx="13"
          ry="9"
          fill="#1e293b"
          transform="rotate(-25 48 128)"
        />

        {/* Right Waving Arm (animates when waving or talking) */}
        <g
          className={
            isTalking || mood === 'wave' || mood === 'celebrate'
              ? 'animate-panda-paw-wave'
              : ''
          }
          style={{ transformOrigin: '124px 122px' }}
        >
          <ellipse
            cx="136"
            cy="112"
            rx="15"
            ry="10"
            fill="#1e293b"
            transform="rotate(-35 136 112)"
          />
          <circle cx="144" cy="105" r="4" fill="#fbcfe8" />
          {mood === 'calligraphy' && (
            <g transform="translate(136, 75) rotate(18)">
              <rect x="0" y="0" width="4" height="32" rx="2" fill="#92400e" />
              <path d="M-2 32 Q2 44 6 32 Z" fill="#0f172a" />
            </g>
          )}
        </g>

        {/* Panda Head Group */}
        <g>
          {/* Left & Right Ears */}
          <circle
            cx="54"
            cy="52"
            r="18"
            fill="#1e293b"
            className={isTalking ? 'animate-panda-ear-left' : ''}
          />
          <circle
            cx="126"
            cy="52"
            r="18"
            fill="#1e293b"
            className={isTalking ? 'animate-panda-ear-right' : ''}
          />
          <circle cx="54" cy="52" r="9" fill="#fbcfe8" />
          <circle cx="126" cy="52" r="9" fill="#fbcfe8" />

          {/* Main Head */}
          <ellipse
            cx="90"
            cy="88"
            rx="48"
            ry="43"
            fill="#ffffff"
            stroke="#0f172a"
            strokeWidth="3.5"
          />

          {/* Eye Patches */}
          <ellipse
            cx="70"
            cy="84"
            rx="14"
            ry="16"
            fill="#1e293b"
            transform="rotate(-14 70 84)"
          />
          <ellipse
            cx="110"
            cy="84"
            rx="14"
            ry="16"
            fill="#1e293b"
            transform="rotate(14 110 84)"
          />

          {/* Blinking Eyes */}
          <g className="animate-panda-blink" style={{ transformOrigin: '90px 83px' }}>
            <circle cx="72" cy="82" r="5.2" fill="#ffffff" />
            <circle cx="73" cy="81" r="2.4" fill="#0f172a" />
            <circle cx="108" cy="82" r="5.2" fill="#ffffff" />
            <circle cx="107" cy="81" r="2.4" fill="#0f172a" />
          </g>

          {/* Optional Scholar Glasses for Scholar Mood */}
          {mood === 'scholar' && (
            <g stroke="#d97706" strokeWidth="2.5" fill="none">
              <circle cx="70" cy="84" r="16" />
              <circle cx="110" cy="84" r="16" />
              <line x1="86" y1="84" x2="94" y2="84" />
            </g>
          )}

          {/* Rosy Cheeks */}
          <circle
            cx="54"
            cy="98"
            r="8.5"
            fill="#f472b6"
            opacity={isTalking ? '0.85' : '0.6'}
          />
          <circle
            cx="126"
            cy="98"
            r="8.5"
            fill="#f472b6"
            opacity={isTalking ? '0.85' : '0.6'}
          />

          {/* Snout & Nose */}
          <ellipse cx="90" cy="99" rx="13" ry="8.5" fill="#f1f5f9" />
          <ellipse cx="90" cy="96" rx="6.5" ry="4.2" fill="#0f172a" />

          {/* Animated Mouth: Opens and closes rhythmically when isTalking is true */}
          {isTalking ? (
            <g
              className="animate-panda-mouth"
              style={{ transformOrigin: '90px 104px' }}
            >
              <path
                d="M81 102 Q90 116 99 102 Z"
                fill="#e11d48"
                stroke="#0f172a"
                strokeWidth="2"
              />
              <ellipse cx="90" cy="107" rx="5" ry="2.8" fill="#fb7185" />
            </g>
          ) : (
            <path
              d="M83 103 Q90 110 97 103"
              fill="none"
              stroke="#0f172a"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
          )}

          {/* Little Bamboo Sprout on Head */}
          <path
            d="M90 45 Q106 28 112 41 Q105 53 90 45 Z"
            fill="#10b981"
            stroke="#047857"
            strokeWidth="1.8"
          />
          <path
            d="M90 45 Q78 32 74 42 Q80 51 90 45 Z"
            fill="#34d399"
            stroke="#047857"
            strokeWidth="1.5"
          />
        </g>

        {/* Floating Speech Note / Mandarin Character Bubble when talking */}
        {isTalking && (
          <g className="animate-bounce" style={{ animationDuration: '1.1s' }}>
            <rect
              x="124"
              y="18"
              width="42"
              height="26"
              rx="10"
              fill="#059669"
            />
            <polygon points="130,44 124,52 138,44" fill="#059669" />
            <text
              x="145"
              y="35"
              textAnchor="middle"
              fontSize="12"
              fontWeight="bold"
              fill="#ffffff"
            >
              你好!
            </text>
          </g>
        )}
      </svg>
    </div>
  );
};
