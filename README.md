# Rohan Kegade — Portfolio

A dark, terminal-inspired React portfolio built with Vite and CSS Modules.

## Tech Stack

- **React 18** — UI framework
- **Vite 5** — build tool & dev server
- **CSS Modules** — scoped, component-level styles
- No UI library dependencies — fully custom

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server (http://localhost:5173)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── Nav.jsx / Nav.module.css
│   ├── Hero.jsx / Hero.module.css
│   ├── Skills.jsx / Skills.module.css
│   ├── Experience.jsx / Experience.module.css
│   ├── Projects.jsx / Projects.module.css
│   ├── Education.jsx / Education.module.css
│   ├── Contact.jsx / Contact.module.css
│   ├── Footer.jsx / Footer.module.css
│   ├── CursorGlow.jsx / CursorGlow.module.css  ← glow that follows the mouse
│   └── Reveal.jsx          ← scroll-triggered fade-up wrapper
├── data/
│   └── index.js            ← all portfolio content lives here
├── hooks/
│   └── index.js            ← useReveal, useScrollSpy, useScrolled
├── App.jsx
├── main.jsx
└── index.css               ← design tokens + global styles
```

## Customisation

All content (skills, experience, projects, education, contact info) is in **`src/data/index.js`** — edit that file to update the portfolio.

Design tokens (colors, fonts) are in **`src/index.css`** under `:root`.

## Deploy

Deployed to GitHub Pages by the workflow in `.github/workflows/deploy.yml`.
Every push to `main` builds the site and publishes the `dist/` folder.

In the repo's **Settings → Pages**, **Source** must be set to **GitHub Actions**.
