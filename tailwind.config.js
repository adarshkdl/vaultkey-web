// Tailwind theme for VaultKey. Used by build.mjs when precompiling dist/vaultkey.css.
//
// Light / dark theme
// ------------------
// The markup only uses the normal light-theme classes (bg-white, text-slate-700, border-indigo-200…).
// Instead of adding a dark: variant to every class, the colours that need to change in dark mode
// are compiled as CSS variables, one set per role:
//   bg   — backgrounds, gradients, shadows      (bg-white → dark card surface, bg-slate-100 → raised chip…)
//   fg   — text, placeholders, caret            (text-slate-900 → near white, text-indigo-700 → indigo-300…)
//   line — borders, dividers, rings, outlines   (border-slate-200 → subtle dark line…)
// `paletteCss` (appended to dist/vaultkey.css by build.mjs) gives each variable its light value on
// :root and its dark value on html.dark. Anything inside an element with class `vk-fixed` keeps the
// light values in both themes — used for areas that are already dark (sidebar, bank card) or that
// replicate a physical card (ID cards).

// Tailwind 3.4 default palette, for the colour families the app uses.
const PALETTE = {
  slate: { 50: '#f8fafc', 100: '#f1f5f9', 200: '#e2e8f0', 300: '#cbd5e1', 400: '#94a3b8', 500: '#64748b', 600: '#475569', 700: '#334155', 800: '#1e293b', 900: '#0f172a', 950: '#020617' },
  red: { 50: '#fef2f2', 100: '#fee2e2', 200: '#fecaca', 300: '#fca5a5', 400: '#f87171', 500: '#ef4444', 600: '#dc2626', 700: '#b91c1c', 800: '#991b1b', 900: '#7f1d1d', 950: '#450a0a' },
  orange: { 50: '#fff7ed', 100: '#ffedd5', 200: '#fed7aa', 300: '#fdba74', 400: '#fb923c', 500: '#f97316', 600: '#ea580c', 700: '#c2410c', 800: '#9a3412', 900: '#7c2d12', 950: '#431407' },
  amber: { 50: '#fffbeb', 100: '#fef3c7', 200: '#fde68a', 300: '#fcd34d', 400: '#fbbf24', 500: '#f59e0b', 600: '#d97706', 700: '#b45309', 800: '#92400e', 900: '#78350f', 950: '#451a03' },
  emerald: { 50: '#ecfdf5', 100: '#d1fae5', 200: '#a7f3d0', 300: '#6ee7b7', 400: '#34d399', 500: '#10b981', 600: '#059669', 700: '#047857', 800: '#065f46', 900: '#064e3b', 950: '#022c22' },
  teal: { 50: '#f0fdfa', 100: '#ccfbf1', 200: '#99f6e4', 300: '#5eead4', 400: '#2dd4bf', 500: '#14b8a6', 600: '#0d9488', 700: '#0f766e', 800: '#115e59', 900: '#134e4a', 950: '#042f2e' },
  sky: { 50: '#f0f9ff', 100: '#e0f2fe', 200: '#bae6fd', 300: '#7dd3fc', 400: '#38bdf8', 500: '#0ea5e9', 600: '#0284c7', 700: '#0369a1', 800: '#075985', 900: '#0c4a6e', 950: '#082f49' },
  indigo: { 50: '#eef2ff', 100: '#e0e7ff', 200: '#c7d2fe', 300: '#a5b4fc', 400: '#818cf8', 500: '#6366f1', 600: '#4f46e5', 700: '#4338ca', 800: '#3730a3', 900: '#312e81', 950: '#1e1b4b' },
  violet: { 50: '#f5f3ff', 100: '#ede9fe', 200: '#ddd6fe', 300: '#c4b5fd', 400: '#a78bfa', 500: '#8b5cf6', 600: '#7c3aed', 700: '#6d28d9', 800: '#5b21b6', 900: '#4c1d95', 950: '#2e1065' },
  fuchsia: { 50: '#fdf4ff', 100: '#fae8ff', 200: '#f5d0fe', 300: '#f0abfc', 400: '#e879f9', 500: '#d946ef', 600: '#c026d3', 700: '#a21caf', 800: '#86198f', 900: '#701a75', 950: '#4a044e' },
  pink: { 50: '#fdf2f8', 100: '#fce7f3', 200: '#fbcfe8', 300: '#f9a8d4', 400: '#f472b6', 500: '#ec4899', 600: '#db2777', 700: '#be185d', 800: '#9d174d', 900: '#831843', 950: '#500724' },
  rose: { 50: '#fff1f2', 100: '#ffe4e6', 200: '#fecdd3', 300: '#fda4af', 400: '#fb7185', 500: '#f43f5e', 600: '#e11d48', 700: '#be123c', 800: '#9f1239', 900: '#881337', 950: '#4c0519' }
};

// Dark theme base colours (the Flutter shell uses the same values for the status / navigation bars).
const DARK_PAGE = '#0b1120';
const DARK_SURFACE = '#131c2e';

// Neutral (white + slate) in dark mode, per role. Shades not listed stay the same in both themes.
const DARK_NEUTRAL = {
  bg: { white: DARK_SURFACE, 50: DARK_PAGE, 100: '#1b2537', 200: '#253045', 300: '#334155', 400: '#475569' },
  fg: { 900: '#f1f5f9', 800: '#e2e8f0', 700: '#cbd5e1', 600: '#aab6c8', 500: '#8d9bb0', 400: '#7a889e', 300: '#4f5d73', 200: '#3a475c', 100: '#2a3548', 50: '#1e293b' },
  line: { 50: '#172033', 100: '#1d283a', 200: '#263247', 300: '#334155', 400: '#475569' }
};

// Accent colours in dark mode: pale tints become the accent's 500 blended into the dark surface,
// and dark text becomes a light shade of the same hue. Shades not listed stay the same.
const TINT = { bg: { 50: 0.12, 100: 0.18, 200: 0.28, 300: 0.42 }, line: { 50: 0.14, 100: 0.25, 200: 0.32, 300: 0.46 } };
const ACCENT_FG = { 500: 400, 600: 400, 700: 300, 800: 200, 900: 200, 950: 100 };

const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const mix = (hex, base, amount) => {
  const a = rgb(hex), b = rgb(base);
  return '#' + a.map((v, i) => Math.round(v * amount + b[i] * (1 - amount)).toString(16).padStart(2, '0')).join('');
};
const triple = (hex) => rgb(hex).join(' ');

// role → family → shade → { light, dark } for every colour that differs between themes
const themed = { bg: {}, fg: {}, line: {} };
for (const role of Object.keys(themed)) {
  for (const [family, shades] of Object.entries(PALETTE)) {
    for (const [shade, light] of Object.entries(shades)) {
      let dark;
      if (family === 'slate') dark = DARK_NEUTRAL[role][shade];
      else if (role === 'fg') dark = ACCENT_FG[shade] && shades[ACCENT_FG[shade]];
      else dark = TINT[role][shade] !== undefined && mix(shades[500], DARK_SURFACE, TINT[role][shade]);
      if (dark) (themed[role][family] ??= {})[shade] = { light, dark };
    }
  }
}
themed.bg.white = { light: '#ffffff', dark: DARK_NEUTRAL.bg.white };

const cssVar = (role, family, shade) => `--vk-${role}-${family}${shade ? `-${shade}` : ''}`;
const colorsFor = (role) => Object.fromEntries(Object.entries(themed[role]).map(([family, value]) => [
  family,
  family === 'white'
    ? `rgb(var(${cssVar(role, 'white')}) / <alpha-value>)`
    : { ...PALETTE[family], ...Object.fromEntries(Object.keys(value).map((shade) => [shade, `rgb(var(${cssVar(role, family, shade)}) / <alpha-value>)`])) }
]));

function declarations(theme) {
  const out = [];
  for (const [role, families] of Object.entries(themed)) {
    for (const [family, value] of Object.entries(families)) {
      if (family === 'white') out.push(`${cssVar(role, 'white')}:${triple(value[theme])}`);
      else for (const [shade, v] of Object.entries(value)) out.push(`${cssVar(role, family, shade)}:${triple(v[theme])}`);
    }
  }
  return out.join(';');
}

export const paletteCss = [
  '/* Light / dark palette — generated from tailwind.config.js */',
  `:root,html.dark .vk-fixed{${declarations('light')}}`,
  `html.dark{color-scheme:dark;${declarations('dark')}}`,
  'html.dark .vk-fixed{color-scheme:light}',
  // Avoid a cascade of colour transitions while switching theme
  'html.vk-theme-switching *,html.vk-theme-switching *::before,html.vk-theme-switching *::after{transition:none!important}'
].join('\n');

const bg = colorsFor('bg');
const fg = colorsFor('fg');
const line = colorsFor('line');

export default {
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'monospace']
      },
      backgroundColor: bg,
      gradientColorStops: bg,
      boxShadowColor: bg,
      textColor: fg,
      placeholderColor: fg,
      caretColor: fg,
      borderColor: line,
      divideColor: line,
      ringColor: line,
      outlineColor: line
    }
  }
};
