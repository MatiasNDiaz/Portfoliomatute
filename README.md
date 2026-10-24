# Portfolio — Matías Díaz

Full-Stack Developer portfolio. Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, shadcn/ui, GSAP + ScrollTrigger, next-intl (ES/EN), next-themes (light/dark).

## Commands

| Command | What it does |
|---|---|
| `npm run dev` | development server — http://localhost:3000 (redirects to `/es`) |
| `npm run build` | production build (all pages statically generated per locale) |
| `npm run start` | serves the build |
| `npm run lint` | ESLint |
| `npx tsc --noEmit` | type check |

## Where things live

| Path | Content |
|---|---|
| `src/data/profile.ts` | name, email, phone/WhatsApp, LinkedIn, GitHub, portrait, site URL — **the only place for contact data** |
| `src/data/projects.ts` | projects (ES/EN), verified against the live sites and public repos |
| `src/data/stack.ts` | technologies, each linked to the projects that use it |
| `messages/es.json`, `messages/en.json` | every UI string |
| `src/app/globals.css` | design tokens for both themes |
| `src/components/motion/` | the only client components that load GSAP |
| `public/images/projects/` | screenshots captured from the live sites on 2026-10-22 |

## Environment

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | public domain, used for canonical URLs, hreflang, Open Graph, sitemap and robots. Defaults to `http://localhost:3000`. |

## Pending data

- Production domain (`NEXT_PUBLIC_SITE_URL`).
- Confirm whether the AURIS visual design is also your work (currently the role only says frontend development).
- KasApp and IFor Importados are not included: no public repository or live site was found.
- Optional: work experience, English level, Figma (in the GitHub bio but not visible in a project).

## Credits

- UTN emblem: Wikimedia Commons, [File:Loguito.svg](https://commons.wikimedia.org/wiki/File:Loguito.svg), licensed [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). Used to identify the university where the author studies.
