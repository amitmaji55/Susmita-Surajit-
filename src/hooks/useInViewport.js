import { useEffect, useRef, useState } from 'react';

/**
 * Observes whether a section is near/inside the viewport so off-screen CSS
 * animations can be paused via `.is-paused` for mobile battery performance.
 */
export function useInViewport(rootMargin = '120px 0px', initialInView = false) {
  const ref = useRef(null);
  const [inView, setInView] = useState(initialInView);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setInView(entry.isIntersecting);
        }
      },
      { rootMargin, threshold: 0.01 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [rootMargin]);

  return [ref, inView];
}
