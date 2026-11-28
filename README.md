# Fayez Alamiri — Personal Portfolio

A modern, responsive personal portfolio built with **React**, **Tailwind CSS**, and **Vite**, designed around a deep-navy visual identity with full bilingual support (**English LTR / Arabic RTL**), dark/light mode switching, and JSON-driven content.

## Features

- **Bilingual Support (EN / AR)**: Complete UI localization via `src/lang/en.json` and `src/lang/ar.json` with automatic `LTR` / `RTL` layout switching and language-specific decorative typography.
- **Dark & Light Modes**: Defaults to a deep-navy dark theme with a light mode toggle and `localStorage` persistence.
- **JSON-Driven Projects & Category Filtering**:
  - Append new projects to `src/data/projects.json` — the portfolio automatically displays them from **newest to oldest**.
  - Interactive category filtering (**All**, **Web**, **Desktop**, **Cybersecurity**, **AI**) with distinct colored card borders and category badges.
  - Adaptive action buttons supporting a required GitHub link and an optional Live Site link.
- **Skills Section**: Responsive grid of inline SVG technology icons with labels, driven by `src/data/skills.json` (HTML5, CSS3, JavaScript, React, Tailwind CSS, Vite, Node.js, Java, PostgreSQL, MySQL, Git, GitHub).
- **Downloadable CV**: Direct PDF resume download button in the Hero section (`public/cv/Fayez-Alamiri-CV.pdf`).
- **Contact Section**: Social platform links loaded from `src/data/socials.json` (including direct `mailto:`) paired with a FormSubmit.co AJAX contact form.
- **Smooth Motion & Navigation**: Scroll-reveal animations powered by `IntersectionObserver` (respecting `prefers-reduced-motion`) and a floating scroll-to-top button.

## Tech Stack

- **Frontend**: React 19, JavaScript (ES6+), Tailwind CSS v4
- **Build Tool**: Vite 8
- **Linting**: ESLint
- **Contact Form**: FormSubmit.co (AJAX)

## Project Structure

```text
Portfolio/
├── public/
│   ├── cv/                  # Resume PDF (Fayez-Alamiri-CV.pdf)
│   └── images/
│       ├── brand/           # FZ brand identity assets
│       └── projects/        # Project preview images
└── src/
    ├── components/          # Navbar, Hero, SkillsSection, ProjectsSection, ProjectCard, ContactSection, Footer, Reveal, ScrollToTopButton
    ├── context/             # Global theme & language state (AppContext.jsx)
    ├── data/                # projects.json, skills.json, socials.json, projectCategories.js
    ├── lang/                # en.json, ar.json
    ├── App.jsx
    ├── main.jsx
    └── index.css
```

## Getting Started

```bash
# Install dependencies
npm install

# Start the development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run ESLint
npm run lint
```

## Managing Content

- **Add a Project**: Append a new entry to the bottom of `projects` in `src/data/projects.json` (it renders first automatically). Set `category` to `web`, `desktop`, `cybersecurity`, or `ai`.
- **Update Skills**: Edit the `skills` array in `src/data/skills.json`.
- **Update Social Links**: Edit `src/data/socials.json`.
- **Update CV**: Replace `public/cv/Fayez-Alamiri-CV.pdf`.

## Contact

- **Email**: fayez.h.alamiri@gmail.com
- **GitHub**: https://github.com/fayez-alamiri
- **LinkedIn**: https://www.linkedin.com/in/fayez-alamiri-2961393aa
- **X**: https://x.com/fayezalamiri?s=11
