// Canonical palette — keep in sync with app/globals.css :root tokens.
// app/opengraph-image.tsx is the only .tsx permitted to consume these hex
// values directly (per NIT-15); all other components reference CSS classes/tokens.
export const theme = {
  canvas: '#F5EFEA',
  paper: '#FAF8F3',
  ink: '#0E0D0C',
  muted: '#6f6a64',
  dark: '#0E0D0C',
  darkSurface: '#2a2826',
  accent: '#F52100',
  accent2: '#E33D68',
} as const
