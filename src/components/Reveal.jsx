import { useEffect, useRef, useState } from 'react';

const DIRECTION_CLASSES = {
  up: 'translate-y-8',
  down: '-translate-y-8',
  left: 'translate-x-8',
  right: '-translate-x-8',
  none: '',
};

/**
 * Reusable scroll-reveal wrapper powered by IntersectionObserver.
 * Smoothly fades and translates content into view as the user scrolls down,
 * while respecting prefers-reduced-motion for accessibility.
 */
export default function Reveal({
  children,
  delay = 0,
  direction = 'up',
  className = '',
  once = true,
  threshold = 0.05,
  rootMargin = '0px 0px -16px 0px',
}) {
  const ref = useRef(null);

  // Immediately show content if reduced motion is preferred or IntersectionObserver is unavailable
  const [isVisible, setIsVisible] = useState(() => {
    if (typeof window === 'undefined') return true;
    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return prefersReduced || !('IntersectionObserver' in window);
  });

  useEffect(() => {
    if (isVisible && once) return undefined;

    const element = ref.current;
    if (!element || !('IntersectionObserver' in window)) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            if (once) observer.unobserve(entry.target);
          } else if (!once) {
            setIsVisible(false);
          }
        });
      },
      {
        threshold,
        rootMargin,
      }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [isVisible, once, threshold, rootMargin]);

  const hiddenTransform = DIRECTION_CLASSES[direction] ?? DIRECTION_CLASSES.up;

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`reveal-transition ${
        isVisible
          ? 'translate-x-0 translate-y-0 opacity-100'
          : `opacity-0 ${hiddenTransform}`
      } ${className}`}
    >
      {children}
    </div>
  );
}
