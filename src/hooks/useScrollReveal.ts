import { useEffect, useRef, useState } from 'react';

export function useScrollReveal<T extends HTMLElement>(lineCount: number) {
  const ref = useRef<T>(null);
  const [revealedLineCount, setRevealedLineCount] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? lineCount
      : 0,
  );
  const maxRevealedLineCount = useRef(revealedLineCount);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const element = ref.current;
    if (!element) return;

    let frameId: number | null = null;
    const updateRevealProgress = () => {
      frameId = null;
      const start = window.innerHeight * 0.9;
      const end = window.innerHeight * 0.25;
      const sectionTop = element.getBoundingClientRect().top;
      const progress = Math.min(
        1,
        Math.max(0, (start - sectionTop) / (start - end)),
      );
      const nextLineCount = Math.ceil(progress * lineCount);

      if (nextLineCount > maxRevealedLineCount.current) {
        maxRevealedLineCount.current = nextLineCount;
        setRevealedLineCount(nextLineCount);
      }
    };
    const scheduleRevealUpdate = () => {
      if (frameId === null) {
        frameId = window.requestAnimationFrame(updateRevealProgress);
      }
    };

    window.addEventListener('scroll', scheduleRevealUpdate, { passive: true });
    window.addEventListener('resize', scheduleRevealUpdate);
    scheduleRevealUpdate();

    return () => {
      window.removeEventListener('scroll', scheduleRevealUpdate);
      window.removeEventListener('resize', scheduleRevealUpdate);
      if (frameId !== null) window.cancelAnimationFrame(frameId);
    };
  }, [lineCount]);

  return { ref, revealedLineCount };
}
