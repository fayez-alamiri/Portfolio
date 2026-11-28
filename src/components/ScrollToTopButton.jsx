import { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';

/**
 * Floating scroll-to-top button that appears smoothly after scrolling down.
 * Uses logical positioning (end-6) to adapt seamlessly between LTR and RTL layouts.
 */
export default function ScrollToTopButton() {
  const { t } = useApp();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 320);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label={t.footer.backToTop}
      title={t.footer.backToTop}
      className={`fixed bottom-6 end-6 z-40 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-sky-900/15 bg-white/90 text-[#0a192f] shadow-lg shadow-sky-950/10 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-sky-500/60 hover:bg-sky-600 hover:text-white hover:shadow-xl hover:shadow-sky-500/25 active:translate-y-0 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 dark:border-sky-400/25 dark:bg-[#0c1d3d]/90 dark:text-sky-200 dark:shadow-black/40 dark:hover:border-sky-400/70 dark:hover:bg-sky-500 dark:hover:text-white ${
        visible
          ? 'translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <svg
        className="h-5 w-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 19V5" />
        <path d="m5 12 7-7 7 7" />
      </svg>
    </button>
  );
}
