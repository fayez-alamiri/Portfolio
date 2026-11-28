import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import arStrings from '../lang/ar.json';
import enStrings from '../lang/en.json';

const TRANSLATIONS = {
  en: enStrings,
  ar: arStrings,
};

const STORAGE_KEYS = {
  theme: 'fz-portfolio-theme',
  lang: 'fz-portfolio-lang',
};

const AppContext = createContext(null);

/**
 * Provides global theme (dark/light) and language (en/ar + LTR/RTL) state.
 * Defaults to Dark Mode and English as requested, while persisting user choices.
 */
export function AppProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.theme);
      return stored === 'light' || stored === 'dark' ? stored : 'dark';
    } catch {
      return 'dark';
    }
  });

  const [lang, setLang] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.lang);
      return stored === 'ar' || stored === 'en' ? stored : 'en';
    } catch {
      return 'en';
    }
  });

  // Sync Tailwind dark class with <html> element and persist preference
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(STORAGE_KEYS.theme, theme);
    } catch {
      // Ignore storage quota errors in private browsing
    }
  }, [theme]);

  // Sync HTML lang, dir (RTL/LTR), and document title with active language
  useEffect(() => {
    const root = document.documentElement;
    const isArabic = lang === 'ar';
    root.lang = lang;
    root.dir = isArabic ? 'rtl' : 'ltr';
    document.title = TRANSLATIONS[lang].meta.title;
    try {
      localStorage.setItem(STORAGE_KEYS.lang, lang);
    } catch {
      // Ignore storage quota errors
    }
  }, [lang]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const toggleLang = () => {
    setLang((prev) => (prev === 'en' ? 'ar' : 'en'));
  };

  const value = useMemo(
    () => ({
      theme,
      isDark: theme === 'dark',
      toggleTheme,
      lang,
      isRtl: lang === 'ar',
      dir: lang === 'ar' ? 'rtl' : 'ltr',
      toggleLang,
      t: TRANSLATIONS[lang],
    }),
    [theme, lang]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

/**
 * Custom hook to access theme, language, direction, and translation strings.
 */
// eslint-disable-next-line react-refresh/only-export-components
export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside an AppProvider');
  }
  return ctx;
}
