import { useApp } from '../context/AppContext';
import skillsData from '../data/skills.json';
import Reveal from './Reveal';
import SkillIcon from './SkillIcon';

/**
 * Icon-only Skills section loaded from src/data/skills.json.
 * Displays crisp technology icons without visible text labels, with accessible
 * tooltips and smooth hover/active interactions.
 */
export default function SkillsSection() {
  const { t } = useApp();
  const skills = Array.isArray(skillsData.skills) ? skillsData.skills : [];

  return (
    <section
      id="skills"
      className="relative scroll-mt-16 border-t border-sky-900/10 py-20 sm:py-24 dark:border-sky-400/10"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <Reveal className="max-w-2xl">
          <span className="font-mono text-lg font-semibold uppercase tracking-widest text-sky-600 dark:text-sky-400">
            {t.skills.eyebrow}
          </span>
          <h2 className="font-heading mt-2 text-3xl font-extrabold tracking-tight text-[#0a192f] sm:text-4xl dark:text-white">
            {t.skills.title}
          </h2>
        </Reveal>

        {/* Responsive Skill Cards Grid */}
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7 lg:gap-5">
          {skills.map((skill, index) => (
            <Reveal key={skill.id || index} delay={(index % 7) * 55}>
              <div
                title={skill.name}
                className="group flex aspect-square flex-col items-center justify-center gap-3 rounded-2xl border border-sky-900/12 bg-white/90 p-4 shadow-md shadow-sky-950/5 transition-all duration-300 hover:-translate-y-1.5 hover:border-sky-500/60 hover:bg-sky-50/70 hover:shadow-xl hover:shadow-sky-500/15 active:translate-y-0 active:scale-95 dark:border-sky-400/15 dark:bg-[#08152e]/90 dark:shadow-black/30 dark:hover:border-sky-400/60 dark:hover:bg-[#0d2042] dark:hover:shadow-sky-500/20"
              >
                <SkillIcon
                  name={skill.icon}
                  className="h-10 w-10 transition-transform duration-300 group-hover:scale-110 sm:h-11 sm:w-11"
                />
                <span
                  dir="ltr"
                  className="text-center font-mono text-xs font-semibold tracking-tight text-slate-700 transition-colors duration-200 group-hover:text-sky-700 dark:text-slate-300 dark:group-hover:text-sky-300"
                >
                  {skill.name}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
