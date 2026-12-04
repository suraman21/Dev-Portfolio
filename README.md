# Dev-Portfolio — Sura Aman

A cinematic, CMS-driven developer portfolio built with **Next.js 15**, **React 19**,
**TypeScript**, **Tailwind CSS 4**, **Framer Motion**, **GSAP**, **Lenis** and
**Three.js / React Three Fiber**.

It showcases **14 real, live client projects** across retail, manufacturing,
hospitality, real estate and education — each with a clean, edge-cropped screenshot
of the actual deployed site, a brand-matched theme, and a full case study grounded
in the real business.

## Highlights

- **Real work, real imagery** — every project links to its live site and uses a
  cropped capture of that site (browser chrome, taskbars and scrollbars removed).
- **Full Admin Panel (`/app`)** — edit personal details, projects, images, services,
  about copy, testimonials and the contact inbox after deployment.
- **Vercel-ready with persistent edits** — connect a Vercel Blob store and every
  admin change persists for all visitors without a redeploy.
- **Brand-adaptive project themes**, interactive 3D hero, smooth-scroll work reel,
  and detailed case-study pages.
- Also ships a **PHP/MySQL + cPanel** deployment path (`php-backend/`).

## Quick start (local)

```bash
npm install
cp .env.example .env.local   # set ADMIN_EMAIL / ADMIN_PASSWORD
npm run dev                  # http://localhost:3000
```

Admin Panel: <http://localhost:3000/app>

## Deploy to Vercel

See **[docs/VERCEL_DEPLOYMENT_GUIDE.md](docs/VERCEL_DEPLOYMENT_GUIDE.md)** for the
full step-by-step (import repo → set admin login → connect Blob store → edit content).

In short:

1. Import this repo at <https://vercel.com/new> (Next.js is auto-detected).
2. Set `ADMIN_EMAIL`, `ADMIN_PASSWORD` (and optionally `ADMIN_SESSION_SECRET`).
3. Create & connect a **Blob** store so edits persist (`BLOB_READ_WRITE_TOKEN`).
4. Redeploy, open `/app`, and edit everything.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the dev server (0.0.0.0:3000) |
| `npm run build` | Production Next.js build |
| `npm run start` | Serve the production build |
| `npm run typecheck` | TypeScript check |
| `npm run build:cpanel` | Static export for cPanel + PHP backend |

## Content & storage modes

| Mode | Trigger | Persistence |
| --- | --- | --- |
| Vercel Blob | `BLOB_READ_WRITE_TOKEN` set | Durable across visitors |
| PHP + MySQL | `PHP_API_URL` set | Durable (cPanel) |
| Local preview | neither set | Filesystem (dev) / memory (serverless) |

Default content lives in `src/data/` (`projects.ts`, `site.ts`, `story.ts`,
`cms-defaults.ts`) and is fully editable from the Admin Panel.

## Project structure

```
src/
  app/            # routes (home, work, about, contact, /app admin, /api/*)
  components/     # cinema shell, sections, work case studies, admin tabs, 3D
  data/           # default CMS content (real projects)
  lib/            # cms-server (storage adapters), themes, helpers
  types/          # CMS schema
public/images/    # project screenshots & assets
php-backend/      # optional PHP 8.2 + MySQL 8 backend for cPanel
docs/             # deployment guides
```
