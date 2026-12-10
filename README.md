# CRAFT ESPORT (frontend)

Static multi-page site. No build step and no npm dependencies. Lucide icons and the Cairo/Inter fonts are bundled locally.

## Run
`python3 -m http.server 8000` in this folder, then open http://localhost:8000. Opening `index.html` directly also works.

## Structure
- `index.html`, `pages/*.html`: one file per page. Each declares `data-page`, `data-nav` and `data-root` on `<body>`.
- `css/style.css` design system and shared components; `css/responsive.css` all media queries (load last); `css/pages/` page-only styles; `css/fonts.css` font faces.
- `js/data.js` state and demo data; `js/components.js` shared helpers and cards; `js/navigation.js` header, language switch, footer; `js/main.js` bootstrap; `js/pages/*.js` one renderer per page (`Pages["name"]`).
- `assets/images` artwork cropped from the approved concept; `assets/icons` favicon; `assets/fonts` woff2 files.

## Language
Arabic RTL is the default. `S.lang` is stored in localStorage and `ap()` sets `<html lang dir>`. Add text with `t('عربي','English')`.

## What is demo-only (needs a backend)
Tournaments, news, accounts, registrations, teams, tickets, notifications and admin actions live in `js/data.js` or localStorage. Authentication, role checks, server IP and match-code access, uploads, password recovery and real push notifications must be implemented server-side (Node.js + PostgreSQL planned). Suggested endpoints: `GET /api/tournaments`, `GET /api/tournaments/:id`, `POST /api/auth/login`, `POST /api/registrations`, `POST /api/teams`, `GET /api/leaderboard`, `GET /api/news`, `POST /api/tickets`, `GET /api/notifications`, `/api/admin/*` (role-protected).
