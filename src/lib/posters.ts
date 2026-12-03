export interface PosterEdition {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  aspectLabel: string;
  dimensions: string;
  width: number;
  height: number;
  theme: 'obsidian-gold' | 'editorial-diagram' | 'tattoo-stencil' | 'cosmic-mandala' | 'moonlight-void';
  pngPath: string;
  svgPath: string;
  alt: string;
  useCase: string;
  description: string;
}

export const POSTER_EDITIONS: PosterEdition[] = [
  {
    id: 'solar-gold',
    slug: 'sri-yantra-solar-gold-poster',
    title: 'Solar Gold on Obsidian',
    subtitle: 'Studio Sacred Geometry Print',
    aspectLabel: '4:5 Print Poster',
    dimensions: '2400 × 3000 px',
    width: 2400,
    height: 3000,
    theme: 'obsidian-gold',
    pngPath: '/posters/sri-yantra-solar-gold-poster.png',
    svgPath: '/posters/sri-yantra-solar-gold-poster.svg',
    alt: 'Custom rendered Solar Gold Sri Yantra image on deep obsidian background with exact 9 interlocking triangles',
    useCase: 'Framed Wall Art & Altar Print',
    description: 'Fine amber-gold vector linework dissolving into warm obsidian with a luminous Bindu focal point.',
  },
  {
    id: 'editorial-diagram',
    slug: 'sri-yantra-diagram-editorial',
    title: 'Annotated Sri Yantra Diagram',
    subtitle: 'Architectural 9-Avarana Plate',
    aspectLabel: '4:5 Study Plate',
    dimensions: '2400 × 3000 px',
    width: 2400,
    height: 3000,
    theme: 'editorial-diagram',
    pngPath: '/posters/sri-yantra-diagram-editorial.png',
    svgPath: '/posters/sri-yantra-diagram-editorial.svg',
    alt: 'Annotated Sri Yantra diagram showing the Bhupura gates, 16-petal lotus, 8-petal lotus, 43 triangles, and Bindu',
    useCase: 'Study Print & Geometry Reference',
    description: 'Clean warm-cream editorial plate labeling all primary circuits from outer Bhupura gates to central Bindu.',
  },
  {
    id: 'tattoo-stencil',
    slug: 'sri-yantra-tattoo-stencil',
    title: 'Sacred Tattoo Line Stencil',
    subtitle: 'Uniform Pure Ink Geometry',
    aspectLabel: '1:1 Vector Stencil',
    dimensions: '2400 × 2400 px',
    width: 2400,
    height: 2400,
    theme: 'tattoo-stencil',
    pngPath: '/posters/sri-yantra-tattoo-stencil.png',
    svgPath: '/posters/sri-yantra-tattoo-stencil.svg',
    alt: 'High-contrast black ink Sri Yantra tattoo stencil and symbol outline with mathematically true concurrency',
    useCase: 'Tattoo Stencils & Copper Etching',
    description: 'Balanced uniform stroke weight with zero blur—engineered specifically for clean needle translation and engraving.',
  },
  {
    id: 'cosmic-mandala',
    slug: 'sri-yantra-mandala-4k',
    title: 'Cosmic Mandala 4K Edition',
    subtitle: 'Widescreen Sanctuary Wallpaper',
    aspectLabel: '16:9 4K Desktop',
    dimensions: '3840 × 2160 px',
    width: 3840,
    height: 2160,
    theme: 'cosmic-mandala',
    pngPath: '/posters/sri-yantra-mandala-4k.png',
    svgPath: '/posters/sri-yantra-mandala-4k.svg',
    alt: 'High-resolution 4K Sri Yantra mandala wallpaper amidst subtle golden cosmic starlight for meditation displays',
    useCase: '4K Monitors & Smart TV Meditation',
    description: 'Panoramic 4K Sri Chakra surrounded by subtle cosmic dust and warm golden prana radiance.',
  },
  {
    id: 'moonlight-void',
    slug: 'sri-yantra-moonlight-minimal',
    title: 'Moonlight Platinum OLED',
    subtitle: 'Pure Minimalist Lockscreen',
    aspectLabel: '9:16 Mobile OLED',
    dimensions: '2160 × 3840 px',
    width: 2160,
    height: 3840,
    theme: 'moonlight-void',
    pngPath: '/posters/sri-yantra-moonlight-minimal.png',
    svgPath: '/posters/sri-yantra-moonlight-minimal.svg',
    alt: 'Minimalist silver-white Sri Yantra symbol wallpaper on pure black OLED background for smartphones',
    useCase: 'Phone Lockscreens & Nocturnal Focus',
    description: 'True #000000 OLED canvas with crystalline silver hairlines and a tranquil central pearl Bindu.',
  },
];

export const CONCURRENCY_TRIANGLES = [
  { id: 'U1', isUpward: true,  halfW: 0.97016, baseY: 0.24247,  apexY: -1.00000 },
  { id: 'U2', isUpward: true,  halfW: 0.71735, baseY: 0.47923,  apexY: -0.71895 },
  { id: 'U3', isUpward: true,  halfW: 0.51282, baseY: 0.70038,  apexY: -0.26795 },
  { id: 'U4', isUpward: true,  halfW: 0.35051, baseY: 0.10660,  apexY: -0.46878 },
  { id: 'D1', isUpward: false, halfW: 0.96343, baseY: -0.26795, apexY: 1.00000  },
  { id: 'D2', isUpward: false, halfW: 0.69016, baseY: -0.46878, apexY: 0.70038  },
  { id: 'D3', isUpward: false, halfW: 0.59514, baseY: -0.71895, apexY: 0.10660  },
  { id: 'D4', isUpward: false, halfW: 0.33649, baseY: -0.15692, apexY: 0.47923  },
  { id: 'D5', isUpward: false, halfW: 0.25388, baseY: -0.05202, apexY: 0.24247  },
] as const;

interface ThemePalette {
  bg: string;
  bgGradientInner?: string;
  frameColor: string;
  bhupura: string;
  circles: string;
  lotus16: string;
  lotus8: string;
  shiva: string;
  shakti: string;
  trikona: string;
  binduFill: string;
  binduStroke: string;
  textPrimary: string;
  textMuted: string;
  accent: string;
  hasGlow: boolean;
  hasStars?: boolean;
  isAnnotated?: boolean;
  uniformWidth?: number;
}

const THEME_MAP: Record<PosterEdition['theme'], ThemePalette> = {
  'obsidian-gold': {
    bg: '#0c0b09',
    bgGradientInner: '#1b130a',
    frameColor: 'rgba(200, 149, 71, 0.28)',
    bhupura: '#b4823a',
    circles: '#c8964b',
    lotus16: '#e6b964',
    lotus8: '#e1a087',
    shiva: '#ffc05a',
    shakti: '#f5550f',
    trikona: '#fff6e1',
    binduFill: '#ffffff',
    binduStroke: '#f54e00',
    textPrimary: '#f7f7f4',
    textMuted: '#a8a59b',
    accent: '#f54e00',
    hasGlow: true,
  },
  'editorial-diagram': {
    bg: '#f7f7f4',
    frameColor: '#cfcdc4',
    bhupura: '#5a5852',
    circles: '#807d72',
    lotus16: '#5a5852',
    lotus8: '#26251e',
    shiva: '#26251e',
    shakti: '#f54e00',
    trikona: '#f54e00',
    binduFill: '#f54e00',
    binduStroke: '#26251e',
    textPrimary: '#26251e',
    textMuted: '#5a5852',
    accent: '#f54e00',
    hasGlow: false,
    isAnnotated: true,
  },
  'tattoo-stencil': {
    bg: '#ffffff',
    frameColor: 'transparent',
    bhupura: '#141310',
    circles: '#141310',
    lotus16: '#141310',
    lotus8: '#141310',
    shiva: '#141310',
    shakti: '#141310',
    trikona: '#141310',
    binduFill: '#141310',
    binduStroke: '#141310',
    textPrimary: '#141310',
    textMuted: '#5a5852',
    accent: '#141310',
    hasGlow: false,
    uniformWidth: 3.2,
  },
  'cosmic-mandala': {
    bg: '#060504',
    bgGradientInner: '#1a1007',
    frameColor: 'rgba(255, 192, 90, 0.16)',
    bhupura: '#a87c3e',
    circles: '#c89547',
    lotus16: '#e5b869',
    lotus8: '#dfa88f',
    shiva: '#ffc05a',
    shakti: '#f54e00',
    trikona: '#fff5df',
    binduFill: '#ffffff',
    binduStroke: '#f54e00',
    textPrimary: '#f7f7f4',
    textMuted: '#a09c92',
    accent: '#f54e00',
    hasGlow: true,
    hasStars: true,
  },
  'moonlight-void': {
    bg: '#000000',
    bgGradientInner: '#0d0e12',
    frameColor: 'rgba(226, 232, 240, 0.16)',
    bhupura: '#64748b',
    circles: '#94a3b8',
    lotus16: '#cbd5e1',
    lotus8: '#e2e8f0',
    shiva: '#f8fafc',
    shakti: '#cbd5e1',
    trikona: '#ffffff',
    binduFill: '#ffffff',
    binduStroke: '#94a3b8',
    textPrimary: '#f8fafc',
    textMuted: '#94a3b8',
    accent: '#e2e8f0',
    hasGlow: true,
  },
};

function buildLotusPath(cx: number, cy: number, count: number, innerR: number, outerR: number): string {
  const parts: string[] = [];
  const step = (Math.PI * 2) / count;
  const half = step / 2;

  for (let i = 0; i < count; i++) {
    const centerA = i * step - Math.PI / 2;
    const a1 = centerA - half;
    const a2 = centerA + half;

    const x1 = cx + Math.cos(a1) * innerR;
    const y1 = cy + Math.sin(a1) * innerR;
    const tx = cx + Math.cos(centerA) * outerR;
    const ty = cy + Math.sin(centerA) * outerR;
    const x2 = cx + Math.cos(a2) * innerR;
    const y2 = cy + Math.sin(a2) * innerR;

    const ctrlR = innerR + (outerR - innerR) * 0.72;
    const c1x = cx + Math.cos(centerA - half * 0.45) * ctrlR;
    const c1y = cy + Math.sin(centerA - half * 0.45) * ctrlR;
    const c2x = cx + Math.cos(centerA + half * 0.45) * ctrlR;
    const c2y = cy + Math.sin(centerA + half * 0.45) * ctrlR;

    parts.push(
      `M ${x1.toFixed(2)} ${y1.toFixed(2)} Q ${c1x.toFixed(2)} ${c1y.toFixed(2)} ${tx.toFixed(2)} ${ty.toFixed(2)} Q ${c2x.toFixed(2)} ${c2y.toFixed(2)} ${x2.toFixed(2)} ${y2.toFixed(2)}`
    );
  }
  return parts.join(' ');
}

function buildBhupuraRing(cx: number, cy: number, s: number, offset: number): string {
  // Concentric orthogonal temple citadel (Bhupura) with 4 strictly parallel non-crossing T-gates.
  // Innermost wall at `s`; each outer ring steps strictly into exterior space by `offset`.
  const outer = s + offset;
  const neckHalf = s * 0.12 + offset;
  const underY = s + s * 0.115 - offset; // strictly > outer across all 3 rings
  const capHalf = s * 0.24 + offset;
  const capTopY = s + s * 0.18 + offset;
  const segments: string[] = [];

  for (let side = 0; side < 4; side++) {
    const angle = (side * Math.PI) / 2;
    const cosS = Math.cos(angle);
    const sinS = Math.sin(angle);
    const pts = [
      { x: -outer, y: -outer },
      { x: -neckHalf, y: -outer },
      { x: -neckHalf, y: -underY },
      { x: -capHalf, y: -underY },
      { x: -capHalf, y: -capTopY },
      { x: capHalf, y: -capTopY },
      { x: capHalf, y: -underY },
      { x: neckHalf, y: -underY },
      { x: neckHalf, y: -outer },
      { x: outer, y: -outer },
    ];
    const mapped = pts.map((p) => ({
      x: cx + (p.x * cosS - p.y * sinS),
      y: cy + (p.x * sinS + p.y * cosS),
    }));
    segments.push(
      mapped.map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${pt.x.toFixed(2)} ${pt.y.toFixed(2)}`).join(' ')
    );
  }
  return segments.join(' ');
}

function deterministicStarField(w: number, h: number, cx: number, cy: number): string {
  const stars: string[] = [];
  let seed = 13610;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  for (let i = 0; i < 240; i++) {
    const x = rand() * w;
    const y = rand() * h;
    const dist = Math.hypot(x - cx, y - cy);
    const r = 0.7 + rand() * 1.9;
    const alpha = (0.12 + rand() * 0.52) * Math.min(1, dist / (Math.min(w, h) * 0.25));
    const fill = i % 5 === 0 ? '#f54e00' : i % 3 === 0 ? '#ffc05a' : '#f7f7f4';
    stars.push(`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(2)}" fill="${fill}" opacity="${alpha.toFixed(3)}" />`);
  }
  return stars.join('\n');
}

/**
 * Renders a mathematically exact SVG for any PosterEdition.
 */
export function buildPosterSVG(edition: PosterEdition): string {
  const { width: W, height: H, theme } = edition;
  const p = THEME_MAP[theme];
  const minDim = Math.min(W, H);
  const cx = W / 2;
  const cy = p.isAnnotated ? H * 0.445 : theme === 'obsidian-gold' ? H * 0.47 : H / 2;
  const R = theme === 'tattoo-stencil' ? minDim * 0.39 : p.isAnnotated ? minDim * 0.295 : minDim * 0.35;

  const rTri = R * 0.44;
  const rInnerCircles = R * 0.47;
  const rLotus8 = R * 0.60;
  const rMidCircles = R * 0.64;
  const rLotus16 = R * 0.80;
  const rOuterCircles = R * 0.84;
  const rBhupuraInner = R * 0.89;
  const bhupuraStep = R * 0.022;

  const sw = (base: number) => (p.uniformWidth ? p.uniformWidth : base * (minDim / 900)).toFixed(2);
  const glowFilterAttr = p.hasGlow ? 'filter="url(#pranaGlow)"' : '';

  const defs = `
    <defs>
      ${p.bgGradientInner ? `
      <radialGradient id="bgGrad" cx="50%" cy="${((cy / H) * 100).toFixed(1)}%" r="65%">
        <stop offset="0%" stop-color="${p.bgGradientInner}" />
        <stop offset="55%" stop-color="${p.bg}" />
        <stop offset="100%" stop-color="${p.bg}" />
      </radialGradient>` : ''}
      ${p.hasGlow ? `
      <radialGradient id="binduAura" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="${p.shakti}" stop-opacity="0.28" />
        <stop offset="40%" stop-color="${p.shiva}" stop-opacity="0.10" />
        <stop offset="100%" stop-color="${p.bg}" stop-opacity="0" />
      </radialGradient>
      <filter id="pranaGlow" x="-15%" y="-15%" width="130%" height="130%">
        <feGaussianBlur stdDeviation="${(minDim * 0.0025).toFixed(2)}" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>` : ''}
    </defs>
  `;

  const outerFrame = p.frameColor !== 'transparent'
    ? `<rect x="${(W * 0.035).toFixed(1)}" y="${(H * 0.035).toFixed(1)}" width="${(W * 0.93).toFixed(1)}" height="${(H * 0.93).toFixed(1)}" rx="6" fill="none" stroke="${p.frameColor}" stroke-width="${(minDim * 0.0012).toFixed(2)}" />`
    : '';

  const triangleElements = CONCURRENCY_TRIANGLES.map((tri) => {
    const isCentral = tri.id === 'D5';
    const stroke = isCentral ? p.trikona : tri.isUpward ? p.shiva : p.shakti;
    const width = sw(isCentral ? 2.1 : 1.75);
    const pts = [
      `${cx.toFixed(2)},${(cy + tri.apexY * rTri).toFixed(2)}`,
      `${(cx - tri.halfW * rTri).toFixed(2)},${(cy + tri.baseY * rTri).toFixed(2)}`,
      `${(cx + tri.halfW * rTri).toFixed(2)},${(cy + tri.baseY * rTri).toFixed(2)}`,
    ].join(' ');
    return `<polygon points="${pts}" fill="none" stroke="${stroke}" stroke-width="${width}" stroke-linejoin="round" ${isCentral ? glowFilterAttr : ''} />`;
  }).join('\n    ');

  const circleRadii = [
    rOuterCircles, rOuterCircles + R * 0.015, rOuterCircles + R * 0.03,
    rMidCircles, rMidCircles + R * 0.012, rMidCircles + R * 0.024,
    rInnerCircles, rInnerCircles + R * 0.010, rInnerCircles + R * 0.020,
  ];
  const circleElements = circleRadii
    .map((rad) => `<circle cx="${cx.toFixed(2)}" cy="${cy.toFixed(2)}" r="${rad.toFixed(2)}" fill="none" stroke="${p.circles}" stroke-width="${sw(1.25)}" />`)
    .join('\n    ');

  const annotations = p.isAnnotated ? `
    <!-- Editorial Architectural Annotations (Zero Collision Layout) -->
    <g font-family="JetBrains Mono, ui-monospace, monospace" font-size="${(W * 0.011).toFixed(1)}" fill="${p.textMuted}" letter-spacing="1.6">
      <text x="${(W * 0.06).toFixed(1)}" y="${(H * 0.072).toFixed(1)}" fill="${p.accent}" font-weight="600">ARCHITECTURAL PLATE • GÉRARD HUET CONCURRENCY</text>
      <text x="${(W * 0.06).toFixed(1)}" y="${(H * 0.098).toFixed(1)}" font-size="${(W * 0.023).toFixed(1)}" font-family="Inter, system-ui, sans-serif" fill="${p.textPrimary}" font-weight="400" letter-spacing="-0.5">Śrī Yantra — The Nine Sacred Enclosures</text>

      <!-- Bottom Structured Callout Index (Clean White/Cream Whitespace Below Diagram) -->
      <line x1="${(W * 0.06).toFixed(1)}" y1="${(H * 0.775).toFixed(1)}" x2="${(W * 0.94).toFixed(1)}" y2="${(H * 0.775).toFixed(1)}" stroke="${p.frameColor}" stroke-width="1.5"/>

      <text x="${(W * 0.06).toFixed(1)}" y="${(H * 0.805).toFixed(1)}" fill="${p.textPrimary}" font-weight="600">01 • BHUPURA</text>
      <text x="${(W * 0.06).toFixed(1)}" y="${(H * 0.823).toFixed(1)}">3 Square Enclosures, 4 Cardinal Gates</text>

      <text x="${(W * 0.37).toFixed(1)}" y="${(H * 0.805).toFixed(1)}" fill="${p.textPrimary}" font-weight="600">02–03 • LOTUS RINGS</text>
      <text x="${(W * 0.37).toFixed(1)}" y="${(H * 0.823).toFixed(1)}">16 Outer Petals + 8 Inner Petals</text>

      <text x="${(W * 0.69).toFixed(1)}" y="${(H * 0.805).toFixed(1)}" fill="${p.accent}" font-weight="600">04–09 • NAVA CHAKRA</text>
      <text x="${(W * 0.69).toFixed(1)}" y="${(H * 0.823).toFixed(1)}">9 Locked Triangles → Central Bindu</text>

      <text x="${(W * 0.06).toFixed(1)}" y="${(H * 0.865).toFixed(1)}" fill="${p.textPrimary}" font-weight="600">04 • 14 TRIANGLES</text>
      <text x="${(W * 0.06).toFixed(1)}" y="${(H * 0.883).toFixed(1)}">Sarva Saubhagyadayaka Chakra</text>

      <text x="${(W * 0.37).toFixed(1)}" y="${(H * 0.865).toFixed(1)}" fill="${p.textPrimary}" font-weight="600">05–07 • 10 + 10 + 8 TRIANGLES</text>
      <text x="${(W * 0.37).toFixed(1)}" y="${(H * 0.883).toFixed(1)}">3 Concentric Inner Circuits</text>

      <text x="${(W * 0.69).toFixed(1)}" y="${(H * 0.865).toFixed(1)}" fill="${p.accent}" font-weight="600">08–09 • TRIKONA &amp; BINDU</text>
      <text x="${(W * 0.69).toFixed(1)}" y="${(H * 0.883).toFixed(1)}">Inmost Triangle &amp; Apex Singularity</text>
    </g>
    <g font-family="JetBrains Mono, ui-monospace, monospace" font-size="${(W * 0.0105).toFixed(1)}" fill="${p.textMuted}">
      <line x1="${(W * 0.06).toFixed(1)}" y1="${(H * 0.912).toFixed(1)}" x2="${(W * 0.94).toFixed(1)}" y2="${(H * 0.912).toFixed(1)}" stroke="${p.frameColor}" stroke-width="1"/>
      <text x="${(W * 0.06).toFixed(1)}" y="${(H * 0.935).toFixed(1)}">4 SHIVA (UPWARD) + 5 SHAKTI (DOWNWARD) = 43 TRIANGLES</text>
      <text x="${(W * 0.94).toFixed(1)}" y="${(H * 0.935).toFixed(1)}" text-anchor="end">SRIYANTRAMEDITATION.COM</text>
    </g>
  ` : theme === 'obsidian-gold' ? `
    <g font-family="JetBrains Mono, ui-monospace, monospace" font-size="${(W * 0.0125).toFixed(1)}" fill="${p.textMuted}" letter-spacing="4">
      <text x="${cx.toFixed(1)}" y="${(H * 0.895).toFixed(1)}" text-anchor="middle" fill="${p.textPrimary}">ŚRĪ YANTRA • NAVA AVARANA</text>
      <text x="${cx.toFixed(1)}" y="${(H * 0.92).toFixed(1)}" text-anchor="middle" font-size="${(W * 0.010).toFixed(1)}" opacity="0.72">9 LOCKED TRIANGLES  •  43 CIRCUITS  •  24 LOTUS PETALS  •  1 BINDU</text>
    </g>
  ` : '';

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
  ${defs}
  <rect width="${W}" height="${H}" fill="${p.bgGradientInner ? 'url(#bgGrad)' : p.bg}" />
  ${p.hasStars ? deterministicStarField(W, H, cx, cy) : ''}
  ${p.hasGlow ? `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${(R * 0.95).toFixed(1)}" fill="url(#binduAura)" />` : ''}
  ${outerFrame}

  <g stroke-linecap="round" stroke-linejoin="round" ${glowFilterAttr}>
    <!-- 1. Bhupura 3 Orthogonal Enclosures -->
    <path d="${buildBhupuraRing(cx, cy, rBhupuraInner, 0)}" fill="none" stroke="${p.bhupura}" stroke-width="${sw(1.6)}" />
    <path d="${buildBhupuraRing(cx, cy, rBhupuraInner, bhupuraStep)}" fill="none" stroke="${p.bhupura}" stroke-width="${sw(1.6)}" />
    <path d="${buildBhupuraRing(cx, cy, rBhupuraInner, bhupuraStep * 2)}" fill="none" stroke="${p.bhupura}" stroke-width="${sw(1.8)}" />

    <!-- 2. Concentric Mekhala Rings -->
    ${circleElements}

    <!-- 3. 16-Petal & 8-Petal Lotuses -->
    <path d="${buildLotusPath(cx, cy, 16, rMidCircles * 1.02, rLotus16)}" fill="none" stroke="${p.lotus16}" stroke-width="${sw(1.5)}" />
    <path d="${buildLotusPath(cx, cy, 8, rInnerCircles * 1.02, rLotus8)}" fill="none" stroke="${p.lotus8}" stroke-width="${sw(1.65)}" />

    <!-- 4. 9 Interlocking Concurrency Triangles -->
    ${triangleElements}

    <!-- 5. Central Bindu -->
    <circle cx="${cx.toFixed(2)}" cy="${cy.toFixed(2)}" r="${(R * 0.013).toFixed(2)}" fill="${p.binduFill}" stroke="${p.binduStroke}" stroke-width="${sw(1.4)}" />
  </g>

  ${annotations}
</svg>`;
}
