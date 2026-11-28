import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { getCategoryStyle } from '../data/projectCategories';
import { assetUrl } from '../utils/assetUrl';
import SocialIcon from './SocialIcon';

/**
 * Individual project card displaying localized content from src/data/projects.json.
 * Uses distinct border colors and badges per project category, and adapts button layout
 * cleanly whether 1 link (GitHub) or 2 links (GitHub + Live Site) exist.
 */
export default function ProjectCard({ project }) {
  const { t, lang } = useApp();
  const [imgFailed, setImgFailed] = useState(false);

  const hasLiveUrl =
    typeof project.liveUrl === 'string' && project.liveUrl.trim().length > 0;
  const hasGithubUrl =
    typeof project.githubUrl === 'string' && project.githubUrl.trim().length > 0;
  const tags = Array.isArray(project.tags) ? project.tags : [];

  const getLocalized = (value) => {
    if (typeof value === 'string') return value;
    return value?.[lang] || value?.en || value?.ar || '';
  };

  const title = getLocalized(project.title);
  const description = getLocalized(project.description);

  const categoryKey = (project.category || '').toLowerCase();
  const categoryStyle = getCategoryStyle(categoryKey);
  const categoryLabel = categoryKey
    ? t.projects.categories?.[categoryKey] || categoryKey
    : '';

  return (
    <article
      className={`group flex h-full flex-col overflow-hidden rounded-3xl border-2 bg-white/90 shadow-lg shadow-sky-950/5 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl dark:bg-[#08152e]/90 dark:shadow-black/30 ${categoryStyle.cardBorder}`}
    >
      {/* Project Preview Image Frame */}
      <div
        className={`relative aspect-[16/10] w-full overflow-hidden border-b bg-[#071329] ${categoryStyle.imageBorder}`}
      >
        {project.image && !imgFailed ? (
          <img
            src={assetUrl(project.image)}
            alt={title}
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        ) : (
          /* Graceful fallback placeholder if image path is missing or broken */
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#071329] to-[#132c59] p-6 text-center">
            <span className="font-mono text-sm text-sky-300/80">{title}</span>
          </div>
        )}

        {/* Category Badge Pill */}
        {categoryLabel && (
          <span
            className={`absolute top-3.5 end-3.5 rounded-full border px-3 py-1 text-xs font-semibold tracking-wide backdrop-blur-md ${categoryStyle.badge}`}
          >
            {categoryLabel}
          </span>
        )}

        {/* Subtle gradient sheen on hover */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040b18]/45 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-30"
        />
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-heading text-xl font-bold tracking-tight text-[#0a192f] transition-colors duration-200 group-hover:text-sky-700 dark:text-white dark:group-hover:text-sky-300">
          {title}
        </h3>

        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300/90">
          {description}
        </p>

        {/* Optional Tech Tags */}
        {tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="rounded-lg border border-sky-900/10 bg-sky-50 px-2.5 py-1 font-mono text-xs font-medium text-sky-900 dark:border-sky-400/20 dark:bg-sky-400/10 dark:text-sky-200"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Adaptive Action Links (1 full-width GitHub button OR balanced 2-column grid) */}
        {hasGithubUrl && (
          <div
            className={`mt-6 grid gap-3 border-t border-sky-900/10 pt-5 dark:border-sky-400/10 ${
              hasLiveUrl ? 'grid-cols-2' : 'grid-cols-1'
            }`}
          >
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-200 active:scale-[0.97] ${
                hasLiveUrl
                  ? 'border border-sky-900/15 bg-slate-50 text-[#0a192f] hover:border-sky-500/50 hover:bg-sky-50 hover:text-sky-800 dark:border-sky-400/20 dark:bg-[#0d2042] dark:text-slate-100 dark:hover:border-sky-400/50 dark:hover:bg-[#132c59] dark:hover:text-sky-200'
                  : 'bg-gradient-to-r from-[#0c1d3d] to-[#132c59] text-white shadow-md shadow-sky-950/15 hover:-translate-y-0.5 hover:from-sky-700 hover:to-blue-700 dark:border dark:border-sky-400/35 dark:from-sky-500/20 dark:to-blue-600/25 dark:text-sky-100 dark:hover:from-sky-500 dark:hover:to-blue-600 dark:hover:text-white'
              }`}
            >
              <SocialIcon name="github" className="h-4 w-4 shrink-0" />
              <span>{t.projects.githubButton}</span>
            </a>

            {hasLiveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-600 to-blue-700 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-sky-600/20 transition-all duration-200 hover:-translate-y-0.5 hover:from-sky-500 hover:to-blue-600 hover:shadow-lg hover:shadow-sky-500/30 active:translate-y-0 active:scale-[0.97] dark:from-sky-500 dark:to-blue-600"
              >
                <svg
                  className="h-4 w-4 shrink-0"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                  <polyline points="15 3 21 3 21 9" />
                  <line x1="10" x2="21" y1="14" y2="3" />
                </svg>
                <span>{t.projects.liveButton}</span>
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
