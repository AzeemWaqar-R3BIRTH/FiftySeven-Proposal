import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  CursorTheme,
  StackElementSample,
  resolveLogoInkForSurface,
  resolveLogoSurfaceFromStack,
} from '../utils/cursorTheme';

export const REX_MEDIA_LOGO_VIEWBOX = '0 0 420 132';

/**
 * Pure vector geometry matching the Rex Media origami T-Rex + REX MEDIA horizontal mark.
 * Shared by both the live adaptive React component and the high-DPI PNG exporter for PDFs.
 */
export function getRexMediaLogoSvgMarkup(inkColor: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${REX_MEDIA_LOGO_VIEWBOX}" fill="none">
  <g fill="${inkColor}">
    <polygon points="31,6 4,43 38,76 48,128 54,108 112,46 139,46 147,36 122,32 128,27 156,22 150,2 108,2 94,34 51,48" />
    <polygon points="98,58 111,62 113,72 106,68 98,62" />
    <polygon points="81,86 67,103 82,120 94,120 105,114 92,109 92,98" />
    <path fill-rule="evenodd" d="M172 2 H219 C235 2 244 12 244 26 C244 37 238 45 227 48 L246 90 H224 L208 52 H192 V90 H172 Z M192 18 V37 H215 C222 37 226 33 226 27.5 C226 22 222 18 215 18 H192 Z" />
    <path d="M262 2 H332 V18 H282 V38 H322 V54 H282 V74 H334 V90 H262 Z" />
    <polygon points="342,2 365,2 415,90 392,90" />
    <polygon points="392,2 415,2 365,90 342,90" />
    <path d="M172 124 V104 H175.2 L181.5 118.2 L187.8 104 H191 V124 H188.2 V109.2 L182.7 121.6 H180.3 L174.8 109.2 V124 Z" />
    <path d="M202 104 H216 V106.8 H205 V112.4 H214.6 V115.2 H205 V121.2 H216.2 V124 H202 Z" />
    <path fill-rule="evenodd" d="M226 104 H234 C239.6 104 243 108 243 114 C243 120 239.6 124 234 124 H226 Z M229 106.8 V121.2 H233.8 C237.6 121.2 239.8 118.4 239.8 114 C239.8 109.6 237.6 106.8 233.8 106.8 Z" />
    <rect x="253" y="104" width="3" height="20" />
    <path fill-rule="evenodd" d="M273 104 H276.2 L284.4 124 H281.2 L279.1 118.6 H270.1 L268 124 H264.8 Z M274.6 107.8 L271.1 116 H278.1 Z" />
    <rect x="295" y="112.5" width="120" height="3" />
  </g>
</svg>`;
}

export interface RexMediaLogoProps {
  /** 'auto' samples the rendered background behind the logo; 'light' forces light ink; 'dark' forces dark ink. */
  tone?: 'auto' | 'light' | 'dark';
  /** SSR / pre-layout surface hint ('dark' = dark background, 'light' = light background). */
  initialSurface?: CursorTheme;
  className?: string;
  label?: string;
}

export const RexMediaLogo: React.FC<RexMediaLogoProps> = ({
  tone = 'auto',
  initialSurface = 'light',
  className = 'h-7 w-auto',
  label = 'Rex Media',
}) => {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [surface, setSurface] = useState<CursorTheme>(() => {
    if (tone === 'light') return 'dark';
    if (tone === 'dark') return 'light';
    return initialSurface;
  });

  useLayoutEffect(() => {
    if (tone === 'light') {
      setSurface('dark');
      return;
    }
    if (tone === 'dark') {
      setSurface('light');
      return;
    }
    if (typeof window === 'undefined' || typeof document === 'undefined') return;

    const sampleUnderlyingSurface = () => {
      const svgEl = svgRef.current;
      if (!svgEl) return;

      const rect = svgEl.getBoundingClientRect();
      const stack: StackElementSample[] = [];

      if (rect.width > 0 && rect.height > 0) {
        const cx = Math.min(Math.max(rect.left + rect.width / 2, 1), window.innerWidth - 1);
        const cy = Math.min(Math.max(rect.top + rect.height / 2, 1), window.innerHeight - 1);
        const elements = document.elementsFromPoint(cx, cy);
        for (const el of elements) {
          if (svgEl === el || svgEl.contains(el)) continue;
          const htmlEl = el as HTMLElement;
          stack.push({
            explicitTheme: htmlEl.getAttribute?.('data-cursor-theme') ?? null,
            backgroundColor: window.getComputedStyle(el).backgroundColor,
          });
        }
      }

      if (stack.length === 0) {
        let cursor: HTMLElement | null = svgEl.parentElement;
        while (cursor) {
          stack.push({
            explicitTheme: cursor.getAttribute?.('data-cursor-theme') ?? null,
            backgroundColor: window.getComputedStyle(cursor).backgroundColor,
          });
          cursor = cursor.parentElement;
        }
      }

      const nextSurface = resolveLogoSurfaceFromStack(stack);
      setSurface((prev) => (prev === nextSurface ? prev : nextSurface));
    };

    sampleUnderlyingSurface();

    window.addEventListener('scroll', sampleUnderlyingSurface, { passive: true });
    window.addEventListener('resize', sampleUnderlyingSurface, { passive: true });

    const observer = new MutationObserver(sampleUnderlyingSurface);
    observer.observe(document.body, {
      attributes: true,
      subtree: true,
      attributeFilter: ['class', 'style', 'data-cursor-theme', 'data-stage'],
    });

    return () => {
      window.removeEventListener('scroll', sampleUnderlyingSurface);
      window.removeEventListener('resize', sampleUnderlyingSurface);
      observer.disconnect();
    };
  }, [tone, initialSurface]);

  // Also sync if initialSurface changes when tone !== 'auto'
  useEffect(() => {
    if (tone === 'light') setSurface('dark');
    else if (tone === 'dark') setSurface('light');
  }, [tone]);

  const inkColor = resolveLogoInkForSurface(surface);

  return (
    <svg
      ref={svgRef}
      viewBox={REX_MEDIA_LOGO_VIEWBOX}
      role="img"
      aria-label={label}
      data-testid="rex-media-logo"
      data-logo-surface={surface}
      data-logo-color={inkColor}
      style={{ color: inkColor }}
      className={`inline-block shrink-0 transition-colors duration-200 ${className}`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g fill="currentColor">
        {/* Origami T-Rex */}
        <polygon points="31,6 4,43 38,76 48,128 54,108 112,46 139,46 147,36 122,32 128,27 156,22 150,2 108,2 94,34 51,48" />
        <polygon points="98,58 111,62 113,72 106,68 98,62" />
        <polygon points="81,86 67,103 82,120 94,120 105,114 92,109 92,98" />

        {/* REX */}
        <path
          fillRule="evenodd"
          d="M172 2 H219 C235 2 244 12 244 26 C244 37 238 45 227 48 L246 90 H224 L208 52 H192 V90 H172 Z M192 18 V37 H215 C222 37 226 33 226 27.5 C226 22 222 18 215 18 H192 Z"
        />
        <path d="M262 2 H332 V18 H282 V38 H322 V54 H282 V74 H334 V90 H262 Z" />
        <polygon points="342,2 365,2 415,90 392,90" />
        <polygon points="392,2 415,2 365,90 342,90" />

        {/* MEDIA + Accent Rule */}
        <path d="M172 124 V104 H175.2 L181.5 118.2 L187.8 104 H191 V124 H188.2 V109.2 L182.7 121.6 H180.3 L174.8 109.2 V124 Z" />
        <path d="M202 104 H216 V106.8 H205 V112.4 H214.6 V115.2 H205 V121.2 H216.2 V124 H202 Z" />
        <path
          fillRule="evenodd"
          d="M226 104 H234 C239.6 104 243 108 243 114 C243 120 239.6 124 234 124 H226 Z M229 106.8 V121.2 H233.8 C237.6 121.2 239.8 118.4 239.8 114 C239.8 109.6 237.6 106.8 233.8 106.8 Z"
        />
        <rect x="253" y="104" width="3" height="20" />
        <path
          fillRule="evenodd"
          d="M273 104 H276.2 L284.4 124 H281.2 L279.1 118.6 H270.1 L268 124 H264.8 Z M274.6 107.8 L271.1 116 H278.1 Z"
        />
        <rect x="295" y="112.5" width="120" height="3" />
      </g>
    </svg>
  );
};
