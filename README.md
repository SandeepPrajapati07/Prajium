# Prajium Innovations — company website

Marketing site for a 10-person product & engineering studio (SaaS products, AI agents, web/mobile, data, growth).
Built with **Next.js 16 (App Router)**, React 19, TypeScript (strict) and a hand-built, token-based CSS design system.

> The company name is a working name. Change it in one place: `src/config/site.ts`.

## Quick start

```bash
npm install
cp .env.example .env.local   # fill in values
npm run dev                  # http://localhost:3000
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server (Turbopack) |
| `npm run build` / `npm start` | Production build / serve |
| `npm run lint` | ESLint (Next + React Compiler rules) |
| `npm run typecheck` | `tsc --noEmit` |
| `npm test` | Vitest unit + route tests |
| `npm run check` | All of the above, as CI runs it |

## Environment variables

| Name | Where | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | public | Canonical URL, sitemap, Open Graph |
| `RESEND_API_KEY` | server only | Sends contact-form emails via [Resend](https://resend.com) |
| `CONTACT_TO_EMAIL` | server only | Inbox that receives enquiries |
| `CONTACT_FROM_EMAIL` | server only | Verified sender, e.g. `Website <hello@yourdomain.com>` |

If the Resend variables are missing, the form **does not pretend to succeed** — it returns `503` and asks the visitor to email directly.

## Folder structure

```
src/
├── app/                    routes & Next.js file conventions
│   ├── layout.tsx          fonts, metadata, theme-init script, skip link
│   ├── page.tsx            home page — composes sections (static)
│   ├── api/contact/        POST handler: Zod validation, rate limit, Resend
│   ├── sitemap.ts robots.ts opengraph-image.tsx icon.svg
│   ├── not-found.tsx error.tsx
│   └── globals.css         design tokens + all component styles
├── config/                 site.ts (brand, contact), navigation.ts, theme.ts
├── data/                   home.ts — all section content (CMS-ready shape)
├── components/
│   ├── layout/             site-header (menu, palette, theme), site-footer, page-overlays
│   ├── sections/           hero, stats, about, services, products, engineering, process, team, contact
│   ├── shared/             scene (SVG landscape), logo, section-heading
│   ├── ui/                 button
│   └── animations/         motion-runtime (single client island for decorative motion)
├── features/contact/       schema.ts, rate-limit.ts, send-email.ts (server-only), contact-form.tsx
└── lib/seo.ts              JSON-LD
tests/unit/                 schema, rate limit, SEO, API route
```

## Architecture & rendering

| Route | Strategy | Why |
| --- | --- | --- |
| `/` | Static (prerendered) | Marketing content; fastest TTFB, fully crawlable |
| `/api/contact` | Dynamic (on demand) | Validates + sends email per request |
| `/sitemap.xml`, `/robots.txt`, `/opengraph-image`, `/icon.svg` | Static | Generated at build |
| 404 / error | Static / client boundary | Branded fallbacks |

- **Server Components by default.** Only three client islands: `site-header` (menu, theme, ⌘K palette), `contact-form`, `motion-runtime`.
- **All content is server-rendered** and readable without JavaScript; motion is progressive enhancement.
- Content lives in `src/data` and `src/config`, so swapping to a CMS means replacing those modules, not the sections.

## Design system

- Tokens are CSS variables in `globals.css`: colours, semantic `--danger`/`--success`, radii, z-layers, easing.
- **Light theme is the default.** A warm dark theme (espresso / cream / amber) is opt-in via the header toggle and remembered in `localStorage`. The init script in `<head>` applies it before paint (no flash).
- The illustrated landscape (`components/shared/scene.tsx`) is pure SVG coloured by the same tokens — it re-colours with the theme and costs no image requests. Its three peaks mirror the brand idea: *Create · Sustain · Transform*.
- Fonts via `next/font`: Fraunces (display), Inter (UI), JetBrains Mono (code).

## Animation system

`motion-runtime.tsx` runs after hydration and drives: preloader (shortened after first visit, with a timer fallback), scroll reveals, count-up stats, hero/footer parallax, custom cursor, magnetic buttons, the sticky horizontal product rail, the process progress line and the typing code card.
All of it: transform/opacity only, `requestAnimationFrame`, listeners cleaned up on unmount, **disabled under `prefers-reduced-motion`**, and touch devices skip cursor/magnetic effects. No animation library is shipped.

## Accessibility

Skip link, semantic landmarks and headings, `aria-current` nav, menu as a modal dialog with focus trap + Esc + arrow keys, `inert` on hidden overlays, accessible combobox palette, labelled form fields with inline errors linked via `aria-describedby`, visible focus rings, reduced-motion support.

## Security

Security headers in `next.config.ts` (CSP, HSTS, `X-Frame-Options`, `nosniff`, Referrer/Permissions-Policy). Contact endpoint: Zod validation, honeypot, per-IP rate limit, HTML-escaped email body, secrets server-only (`server-only` import), generic errors to users.

## Deployment (Vercel recommended)

1. Push to GitHub, import the repo in Vercel.
2. Add the environment variables above (Production + Preview).
3. Preview deployments are automatically `noindex` (`VERCEL_ENV !== "production"`).
4. Roll back from the Vercel dashboard by promoting a previous deployment.

CI (`.github/workflows/ci.yml`) runs lint, typecheck, tests and build on every push/PR.

## Known limitations / next steps

- **Placeholders to replace:** email `hello@yourcompany.com`, social links (empty → hidden), team initials → real photos/names, final company name.
- Rate limiting is in-memory (per instance). Use Upstash Redis or similar on serverless/multi-instance hosting.
- CSP allows `'unsafe-inline'` scripts (theme-init + JSON-LD). Move to nonce-based CSP if third-party scripts are added.
- Single-page site for now. Planned: `/services/[slug]`, `/work/[slug]` case studies and an MDX blog with `generateStaticParams`.
- No Playwright E2E suite yet; Lighthouse scores have not been measured on a deployed build.
