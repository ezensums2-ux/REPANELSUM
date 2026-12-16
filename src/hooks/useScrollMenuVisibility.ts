import { useEffect, useState } from 'react';

const SCROLL_THRESHOLD = 80;
const SCROLL_DIRECTION_THRESHOLD = 2;

export function useScrollMenuVisibility() {
  const [scrollState, setScrollState] = useState(() => ({
    isVisible: window.scrollY <= SCROLL_THRESHOLD,
    isFloating: window.scrollY > SCROLL_THRESHOLD,
  }));

  useEffect(() => {
    let previousScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY <= SCROLL_THRESHOLD) {
        setScrollState({ isVisible: true, isFloating: false });
      } else {
        const scrollDifference = currentScrollY - previousScrollY;

        if (scrollDifference > SCROLL_DIRECTION_THRESHOLD) {
          setScrollState({ isVisible: false, isFloating: true });
        } else if (scrollDifference < -SCROLL_DIRECTION_THRESHOLD) {
          setScrollState({ isVisible: true, isFloating: true });
        }
      }

      previousScrollY = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return scrollState;
}
