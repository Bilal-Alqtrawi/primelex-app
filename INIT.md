# INIT — PrimeLex App (project context for AI agents)

Read this before exploring the repo. It exists to avoid re-reading the whole codebase.
Keep it in sync when structure, routing, styling, or the i18n shape changes.

## 1. What this is

A bilingual marketing site for **PrimeLex Advisory**, a Riyadh legal advisory firm
(IP law, construction law, real estate registration, foreign market entry).
It uses pre-rendered bilingual pages with interactive client sections: no backend, no API routes, no database, no auth.
Homepage contact prepares a mailto draft for info@primelexlawyers.com. Registry inquiries open email drafts and the optional NEXT_PUBLIC_WHATSAPP_NUMBER enables WhatsApp.

## 2. Stack (exact)

- **Next.js 16.5.1** App Router (`app/`), React **19.3.1**, TypeScript **strict**
- **Tailwind CSS v4.3.3** — CSS-first, **no `tailwind.config.*`**; theme lives in `app/globals.css` via `@theme inline`
- CSS and IntersectionObserver for animations.
- `lucide-react` icons
- shadcn config style `base-nova`, RSC on, alias `@/*` → repo root (`tsconfig.json`)
- Path aliases: `@/components`, `@/lib`, `@/views`, `@/components/ui`
- Next config: `cacheComponents: true`, `partialPrefetching: true`, Turbopack CSS rule for `@tailwindcss/turbopack`, `experimental.agentFeedback: true`
- `next dev` rewrites the Next.js blocks in `AGENTS.md`; do not fight that, commit it

Commands: `npm run dev` · `npm run build` · `npm run start` · `npm run lint`
Typecheck: `npx tsc --noEmit`

## 3. File map

```
app/
  SiteLayout.tsx    Shared HTML shell, Geist, LanguageProvider. (en)/ and ar/ provide separate root layouts, Arabic preloads variable Cairo.
  (en)/, ar/        Static home, registry and standalone routes. / is English, /ar is Arabic.
  robots.ts, sitemap.ts    Public index routes. lib/seo.tsx supplies canonical, alternate links, social cards and structured data. SITE_URL defaults to https://primelexlawyers.com. Standalone canonicalizes to full registry.
  services/real-estate-registry/  Dark-only registry (#131217, gold #eac47c) with native cursor, visible-only CSS orbits on hero and booking buttons, and a parcel-pattern consultation panel with a moving gold edge. No ThemeSwitcher or writes to home theme preferences. Full-viewport Riyadh hero and graphite footer. Scope all registry colors to the local .page wrapper, never body, since cached routes can stay mounted. Header, footer and controls inherit the registry palette. CSS 3D insight tiles, property tiles, searchable services, sticky FAQ, contextual email consultation and /standalone view without site header or footer
  ../views/home/Home.tsx    Client composition and visibility observer, links consultation buttons to #contact
  favicon.ico       Transparent PrimeLex mark from components/Logo.tsx (16–256 px)
  globals.css       Tailwind v4 theme + ALL design-system tokens & utilities
components/
  HomeReturn.tsx     Brief logo transition on service-to-home navigation (respects reduced motion)
  LanguageProvider.tsx  EN/AR context and URL language switching
  ThemeSwitcher.tsx     Fixed bottom-right light/dark/system toggle (adds `.light`)
  CustomCursor.tsx      Two-layer custom cursor, fine pointer, >4 cores and motion enabled, no idle loop
  Logo.tsx              Inline SVG 8-spoke mark, currentColor, size via className
  layout/Header.tsx     Sticky glass pill nav, mobile menu, AR/EN toggle, CTA
  layout/Footer.tsx     Footer columns with separate home and service addresses
  modals/ConsultationModal.tsx  Registry email dialog
  ui/Reveal.tsx         CSS entrance marker for home sections
  ui/AnimatedNumber.tsx Count-up on intersection — currently UNUSED
views/home/
  Hero.tsx          Badge, headline, CTAs, 4 metric cards, marquee
  Practice.tsx      Tabbed "Legal OS" panel with 4 pillars + delivery items
  WhyPrimeLex.tsx   3-step execution model bento
  Clients.tsx       Stats banner + 3 quotes
  Contact.tsx       #contact bilingual consultation form, call and WhatsApp links (Contact.module.css)
lib/registry.json   Bilingual registry copy from the supplied Word file (31 services)
lib/i18n.ts         Typed EN/AR dictionary (single source of all copy) — ~350 lines
public/             Default create-next-app SVGs, unused
.github/modernize/  Tooling runtime, ignore
```

## 4. Data flow / state

1. `app/SiteLayout.tsx` wraps everything in `LanguageProvider` (client component).
2. `LanguageProvider` exposes `{ lang, home, t, toggleLang }` via `useLang()`.
   - `t` is the full active-language subtree of `DICTIONARY` (`lib/i18n.ts`).
   - Server sets html lang and dir according to the URL.
3. `views/home/Home.tsx` passes `openContact` to Header, Hero and Practice to focus `#contact`.
4. Theme is independent of React tree: `ThemeSwitcher` toggles `.light` on
   `<html>` and persists `localStorage["primelex-theme"]`; default is **dark**.
5. Section anchors used by nav: `#hero`, `#practice-os`, `#why-primelex`, `#clients`, `#contact`, `#footer`.

## 5. Copy / i18n rules (important)

- ALL user-visible strings live in `lib/i18n.ts`. Never hardcode copy in components.
- `DICTIONARY` is `as const`; `en` and `ar` must stay **structurally identical**
  (same keys, same array lengths, same nested shape) or TS breaks.
- Adding copy = add the key to both `en` and `ar`, then read `t.<path>`.
- Some UI indexes arrays directly (Footer uses `t.nav[0]` and `[2]`; registry breadcrumb
  uses `t.nav[1]`), so reordering `nav` silently changes labels — check those when editing nav.
- Brand terms stay Latin in Arabic copy: SAIP, MISA, FIDIC, EPC, AR/EN.
- English tone: precise, commercial, short. Arabic tone: precise legal terminology with conversational Saudi prompts.
- RTL: write direction-agnostic classes (`ps/pe`, `start/end`, `text-start`,
  `rtl:*` variants). Never hardcode left/right for text flow.

## 6. Design system (app/globals.css)

Tokens: `--background #090b10`, `--foreground #f8fafc`, `--primary #f96b2b`
(burnt orange; light mode `#c2410c`), `--card`, `--border` (translucent white),
`--brand-glow`, `--surface-glass`, `--grid-dot`, `--radius: 1rem`.
Approved light palette (PDF p. 5) uses #f4f4f2 for the page, white cards and header,
#2e3238 text, #5f646b secondary text and #e96229 for the logo symbol.
Light mode = `.light` class overrides. `@custom-variant dark` is defined but the
project actually uses the `.light` opt-in model, not the `dark:` class.

Custom utilities (use these, don't reinvent):
`.bg-nash-hero`, `.nash-pill-nav`, `.nash-card`, `.nash-glow-border`,
`.nash-eyebrow`, `.nash-cta-mesh`, `.nash-footer-bg`, `.nash-orbit-btn` +
`.nash-orbit-btn-inner`, `.nash-surface-hover`, `.animate-marquee` (+`.marquee-wrap`),
`.animate-logo-aura`, `.animate-float-slow`, `.animate-panel`.

- Native cursor unless .custom-pointer is installed by the homepage.
- Motion respects reduced motion and continuous animations pause outside the viewport.
- Tailwind v4: no config file, no `theme.extend`; add tokens in `@theme inline`.

## 7. Known gaps / intentional states

- `ConsultationModal` is mounted on the registry route. Both forms open email drafts.
- `components/ui/AnimatedNumber.tsx` is unused.
- `components.json` points `@/lib/utils` at a file that **does not exist**
  (`lib/` only has `i18n.ts`). Create it before running `npx shadcn add ...`.
- Installed but unused: `@base-ui/react`, `class-variance-authority`, `cn`,
  `shadcn`, `tw-animate-css` (imported in CSS only).
- No tests, no CI beyond `.github/modernize` tooling, no `/api` routes.
- `primelex-app.rar`, `.next/`, `node_modules/` are noise — never read them.

## 8. Recipes

- **New section**: create `views/home/X.tsx` (`"use client"` only if it uses state/
  browser APIs), add copy under a new `en`/`ar` key, mount in `views/home/Home.tsx`,
  add nav/footer anchor, wrap content in `<Reveal>`.
- **New practice pillar**: add key to `practice.pillars` in both languages, add
  icon in `Practice.tsx` `ICONS` map, extend `PillarKey`.
- **New UI primitive**: put it in `components/ui/`, keep it client-safe and
  token-driven; prefer existing `.nash-*` utilities over raw colors.
- **Theme change**: edit tokens in `:root` and `.light`; never hardcode hex in JSX.

## 9. Conventions

- Components: default exports, named files in PascalCase, props interfaces inline above.
- Styling: Tailwind utilities + design tokens; `nash-*` classes for complex surfaces.
- Imports ordered: react/next → third-party → `@/` local; `"use client"` first line
  when hooks/browser APIs are used.
- Keep `views/home/Home.tsx` as a thin composition layer; no business logic there.
- Prefer small diffs consistent with surrounding code; do not refactor unrelated files.
- Verify with `npm run lint` and `npx tsc --noEmit` before finishing.

## 10. Token-saving hints for agents

- Read `lib/i18n.ts` only for the key path you need (grep), not the whole file.
- Read `app/globals.css` utilities section only when styling; tokens are listed above.
- Use the file map to open exactly one or two files per task.
- Do not scan `.next/`, `node_modules/`, `.rar`, `package-lock.json`, `.github/modernize/`.
