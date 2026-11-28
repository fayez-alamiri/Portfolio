import { useMemo, useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  CATEGORY_STYLES,
  PROJECT_CATEGORIES,
} from '../data/projectCategories';
import projectsData from '../data/projects.json';
import ProjectCard from './ProjectCard';
import Reveal from './Reveal';

/**
 * Projects section that reads directly from src/data/projects.json.
 * Automatically reverses the list (newest -> oldest) and provides category filtering
 * defaulting to 'all'.
 */
export default function ProjectsSection() {
  const { t } = useApp();
  const [activeCategory, setActiveCategory] = useState('all');

  // Reverse non-mutatingly so the last item added to projects.json renders first (newest -> oldest)
  const orderedProjects = useMemo(() => {
    const rawList = Array.isArray(projectsData.projects)
      ? projectsData.projects
      : [];
    return [...rawList]
      .filter((item) => item && item.title && item.githubUrl)
      .reverse();
  }, []);

  // Filter projects by active category while keeping newest-first order
  const filteredProjects = useMemo(() => {
    if (activeCategory === 'all') return orderedProjects;
    return orderedProjects.filter(
      (project) => (project.category || '').toLowerCase() === activeCategory
    );
  }, [orderedProjects, activeCategory]);

  return (
    <section
      id="projects"
      className="relative scroll-mt-4 border-t border-sky-900/10 py-20 sm:py-24 dark:border-sky-400/10"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-lg font-semibold uppercase tracking-widest text-sky-600 dark:text-sky-400">
              {t.projects.eyebrow}
            </span>
            <h2 className="font-heading mt-2 text-3xl font-extrabold tracking-tight text-[#0a192f] sm:text-4xl dark:text-white">
              {t.projects.title}
            </h2>
            <p className="mt-2.5 max-w-xl text-sm text-slate-600 sm:text-base dark:text-slate-300/85">
              {t.projects.subtitle}
            </p>
          </div>

          {orderedProjects.length > 0 && (
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-sky-900/15 bg-white/80 px-4 py-1.5 font-mono text-xs font-semibold text-sky-800 shadow-sm dark:border-sky-400/20 dark:bg-[#0c1d3d]/80 dark:text-sky-300">
              <span>{filteredProjects.length}</span>
              <span>{t.projects.countLabel}</span>
            </div>
          )}
        </Reveal>

        {/* Category Filter Pills (Default: All) */}
        {orderedProjects.length > 0 && (
          <Reveal delay={80} className="mt-8">
            <div
              role="tablist"
              aria-label={t.projects.title}
              className="flex flex-wrap items-center gap-2.5"
            >
              {PROJECT_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                const activePillClass =
                  CATEGORY_STYLES[category]?.pillActive ||
                  CATEGORY_STYLES.all.pillActive;
                const label = t.projects.categories?.[category] || category;

                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`rounded-full border px-4 py-2 text-xs font-semibold tracking-wide transition-all duration-200 active:scale-95 sm:px-5 sm:text-sm ${
                      isActive
                        ? activePillClass
                        : 'border-sky-900/15 bg-white/80 text-slate-700 hover:-translate-y-0.5 hover:border-sky-500/50 hover:text-sky-700 dark:border-sky-400/20 dark:bg-[#0b1b38]/80 dark:text-slate-300 dark:hover:border-sky-400/50 dark:hover:text-sky-200'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </Reveal>
        )}

        {/* Projects Grid or Empty States */}
        {orderedProjects.length === 0 ? (
          <div className="mt-12 rounded-3xl border border-dashed border-sky-900/20 bg-white/60 p-12 text-center text-sm text-slate-600 dark:border-sky-400/20 dark:bg-[#08152e]/60 dark:text-slate-300">
            {t.projects.emptyState}
          </div>
        ) : filteredProjects.length > 0 ? (
          <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-2">
            {filteredProjects.map((project, index) => (
              <Reveal
                key={`${activeCategory}-${project.id || index}`}
                delay={(index % 2) * 100}
                className="h-full"
              >
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-3xl border border-dashed border-sky-900/20 bg-white/60 p-12 text-center text-sm text-slate-600 dark:border-sky-400/20 dark:bg-[#08152e]/60 dark:text-slate-300">
            {t.projects.emptyCategory}
          </div>
        )}
      </div>
    </section>
  );
}
