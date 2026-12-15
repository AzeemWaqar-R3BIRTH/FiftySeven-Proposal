export type CursorTheme = 'light' | 'dark';

/**
 * Computes WCAG relative luminance (0..1) from RGB bytes (0..255).
 */
export function computeRelativeLuminance(r: number, g: number, b: number): number {
  const toLinear = (c: number): number => {
    const s = Math.max(0, Math.min(255, c)) / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

/**
 * Parses a CSS rgb()/rgba() or hex color string into [r, g, b, a].
 */
export function parseCssColor(colorStr: string): [number, number, number, number] | null {
  const trimmed = colorStr.trim();
  const rgbMatch = trimmed.match(
    /^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+))?\s*\)$/i,
  );
  if (rgbMatch) {
    return [
      Number(rgbMatch[1]),
      Number(rgbMatch[2]),
      Number(rgbMatch[3]),
      rgbMatch[4] !== undefined ? Number(rgbMatch[4]) : 1,
    ];
  }
  const hexMatch = trimmed.match(/^#([0-9a-f]{6})$/i);
  if (hexMatch) {
    const val = parseInt(hexMatch[1], 16);
    return [(val >> 16) & 255, (val >> 8) & 255, val & 255, 1];
  }
  return null;
}

export interface StackElementSample {
  explicitTheme?: string | null;
  backgroundColor?: string | null;
}

/**
 * Resolves whether the adaptive cursor should render in 'dark' (gold ring on dark bg)
 * or 'light' (obsidian ring on light paper bg) from a top-to-bottom stack of elements under pointer.
 */
export function resolveCursorThemeFromStack(stack: StackElementSample[]): CursorTheme {
  for (const entry of stack) {
    if (entry.explicitTheme === 'dark') return 'dark';
    if (entry.explicitTheme === 'light') return 'light';
    if (entry.backgroundColor) {
      const parsed = parseCssColor(entry.backgroundColor);
      if (parsed && parsed[3] >= 0.45) {
        const lum = computeRelativeLuminance(parsed[0], parsed[1], parsed[2]);
        return lum < 0.28 ? 'dark' : 'light';
      }
    }
  }
  return 'light';
}

export type LogoInkColor = '#FAF8F4' | '#093B32';

/**
 * Returns the accessible high-contrast Rex Media logo fill color for a surface theme:
 * - 'dark' background -> '#FAF8F4' (warm ivory)
 * - 'light' background -> '#093B32' (deep forest)
 */
export function resolveLogoInkForSurface(surface: CursorTheme): LogoInkColor {
  return surface === 'dark' ? '#FAF8F4' : '#093B32';
}

/**
 * Resolves the underlying surface brightness behind the adaptive logo from sampled DOM layers.
 */
export function resolveLogoSurfaceFromStack(stack: StackElementSample[]): CursorTheme {
  return resolveCursorThemeFromStack(stack);
}

