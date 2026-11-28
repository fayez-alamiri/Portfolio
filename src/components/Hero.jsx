import { useApp } from '../context/AppContext';
import { assetUrl } from '../utils/assetUrl';
import Reveal from './Reveal';

/**
 * Hero section featuring Fayez's brand avatar, decorative display heading,
 * concise personal bio, and primary navigation actions.
 */
export default function Hero() {
  const { t, isRtl } = useApp();

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100svh-4.35rem)] scroll-mt-20 items-center overflow-hidden bg-hero-grid py-14 sm:py-20"
    >
      {/* Ambient navy/cyan radial glow accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 start-1/2 h-[420px] w-[620px] -translate-x-1/2 rounded-full bg-sky-500/15 blur-3xl dark:bg-sky-500/12"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 end-0 h-72 w-72 rounded-full bg-blue-600/10 blur-3xl dark:bg-blue-500/10"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Text & Bio Column */}
          <Reveal className="order-2 flex flex-col items-start lg:order-1 lg:col-span-7">
            {/* Status Pill */}
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-sky-500/30 bg-sky-500/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-sky-800 dark:border-sky-400/25 dark:bg-sky-400/10 dark:text-sky-300">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-sky-500 dark:bg-sky-400" />
              </span>
              {t.hero.badge}
            </div>

            <p className="text-base font-bold text-sky-700 dark:text-sky-400 sm:text-lg">
              {t.hero.greeting}
            </p>

            {/* Decorative Display Name */}
            <h1 className="font-display mt-2 bg-gradient-to-r from-[#1c438b] via-sky-700 to-blue-600 bg-clip-text text-4xl font-extrabold leading-tight tracking-tight text-transparent sm:text-5xl lg:text-6xl dark:from-sky-400 dark:via-sky-600 dark:to-sky-700">
              {t.hero.name}
            </h1>

            <p className="font-heading mt-3 text-xl font-semibold text-slate-700 sm:text-2xl dark:text-slate-200">
              {t.hero.role}
            </p>

            {/* Concise Bio */}
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300/90">
              {t.hero.bio}
            </p>

            {/* Action Buttons */}
            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2.5 rounded-2xl bg-gradient-to-r from-sky-600 to-blue-700 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-sky-600/25 transition-all duration-200 hover:-translate-y-0.5 hover:from-sky-500 hover:to-blue-600 hover:shadow-xl hover:shadow-sky-500/30 active:translate-y-0 active:scale-[0.98] dark:from-sky-500 dark:to-blue-600 dark:shadow-sky-500/20"
              >
                <span>{t.hero.primaryCta}</span>
                <svg
                  className={`h-4 w-4 transition-transform duration-200 ${
                    isRtl
                      ? 'rotate-180 group-hover:-translate-x-1'
                      : 'group-hover:translate-x-1'
                  }`}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </a>

              <a
                href={assetUrl('/cv/Fayez-Alamiri-CV.pdf')}
                download="Fayez-Alamiri-CV.pdf"
                className="group inline-flex items-center gap-2 rounded-2xl border border-sky-600/35 bg-sky-500/10 px-5 py-3.5 text-sm font-semibold text-sky-900 shadow-sm backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-500 hover:bg-sky-500/20 hover:text-sky-950 active:translate-y-0 active:scale-[0.98] dark:border-sky-400/35 dark:bg-sky-400/10 dark:text-sky-200 dark:hover:border-sky-300 dark:hover:bg-sky-400/20 dark:hover:text-white"
              >
                <svg
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" x2="12" y1="15" y2="3" />
                </svg>
                <span>{t.hero.downloadCv}</span>
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-2xl border border-sky-900/20 bg-white/80 px-5 py-3.5 text-sm font-semibold text-[#0a192f] shadow-sm backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-sky-500/60 hover:bg-sky-50 hover:text-sky-800 active:translate-y-0 active:scale-[0.98] dark:border-sky-400/25 dark:bg-[#0c1d3d]/70 dark:text-sky-100 dark:hover:border-sky-400/60 dark:hover:bg-[#132c59]/80 dark:hover:text-white"
              >
                {t.hero.secondaryCta}
              </a>
            </div>
          </Reveal>

          {/* Brand Avatar Showcase Column */}
          <Reveal
            delay={140}
            className="order-1 flex justify-center lg:order-2 lg:col-span-5"
          >
            <div className="animate-float-slow relative">
              {/* Outer glowing aura ring */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-full bg-gradient-to-tr from-sky-500/40 via-blue-600/25 to-cyan-300/40 opacity-80 blur-2xl transition-opacity duration-500 dark:opacity-75"
              />
              <div className="relative h-64 w-64 overflow-hidden rounded-full p-1.5 shadow-2xl  transition-transform duration-500 hover:scale-[1.03] sm:h-76 sm:w-76 lg:h-84 lg:w-84">
                <img
                  src={assetUrl('/images/brand/fz-avatar.png')}
                  alt="Fayez Alamiri FZ Brand Identity"
                  className="h-full w-full rounded-full object-cover"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
