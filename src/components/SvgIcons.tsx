import React from 'react';

// Main Artemisia Brand Emblem: Stylized 'A' brush-easel inside a balanced palette-sun medallion
export const ArtemisiaLogo: React.FC<{ className?: string; size?: number }> = ({ className = '', size = 48 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`inline-block shrink-0 ${className}`}
    aria-label="Logo ARTEMISIA"
  >
    <defs>
      <linearGradient id="artemisiaBg" x1="12" y1="10" x2="88" y2="90" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#31105f" />
        <stop offset="55%" stopColor="#4c1d95" />
        <stop offset="100%" stopColor="#0f766e" />
      </linearGradient>
      <linearGradient id="artemisiaRibbon" x1="24" y1="62" x2="78" y2="48" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#fb7185" />
        <stop offset="50%" stopColor="#fbbf24" />
        <stop offset="100%" stopColor="#2dd4bf" />
      </linearGradient>
    </defs>

    {/* Organic artist palette medallion */}
    <path
      d="M50 8 C74 8 92 25 92 49 C92 64 82 74 71 74 C64 74 61 70 61 65 C61 60 66 57 66 52 C66 47 61 44 56 44 H50 C25 44 10 61 14 78 C17 88 32 92 49 92 C73 92 92 75 92 50"
      fill="url(#artemisiaBg)"
      stroke="#1e1b4b"
      strokeWidth="3"
      strokeLinecap="round"
    />
    {/* Crisp circular medallion backing so silhouette reads cleanly at all sizes */}
    <circle cx="50" cy="50" r="42" fill="url(#artemisiaBg)" stroke="#ddd6fe" strokeWidth="2.5" />

    {/* Inner luminous orbital arc */}
    <path
      d="M22 66 A32 32 0 0 1 75 30"
      stroke="#5eead4"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeDasharray="4 4"
      opacity="0.7"
    />

    {/* Stylized 'A' — Left leg: Artist Brush & Nib */}
    <path
      d="M31 74 L48 24 L52 24 L40 74 Z"
      fill="#fef3c7"
      stroke="#ffffff"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    {/* Brush ferrule and vibrant tip */}
    <path d="M46 27 L50 15 L54 27 Z" fill="#fb7185" stroke="#fff1f2" strokeWidth="1.2" strokeLinejoin="round" />

    {/* Stylized 'A' — Right leg: Golden Easel Beam */}
    <path
      d="M51 24 L69 74 L61 74 L48 34 Z"
      fill="#fde047"
      stroke="#fef9c3"
      strokeWidth="1.2"
      strokeLinejoin="round"
    />

    {/* Sweeping Paintbrush Ribbon Crossbar */}
    <path
      d="M25 60 C38 52 54 64 75 51"
      stroke="url(#artemisiaRibbon)"
      strokeWidth="6.5"
      strokeLinecap="round"
    />

    {/* Three balanced cognitive-art nodes (Percepción, Análisis, Creación) */}
    <circle cx="24" cy="36" r="4.5" fill="#2dd4bf" stroke="#ffffff" strokeWidth="1.5" />
    <circle cx="76" cy="32" r="4" fill="#fb7185" stroke="#ffffff" strokeWidth="1.5" />
    <circle cx="75" cy="72" r="4.5" fill="#fbbf24" stroke="#ffffff" strokeWidth="1.5" />
  </svg>
);

// Hero Smiling Sun matching screenshot
export const SunHero: React.FC<{ className?: string; size?: number }> = ({ className = '', size = 96 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 120 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`inline-block ${className}`}
  >
    {/* Sun rays */}
    <g stroke="#d97706" strokeWidth="2.5" strokeLinecap="round">
      <path d="M60 8 V20" />
      <path d="M60 100 V112" />
      <path d="M8 60 H20" />
      <path d="M100 60 H112" />
      <path d="M23 23 L32 32" />
      <path d="M88 88 L97 97" />
      <path d="M23 97 L32 88" />
      <path d="M88 32 L97 23" />
      {/* Triangular soft rays */}
      <polygon points="60,6 64,18 56,18" fill="#f59e0b" />
      <polygon points="60,114 64,102 56,102" fill="#f59e0b" />
      <polygon points="6,60 18,56 18,64" fill="#f59e0b" />
      <polygon points="114,60 102,56 102,64" fill="#f59e0b" />
      <polygon points="21,21 33,26 26,33" fill="#f59e0b" />
      <polygon points="99,99 87,94 94,87" fill="#f59e0b" />
      <polygon points="21,99 26,87 33,94" fill="#f59e0b" />
      <polygon points="99,21 94,33 87,26" fill="#f59e0b" />
    </g>
    {/* Sun face body */}
    <circle cx="60" cy="60" r="38" fill="#fde047" stroke="#d97706" strokeWidth="3" />
    <circle cx="60" cy="60" r="35" fill="#fef08a" />
    {/* Rosy cheeks */}
    <circle cx="44" cy="68" r="6" fill="#fca5a5" opacity="0.8" />
    <circle cx="76" cy="68" r="6" fill="#fca5a5" opacity="0.8" />
    {/* Happy eyes */}
    <ellipse cx="46" cy="55" rx="3.5" ry="4.5" fill="#374151" />
    <ellipse cx="74" cy="55" rx="3.5" ry="4.5" fill="#374151" />
    <circle cx="47" cy="53" r="1.2" fill="#ffffff" />
    <circle cx="75" cy="53" r="1.2" fill="#ffffff" />
    {/* Smiling mouth */}
    <path
      d="M50 67 C54 75 66 75 70 67"
      stroke="#374151"
      strokeWidth="3"
      strokeLinecap="round"
      fill="none"
    />
  </svg>
);

// Smiling Star with custom colors and expressions (used for the 8 levels)
export const SmilingStar: React.FC<{
  color: string;
  outlineColor?: string;
  expression?: 'happy' | 'smile' | 'wide' | 'wink' | 'sparkle';
  size?: number;
  className?: string;
  active?: boolean;
}> = ({
  color,
  outlineColor = '#333333',
  expression = 'smile',
  size = 52,
  className = '',
  active = true,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 100 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`transition-all duration-300 ${active ? 'scale-100 hover:scale-115' : 'opacity-60 grayscale'} ${className}`}
  >
    {/* Star outline and fill */}
    <path
      d="M50 6 L62 34 L92 37 L69 57 L76 87 L50 71 L24 87 L31 57 L8 37 L38 34 Z"
      fill={color}
      stroke={outlineColor}
      strokeWidth="4"
      strokeLinejoin="round"
    />
    {/* Subtle highlight */}
    <path
      d="M50 12 L58 35 L80 37 L63 52 L68 76 L50 64 L32 76 L37 52 L20 37 L42 35 Z"
      fill="#ffffff"
      opacity="0.2"
    />
    {/* Cheeks */}
    <circle cx="36" cy="57" r="4.5" fill="#f87171" opacity="0.6" />
    <circle cx="64" cy="57" r="4.5" fill="#f87171" opacity="0.6" />

    {/* Eyes based on expression */}
    {expression === 'wink' ? (
      <>
        <circle cx="38" cy="48" r="3.5" fill="#1f2937" />
        <path d="M60 48 Q64 45 68 48" stroke="#1f2937" strokeWidth="2.5" strokeLinecap="round" />
      </>
    ) : expression === 'wide' ? (
      <>
        <circle cx="38" cy="48" r="4" fill="#1f2937" />
        <circle cx="62" cy="48" r="4" fill="#1f2937" />
        <circle cx="39" cy="46" r="1.5" fill="#ffffff" />
        <circle cx="63" cy="46" r="1.5" fill="#ffffff" />
      </>
    ) : (
      <>
        <circle cx="38" cy="48" r="3.5" fill="#1f2937" />
        <circle cx="62" cy="48" r="3.5" fill="#1f2937" />
        <circle cx="39" cy="46.5" r="1.2" fill="#ffffff" />
        <circle cx="63" cy="46.5" r="1.2" fill="#ffffff" />
      </>
    )}

    {/* Mouth */}
    <path
      d="M42 56 Q50 63 58 56"
      stroke="#1f2937"
      strokeWidth="2.8"
      strokeLinecap="round"
      fill="none"
    />

    {/* Sparkles if level 5 or 8 */}
    {expression === 'sparkle' && (
      <g stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round">
        <path d="M12 24 L6 18" />
        <path d="M88 24 L94 18" />
        <path d="M50 0 L50 4" />
      </g>
    )}
  </svg>
);

// Illustration 1: Painting tools (Brushes, Sponge, Eraser/Paint bar, Paint tubes)
export const PaintingIllustration: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 240 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`w-full h-auto ${className}`}
  >
    {/* Paintbrush 1 (Left - bristles pointing up) */}
    <g transform="rotate(-15 40 80)">
      <rect x="36" y="55" width="8" height="50" rx="3" fill="#d97706" stroke="#451a03" strokeWidth="2" />
      <rect x="35" y="42" width="10" height="13" rx="1" fill="#cbd5e1" stroke="#475569" strokeWidth="1.5" />
      <path d="M35 42 C35 25 38 18 40 14 C42 18 45 25 45 42 Z" fill="#78350f" stroke="#451a03" strokeWidth="1.5" />
      {/* Red paint tip on bristles */}
      <path d="M38 24 C39 20 40 14 40 14 C40 14 41 20 42 24 C40 26 39 26 38 24 Z" fill="#e11d48" />
    </g>

    {/* Paintbrush 2 (Slightly to the right, flat brush) */}
    <g transform="rotate(5 70 80)">
      <rect x="66" y="50" width="9" height="55" rx="3" fill="#fcd34d" stroke="#78350f" strokeWidth="2" />
      <rect x="65" y="38" width="11" height="12" rx="1" fill="#94a3b8" stroke="#334155" strokeWidth="1.5" />
      <rect x="65" y="24" width="11" height="14" rx="2" fill="#fed7aa" stroke="#78350f" strokeWidth="1.5" />
      <path d="M65 30 H76" stroke="#ea580c" strokeWidth="2" strokeLinecap="round" />
    </g>

    {/* Sponge (Yellow porous textured sponge) */}
    <path
      d="M100 68 C96 66 94 72 96 78 C95 86 102 92 112 92 C122 92 130 88 132 80 C134 72 130 66 122 66 C114 65 106 66 100 68 Z"
      fill="#fde047"
      stroke="#b45309"
      strokeWidth="2"
    />
    <circle cx="106" cy="74" r="2.5" fill="#ca8a04" opacity="0.6" />
    <circle cx="118" cy="72" r="3" fill="#ca8a04" opacity="0.6" />
    <circle cx="112" cy="82" r="2" fill="#ca8a04" opacity="0.6" />
    <circle cx="124" cy="80" r="2.5" fill="#ca8a04" opacity="0.6" />

    {/* Eraser / Blue & Grey bar */}
    <g transform="rotate(-10 135 90)">
      <rect x="125" y="80" width="18" height="26" rx="3" fill="#3b82f6" stroke="#1d4ed8" strokeWidth="2" />
      <rect x="143" y="80" width="14" height="26" rx="3" fill="#ef4444" stroke="#b91c1c" strokeWidth="2" />
      <rect x="138" y="79" width="4" height="28" fill="#ffffff" opacity="0.9" />
    </g>

    {/* Paint Tube 1 (Cyan/Blue with extruded paint tip) */}
    <g transform="rotate(18 175 75)">
      <path d="M165 42 H185 L182 85 H168 Z" fill="#0284c7" stroke="#0f172a" strokeWidth="2" />
      <rect x="170" y="34" width="10" height="8" rx="1.5" fill="#ffffff" stroke="#0f172a" strokeWidth="1.5" />
      <rect x="166" y="85" width="18" height="5" rx="1" fill="#94a3b8" stroke="#0f172a" strokeWidth="1.5" />
      {/* Label on tube */}
      <rect x="168" y="54" width="14" height="18" fill="#ffffff" />
      <line x1="171" y1="60" x2="179" y2="60" stroke="#0284c7" strokeWidth="2" />
      <line x1="171" y1="65" x2="177" y2="65" stroke="#0284c7" strokeWidth="1.5" />
    </g>

    {/* Paint Tube 2 (Red tube) */}
    <g transform="rotate(-15 205 75)">
      <path d="M195 40 H215 L212 84 H198 Z" fill="#e11d48" stroke="#0f172a" strokeWidth="2" />
      <rect x="200" y="32" width="10" height="8" rx="1.5" fill="#ffffff" stroke="#0f172a" strokeWidth="1.5" />
      <rect x="196" y="84" width="18" height="5" rx="1" fill="#94a3b8" stroke="#0f172a" strokeWidth="1.5" />
      <rect x="198" y="52" width="14" height="18" fill="#ffffff" />
      <line x1="201" y1="58" x2="209" y2="58" stroke="#e11d48" strokeWidth="2" />
      <line x1="201" y1="63" x2="207" y2="63" stroke="#e11d48" strokeWidth="1.5" />
    </g>
  </svg>
);

// Illustration 2: Drawing Creative tools (Charcoal scribble, 3 pencils, paper sheets)
export const DrawingIllustration: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 240 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`w-full h-auto ${className}`}
  >
    {/* Charcoal scribble on left */}
    <path
      d="M30 65 Q45 45 35 75 Q40 85 25 78 Q22 62 42 60 Q50 78 30 82 Q38 88 52 70 Q48 55 36 68"
      stroke="#1f2937"
      strokeWidth="3.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      opacity="0.85"
    />

    {/* Stack of drawing papers */}
    <g transform="rotate(8 190 70)">
      <rect x="160" y="35" width="55" height="70" rx="3" fill="#f8fafc" stroke="#94a3b8" strokeWidth="2" />
      <rect x="165" y="38" width="55" height="70" rx="3" fill="#ffffff" stroke="#64748b" strokeWidth="2" />
      {/* Gentle drawing sketch lines on top paper */}
      <line x1="175" y1="50" x2="205" y2="50" stroke="#cbd5e1" strokeWidth="2" strokeLinecap="round" />
      <line x1="175" y1="60" x2="198" y2="60" stroke="#cbd5e1" strokeWidth="2" strokeLinecap="round" />
      <circle cx="192" cy="80" r="10" stroke="#93c5fd" strokeWidth="2" fill="none" />
      <path d="M187 80 L197 80" stroke="#93c5fd" strokeWidth="2" />
    </g>

    {/* Pencil 1 (Red / Coral) */}
    <g transform="rotate(-18 80 80)">
      <polygon points="76,20 80,10 84,20" fill="#fde047" stroke="#334155" strokeWidth="1.5" />
      <polygon points="79,14 80,10 81,14" fill="#1e293b" />
      <rect x="76" y="20" width="8" height="65" fill="#f43f5e" stroke="#334155" strokeWidth="2" />
      <line x1="80" y1="20" x2="80" y2="85" stroke="#be123c" strokeWidth="1.5" />
      <rect x="76" y="85" width="8" height="6" fill="#cbd5e1" stroke="#334155" strokeWidth="1.5" />
      <rect x="76" y="91" width="8" height="7" rx="2" fill="#fb7185" stroke="#334155" strokeWidth="1.5" />
    </g>

    {/* Pencil 2 (Yellow) */}
    <g transform="rotate(2 105 80)">
      <polygon points="101,18 105,8 109,18" fill="#fde047" stroke="#334155" strokeWidth="1.5" />
      <polygon points="104,12 105,8 106,12" fill="#1e293b" />
      <rect x="101" y="18" width="8" height="68" fill="#eab308" stroke="#334155" strokeWidth="2" />
      <line x1="105" y1="18" x2="105" y2="86" stroke="#ca8a04" strokeWidth="1.5" />
      <rect x="101" y="86" width="8" height="6" fill="#cbd5e1" stroke="#334155" strokeWidth="1.5" />
      <rect x="101" y="92" width="8" height="7" rx="2" fill="#f472b6" stroke="#334155" strokeWidth="1.5" />
    </g>

    {/* Pencil 3 (Teal / Cyan) */}
    <g transform="rotate(22 130 80)">
      <polygon points="126,22 130,12 134,22" fill="#fde047" stroke="#334155" strokeWidth="1.5" />
      <polygon points="129,16 130,12 131,16" fill="#1e293b" />
      <rect x="126" y="22" width="8" height="64" fill="#06b6d4" stroke="#334155" strokeWidth="2" />
      <line x1="130" y1="22" x2="130" y2="86" stroke="#0891b2" strokeWidth="1.5" />
      <rect x="126" y="86" width="8" height="6" fill="#cbd5e1" stroke="#334155" strokeWidth="1.5" />
      <rect x="126" y="92" width="8" height="7" rx="2" fill="#38bdf8" stroke="#334155" strokeWidth="1.5" />
    </g>
  </svg>
);

// Illustration 3: Sculpture Fun tools (Modeling tools, Clay lump, Clay person doll)
export const SculptureIllustration: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 240 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`w-full h-auto ${className}`}
  >
    {/* Modeling spatulas/tools on left */}
    <g transform="rotate(-15 35 70)">
      <rect x="32" y="45" width="6" height="55" rx="2" fill="#d97706" stroke="#78350f" strokeWidth="1.5" />
      <path d="M30 45 C30 30 35 22 35 22 C35 22 40 30 40 45 Z" fill="#e2e8f0" stroke="#475569" strokeWidth="1.5" />
    </g>
    <g transform="rotate(5 52 70)">
      <rect x="49" y="42" width="6" height="60" rx="2" fill="#b45309" stroke="#451a03" strokeWidth="1.5" />
      <path d="M47 42 C47 28 57 24 57 24 C57 24 53 32 53 42 Z" fill="#cbd5e1" stroke="#334155" strokeWidth="1.5" />
    </g>
    <g transform="rotate(22 68 70)">
      <rect x="65" y="50" width="5" height="52" rx="2" fill="#d97706" stroke="#78350f" strokeWidth="1.5" />
      {/* Wire loop modeling tool */}
      <path d="M66 50 C62 38 72 38 69 50" stroke="#64748b" strokeWidth="2.5" fill="none" />
    </g>

    {/* Lump of terracotta clay */}
    <path
      d="M100 95 C90 92 88 78 95 68 C102 58 118 56 126 64 C134 72 135 88 126 94 C118 99 108 97 100 95 Z"
      fill="#b45309"
      stroke="#78350f"
      strokeWidth="2.5"
    />
    {/* Texture grooves in clay lump */}
    <path d="M102 74 C108 72 114 74 116 80" stroke="#78350f" strokeWidth="2" strokeLinecap="round" />
    <path d="M110 84 C116 82 122 85 124 90" stroke="#78350f" strokeWidth="2" strokeLinecap="round" />

    {/* Modeled clay figurine (cute gingerbread-like character matching screenshot) */}
    <g transform="translate(145, 20)">
      {/* Head */}
      <circle cx="45" cy="25" r="16" fill="#c2410c" stroke="#7c2d12" strokeWidth="2.5" />
      {/* Eyes & Smile */}
      <circle cx="40" cy="23" r="2" fill="#ffffff" />
      <circle cx="50" cy="23" r="2" fill="#ffffff" />
      <circle cx="40" cy="23" r="1" fill="#431407" />
      <circle cx="50" cy="23" r="1" fill="#431407" />
      <path d="M41 29 Q45 33 49 29" stroke="#431407" strokeWidth="1.8" strokeLinecap="round" fill="none" />

      {/* Body */}
      <path
        d="M32 40 C28 45 28 65 32 72 C35 76 55 76 58 72 C62 65 62 45 58 40 Z"
        fill="#c2410c"
        stroke="#7c2d12"
        strokeWidth="2.5"
      />

      {/* Arms (spread open warmly) */}
      <path
        d="M32 44 C22 46 15 50 16 56 C17 60 22 58 32 54"
        fill="#c2410c"
        stroke="#7c2d12"
        strokeWidth="2.5"
      />
      <path
        d="M58 44 C68 46 75 50 74 56 C73 60 68 58 58 54"
        fill="#c2410c"
        stroke="#7c2d12"
        strokeWidth="2.5"
      />

      {/* Legs */}
      <path
        d="M35 72 C32 80 28 88 32 92 C36 94 40 90 42 74"
        fill="#c2410c"
        stroke="#7c2d12"
        strokeWidth="2.5"
      />
      <path
        d="M55 72 C58 80 62 88 58 92 C54 94 50 90 48 74"
        fill="#c2410c"
        stroke="#7c2d12"
        strokeWidth="2.5"
      />

      {/* Clay buttons on chest */}
      <circle cx="45" cy="48" r="2.5" fill="#fde047" stroke="#7c2d12" strokeWidth="1" />
      <circle cx="45" cy="58" r="2.5" fill="#fde047" stroke="#7c2d12" strokeWidth="1" />
    </g>
  </svg>
);

// Quick Links Icons:
export const MuseumIcon: React.FC<{ size?: number; className?: string }> = ({ size = 28, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <rect x="3" y="4" width="26" height="24" rx="4" fill="#dcfce7" stroke="#16a34a" strokeWidth="2.5" />
    <path d="M6 22 L12 14 L18 20 L22 16 L26 22 Z" fill="#86efac" stroke="#15803d" strokeWidth="1.5" />
    <circle cx="10" cy="11" r="2.5" fill="#facc15" stroke="#ca8a04" strokeWidth="1" />
  </svg>
);

export const LibraryIcon: React.FC<{ size?: number; className?: string }> = ({ size = 28, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <rect x="5" y="4" width="22" height="24" rx="3" fill="#fee2e2" stroke="#dc2626" strokeWidth="2.5" />
    <path d="M16 6 V26" stroke="#dc2626" strokeWidth="2" strokeDasharray="2 2" />
    <path d="M9 11 H13" stroke="#b91c1c" strokeWidth="2" strokeLinecap="round" />
    <path d="M9 16 H13" stroke="#b91c1c" strokeWidth="2" strokeLinecap="round" />
    <path d="M19 11 H23" stroke="#b91c1c" strokeWidth="2" strokeLinecap="round" />
    <path d="M19 16 H23" stroke="#b91c1c" strokeWidth="2" strokeLinecap="round" />
    <path d="M19 21 H22" stroke="#b91c1c" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const ToolboxIcon: React.FC<{ size?: number; className?: string }> = ({ size = 28, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M5 14 H27 L25 27 H7 Z" fill="#fef3c7" stroke="#d97706" strokeWidth="2.5" />
    <path d="M11 14 V9 C11 7.5 12.5 6 14 6 H18 C19.5 6 21 7.5 21 9 V14" stroke="#b45309" strokeWidth="2" fill="none" />
    <rect x="3" y="13" width="26" height="4" rx="1.5" fill="#f59e0b" stroke="#b45309" strokeWidth="1.5" />
    {/* Brushes sticking out */}
    <line x1="12" y1="12" x2="8" y2="4" stroke="#0284c7" strokeWidth="2" strokeLinecap="round" />
    <line x1="20" y1="12" x2="24" y2="4" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

// Header Nav Icons
export const BrushSplatterIcon: React.FC<{ size?: number; className?: string }> = ({ size = 26, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M22 6 L26 10 L16 20 L12 20 L12 16 Z" fill="#fb923c" stroke="#c2410c" strokeWidth="2" />
    <path d="M12 20 C10 21 6 26 8 28 C10 30 15 26 16 24 Z" fill="#ec4899" stroke="#9d174d" strokeWidth="1.5" />
    {/* Splatters */}
    <circle cx="6" cy="18" r="1.5" fill="#06b6d4" />
    <circle cx="26" cy="18" r="1.5" fill="#eab308" />
    <circle cx="8" cy="8" r="2" fill="#ec4899" />
  </svg>
);

export const TeatroStarIcon: React.FC<{ size?: number; className?: string }> = ({ size = 26, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path
      d="M16 2 L20 11 L30 12 L22 19 L25 29 L16 23 L7 29 L10 19 L2 12 L12 11 Z"
      fill="#fde047"
      stroke="#d97706"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path
      d="M16 6 L19 13 L26 14 L20 19 L22 26 L16 22 L10 26 L12 19 L6 14 L13 13 Z"
      fill="#fef08a"
    />
    <circle cx="13" cy="14" r="1.5" fill="#78350f" />
    <circle cx="19" cy="14" r="1.5" fill="#78350f" />
    <path d="M13 18 Q16 21 19 18" stroke="#78350f" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

export const PaletteIcon: React.FC<{ size?: number; className?: string }> = ({ size = 26, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path
      d="M16 3 C8.8 3 3 8.8 3 16 C3 23.2 8.8 29 16 29 C18.8 29 21.2 26.6 21.2 23.8 C21.2 22.4 20.6 21.2 19.6 20.2 C18.6 19.2 18 17.8 18 16.5 C18 14 20 12 22.5 12 H25 C27.8 12 29 9.8 29 7 C29 4.8 23.2 3 16 3 Z"
      fill="#fed7aa"
      stroke="#c2410c"
      strokeWidth="2"
    />
    <circle cx="9" cy="13" r="2" fill="#ef4444" />
    <circle cx="15" cy="8" r="2" fill="#3b82f6" />
    <circle cx="21" cy="9" r="2" fill="#22c55e" />
    <circle cx="11" cy="20" r="2" fill="#eab308" />
    {/* Thumb hole with brush */}
    <circle cx="22" cy="22" r="3" fill="#ffffff" stroke="#c2410c" strokeWidth="1.5" />
    <line x1="26" y1="26" x2="19" y2="19" stroke="#78350f" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

// Cognitive Process / Brain-Spark Icon for ACT Modules
export const CognitiveBrainIcon: React.FC<{ size?: number; className?: string }> = ({ size = 26, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path
      d="M11 6 C7.5 6 5 8.8 5 12.2 C5 13.8 5.6 15.2 6.6 16.3 C5.6 17.5 5.2 19.2 5.8 21 C6.6 23.4 9 25 11.6 25 H15 V6 H11 Z"
      fill="#ede9fe"
      stroke="#6d28d9"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path
      d="M21 6 C24.5 6 27 8.8 27 12.2 C27 13.8 26.4 15.2 25.4 16.3 C26.4 17.5 26.8 19.2 26.2 21 C25.4 23.4 23 25 20.4 25 H17 V6 H21 Z"
      fill="#ccfbf1"
      stroke="#0f766e"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <circle cx="11" cy="13" r="1.8" fill="#6d28d9" />
    <circle cx="21" cy="13" r="1.8" fill="#0f766e" />
    <path d="M10 19 C11.5 19 12.5 17.5 13.5 17.5" stroke="#6d28d9" strokeWidth="1.6" strokeLinecap="round" />
    <path d="M22 19 C20.5 19 19.5 17.5 18.5 17.5" stroke="#0f766e" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

// Avatar MJ
export const AvatarMj: React.FC<{ size?: number; className?: string }> = ({ size = 36, className = '' }) => (
  <div
    style={{ width: size, height: size }}
    className={`rounded-full bg-[#fed7aa] border-2 border-[#ea580c] flex items-center justify-center font-bold text-[#7c2d12] shadow-sm select-none ${className}`}
  >
    <span className="text-xs font-heading tracking-wide">MJ</span>
  </div>
);

// General UI Icons in pure SVG (strictly zero emojis, zero lucide)
export const SearchSvg: React.FC<{ size?: number; className?: string }> = ({ size = 20, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

export const PlusSvg: React.FC<{ size?: number; className?: string }> = ({ size = 20, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

export const TrashSvg: React.FC<{ size?: number; className?: string }> = ({ size = 20, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6 L18 20 A2 2 0 0 1 16 22 H8 A2 2 0 0 1 6 20 L5 6" />
    <path d="M10 11 V17" />
    <path d="M14 11 V17" />
    <path d="M9 6 V4 A2 2 0 0 1 11 2 H13 A2 2 0 0 1 15 4 V6" />
  </svg>
);

export const EditSvg: React.FC<{ size?: number; className?: string }> = ({ size = 20, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M11 4 H4 A2 2 0 0 0 2 6 V20 A2 2 0 0 0 4 22 H18 A2 2 0 0 0 20 20 V13" />
    <path d="M18.5 2.5 A2.121 2.121 0 0 1 21.5 5.5 L12 15 L8 16 L9 12 Z" />
  </svg>
);

export const DownloadSvg: React.FC<{ size?: number; className?: string }> = ({ size = 20, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M21 15 V19 A2 2 0 0 1 19 21 H5 A2 2 0 0 1 3 19 V15" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </svg>
);

export const CloseSvg: React.FC<{ size?: number; className?: string }> = ({ size = 20, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

export const CheckSvg: React.FC<{ size?: number; className?: string }> = ({ size = 20, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

export const UserSvg: React.FC<{ size?: number; className?: string }> = ({ size = 20, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M20 21 V19 A4 4 0 0 0 16 15 H8 A4 4 0 0 0 4 19 V21" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

export const PrinterSvg: React.FC<{ size?: number; className?: string }> = ({ size = 20, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polyline points="6 9 6 2 18 2 18 9" />
    <path d="M6 18 H4 A2 2 0 0 1 2 16 V11 A2 2 0 0 1 4 9 H20 A2 2 0 0 1 22 11 V16 A2 2 0 0 1 20 18 H18" />
    <rect x="6" y="14" width="12" height="8" />
  </svg>
);

export const CopySvg: React.FC<{ size?: number; className?: string }> = ({ size = 20, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
    <path d="M5 15 H4 A2 2 0 0 1 2 13 V4 A2 2 0 0 1 4 2 H13 A2 2 0 0 1 15 4 V5" />
  </svg>
);

export const AudioSvg: React.FC<{ size?: number; className?: string }> = ({ size = 20, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
    <path d="M15.54 8.46 A5 5 0 0 1 15.54 15.54" />
    <path d="M19.07 4.93 A10 10 0 0 1 19.07 19.07" />
  </svg>
);

export const ExternalLinkSvg: React.FC<{ size?: number; className?: string }> = ({ size = 18, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M18 13 V19 A2 2 0 0 1 16 21 H5 A2 2 0 0 1 3 19 V8 A2 2 0 0 1 5 6 H11" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
);
