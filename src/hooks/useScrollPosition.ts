import { useEffect, useState } from 'react';

export function useScrollPosition(threshold = 56) {
  const [state, setState] = useState({ scrollY: 0, isScrolled: false });

  useEffect(() => {
    let ticking = false;

    const update = () => {
      const y = window.scrollY;
      setState({ scrollY: y, isScrolled: y > threshold });
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [threshold]);

  return state;
}
