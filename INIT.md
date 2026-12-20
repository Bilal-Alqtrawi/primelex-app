# INIT — PrimeLex App (project context for AI agents)

Read this before exploring the repo. It exists to avoid re-reading the whole codebase.
Keep it in sync when structure, routing, styling, or the i18n shape changes.

## 1. What this is

A bilingual marketing site for **PrimeLex Advisory**, a Riyadh legal advisory firm
(IP law, construction law, real estate registration, foreign market entry).
It uses pre-rendered bilingual pages with interactive client sections: no backend, no API routes, no database, no auth.
The contact form (page `/contact`, and the bottom of every service page) prepares a mailto draft for info@primelexlawyers.com. Service inquiries open email drafts and the optional NEXT_PUBLIC_WHATSAPP_NUMBER enables WhatsApp.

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
  [lang]/           Single route tree for all languages. layout.tsx is the root layout (fonts, LanguageProvider, floating call and WhatsApp buttons). Pages: home, about, insights, insights/[slug], services/[slug]. English is served at / through rewrites in next.config.ts, Arabic at /ar.
  robots.ts, sitemap.ts    Public index routes. lib/seo.tsx supplies canonical, alternate links, social cards and structured data. SITE_URL defaults to https://primelexlawyers.com.
  ../views/home/Home.tsx    Client composition and visibility observer, sends consultation buttons to the /contact page
  favicon.ico       Transparent PrimeLex mark from components/Logo.tsx (16–256 px)
  globals.css       Tailwind v4 theme + ALL design-system tokens & utilities
instrumentation-client.ts  Starts the loading bar and the scroll to top on every client navigation
components/
  NavigationProgress.tsx  Loading bar, plus the turning logo after 350 ms, mounted in the root layout. Call startProgress() (progress.ts) before a full page load
  ScrollToTop.tsx    Opens every new page at its top, and scrolls smoothly when a header or footer link points to the page already open (Next.js does not). scroll.ts carries the flag set in instrumentation-client.ts
  HomeReturn.tsx     Brief logo transition on service-to-home navigation (respects reduced motion)
  LanguageProvider.tsx  EN/AR context and URL language switching
  ThemeSwitcher.tsx     Fixed bottom-right light/dark/system toggle (adds `.light`)
  (cursor: the PrimeLex logo is the pointer on every page, service pages included, pure CSS `--cursor-logo` in globals.css; one SVG copy per theme. Don't override `cursor` in page styles)
  ConsultCta.tsx        Closing call-to-action card above the footer (nash-cta-mesh), links to the /contact page. Used on the about page
  useLiteMode.ts        True on weak devices (4 cores or fewer, 4 GB or less, data saver, or under about 40 fps measured once after load). SiteMotion puts it on <html> as data-lite, which stops looping effects, reveals and blur (end of globals.css), the moving client rows (TrustedBy.module.css) and the scroll-driven steps (Process.module.css)
  SiteMotion.tsx        Site-wide motion, mounted in the root layout: data-lite on <html>; data-visible for Reveal, [data-loop], orbit buttons and the turning logo; auto scroll entrances (data-reveal="auto") for headings, cards, lists and forms in <main>, except the first section, [data-no-reveal], [data-loop] and anything inside or around a Reveal; count-up for [data-count]; cursor glow for [data-spotlight] (needs position: relative). First scan waits for idle after load (hydration), then a MutationObserver picks up new content
  CallBtn.tsx           Floating call button: `call-pulse` in globals.css sends two rings out of it and shakes the handset every 3.5 s (paused on hover, off under reduced motion)
  Logo.tsx              Inline SVG 8-spoke mark, currentColor, size via className
  layout/Header.tsx     Sticky glass pill nav (`active` marks the current page), mobile menu, AR/EN toggle, CTA. Renders AnnouncementBar above itself
  layout/AnnouncementBar.tsx  Dismissible dark band above the header (copy in t.banner): moving Riyadh skyline, car lights, a row of practice icons beside the logo from lg up (SIGNS: money, ™, ®, patent, scales, house; labels in t.banner.signs), shimmering "Explore our services" link to the homepage #services. One line from lg up (the place text shows from 2xl). In page flow, so the sticky header starts below it; folds away on close (saved in localStorage under KEY; bump its version for a new announcement). Animations pause off screen, under [data-lite] and reduced motion
  layout/Footer.tsx     Footer columns with separate home and service addresses
  ui/Reveal.tsx         CSS entrance marker for home sections
  ui/Breadcrumb.tsx     Breadcrumb with the current page highlighted, used by AboutPage and ServiceDetails
  ui/SectionHeading.tsx Shared centered eyebrow, title and subtitle for home sections, matching the hero
  icons/LegalMarks.ts  Trademark (™) and Registered (®) icons made with createLucideIcon, because Lucide has neither. Used in ServiceCards ICONS and the IP entry of views/services/presentation.ts
  ui/WordCycle.tsx     Home hero headline: t.hero.titleAccent, then each t.hero.titleCycle phrase, dissolving letter by letter (word by word in Arabic) every 3.4 s; phrases share one grid cell so nothing moves. Still under reduced motion and [data-lite]
  ui/AnimatedNumber.tsx Count-up on intersection — currently UNUSED
views/home/
  Hero.tsx          Two columns on desktop: badge, headline, CTAs on the start side, the compact ConsultForm on the end side (stacked on phones/tablets, text first); 4 metric cards below
  TrustedBy.tsx     #clients, a logo wall: two rows sliding in opposite directions (run while [data-loop] is visible) over a faint dot grid. Made for client logos: add each file to public/clients and to LOGOS (name, src, width, height); they show in one muted theme color, repeated if there are fewer than 6. Until then the marks are the six client groups from the live site as text, each in its own type style (MARKS matches t.trusted.groups by position). Hover lights a mark and runs an orange beam around it. Lite/reduced motion: one still, wrapped row. Circuit (in the file) frames the rows from md up, as on nash.ai: dotted traces with a light running along each to a pulsing node, drawn at a fixed 2000 × 200 and centred so nothing stretches; animation timing comes through --run/--delay (CSS modules rename `animation: inherit`)
  Services.tsx      #services, ServiceCards, then the full-width Real Estate Registry card (site colors, highlighted, no photo)
  Reviews.tsx       #reviews, right after Services: 3 published quotes (each tagged with a service by its position in t.contact.services) + a "Write a review" bar that opens a <dialog> form (service, stars, name, role, review → mailto draft to the firm, like Contact). Copy in t.reviews; approved reviews are added by hand to t.reviews.list (current ones are samples)
  ServiceCards.tsx  3x3 grid of the nine live-site services (2 columns on tablet, 1 on mobile). Each card links straight to its detail page (PAGES in the file: cards 1-8 to intellectual-property); legal translation has no page, so its card opens /contact with the service chosen. No dialog. `details`/`steps` in t.services.list are no longer shown. ICONS and the first nine t.contact.services match t.services.list by position
  Practice.tsx      NOT MOUNTED (commented out in Home.tsx). Tabbed "Legal OS" panel with 4 pillars + delivery items
  About.tsx         #about, short intro and two figures, links to /about
  ClientMap.tsx     #clients-map, after About: the PrimeLex mark at the top with lines hanging down to pins on six client locations (cities and countries: Riyadh, Jeddah, Yemen, UAE, Egypt, China) over faint globe arcs, a light travelling down each line, radar rings, pinging pins; the tagline chip (t.map.tagline) sits above the mark. Locations cycle every 3.6 s while on screen until the visitor hovers or picks one; the side card ("Our client in") links to the location's service page. Copy in t.map (location notes are sample copy pending the firm's review); SPOTS matches t.map.spots by position (pin tip coordinates, service slug). Styles in ClientMap.module.css; still under [data-lite] and reduced motion
  WhyPrimeLex.tsx   Three cards in one row. Icons match t.why.reasons by position (the wide logo card moved to the registry page as RegistryFeature)
  Process.tsx       #how-we-work, charcoal band that opens to full width with scroll, 4 numbered steps on a line that fills with scroll (CSS view timeline in Process.module.css, independent of the Home observer; no overflow-hidden on the section)
  Clients.tsx       NOT MOUNTED, also uses #clients. Stats banner + 3 quotes
  ConsultForm.tsx   The consultation form itself (opens a mailto: draft). useTypingExamples types t.contact.examples into the empty message box as its placeholder, one after another; it stops for good on focus or once there is text, pauses off screen, and is off under reduced motion and [data-lite]. Props: id (element id prefix), slug, prefill (reads lib/consultation, contact page only), compact (hero: no company field or Calendly link). Owns `email` and `OPTIONS`; Contact.tsx re-exports them
  Contact.tsx       Contact details beside ConsultForm, mounted by views/contact/ContactPage.tsx (/contact) and at the bottom of ServiceDetails (service preselected, #contact anchor), call and WhatsApp links (Contact.module.css)
views/about/
  AboutPage.tsx     /about: intro (photo in an arched gateway with steps, the turning logo radiating behind it, AboutPage.module.css), story and figures, vision and mission, values, licences, ConsultCta. Copy in t.aboutPage; VALUE_ICONS and LICENCE_ICONS match it by position. PHOTO is a rendering until the firm supplies an office photo. Scroll entrances come from SiteMotion; the photo and arch animation at the end of AboutPage.module.css is still commented out
views/insights/
  InsightsShell.tsx   Header, footer and backdrop shared by the pages below
  InsightsPage.tsx    /insights: title, Filters, then Results (featured article, grid, pagination), streamed because it reads the URL filters
  Filters.tsx         Search box and category chips. State lives in the URL: ?category=&q=&page= (listUrl.ts)
  ListNavigation.tsx  go(url) for chips, search and pagination: keeps the old list dimmed until the new one is ready, and scrolls to the list before a page change
  ArticlePage.tsx     /insights/[slug]: cover, body, sticky contents and consultation card, related articles; fixed consultation button below lg
  ArticleCard.tsx     Card, featured card, Meta, and Cover (photo, or a drawn cover with the category icon when image is null)
  ArticleNotFound.tsx Shown with a 404 for unknown slugs
views/services/
  ServiceDetails.tsx  Detail page shared by every service in SERVICE_PAGES (all four services are live again). Ends with the contact form; every consult button fills it and scrolls to it. Breadcrumb sits in the top row. Follows the site theme with a ThemeSwitcher and the site header and footer; only real-estate-registry is standalone (no header or footer, its own language button) and dark gold (.gold here plus .registry-theme in globals.css). Logo cursor, full-viewport photo hero, searchable services, sticky FAQ, consultation panel with a moving gold edge.
  service.module.css  Its palette and layout. Scope all colors to the local .page wrapper, never body, since cached routes can stay mounted.
  RegistryFeature.tsx Wide trust card with the large turning logo mark, shown only on real-estate-registry after "How we work" (copy in t.registryFeature)
  presentation.ts     Photo, icons, FAQ answer positions and highlights per service, matched by position to the JSON
lib/routes.ts       Languages, service slugs, SERVICE_PAGES (services that have a detail page) and URL helpers (single source). SERVICE_SLUGS also holds the article categories, so keep all four there
lib/services.ts     Server-side map of slug to bilingual catalogue, plus its types
lib/services/*.json Bilingual copy and metadata per service. real-estate-registry comes from the supplied Word file (31 services); the other three have 9 each
lib/insights.ts     Articles: types, search, pagination, related. loadArticles() is the only place that knows the source; swap it for the backend fetch
lib/insights/articles.json  Sample bilingual articles, pending the firm's review. Category ids are the service slugs
lib/i18n.ts         Typed EN/AR dictionary (single source of all copy) — ~350 lines
public/             Default create-next-app SVGs, unused
.github/modernize/  Tooling runtime, ignore
```

## 4. Data flow / state

1. `app/[lang]/layout.tsx` wraps everything in `LanguageProvider` (client component).
2. `LanguageProvider` exposes `{ lang, home, href, t, toggleLang }` via `useLang()`.
   - `t` is the full active-language subtree of `DICTIONARY` (`lib/i18n.ts`).
   - Server sets html lang and dir according to the URL.
3. `views/home/Home.tsx` passes `openContact` to Header, Hero and Services, which opens `/contact`.
4. Theme is independent of React tree: `ThemeSwitcher` toggles `.light` on
   `<html>` and persists `localStorage["primelex-theme"]`; default is **dark**.
5. Section anchors used by nav: `#services`, `#why-primelex`. Contact is the `/contact` page. `#clients` (TrustedBy), `#hero` and `#footer` exist but are not in the menu.

## 5. Copy / i18n rules (important)

- User-visible strings live in `lib/i18n.ts`, and service page copy in `lib/services/*.json`. Never hardcode copy in components.
- `DICTIONARY` is `as const`; `en` and `ar` must stay **structurally identical**
  (same keys, same array lengths, same nested shape) or TS breaks.
- `t.nav` hrefs starting with `#` are homepage sections; others are page paths (Header resolves both).
- Adding copy = add the key to both `en` and `ar`, then read `t.<path>`.
- Some UI indexes arrays directly (Footer uses `t.nav[0]` and `[2]`; service breadcrumb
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
`.nash-orbit-btn-inner`, `.nash-surface-hover`,
`.animate-logo-aura`, `.animate-float-slow`, `.animate-panel`, `.call-pulse`.
Motion attributes (SiteMotion.tsx): `data-reveal`, `data-no-reveal`, `data-loop`, `data-count`, `data-spotlight`.
Extra motion in globals.css ("Extra motion" block): a light streak across `bg-primary` buttons on hover (not orbit buttons or the call button; fixed/absolute ones keep their position), and in the header a `.nav-progress` line that fills with scroll plus a glow on the pill once you leave the top (CSS scroll timelines, ignored by browsers without them). Service hero photos drift on scroll (parallax). No animated page backdrops: one was removed for causing lag. All still under reduced motion and [data-lite]. Reveal entrances: `revealUp` (default) and `revealScale` (`variant="scale"`).

- Logo cursor via `--cursor-logo` (globals.css). The SVG fill is baked per theme (dark, .light, .registry-theme); update the data URIs if the logo or primary colors change.
- Motion respects reduced motion and continuous animations pause outside the viewport.
- Tailwind v4: no config file, no `theme.extend`; add tokens in `@theme inline`.

## 7. Known gaps / intentional states

- Requests from the homepage cards and articles go to `/contact`; `lib/consultation.ts` carries the chosen service over in sessionStorage. Service pages fill their own form directly. The form opens an email draft.
- `components/ui/AnimatedNumber.tsx` is unused.
- `components.json` points `@/lib/utils` at a file that **does not exist**
  Create it before running `npx shadcn add ...`.
- Installed but unused: `@base-ui/react`, `class-variance-authority`, `cn`,
  `shadcn`, `tw-animate-css` (imported in CSS only).
- Articles are samples with sample dates until the backend exists. Remote article images will need `images.remotePatterns` in next.config.ts.
- No tests, no CI beyond `.github/modernize` tooling, no `/api` routes.
- `primelex-app.rar`, `.next/`, `node_modules/` are noise — never read them.

## 8. Recipes

- **New section**: create `views/home/X.tsx` (`"use client"` only if it uses state/
  browser APIs), add copy under a new `en`/`ar` key, mount in `views/home/Home.tsx`,
  add nav/footer anchor, use `<SectionHeading>` for the heading, wrap content in `<Reveal>`.
- **New practice pillar**: add key to `practice.pillars` in both languages, add
  icon in `Practice.tsx` `ICONS` map, extend `PillarKey`.
- **New service page**: add the slug to `SERVICE_SLUGS` and `SERVICE_PAGES` in `lib/routes.ts`, `lib/services/<slug>.json`, its entry in
  `lib/services.ts`, and its photo and icons in `views/services/presentation.ts`.
- **New article**: add an object to `lib/insights/articles.json`; listing, search, related, sitemap and metadata follow.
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
