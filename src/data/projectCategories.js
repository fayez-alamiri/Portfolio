/**
 * Project category definitions and distinct card border/accent themes.
 * Each category gets its own subtle border color, hover glow, badge style,
 * and active filter pill styling so visitors can visually distinguish project types.
 */
export const PROJECT_CATEGORIES = ['all', 'web', 'desktop', 'cybersecurity', 'ai'];

export const CATEGORY_STYLES = {
  web: {
    cardBorder:
      'border-sky-500/35 hover:border-sky-500/80 hover:shadow-sky-500/20 dark:border-sky-400/35 dark:hover:border-sky-400/80 dark:hover:shadow-sky-500/20',
    imageBorder: 'border-sky-500/20 dark:border-sky-400/20',
    badge:
      'border-sky-400/40 bg-sky-950/75 text-sky-200 dark:border-sky-400/40 dark:bg-sky-950/80 dark:text-sky-200',
    pillActive:
      'border-sky-500 bg-sky-600 text-white shadow-md shadow-sky-600/25 dark:border-sky-400 dark:bg-sky-500 dark:text-slate-950',
  },
  desktop: {
    cardBorder:
      'border-amber-500/35 hover:border-amber-500/80 hover:shadow-amber-500/15 dark:border-amber-400/35 dark:hover:border-amber-400/80 dark:hover:shadow-amber-500/15',
    imageBorder: 'border-amber-500/20 dark:border-amber-400/20',
    badge:
      'border-amber-400/40 bg-amber-950/75 text-amber-200 dark:border-amber-400/40 dark:bg-amber-950/80 dark:text-amber-200',
    pillActive:
      'border-amber-500 bg-amber-500 text-slate-950 shadow-md shadow-amber-500/25 dark:border-amber-400 dark:bg-amber-400 dark:text-slate-950',
  },
  cybersecurity: {
    cardBorder:
      'border-emerald-500/35 hover:border-emerald-500/80 hover:shadow-emerald-500/20 dark:border-emerald-400/35 dark:hover:border-emerald-400/80 dark:hover:shadow-emerald-500/20',
    imageBorder: 'border-emerald-500/20 dark:border-emerald-400/20',
    badge:
      'border-emerald-400/40 bg-emerald-950/75 text-emerald-200 dark:border-emerald-400/40 dark:bg-emerald-950/80 dark:text-emerald-200',
    pillActive:
      'border-emerald-500 bg-emerald-600 text-white shadow-md shadow-emerald-600/25 dark:border-emerald-400 dark:bg-emerald-500 dark:text-slate-950',
  },
  ai: {
    cardBorder:
      'border-violet-500/35 hover:border-violet-500/80 hover:shadow-violet-500/20 dark:border-violet-400/35 dark:hover:border-violet-400/80 dark:hover:shadow-violet-500/20',
    imageBorder: 'border-violet-500/20 dark:border-violet-400/20',
    badge:
      'border-violet-400/40 bg-violet-950/75 text-violet-200 dark:border-violet-400/40 dark:bg-violet-950/80 dark:text-violet-200',
    pillActive:
      'border-violet-500 bg-violet-600 text-white shadow-md shadow-violet-600/25 dark:border-violet-400 dark:bg-violet-500 dark:text-white',
  },
  all: {
    pillActive:
      'border-sky-600 bg-sky-600 text-white shadow-md shadow-sky-600/25 dark:border-sky-400 dark:bg-sky-400 dark:text-[#040b18]',
  },
  default: {
    cardBorder:
      'border-sky-900/15 hover:border-sky-500/50 hover:shadow-sky-500/15 dark:border-sky-400/20 dark:hover:border-sky-400/50 dark:hover:shadow-sky-500/15',
    imageBorder: 'border-sky-900/10 dark:border-sky-400/10',
    badge:
      'border-slate-400/40 bg-slate-900/75 text-slate-200 dark:border-slate-400/30 dark:bg-slate-900/80 dark:text-slate-200',
  },
};

export function getCategoryStyle(category) {
  return CATEGORY_STYLES[category] || CATEGORY_STYLES.default;
}
