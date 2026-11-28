/**
 * Crisp inline SVG technology brand icons for the icon-only Skills section.
 * Zero external dependencies — works offline and adapts cleanly to Dark & Light modes.
 */
export default function SkillIcon({ name, className = 'h-10 w-10' }) {
  switch (name) {
    case 'html5':
      return (
        <svg className={className} viewBox="0 0 128 128" aria-hidden="true">
          <path fill="#E44D26" d="M19.037 113.876L9.032 1.661h109.936l-10.016 112.198-45.019 12.48z" />
          <path fill="#F16529" d="M64 116.8l36.378-10.086 8.559-95.878H64z" />
          <path fill="#EBEBEB" d="M64 52.455H45.788L44.53 38.361H64V24.599H29.489l.33 3.692 3.382 37.927H64zm0 35.743l-.061.017-15.327-4.14-.979-10.975H33.816l1.928 21.609 28.193 7.826.063-.017z" />
          <path fill="#FFF" d="M63.952 52.455v13.763h16.947l-1.597 17.849-15.35 4.143v14.319l28.215-7.82.207-2.325 3.234-36.233.335-3.696h-3.708zm0-27.856v13.762h33.244l.276-3.092.628-6.978.329-3.692z" />
        </svg>
      );

    case 'css3':
      return (
        <svg className={className} viewBox="0 0 128 128" aria-hidden="true">
          <path fill="#1572B6" d="M18.814 114.123L8.76 1.352h110.48l-10.064 112.754-45.243 12.543-45.119-12.526z" />
          <path fill="#33A9DC" d="M64.001 117.062l36.559-10.136 8.601-96.354h-45.16v106.49z" />
          <path fill="#FFF" d="M64.001 51.429h18.302l1.264-14.163H64.001V23.435h34.682l-.332 3.711-3.4 38.114h-30.95V51.429z" />
          <path fill="#EBEBEB" d="M64.083 87.349l-.061.018-15.403-4.159-.985-11.031H33.752l1.937 21.717 28.331 7.863.063-.018v-14.39z" />
          <path fill="#FFF" d="M81.127 64.675l-1.666 18.522-15.426 4.164v14.39l28.354-7.858.208-2.337 2.406-26.881H81.127z" />
          <path fill="#EBEBEB" d="M64.048 23.435v13.831H30.64l-.277-3.108-.63-7.012-.331-3.711h34.646zm-.047 27.996v13.831H48.792l-.277-3.108-.631-7.012-.33-3.711h16.447z" />
        </svg>
      );

    case 'javascript':
      return (
        <svg className={className} viewBox="0 0 128 128" aria-hidden="true">
          <rect width="124" height="124" x="2" y="2" rx="18" fill="#F0DB4F" />
          <path fill="#323330" d="M116.77 96.4c-1.15-7.24-5.73-13.28-19.34-18.84-4.74-2.18-10.02-3.75-11.6-7.33-.58-2.13-.65-3.32-.28-4.59 1.03-4.13 5.93-5.41 9.81-4.23 2.51.84 4.89 2.78 6.32 5.88 6.72-4.35 6.71-4.33 11.41-7.33-1.71-2.68-2.64-3.92-3.77-5.06-4.03-4.51-9.49-6.83-18.23-6.64-1.52.2-3.04.4-4.57.61-4.37 1.1-8.54 3.39-11.01 6.46-7.34 8.33-5.25 22.92 3.69 28.91 8.81 6.61 21.74 8.11 23.4 14.3 1.62 7.56-5.54 10.01-12.64 9.15-5.24-1.08-8.15-3.75-11.31-8.61l-11.88 6.87c1.42 3.16 2.94 4.61 5.36 7.36 11.4 11.57 39.88 10.99 44.97-6.5.21-.6 1.6-4.64.5-10.45zM69.18 48.27H55.57l-.06 38.68c0 8.21.42 15.74-.92 18.06-2.21 4.59-7.92 4.02-10.52 3.14-2.66-1.31-4.01-3.16-5.56-5.8-.43-.75-.75-1.34-.85-1.38l-11.9 7.3c1.98 4.07 4.89 7.6 8.63 9.88 5.58 3.35 13.09 4.44 20.92 2.61 5.1-1.49 9.49-4.56 11.8-9.27 3.33-6.13 2.62-13.55 2.59-21.77.08-13.38 0-26.76 0-41.45z" />
        </svg>
      );

    case 'react':
      return (
        <svg className={className} viewBox="0 0 128 128" aria-hidden="true">
          <g fill="none" stroke="#61DAFB" strokeWidth="6.5">
            <ellipse cx="64" cy="64" rx="52" ry="20.5" />
            <ellipse cx="64" cy="64" rx="52" ry="20.5" transform="rotate(60 64 64)" />
            <ellipse cx="64" cy="64" rx="52" ry="20.5" transform="rotate(120 64 64)" />
          </g>
          <circle cx="64" cy="64" r="10.5" fill="#61DAFB" />
        </svg>
      );

    case 'tailwind':
      return (
        <svg className={className} viewBox="0 0 128 128" aria-hidden="true">
          <path
            fill="#38BDF8"
            d="M64.004 25.602c-17.067 0-27.73 8.53-32 25.597 6.398-8.531 13.867-11.73 22.398-9.597 4.871 1.214 8.352 4.746 12.207 8.66C72.883 56.629 80.145 64 96.004 64c17.066 0 27.73-8.531 32-25.602-6.399 8.536-13.867 11.735-22.399 9.602-4.87-1.215-8.347-4.746-12.207-8.66-6.27-6.367-13.53-13.738-29.394-13.738zM32.004 64c-17.066 0-27.73 8.531-32 25.602C6.402 81.066 13.87 77.867 22.402 80c4.871 1.215 8.352 4.746 12.207 8.66 6.274 6.367 13.536 13.738 29.395 13.738 17.066 0 27.73-8.53 32-25.597-6.399 8.531-13.867 11.73-22.399 9.597-4.87-1.214-8.347-4.746-12.207-8.66C55.128 71.371 47.868 64 32.004 64z"
          />
        </svg>
      );

    case 'vite':
      return (
        <svg className={className} viewBox="0 0 128 128" aria-hidden="true">
          <defs>
            <linearGradient id="vite-a" x1="6%" y1="33%" x2="94%" y2="85%">
              <stop offset="0%" stopColor="#41D1FF" />
              <stop offset="100%" stopColor="#BD34FE" />
            </linearGradient>
            <linearGradient id="vite-b" x1="43%" y1="2%" x2="55%" y2="90%">
              <stop offset="0%" stopColor="#FFEA83" />
              <stop offset="10%" stopColor="#FFDD35" />
              <stop offset="100%" stopColor="#FFA800" />
            </linearGradient>
          </defs>
          <path fill="url(#vite-a)" d="M122.7 21.5L67.6 120c-1.1 2-4 2-5.1 0L5.3 21.5c-1.2-2.2.6-4.8 3.1-4.3l55.6 10c.5.1 1 .1 1.5 0l54.1-10c2.5-.5 4.3 2.1 3.1 4.3z" />
          <path fill="url(#vite-b)" d="M90.3 6.2L49.4 14.2c-.7.1-1.2.7-1.3 1.4l-2.5 42.6c-.1 1 .9 1.8 1.9 1.6l11.4-2.6c1.1-.3 2.1.7 1.8 1.8l-3.4 16.6c-.2 1.1.8 2 1.9 1.7l7.1-2.2c1.1-.3 2.1.6 1.9 1.7l-5.4 26.3c-.3 1.6 1.8 2.5 2.7 1.1l.6-.9 33.4-66.7c.6-1.1-.4-2.4-1.6-2.2l-11.8 2.3c-1.1.2-2.1-.8-1.8-1.9l7.7-26.8c.3-1.1-.7-2.1-1.7-1.8z" />
        </svg>
      );

    case 'nodejs':
      return (
        <svg className={className} viewBox="0 0 128 128" aria-hidden="true">
          <path fill="#5FA04E" d="M64 8l50 28.8v57.6L64 123.2 14 94.4V36.8L64 8z" />
          <path fill="#FFF" fillOpacity="0.18" d="M64 8v115.2l50-28.8V36.8L64 8z" />
          <path fill="#FFF" d="M44 82V46h9.5l17.5 23.5V46h9v36h-9.2L53 58.2V82H44z" />
        </svg>
      );

    case 'php':
      return (
        <svg className={className} viewBox="0 0 128 128" aria-hidden="true">
          <ellipse cx="64" cy="64" rx="60" ry="33" fill="#777BB3" stroke="#A5A9DB" strokeWidth="4" />
          <text
            x="64"
            y="74"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontWeight="800"
            fontStyle="italic"
            fontSize="34"
          >
            php
          </text>
        </svg>
      );

    case 'laravel':
      return (
        <svg className={className} viewBox="0 0 128 128" aria-hidden="true">
          <path
            fill="none"
            stroke="#FF2D20"
            strokeWidth="5.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M20 26l22-12 22 12v42l22-12 22 12v24L64 116 20 92V26zm0 0l22 12 22-12M42 38v42l22 12 44-24M64 68l22 12m0 0l22-12M64 92v24"
          />
        </svg>
      );

    case 'java':
      return (
        <svg className={className} viewBox="0 0 128 128" aria-hidden="true">
          <path fill="#EA2D2E" d="M68 14c8 12-10 20-4 32 3 6 10 8 8 15-8-4-17-10-15-21 1-10 13-16 11-26zm16 14c4 9-8 14-4 23 2 4 6 6 5 10-5-3-12-7-10-14 2-7 10-11 9-19z" />
          <path fill="#5382A1" d="M32 70h52c0 16-10 28-26 28S32 86 32 70z" />
          <path fill="none" stroke="#5382A1" strokeWidth="7" strokeLinecap="round" d="M84 74h10c6 0 10 4 10 9s-4 9-10 9H81" />
          <path fill="none" stroke="#5382A1" strokeWidth="6" strokeLinecap="round" d="M26 108c18 6 46 6 66 0" />
        </svg>
      );

    case 'postgresql':
      return (
        <svg className={className} viewBox="0 0 128 128" aria-hidden="true">
          <path
            fill="#336791"
            d="M93.5 22C82 14 66 15 64 21c-2-6-18-7-29.5 1C20 32 18 54 27 72c6 12 15 21 21 25 2 14 7 18 14 17 5-.8 7-6 6-14 3 1 8 1 11-1 3 11 9 14 14 11 4-2 5-9 3-17 11-9 17-27 16-42-.7-12-7-22-18.5-29z"
          />
          <circle cx="51" cy="48" r="5" fill="#FFF" />
          <circle cx="77" cy="48" r="5" fill="#FFF" />
          <path fill="none" stroke="#FFF" strokeWidth="4.5" strokeLinecap="round" d="M64 46v36c0 9-4 14-10 14" />
        </svg>
      );

    case 'mysql':
      return (
        <svg className={className} viewBox="0 0 128 128" aria-hidden="true">
          <ellipse cx="64" cy="30" rx="40" ry="14" fill="#00758F" />
          <path fill="#00758F" d="M24 30v24c0 7.7 17.9 14 40 14s40-6.3 40-14V30c0 7.7-17.9 14-40 14S24 37.7 24 30z" />
          <path fill="#00758F" fillOpacity="0.88" d="M24 58v22c0 7.7 17.9 14 40 14s40-6.3 40-14V58c0 7.7-17.9 14-40 14S24 65.7 24 58z" />
          <path fill="#F29111" d="M24 84v16c0 7.7 17.9 14 40 14s40-6.3 40-14V84c0 7.7-17.9 14-40 14S24 91.7 24 84z" />
        </svg>
      );

    case 'git':
      return (
        <svg className={className} viewBox="0 0 128 128" aria-hidden="true">
          <path
            fill="#F05032"
            d="M122.4 58.3L69.7 5.6c-3.1-3.1-8.2-3.1-11.3 0L47.5 16.5l13.9 13.9c3.2-1.1 6.9-.4 9.5 2.2 2.6 2.6 3.3 6.4 2.1 9.6l13.4 13.4c3.2-1.1 7-.4 9.6 2.2 3.6 3.6 3.6 9.5 0 13.1-3.6 3.6-9.5 3.6-13.1 0-2.7-2.7-3.4-6.7-2-10L68.4 48.4v32.9c.9.4 1.7 1 2.4 1.7 3.6 3.6 3.6 9.5 0 13.1-3.6 3.6-9.5 3.6-13.1 0-3.6-3.6-3.6-9.5 0-13.1.9-.9 1.9-1.6 3-2V47.7c-1.1-.4-2.1-1.1-3-2-2.8-2.8-3.4-6.8-1.9-10.1L42 21.9 5.6 58.3c-3.1 3.1-3.1 8.2 0 11.3l52.7 52.7c3.1 3.1 8.2 3.1 11.3 0l52.8-52.7c3.1-3.1 3.1-8.2 0-11.3z"
          />
        </svg>
      );

    case 'github':
      return (
        <svg className={`${className} text-[#0a192f] dark:text-white`} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"
          />
        </svg>
      );

    default:
      return null;
  }
}
