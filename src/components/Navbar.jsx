import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { assetUrl } from '../utils/assetUrl';

/**
 * Sticky glassmorphic navigation bar with brand logo, section links,
 * bilingual (EN/AR) switcher, Dark/Light mode toggle, and responsive mobile menu.
 */
export default function Navbar() {
  const { isDark, toggleTheme, toggleLang, t } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { href: '#home', label: t.nav.home },
    { href: '#skills', label: t.nav.skills },
    { href: '#projects', label: t.nav.projects },
    { href: '#contact', label: t.nav.contact },
  ];

  const handleNavClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-sky-900/10 bg-[#f2f7fc]/85 backdrop-blur-xl transition-colors duration-300 dark:border-sky-400/15 dark:bg-[#040b18]/80">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand Logo & Name */}
        <a
          href="#home"
          onClick={handleNavClick}
          className="group flex items-center gap-3 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
        >
          <div className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl  transition-transform duration-300 group-hover:scale-105 group-active:scale-95">
            <img
              src={assetUrl('/images/brand/fz-mark.png')}
              alt="FZ Logo"
              className="h-full w-full object-cover"
            />
          </div>
          <span className="font-heading text-lg font-bold tracking-tight text-[#0a192f] transition-colors group-hover:text-sky-600 dark:text-white dark:group-hover:text-sky-300">
            {t.nav.brandName}
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-xl px-4 py-2 text-sm font-medium text-slate-700 transition-all duration-200 hover:bg-sky-500/10 hover:text-sky-700 active:scale-95 dark:text-slate-300 dark:hover:bg-sky-400/10 dark:hover:text-sky-300"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Right Controls: Language Toggle, Theme Toggle, Mobile Hamburger */}
        <div className="flex items-center gap-2">
          {/* Language Switcher */}
          <button
            type="button"
            onClick={toggleLang}
            aria-label={t.nav.toggleLangAria}
            className="inline-flex h-10 items-center justify-center rounded-xl border border-sky-900/15 bg-white/80 px-3.5 text-xs font-semibold tracking-wide text-[#0a192f] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-500/50 hover:text-sky-700 active:translate-y-0 active:scale-95 dark:border-sky-400/20 dark:bg-[#0c1d3d]/80 dark:text-sky-100 dark:hover:border-sky-400/60 dark:hover:text-sky-300"
          >
            {t.nav.toggleLang}
          </button>

          {/* Theme Switcher (Dark / Light) */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? t.nav.toggleThemeLight : t.nav.toggleThemeDark}
            title={isDark ? t.nav.toggleThemeLight : t.nav.toggleThemeDark}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-sky-900/15 bg-white/80 text-[#0a192f] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-500/50 hover:text-sky-600 active:translate-y-0 active:scale-95 dark:border-sky-400/20 dark:bg-[#0c1d3d]/80 dark:text-sky-300 dark:hover:border-sky-400/60 dark:hover:text-sky-200"
          >
            {isDark ? (
              /* Sun icon for switching to Light Mode */
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
              </svg>
            ) : (
              /* Moon icon for switching to Dark Mode */
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
              </svg>
            )}
          </button>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={menuOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-sky-900/15 bg-white/80 text-[#0a192f] transition-all duration-200 hover:border-sky-500/50 active:scale-95 md:hidden dark:border-sky-400/20 dark:bg-[#0c1d3d]/80 dark:text-slate-100"
          >
            {menuOpen ? (
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            ) : (
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Navigation */}
      {menuOpen && (
        <div className="border-t border-sky-900/10 bg-white/95 px-4 py-3 backdrop-blur-xl md:hidden dark:border-sky-400/15 dark:bg-[#071329]/95">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="rounded-xl px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-sky-500/10 hover:text-sky-700 active:scale-[0.99] dark:text-slate-200 dark:hover:bg-sky-400/10 dark:hover:text-sky-300"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
