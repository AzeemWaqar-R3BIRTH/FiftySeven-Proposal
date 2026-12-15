import React, { useEffect, useRef, useState } from 'react';
import { CursorTheme, StackElementSample, resolveCursorThemeFromStack } from '../utils/cursorTheme';

export const AdaptiveCursor: React.FC = () => {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [theme, setTheme] = useState<CursorTheme>('light');
  const [pressing, setPressing] = useState(false);

  const ringRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const posRef = useRef({ x: -100, y: -100, rx: -100, ry: -100 });
  const themeRef = useRef<CursorTheme>('light');

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const fineMq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!fineMq.matches || reducedMq.matches) return;

    setEnabled(true);
    document.body.classList.add('custom-cursor-active');

    let rafId = 0;

    const sampleThemeAt = (x: number, y: number) => {
      const elements = document.elementsFromPoint(x, y);
      const stack: StackElementSample[] = elements.map((el) => {
        const htmlEl = el as HTMLElement;
        const explicitTheme = htmlEl.getAttribute?.('data-cursor-theme') ?? null;
        const bg = window.getComputedStyle(el).backgroundColor;
        return { explicitTheme, backgroundColor: bg };
      });
      const nextTheme = resolveCursorThemeFromStack(stack);
      if (nextTheme !== themeRef.current) {
        themeRef.current = nextTheme;
        setTheme(nextTheme);
      }
    };

    const onMove = (e: PointerEvent) => {
      posRef.current.x = e.clientX;
      posRef.current.y = e.clientY;
      setVisible(true);
      sampleThemeAt(e.clientX, e.clientY);
    };

    const onScroll = () => {
      if (posRef.current.x >= 0 && posRef.current.y >= 0) {
        sampleThemeAt(posRef.current.x, posRef.current.y);
      }
    };

    const onDown = () => setPressing(true);
    const onUp = () => setPressing(false);
    const onLeave = () => setVisible(false);

    const update = () => {
      const p = posRef.current;
      p.rx += (p.x - p.rx) * 0.24;
      p.ry += (p.y - p.ry) * 0.24;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${p.x}px, ${p.y}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${p.rx}px, ${p.ry}px, 0) translate(-50%, -50%) scale(${
          pressing ? 0.8 : 1
        })`;
      }
      rafId = requestAnimationFrame(update);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = requestAnimationFrame(update);

    return () => {
      cancelAnimationFrame(rafId);
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [pressing]);

  if (!enabled) return null;

  const isDarkSurface = theme === 'dark';
  const ringBorder = isDarkSurface ? 'border-[#FFCA28]' : 'border-[#121212]';
  const dotFill = isDarkSurface ? 'bg-[#FFCA28]' : 'bg-[#121212]';

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[100] overflow-hidden">
      <div
        ref={ringRef}
        style={{ opacity: visible ? 0.9 : 0 }}
        className={`fixed left-0 top-0 h-8 w-8 rounded-full border-[1.5px] transition-colors duration-150 ${ringBorder}`}
      />
      <div
        ref={dotRef}
        style={{ opacity: visible ? 1 : 0 }}
        className={`fixed left-0 top-0 h-1.5 w-1.5 rounded-full transition-colors duration-150 ${dotFill}`}
      />
    </div>
  );
};
