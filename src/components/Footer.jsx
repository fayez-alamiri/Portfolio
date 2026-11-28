import { useApp } from '../context/AppContext';
import { assetUrl } from '../utils/assetUrl';
import Reveal from './Reveal';

/**
 * Compact portfolio footer with brand mark, tagline, and back-to-top anchor.
 */
export default function Footer() {
  const { t } = useApp();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-sky-900/10 bg-white/70 py-10 backdrop-blur-sm dark:border-sky-400/15 dark:bg-[#050e21]/90">
      <Reveal
        direction="none"
        threshold={0.01}
        rootMargin="0px"
        className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8"
      >
        <div className="flex items-center gap-3">
          <img
            src={assetUrl('/images/brand/fz-mark.png')}
            alt="FZ Logo"
            className="h-8 w-8 rounded-lg border border-sky-500/30 object-cover"
          />
          <div className="text-center sm:text-start">
            <p className="text-sm font-semibold text-[#0a192f] dark:text-white">
              {t.nav.brandName}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {t.footer.tagline}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
          <span>
            &copy; {currentYear} {t.nav.brandName}. {t.footer.rights}
          </span>
          <a
            href="#home"
            className="rounded-lg border border-sky-900/15 px-3 py-1.5 font-medium text-[#0a192f] transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-500/50 hover:text-sky-700 active:scale-95 dark:border-sky-400/20 dark:text-sky-200 dark:hover:border-sky-400/50 dark:hover:text-sky-300"
          >
            {t.footer.backToTop}
          </a>
        </div>
      </Reveal>
    </footer>
  );
}
