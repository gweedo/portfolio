# Guido Soncini — Portfolio

> Data Engineer / Data Architect specialising in the Microsoft ecosystem: Azure, Fabric, Python pipelines and Power BI. Reggio Emilia, Italy.

[![Live site](https://img.shields.io/website?url=https%3A%2F%2Fgweedo.github.io%2Fportfolio%2F&label=GitHub%20Pages)](https://gweedo.github.io/portfolio/)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)](https://vitejs.dev)
[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Node](https://img.shields.io/badge/Node-20-339933?logo=nodedotjs&logoColor=white)](https://nodejs.org)

## About

Personal portfolio and CV built as a Vite + React + TypeScript SPA. All visible content is driven by a single typed data file ([src/data/cv.ts](src/data/cv.ts)), making updates straightforward without touching any component code. The UI uses a custom "Atelier" design system — warm paper tones, Bricolage Grotesque and JetBrains Mono typefaces, and IntersectionObserver-driven scroll-reveal animations — with no external CSS framework. Below 900px, the nav collapses into a CSS/React-driven burger menu with a slide-down panel.

## Page Sections

The site is a single-page layout with six numbered sections:

| # | Section | Content |
|---|---------|---------|
| 01 | About | Bio paragraphs, stat cards, certifications |
| 02 | Work | Employment history with bullets and tech stacks |
| 03 | Projects | Client case studies (Automotive, Railway, Legal) |
| 04 | Side Projects | Personal GitHub projects (Ski Assistant, Allarounder, Mulino) |
| 05 | Skills | Grouped skill tags (Cloud, Languages, Analytics) |
| 06 | Contact | Email, LinkedIn, phone links |

## Tech Stack

| Layer | Choice |
|---|---|
| UI | React 18 |
| Language | TypeScript 5 (strict mode) |
| Build tool | Vite 5 |
| Styling | Bespoke CSS (Atelier design system) |
| Fonts | Bricolage Grotesque + JetBrains Mono via Google Fonts |
| E2E testing | Playwright |
| CI/CD | GitHub Actions → GitHub Pages |
| Dev environment | Dev Container (Node 20) |

## Local Development

**Prerequisites:** Node 20+ and npm. Alternatively, open the repo in VS Code with the [Dev Containers](https://marketplace.visualstudio.com/items?itemName=ms-vscode-remote.remote-containers) extension for a zero-config environment.

```bash
git clone https://github.com/gweedo/portfolio.git
cd portfolio
npm install
npm run dev
```

The dev server starts at `http://localhost:5173/portfolio/`. Port 5173 must be free (`strictPort: true`). If you're on WSL2 or inside a devcontainer, the server binds to `0.0.0.0` so the port is accessible from the host.

## Build & Preview

```bash
# Production build — runs tsc first, then Vite; output goes to dist/
npm run build

# Serve the production bundle locally
npm run preview   # http://localhost:4173/portfolio/

# Type-check without building
npm run typecheck
```

## Testing

```bash
# Run the Playwright smoke tests (auto-starts the dev server)
npm run test
```

Tests live in [tests/](tests/) and are configured in [playwright.config.ts](playwright.config.ts), which boots the Vite dev server and runs against Chromium.

## Deployment

Merging a PR into `main` triggers an automatic deploy to GitHub Pages — no manual steps required.

Two workflows handle this:

- **`pr-check.yml`** — runs on every PR: verifies required files exist, type-checks, builds, and checks that the output bundle is a healthy size.
- **`deploy.yml`** — fires only when a PR is merged: rebuilds the project and deploys `dist/` to the `github-pages` environment.

Live URL: **https://gweedo.github.io/portfolio/**

## Project Structure

```
src/
  data/cv.ts              ← single source of truth: all CV content
  types/cv.types.ts       ← TypeScript interfaces for every data shape
  components/             ← one file per section (Nav, Hero, About, Work, Projects, PersonalProjects, Skills, Contact)
  hooks/useMenuEffects.ts ← burger menu behaviour: scroll lock, focus, Escape/outside-click/resize close
  utils/renderRich.tsx    ← inline markup renderer (**bold**, _italic_)
  utils/animation.ts      ← staggered reveal delay helper
  utils/tokens.ts         ← shared layout tokens (e.g. desktop breakpoint)
  index.css               ← Atelier design system
  App.tsx                 ← assembles all section components
public/
  profile_face.jpg        ← profile photo
tests/
  smoke.spec.ts           ← Playwright smoke tests
.github/workflows/
  pr-check.yml            ← type-check + build gate on every PR
  deploy.yml              ← GitHub Pages deploy on PR merge
.devcontainer/            ← Dev Container config (Node 20, ports 5173 / 4173)
index.html                ← Vite entry point with Google Fonts, SEO meta, and a vanilla-JS IntersectionObserver that drives scroll-reveal animations
vite.config.ts            ← base path, dev/preview host config
playwright.config.ts      ← Playwright test runner config
```

## Updating CV Content

All text displayed on the site comes from [src/data/cv.ts](src/data/cv.ts). To update work history, skills, client projects, side projects, or personal details, edit the relevant exported constant in that file (`PROJECTS` for client work, `PERSONAL_PROJECTS` for the side-projects section). The TypeScript interfaces in [src/types/cv.types.ts](src/types/cv.types.ts) enforce the shape — the compiler will catch missing or mistyped fields at build time.

**`PersonalProject` fields** (for `PERSONAL_PROJECTS`):

| Field | Type | Description |
|-------|------|-------------|
| `n` | `string` | Display number, e.g. `'01'` |
| `title` | `string` | Project name |
| `blurb` | `string` | One-paragraph description |
| `tags` | `string[]` | Tech tags shown as chips |
| `lang` | `string` | Primary language shown as a badge |
| `link` | `string` | Full GitHub URL (opens in new tab) |

String fields support a small inline markup subset rendered by [src/utils/renderRich.tsx](src/utils/renderRich.tsx):

| Syntax | Output |
|---|---|
| `**text**` | **bold** |
| `_text_` | _italic_ |
