import React from 'react';

interface SvgProps {
  className?: string;
  size?: number;
}

export function Illustration({
  name,
  className = 'w-32 h-32',
  size,
  alt = 'Illustration',
}: {
  name: string;
  className?: string;
  size?: number;
  alt?: string;
}) {
  const style = size ? { width: size, height: size } : undefined;

  switch (name) {
    case 'greeting-hello':
    case 'assets/vocab/greeting-hello.svg':
      return (
        <svg
          viewBox="0 0 160 160"
          className={className}
          style={style}
          role="img"
          aria-label={alt || 'Person waving hand in friendly hello'}
        >
          <circle cx="80" cy="80" r="72" fill="#ecfdf5" stroke="#10b981" strokeWidth="4" />
          <circle cx="80" cy="65" r="28" fill="#fde68a" stroke="#d97706" strokeWidth="3" />
          {/* Eyes & Smile */}
          <circle cx="70" cy="62" r="3" fill="#1e293b" />
          <circle cx="90" cy="62" r="3" fill="#1e293b" />
          <path d="M72 75 Q80 84 88 75" fill="none" stroke="#b45309" strokeWidth="3" strokeLinecap="round" />
          {/* Body */}
          <path d="M50 135 C50 102 110 102 110 135 Z" fill="#3b82f6" />
          {/* Waving Hand */}
          <path d="M106 100 Q130 80 125 55 Q115 50 105 75" fill="#fde68a" stroke="#d97706" strokeWidth="2.5" />
          <path d="M130 50 Q135 40 128 35 Q120 40 125 55" fill="#fde68a" />
          {/* Speech sparkles */}
          <text x="25" y="45" fontSize="22" fill="#059669" fontWeight="bold">
            你好!
          </text>
        </svg>
      );

    case 'friends':
    case 'assets/vocab/friends.svg':
      return (
        <svg viewBox="0 0 160 160" className={className} style={style} role="img" aria-label={alt || 'Two smiling friends'}>
          <circle cx="80" cy="80" r="72" fill="#eff6ff" stroke="#3b82f6" strokeWidth="4" />
          {/* Friend 1 */}
          <circle cx="55" cy="65" r="22" fill="#fed7aa" stroke="#ea580c" strokeWidth="2.5" />
          <path d="M35 130 C35 98 75 98 75 130 Z" fill="#10b981" />
          {/* Friend 2 */}
          <circle cx="105" cy="65" r="22" fill="#fde68a" stroke="#d97706" strokeWidth="2.5" />
          <path d="M85 130 C85 98 125 98 125 130 Z" fill="#6366f1" />
          {/* Smiling faces */}
          <circle cx="50" cy="62" r="2.5" fill="#1e293b" />
          <circle cx="60" cy="62" r="2.5" fill="#1e293b" />
          <path d="M51 72 Q55 77 59 72" fill="none" stroke="#ea580c" strokeWidth="2" strokeLinecap="round" />
          <circle cx="100" cy="62" r="2.5" fill="#1e293b" />
          <circle cx="110" cy="62" r="2.5" fill="#1e293b" />
          <path d="M101 72 Q105 77 109 72" fill="none" stroke="#d97706" strokeWidth="2" strokeLinecap="round" />
          {/* Heart between them */}
          <path d="M80 42 C74 34 62 40 80 56 C98 40 86 34 80 42 Z" fill="#ef4444" />
        </svg>
      );

    case 'classmates':
    case 'assets/vocab/classmates.svg':
      return (
        <svg viewBox="0 0 160 160" className={className} style={style} role="img" aria-label={alt || 'Classmates studying with books'}>
          <circle cx="80" cy="80" r="72" fill="#faf5ff" stroke="#8b5cf6" strokeWidth="4" />
          {/* Student 1 */}
          <circle cx="58" cy="60" r="20" fill="#fde68a" stroke="#d97706" strokeWidth="2" />
          <path d="M38 125 C38 95 78 95 78 125 Z" fill="#8b5cf6" />
          {/* Student 2 */}
          <circle cx="102" cy="60" r="20" fill="#fed7aa" stroke="#ea580c" strokeWidth="2" />
          <path d="M82 125 C82 95 122 95 122 125 Z" fill="#06b6d4" />
          {/* Open Book */}
          <path d="M55 110 Q80 100 80 120 Q80 100 105 110 L105 130 Q80 120 80 140 Q80 120 55 130 Z" fill="#ffffff" stroke="#334155" strokeWidth="2.5" />
        </svg>
      );

    case 'new-item':
    case 'assets/vocab/new-item.svg':
      return (
        <svg viewBox="0 0 160 160" className={className} style={style} role="img" aria-label={alt || 'Brand new shiny textbook'}>
          <circle cx="80" cy="80" r="72" fill="#ecfdf5" stroke="#10b981" strokeWidth="4" />
          <rect x="45" y="38" width="70" height="90" rx="8" fill="#10b981" stroke="#047857" strokeWidth="3" />
          <rect x="52" y="46" width="56" height="74" rx="4" fill="#ffffff" />
          <text x="80" y="85" textAnchor="middle" fontSize="32" fill="#059669" fontWeight="900" fontFamily="serif">
            新
          </text>
          {/* Sparkles */}
          <path d="M32 40 L36 48 L44 52 L36 56 L32 64 L28 56 L20 52 L28 48 Z" fill="#f59e0b" />
          <path d="M125 35 L128 41 L134 44 L128 47 L125 53 L122 47 L116 44 L122 41 Z" fill="#f59e0b" />
        </svg>
      );

    case 'cute':
    case 'assets/vocab/cute.svg':
      return (
        <svg viewBox="0 0 160 160" className={className} style={style} role="img" aria-label={alt || 'Cute happy face'}>
          <circle cx="80" cy="80" r="72" fill="#fdf2f8" stroke="#ec4899" strokeWidth="4" />
          <circle cx="80" cy="80" r="50" fill="#fbcfe8" />
          {/* Rosy cheeks */}
          <circle cx="50" cy="88" r="10" fill="#f472b6" opacity="0.6" />
          <circle cx="110" cy="88" r="10" fill="#f472b6" opacity="0.6" />
          {/* Cute large anime eyes */}
          <circle cx="58" cy="72" r="8" fill="#1e293b" />
          <circle cx="56" cy="69" r="3" fill="#ffffff" />
          <circle cx="102" cy="72" r="8" fill="#1e293b" />
          <circle cx="100" cy="69" r="3" fill="#ffffff" />
          {/* Small mouth */}
          <path d="M74 88 Q80 95 86 88" fill="none" stroke="#be185d" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'pretty':
    case 'assets/vocab/pretty.svg':
      return (
        <svg viewBox="0 0 160 160" className={className} style={style} role="img" aria-label={alt || 'Beautiful blooming blossom'}>
          <circle cx="80" cy="80" r="72" fill="#fff1f2" stroke="#f43f5e" strokeWidth="4" />
          {/* Flower petals */}
          <circle cx="80" cy="50" r="22" fill="#fda4af" />
          <circle cx="110" cy="80" r="22" fill="#fda4af" />
          <circle cx="80" cy="110" r="22" fill="#fda4af" />
          <circle cx="50" cy="80" r="22" fill="#fda4af" />
          <circle cx="80" cy="80" r="20" fill="#fef08a" stroke="#eab308" strokeWidth="3" />
        </svg>
      );

    case 'japan':
    case 'assets/vocab/japan.svg':
      return (
        <svg viewBox="0 0 160 160" className={className} style={style} role="img" aria-label={alt || 'Japan flag'}>
          <circle cx="80" cy="80" r="72" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="4" />
          <rect x="25" y="45" width="110" height="70" rx="8" fill="#ffffff" stroke="#94a3b8" strokeWidth="2.5" />
          <circle cx="80" cy="80" r="24" fill="#dc2626" />
        </svg>
      );

    case 'taiwan':
    case 'assets/vocab/taiwan.svg':
      return (
        <svg viewBox="0 0 160 160" className={className} style={style} role="img" aria-label={alt || 'Taiwan motif with Taipei 101'}>
          <circle cx="80" cy="80" r="72" fill="#f0fdf4" stroke="#10b981" strokeWidth="4" />
          {/* Taiwan flag base */}
          <rect x="25" y="45" width="110" height="70" rx="8" fill="#ef4444" stroke="#94a3b8" strokeWidth="2" />
          <rect x="25" y="45" width="55" height="35" rx="4" fill="#1e3a8a" />
          <circle cx="52" cy="62" r="10" fill="#ffffff" />
          <circle cx="52" cy="62" r="7" fill="#1e3a8a" />
          <circle cx="52" cy="62" r="5" fill="#ffffff" />
        </svg>
      );

    case 'usa':
    case 'assets/vocab/usa.svg':
      return (
        <svg viewBox="0 0 160 160" className={className} style={style} role="img" aria-label={alt || 'USA flag'}>
          <circle cx="80" cy="80" r="72" fill="#f8fafc" stroke="#3b82f6" strokeWidth="4" />
          <g>
            <rect x="25" y="45" width="110" height="70" rx="6" fill="#ffffff" stroke="#64748b" strokeWidth="2" />
            <rect x="25" y="45" width="110" height="10" fill="#ef4444" />
            <rect x="25" y="65" width="110" height="10" fill="#ef4444" />
            <rect x="25" y="85" width="110" height="10" fill="#ef4444" />
            <rect x="25" y="105" width="110" height="10" fill="#ef4444" />
            <rect x="25" y="45" width="50" height="40" fill="#1e40af" />
            <circle cx="40" cy="60" r="3" fill="#ffffff" />
            <circle cx="58" cy="60" r="3" fill="#ffffff" />
            <circle cx="50" cy="72" r="3" fill="#ffffff" />
          </g>
        </svg>
      );

    case 'uk':
    case 'assets/vocab/uk.svg':
      return (
        <svg viewBox="0 0 160 160" className={className} style={style} role="img" aria-label={alt || 'UK flag'}>
          <circle cx="80" cy="80" r="72" fill="#f8fafc" stroke="#64748b" strokeWidth="4" />
          <g>
            <rect x="25" y="45" width="110" height="70" rx="6" fill="#1e3a8a" stroke="#64748b" strokeWidth="2" />
            <path d="M25 45 L135 115 M25 115 L135 45" stroke="#ffffff" strokeWidth="12" />
            <path d="M25 45 L135 115 M25 115 L135 45" stroke="#ef4444" strokeWidth="6" />
            <path d="M80 45 L80 115 M25 80 L135 80" stroke="#ffffff" strokeWidth="20" />
            <path d="M80 45 L80 115 M25 80 L135 80" stroke="#ef4444" strokeWidth="12" />
          </g>
        </svg>
      );

    case 'indonesia':
    case 'assets/vocab/indonesia.svg':
      return (
        <svg viewBox="0 0 160 160" className={className} style={style} role="img" aria-label={alt || 'Indonesia flag'}>
          <circle cx="80" cy="80" r="72" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="4" />
          <rect x="25" y="45" width="110" height="35" rx="6" fill="#ef4444" stroke="#94a3b8" strokeWidth="2" />
          <rect x="25" y="80" width="110" height="35" rx="6" fill="#ffffff" stroke="#94a3b8" strokeWidth="2" />
        </svg>
      );

    case 'bubble-tea':
    case 'assets/vocab/bubble-tea.svg':
      return (
        <svg viewBox="0 0 160 160" className={className} style={style} role="img" aria-label={alt || 'Cup of bubble milk tea with tapioca pearls'}>
          <circle cx="80" cy="80" r="72" fill="#fffbeb" stroke="#f59e0b" strokeWidth="4" />
          {/* Straw */}
          <path d="M96 20 L84 125" stroke="#ef4444" strokeWidth="10" strokeLinecap="round" />
          {/* Cup */}
          <path d="M50 48 L60 130 Q62 138 72 138 L88 138 Q98 138 100 130 L110 48 Z" fill="#d97706" opacity="0.3" stroke="#b45309" strokeWidth="3" />
          {/* Liquid */}
          <path d="M53 65 L60 128 Q62 136 72 136 L88 136 Q98 136 100 128 L107 65 Z" fill="#fde68a" />
          {/* Boba pearls */}
          <circle cx="68" cy="120" r="6" fill="#1e293b" />
          <circle cx="80" cy="122" r="6" fill="#1e293b" />
          <circle cx="92" cy="119" r="6" fill="#1e293b" />
          <circle cx="74" cy="108" r="6" fill="#1e293b" />
          <circle cx="86" cy="109" r="6" fill="#1e293b" />
          <circle cx="80" cy="96" r="6" fill="#1e293b" />
        </svg>
      );

    case 'tea':
    case 'assets/vocab/tea.svg':
      return (
        <svg viewBox="0 0 160 160" className={className} style={style} role="img" aria-label={alt || 'Hot cup of green tea'}>
          <circle cx="80" cy="80" r="72" fill="#ecfdf5" stroke="#10b981" strokeWidth="4" />
          {/* Tea Cup */}
          <path d="M42 65 C42 115 118 115 118 65 Z" fill="#10b981" stroke="#047857" strokeWidth="3" />
          <ellipse cx="80" cy="65" rx="38" ry="8" fill="#a7f3d0" />
          {/* Handle */}
          <path d="M115 72 C135 72 135 102 110 102" fill="none" stroke="#047857" strokeWidth="4" />
          {/* Saucer */}
          <ellipse cx="80" cy="124" rx="55" ry="10" fill="#cbd5e1" stroke="#64748b" strokeWidth="3" />
          {/* Steam */}
          <path d="M72 48 Q68 36 76 25" fill="none" stroke="#6ee7b7" strokeWidth="3" strokeLinecap="round" />
          <path d="M88 48 Q92 36 84 25" fill="none" stroke="#6ee7b7" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'fruit':
    case 'assets/vocab/fruit.svg':
      return (
        <svg viewBox="0 0 160 160" className={className} style={style} role="img" aria-label={alt || 'Fresh fruits apple and orange'}>
          <circle cx="80" cy="80" r="72" fill="#fef2f2" stroke="#ef4444" strokeWidth="4" />
          {/* Red Apple */}
          <circle cx="68" cy="88" r="32" fill="#ef4444" stroke="#b91c1c" strokeWidth="3" />
          <path d="M68 56 Q75 42 80 40" fill="none" stroke="#78350f" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M72 48 Q85 45 88 52 Q82 60 72 48 Z" fill="#10b981" />
          {/* Orange */}
          <circle cx="102" cy="98" r="26" fill="#f97316" stroke="#c2410c" strokeWidth="3" />
          <circle cx="102" cy="74" r="3" fill="#15803d" />
        </svg>
      );

    case 'water':
    case 'assets/vocab/water.svg':
      return (
        <svg viewBox="0 0 160 160" className={className} style={style} role="img" aria-label={alt || 'Glass of water'}>
          <circle cx="80" cy="80" r="72" fill="#eff6ff" stroke="#3b82f6" strokeWidth="4" />
          <path d="M52 45 L62 125 Q64 135 74 135 L86 135 Q96 135 98 125 L108 45 Z" fill="#bfdbfe" opacity="0.4" stroke="#2563eb" strokeWidth="3" />
          <path d="M55 70 L62 123 Q64 132 74 132 L86 132 Q96 132 98 123 L105 70 Z" fill="#60a5fa" opacity="0.7" />
          {/* Water ripples */}
          <path d="M56 70 Q80 80 104 70" fill="none" stroke="#2563eb" strokeWidth="2.5" />
        </svg>
      );

    case 'eat':
    case 'assets/vocab/eat.svg':
      return (
        <svg viewBox="0 0 160 160" className={className} style={style} role="img" aria-label={alt || 'Bowl of food and chopsticks'}>
          <circle cx="80" cy="80" r="72" fill="#fff7ed" stroke="#f97316" strokeWidth="4" />
          {/* Bowl */}
          <path d="M38 78 C38 125 122 125 122 78 Z" fill="#f97316" stroke="#c2410c" strokeWidth="3.5" />
          {/* Rice */}
          <ellipse cx="80" cy="78" rx="42" ry="18" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
          {/* Chopsticks */}
          <line x1="45" y1="35" x2="115" y2="85" stroke="#78350f" strokeWidth="4" strokeLinecap="round" />
          <line x1="55" y1="30" x2="120" y2="82" stroke="#78350f" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );

    case 'drink':
    case 'assets/vocab/drink.svg':
      return (
        <svg viewBox="0 0 160 160" className={className} style={style} role="img" aria-label={alt || 'Drinking with a straw'}>
          <circle cx="80" cy="80" r="72" fill="#ecfeff" stroke="#06b6d4" strokeWidth="4" />
          <path d="M95 25 L82 115" stroke="#f43f5e" strokeWidth="8" strokeLinecap="round" />
          <path d="M52 48 L60 128 Q62 136 72 136 L88 136 Q98 136 100 128 L108 48 Z" fill="#a5f3fc" stroke="#0891b2" strokeWidth="3" />
        </svg>
      );

    case 'thank-you':
    case 'assets/vocab/thank-you.svg':
      return (
        <svg viewBox="0 0 160 160" className={className} style={style} role="img" aria-label={alt || 'Polite respectful bow saying thank you'}>
          <circle cx="80" cy="80" r="72" fill="#f0fdf4" stroke="#10b981" strokeWidth="4" />
          {/* Person bowing */}
          <circle cx="70" cy="52" r="22" fill="#fde68a" stroke="#d97706" strokeWidth="2.5" />
          <path d="M40 125 C45 80 105 85 110 125 Z" fill="#10b981" />
          <text x="80" y="145" textAnchor="middle" fontSize="18" fill="#047857" fontWeight="bold">
            謝謝!
          </text>
        </svg>
      );

    case 'morning':
    case 'assets/vocab/morning.svg':
      return (
        <svg viewBox="0 0 160 160" className={className} style={style} role="img" aria-label={alt || 'Morning sunrise'}>
          <circle cx="80" cy="80" r="72" fill="#fefce8" stroke="#eab308" strokeWidth="4" />
          {/* Horizon */}
          <line x1="25" y1="105" x2="135" y2="105" stroke="#64748b" strokeWidth="4" />
          {/* Sun rising */}
          <path d="M48 105 A32 32 0 0 1 112 105 Z" fill="#f59e0b" stroke="#d97706" strokeWidth="3" />
          {/* Rays */}
          <line x1="80" y1="52" x2="80" y2="35" stroke="#f59e0b" strokeWidth="4" strokeLinecap="round" />
          <line x1="55" y1="62" x2="42" y2="50" stroke="#f59e0b" strokeWidth="4" strokeLinecap="round" />
          <line x1="105" y1="62" x2="118" y2="50" stroke="#f59e0b" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );

    case 'night':
    case 'assets/vocab/night.svg':
      return (
        <svg viewBox="0 0 160 160" className={className} style={style} role="img" aria-label={alt || 'Crescent moon and stars at night'}>
          <circle cx="80" cy="80" r="72" fill="#0f172a" stroke="#3b82f6" strokeWidth="4" />
          {/* Crescent Moon */}
          <path d="M85 35 A45 45 0 0 0 85 125 A35 35 0 0 1 85 35 Z" fill="#fde047" stroke="#eab308" strokeWidth="2" />
          {/* Stars */}
          <circle cx="45" cy="50" r="2.5" fill="#ffffff" />
          <circle cx="60" cy="85" r="3" fill="#ffffff" />
          <circle cx="40" cy="110" r="2" fill="#ffffff" />
          <circle cx="120" cy="55" r="3" fill="#ffffff" />
        </svg>
      );

    case 'girl-she':
    case 'assets/vocab/girl-she.svg':
      return (
        <svg viewBox="0 0 160 160" className={className} style={style} role="img" aria-label={alt || 'Female student'}>
          <circle cx="80" cy="80" r="72" fill="#fdf2f8" stroke="#db2777" strokeWidth="4" />
          <circle cx="80" cy="62" r="26" fill="#fed7aa" stroke="#ea580c" strokeWidth="2.5" />
          {/* Hair */}
          <path d="M54 60 C54 30 106 30 106 60 C106 75 100 85 96 90 L64 90 C60 85 54 75 54 60 Z" fill="#3b0764" />
          <circle cx="80" cy="65" r="20" fill="#fed7aa" />
          {/* Eyes & Smile */}
          <circle cx="72" cy="63" r="2.5" fill="#1e293b" />
          <circle cx="88" cy="63" r="2.5" fill="#1e293b" />
          <path d="M74 74 Q80 80 86 74" fill="none" stroke="#db2777" strokeWidth="2" strokeLinecap="round" />
          {/* Body */}
          <path d="M50 135 C50 105 110 105 110 135 Z" fill="#ec4899" />
        </svg>
      );

    case 'clock-time':
    case 'assets/vocab/clock-time.svg':
      return (
        <svg viewBox="0 0 160 160" className={className} style={style} role="img" aria-label={alt || 'Clock showing 6:30'}>
          <circle cx="80" cy="80" r="72" fill="#f8fafc" stroke="#3b82f6" strokeWidth="4" />
          <circle cx="80" cy="80" r="58" fill="#ffffff" stroke="#94a3b8" strokeWidth="3" />
          {/* Hour Marks */}
          <circle cx="80" cy="32" r="3" fill="#1e293b" />
          <circle cx="128" cy="80" r="3" fill="#1e293b" />
          <circle cx="80" cy="128" r="3" fill="#1e293b" />
          <circle cx="32" cy="80" r="3" fill="#1e293b" />
          {/* Center */}
          <circle cx="80" cy="80" r="5" fill="#ef4444" />
          {/* Hands for 6:30 (Hour hand at 6.5, minute hand at 6) */}
          <line x1="80" y1="80" x2="82" y2="108" stroke="#1e293b" strokeWidth="5" strokeLinecap="round" />
          <line x1="80" y1="80" x2="80" y2="124" stroke="#ef4444" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );

    case 'wake-up':
    case 'assets/vocab/wake-up.svg':
      return (
        <svg viewBox="0 0 160 160" className={className} style={style} role="img" aria-label={alt || 'Waking up from bed'}>
          <circle cx="80" cy="80" r="72" fill="#eff6ff" stroke="#3b82f6" strokeWidth="4" />
          {/* Bed */}
          <rect x="35" y="90" width="90" height="40" rx="4" fill="#94a3b8" />
          <rect x="42" y="80" width="76" height="25" rx="3" fill="#bfdbfe" />
          <rect x="42" y="70" width="30" height="15" rx="4" fill="#ffffff" />
          {/* Sun peeking */}
          <circle cx="115" cy="48" r="18" fill="#f59e0b" />
        </svg>
      );

    case 'school':
    case 'assets/vocab/school.svg':
      return (
        <svg viewBox="0 0 160 160" className={className} style={style} role="img" aria-label={alt || 'School building'}>
          <circle cx="80" cy="80" r="72" fill="#ecfdf5" stroke="#10b981" strokeWidth="4" />
          {/* Main Building */}
          <rect x="42" y="65" width="76" height="65" fill="#f1f5f9" stroke="#334155" strokeWidth="3" />
          <polygon points="80,30 35,65 125,65" fill="#ef4444" stroke="#b91c1c" strokeWidth="3" />
          {/* Clock tower */}
          <circle cx="80" cy="50" r="8" fill="#ffffff" stroke="#334155" strokeWidth="2" />
          {/* Doors and Windows */}
          <rect x="70" y="98" width="20" height="32" fill="#047857" />
          <rect x="52" y="78" width="12" height="12" fill="#93c5fd" stroke="#334155" strokeWidth="1.5" />
          <rect x="96" y="78" width="12" height="12" fill="#93c5fd" stroke="#334155" strokeWidth="1.5" />
        </svg>
      );

    case 'library':
    case 'assets/vocab/library.svg':
      return (
        <svg viewBox="0 0 160 160" className={className} style={style} role="img" aria-label={alt || 'Library bookshelves'}>
          <circle cx="80" cy="80" r="72" fill="#fefce8" stroke="#ca8a04" strokeWidth="4" />
          {/* Bookshelf */}
          <rect x="40" y="45" width="80" height="85" fill="#78350f" rx="4" />
          <rect x="46" y="52" width="68" height="32" fill="#fef3c7" />
          <rect x="46" y="90" width="68" height="32" fill="#fef3c7" />
          {/* Books top shelf */}
          <rect x="50" y="56" width="10" height="28" fill="#ef4444" rx="2" />
          <rect x="62" y="54" width="12" height="30" fill="#3b82f6" rx="2" />
          <rect x="76" y="58" width="10" height="26" fill="#10b981" rx="2" />
          <rect x="88" y="55" width="14" height="29" fill="#8b5cf6" rx="2" />
          {/* Books bottom shelf */}
          <rect x="52" y="94" width="14" height="28" fill="#f59e0b" rx="2" />
          <rect x="68" y="92" width="10" height="30" fill="#06b6d4" rx="2" />
          <rect x="80" y="96" width="12" height="26" fill="#ec4899" rx="2" />
          <rect x="94" y="93" width="16" height="29" fill="#10b981" rx="2" />
        </svg>
      );

    case 'cook-dinner':
    case 'assets/vocab/cook-dinner.svg':
      return (
        <svg viewBox="0 0 160 160" className={className} style={style} role="img" aria-label={alt || 'Cooking pot on stove'}>
          <circle cx="80" cy="80" r="72" fill="#fff7ed" stroke="#ea580c" strokeWidth="4" />
          {/* Pot */}
          <rect x="42" y="70" width="76" height="52" rx="10" fill="#475569" stroke="#1e293b" strokeWidth="3" />
          <line x1="32" y1="85" x2="42" y2="85" stroke="#1e293b" strokeWidth="5" strokeLinecap="round" />
          <line x1="118" y1="85" x2="128" y2="85" stroke="#1e293b" strokeWidth="5" strokeLinecap="round" />
          {/* Lid */}
          <path d="M48 70 Q80 55 112 70 Z" fill="#94a3b8" stroke="#1e293b" strokeWidth="2.5" />
          <circle cx="80" cy="54" r="5" fill="#f97316" />
          {/* Steam */}
          <path d="M72 42 Q68 30 76 20" fill="none" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />
          <path d="M88 42 Q92 30 84 20" fill="none" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'sleep':
    case 'assets/vocab/sleep.svg':
      return (
        <svg viewBox="0 0 160 160" className={className} style={style} role="img" aria-label={alt || 'Person sleeping peacefully in bed'}>
          <circle cx="80" cy="80" r="72" fill="#0f172a" stroke="#6366f1" strokeWidth="4" />
          {/* Moon */}
          <path d="M120 40 A18 18 0 0 0 120 70 A14 14 0 0 1 120 40 Z" fill="#fde047" />
          {/* Bed */}
          <rect x="30" y="85" width="100" height="45" rx="6" fill="#334155" />
          <rect x="36" y="80" width="30" height="20" rx="4" fill="#ffffff" />
          <rect x="36" y="95" width="88" height="30" rx="4" fill="#6366f1" />
          {/* Zzz text */}
          <text x="75" y="55" fontSize="18" fill="#a5b4fc" fontWeight="bold">
            Z
          </text>
          <text x="88" y="45" fontSize="24" fill="#c7d2fe" fontWeight="bold">
            z
          </text>
        </svg>
      );

    case 'busy':
    case 'assets/vocab/busy.svg':
      return (
        <svg viewBox="0 0 160 160" className={className} style={style} role="img" aria-label={alt || 'Busy full schedule calendar'}>
          <circle cx="80" cy="80" r="72" fill="#fef2f2" stroke="#ef4444" strokeWidth="4" />
          <rect x="40" y="42" width="80" height="85" rx="8" fill="#ffffff" stroke="#334155" strokeWidth="3" />
          <rect x="40" y="42" width="80" height="24" rx="6" fill="#ef4444" />
          <circle cx="58" cy="38" r="3" fill="#334155" />
          <circle cx="102" cy="38" r="3" fill="#334155" />
          {/* Checkmarks / appointments */}
          <line x1="52" y1="80" x2="108" y2="80" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
          <line x1="52" y1="95" x2="108" y2="95" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
          <line x1="52" y1="110" x2="90" y2="110" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'birthday-gift':
    case 'assets/vocab/birthday-gift.svg':
      return (
        <svg viewBox="0 0 160 160" className={className} style={style} role="img" aria-label={alt || 'Wrapped birthday gift with ribbon'}>
          <circle cx="80" cy="80" r="72" fill="#fdf2f8" stroke="#ec4899" strokeWidth="4" />
          {/* Box */}
          <rect x="42" y="65" width="76" height="65" rx="6" fill="#ec4899" stroke="#be185d" strokeWidth="3" />
          {/* Lid */}
          <rect x="36" y="52" width="88" height="18" rx="4" fill="#f472b6" stroke="#be185d" strokeWidth="3" />
          {/* Vertical Ribbon */}
          <rect x="74" y="52" width="12" height="78" fill="#fde047" stroke="#ca8a04" strokeWidth="1.5" />
          {/* Horizontal Ribbon */}
          <rect x="42" y="92" width="76" height="12" fill="#fde047" stroke="#ca8a04" strokeWidth="1.5" />
          {/* Bow */}
          <ellipse cx="68" cy="46" rx="12" ry="7" fill="#fde047" stroke="#ca8a04" strokeWidth="2" transform="rotate(-25 68 46)" />
          <ellipse cx="92" cy="46" rx="12" ry="7" fill="#fde047" stroke="#ca8a04" strokeWidth="2" transform="rotate(25 92 46)" />
        </svg>
      );

    // Cute Evolutive Panda Mascot
    case 'panda-mascot':
      return (
        <svg viewBox="0 0 160 160" className={className} style={style} role="img" aria-label={alt || 'Cute Panda Companion'}>
          {/* Ears */}
          <circle cx="48" cy="48" r="18" fill="#1e293b" />
          <circle cx="112" cy="48" r="18" fill="#1e293b" />
          <circle cx="48" cy="48" r="9" fill="#fbcfe8" />
          <circle cx="112" cy="48" r="9" fill="#fbcfe8" />
          {/* Head */}
          <ellipse cx="80" cy="82" rx="48" ry="44" fill="#ffffff" stroke="#0f172a" strokeWidth="4" />
          {/* Eye Patches */}
          <ellipse cx="60" cy="80" rx="14" ry="17" fill="#1e293b" transform="rotate(-15 60 80)" />
          <ellipse cx="100" cy="80" rx="14" ry="17" fill="#1e293b" transform="rotate(15 100 80)" />
          {/* Eyes */}
          <circle cx="62" cy="79" r="5" fill="#ffffff" />
          <circle cx="63" cy="78" r="2.5" fill="#1e293b" />
          <circle cx="98" cy="79" r="5" fill="#ffffff" />
          <circle cx="97" cy="78" r="2.5" fill="#1e293b" />
          {/* Cute Snout and Nose */}
          <ellipse cx="80" cy="94" rx="12" ry="8" fill="#f1f5f9" />
          <ellipse cx="80" cy="92" rx="6" ry="4" fill="#1e293b" />
          <path d="M75 98 Q80 104 85 98" fill="none" stroke="#1e293b" strokeWidth="2.5" strokeLinecap="round" />
          {/* Rosy Cheeks */}
          <circle cx="46" cy="94" r="8" fill="#f472b6" opacity="0.6" />
          <circle cx="114" cy="94" r="8" fill="#f472b6" opacity="0.6" />
          {/* Little Bamboo Leaf */}
          <path d="M80 34 Q95 20 100 32 Q95 44 80 34 Z" fill="#10b981" stroke="#047857" strokeWidth="1.5" />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 160 160" className={className} style={style} role="img" aria-label={alt}>
          <circle cx="80" cy="80" r="72" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="4" />
          <text x="80" y="90" textAnchor="middle" fontSize="36" fill="#64748b" fontFamily="serif" fontWeight="bold">
            華
          </text>
        </svg>
      );
  }
}
