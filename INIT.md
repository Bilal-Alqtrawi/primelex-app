# INIT — PrimeLex App (project context for AI agents)

Read this before exploring the repo. It exists to avoid re-reading the whole codebase.
Keep it in sync when structure, routing, styling, or the i18n shape changes.

## 1. What this is

A bilingual marketing site for **PrimeLex Advisory**, a Riyadh legal advisory firm
(intellectual property, projects, construction and FIDIC, litigation and business advice).
English and Arabic copy follows PrimeLex Website Texts v2. Registry services and articles are held until launch.
Bilingual pages read the PrimeLex API at request time with no-store (lib/api.ts). CatalogProvider refreshes the route when the tab becomes visible and every 30 seconds while visible (every 5 minutes on weak devices, always in an idle moment). There is no backend push channel.
The consultation and review forms post to the PrimeLex API, with an email draft fallback if the API is unreachable.

## 2. Stack (exact)

- **Next.js 16.5.1** App Router (`app/`), React **19.3.1**, TypeScript **strict**
- **Tailwind CSS v4.3.3** — CSS-first, **no `tailwind.config.*`**; theme lives in `app/globals.css` via `@theme inline`
- CSS and IntersectionObserver for animations.
- `lucide-react` icons
- shadcn config style `base-nova`, RSC on, alias `@/*` → repo root (`tsconfig.json`)
- Path aliases: `@/components`, `@/lib`, `@/views`, `@/components/ui`
- Next config: Turbopack CSS rule for `@tailwindcss/turbopack`, `experimental.agentFeedback: true`
- `next dev` rewrites the Next.js blocks in `AGENTS.md`; do not fight that, commit it

Commands: `npm run dev` · `npm run build` · `npm run start` · `npm run lint`
Typecheck: `npx tsc --noEmit`

VS Code and Cursor use the project's pinned Prettier on save via `.vscode/settings.json`.
Run `npm run format` to format the project or `npm run format:check` to verify it.
Style rules live in `.prettierrc.json` and exclusions in `.prettierignore`.

## 3. File map

```
app/
  [lang]/           Single route tree for all languages. layout.tsx is the root layout (fonts, LanguageProvider, floating call and WhatsApp buttons). Pages: home, about, contact, services, insights, insights/[slug], services/[slug]. English is served at / through rewrites in next.config.ts, Arabic at /ar.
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
  ConsultCta.tsx        Closing call-to-action card above the footer (nash-cta-mesh), links to the /contact page. Used on home and about
  useLiteMode.ts        True on weak devices (4 cores or fewer, 4 GB or less, data saver, no graphics card, or under about 40 fps / many late frames, measured after load and again while scrolling; remembered for the visit in sessionStorage). SiteMotion puts it on <html> as data-lite, which stops looping effects, reveals and blur (end of globals.css) and the scroll-driven steps (Process.module.css)
  SiteMotion.tsx        Site-wide motion, mounted in the root layout: data-lite on <html>; data-visible for Reveal, [data-loop], orbit buttons and the turning logo; auto scroll entrances (data-reveal="auto") for headings, cards, lists and forms in <main>, except the first section, [data-no-reveal], [data-loop] and anything inside or around a Reveal; count-up for [data-count]; cursor glow for [data-spotlight] (needs position: relative). First scan waits for idle after load (hydration), then a MutationObserver picks up new content
  CallBtn.tsx           Floating call button: `call-pulse` in globals.css sends two rings out of it and shakes the handset every 3.5 s (paused on hover, off under reduced motion)
  Logo.tsx              Inline SVG 8-spoke mark, currentColor, size via className
  layout/Header.tsx     Sticky glass pill nav (`active` marks the current page), mobile menu, AR/EN toggle, CTA. Renders AnnouncementBar above itself
  layout/AnnouncementBar.tsx  Dismissible dark band above the header (copy in t.banner): moving Riyadh skyline, car lights, a row of practice icons beside the logo from lg up (SIGNS: money, ™, ®, patent, scales, house; labels in t.banner.signs), trademark link to the IP page. One line from lg up (the place text shows from 2xl). In page flow, so the sticky header starts below it; folds away on close (saved in localStorage under KEY; bump its version for a new announcement). Animations pause off screen, under [data-lite] and reduced motion
  layout/Footer.tsx     Footer columns with the shared info mailbox
  ui/Reveal.tsx         CSS entrance marker for home sections
  ui/Breadcrumb.tsx     Breadcrumb with the current page highlighted, used by AboutPage and ServiceDetails
  ui/SectionHeading.tsx Shared centered eyebrow, title and subtitle for home sections, matching the hero
  icons/LegalMarks.ts  Trademark (™), Registered (®) and Patent (certificate with rosette) icons made with createLucideIcon, the marks the firm asked for. The firm does not want scales or a gavel anywhere: use these, Stamp or Landmark instead. Used in ServiceCards ICONS and the IP entry of views/services/presentation.ts
  ui/WordCycle.tsx     The orange line of the home hero headline. With one phrase (the fixed v2 copy) its letters form on load and a dissolve wave runs across them every 7 s, pausing off screen; with several it swaps them (unused).
  ui/AnimatedNumber.tsx Count-up on intersection — currently UNUSED
views/home/
  Hero.tsx          Two columns on desktop: badge, headline, CTAs and a live "under two hours · 24/7" line on the start side, the compact ConsultForm on the end side (stacked on phones/tablets, text first); 4 metric cards with icons (METRIC_ICONS match t.hero.metrics); HeroSkyline at the foot. Meeting notes in v2: practice signs (™, patent, gavel, money, stars; labels in t.hero.signs) drift in and out from md up, the stars drawn as small twinkling PrimeLex marks; the "under two hours" line has ResponseDial, a clock whose first two hours are shaded and swept by the hand; no border below the hero, the skyline fades into the next section, placed in SIGNS clear of the text (Hero.module.css); the PrimeLex mark behind the text turns without ever pausing (styles.mark, stopped only by reduced motion)
  HeroSkyline.tsx   Riyadh skyline (Kingdom Centre with sky bridge, Al Faisaliah with glass globe, faceted PIF Tower and layered rooftops on a 1200 × 260 canvas). A beam from the PrimeLex mark sweeps across and lights each tower: a window (.window) crosses while a lit copy inside it (.lit) moves the other way, transforms only, no repaints. Mirrored in RTL, paused off screen ([data-loop]), parked on the Kingdom Centre under [data-lite] and reduced motion
  TrustedBy.tsx     #clients. Two continuous opposite-direction CSS tracks, even on hover and in lite mode, slower under reduced motion. Dashboard logos from GET /api/v1/logos flow via lib/logos.ts and Home in API order. Each track repeats the list to fill the viewport. Empty or unreachable API hides both tracks and keeps the introduction.
  Services.tsx      #services: ServiceCards (the four services after IP), then FeaturedIP, then the /services link
  FeaturedIP.tsx    Intellectual property in the featured style the registry panel used to have (orange outline and glow, solid icon tile, badge + count, two links to the IP page #finder and #contact, four tiles from the first four t.contact.services). Copy in t.services.featured. Also leads the /services page
  Reviews.tsx       Approved API reviews and a React Hook Form dialog with a 1–5 star rating and a 10–2000 character review.
  ServiceCards.tsx  t.services.list after the first entry (IP has FeaturedIP), 2 × 2: three service links and a dashed coming-soon registry card. Shared with ServicesPage
  Practice.tsx      NOT MOUNTED (commented out in Home.tsx). Tabbed "Legal OS" panel with 4 pillars + delivery items
  About.tsx         #about, short intro beside the three licences (t.aboutPage.licences, LICENCE_ICONS by position), links to /about
  ClientMap.tsx     After About. A solid 3D globe (Globe.tsx) with the PrimeLex mark above it and arrows from the mark to ten client locations at their real coordinates (Riyadh, Jeddah, Yemen, UAE, Egypt, China, Morocco, Sudan, UK, India) under the tagline chip (t.map.tagline). It turns to the next location every 4.2 s while on screen until the visitor picks one or drags the globe; the side card ("Our client in") links to the location's service page. Copy in t.map (location notes are sample copy pending the firm's review); SPOTS matches t.map.spots by position (longitude, latitude, country letter, label side, arrow bend, service slug). Styles in ClientMap.module.css
  Globe.tsx         Canvas globe without a library: land dots from globeDots.ts, raised above the shaded ball, client countries in the brand color, arrows as SVG and markers as HTML over it. Draws only while turning, dragged or resized; under [data-lite] and reduced motion it jumps to the location
  globeDots.ts      GENERATED by scripts/globe-dots.mjs, which holds the hand-simplified coastlines and country outlines. To add a country: outline and letter there, rerun it, then SPOTS and t.map.spots
  WhyPrimeLex.tsx   Four values shared with AboutPage, numbered, each closing on its proof line (t.why.reasons[].proof). Icons match t.why.reasons by position (the wide logo card moved to the registry page as RegistryFeature)
  Process.tsx       #how-we-work, charcoal band that opens to full width with scroll, 4 numbered steps on a line that fills with scroll (CSS view timeline in Process.module.css, independent of the Home observer; no overflow-hidden on the section)
  Clients.tsx       NOT MOUNTED, also uses #clients. Stats banner + 3 quotes
  ConsultForm.tsx   React Hook Form in the hero, on /contact and on service pages. Contact consumes sessionStorage once. ServiceDetails uses ConsultationHandle.select to fill topic and description through setValue. Phone input normalizes Arabic and Persian digits for the API.
  FormFields.tsx    Shared rules, shadcn/ui field labels, native topic select, error mapping, bot trap and email draft helper. Form controls use API field names. Messages come from t.validation. Search inputs remain independent.
  Contact.tsx       Contact details beside ConsultForm, mounted by views/contact/ContactPage.tsx (/contact) and at the bottom of ServiceDetails (service preselected, #contact anchor), call and WhatsApp links (Contact.module.css)
views/about/
  AboutPage.tsx     /about: intro (photo in an arched gateway with steps, the turning logo radiating behind it, AboutPage.module.css), approach, vision and mission, values, founder, licences, ConsultCta. Copy in t.aboutPage; VALUE_ICONS and LICENCE_ICONS match it by position. PHOTO uses /registry-facade.webp with a bilingual description of the illuminated PrimeLex sign. Scroll entrances come from SiteMotion; the photo and arch animation at the end of AboutPage.module.css is still commented out
views/insights/
  InsightsShell.tsx   Header, footer and backdrop shared by the pages below
  InsightsPage.tsx    /insights: title, Filters, then Results (featured article, grid, pagination), streamed because it reads the URL filters
  Filters.tsx         Search box and category chips. State lives in the URL: ?category=&q=&page= (listUrl.ts)
  ListNavigation.tsx  go(url) for chips, search and pagination: keeps the old list dimmed until the new one is ready, and scrolls to the list before a page change
  ArticlePage.tsx     /insights/[slug]: cover, body, sticky contents and consultation card, related articles; fixed consultation button below lg
  ArticleCard.tsx     Card, featured card, Meta, and Cover (photo, or a drawn cover with the category icon when image is null)
  ArticleNotFound.tsx Shown with a 404 for unknown slugs
views/services/
  ServicesPage.tsx    /services overview, main cards and six additional services linked to the contact form.
  ServiceDetails.tsx  CataloguePage for IP and market entry, OverviewPage for projects, construction and litigation (numbered service cards with icons from itemIcons, hover lift; people cards with peopleIcons). Both use useVisible() for the orbit ring on the hero button and the light tracing the closing card: those CSS animations stay paused without data-visible. All end in the contact form. Standalone gold registry catalogue retained offline.
  HeroViewSwitcher.tsx Two-button switch beside the breadcrumb that changes the service hero: photo beside the text (default) or centered text without a photo, over a still PrimeLex mark, with the page's items or types as chips. One choice for all service pages, kept in localStorage ("primelex-service-hero"); labels in t.service.heroView, styles under .centered in service.module.css
  service.module.css  Its palette and layout. Scope all colors to the local .page wrapper, never body, since cached routes can stay mounted.
  ExaminationFile.tsx A trademark application's stages at SAIP with the refusal → appeal branch, marking where the founder worked (copy in t.services.featured: file, stages, refusal, appeal, inside). Beside the reasons in "Why PrimeLex for IP" (reasonIcons in presentation.ts); a light runs down the stages (ExaminationFile.module.css)
  RegistryFeature.tsx Wide trust card with the large turning logo mark, shown only on real-estate-registry after "How we work" (copy in t.registryFeature)
  presentation.ts     Photo, icons, FAQ answer positions and highlights per service, matched by position to the JSON
lib/routes.ts       Languages, service slugs, SERVICE_PAGES (services that have a detail page) and URL helpers (single source). SERVICE_SLUGS also holds the article categories, SERVICE_PAGES drives active pages and Insights filters
lib/services.ts     Server-side map of slug to bilingual catalogue, plus its types
lib/services/*.json Bilingual copy and metadata per service. real-estate-registry comes from the supplied Word file (31 services); IP has nine services with dedicated FAQ answers, market entry has nine local profiles for ten published services, and three overview pages use items
lib/api.ts          The PrimeLex API: fetch helper, ApiError, response types (from docs/types.md). In development the browser goes through the /backend proxy (beforeFiles rewrite in next.config.ts), because the API refuses browsers on localhost; production calls it directly
lib/insights.ts     Articles from the API: list (search, category, page, featured), one article (ordered blocks), related, index for the sitemap. React cache deduplicates article detail within a render; real estate articles held back
lib/logos.ts        Client logos for the TrustedBy strip from the API
lib/reviews.ts      Approved reviews from GET /reviews?limit=6 on each homepage request
lib/catalog.ts      Practice areas, area detail, service body and enquiry topics from the API. CatalogProvider supplies active areas and topics to cards, navigation, filters and forms. Null lists mean an outage and allow editorial fallback. Empty lists remain empty. A missing area (404) hides its page. lib/services.ts merges published groups by slug, including market entry, with local hero, FAQ and fallback descriptions.
lib/consultation.ts Shared browser submission for consultation requests and reviews. One POST per attempt, field errors on 422, Retry-After on 429 when exposed, email draft on failure. TOPICS and SERVICE_TOPICS map editorial choices to stable topic IDs.
app/api/revalidate  POST with Bearer REVALIDATE_SECRET (optional ?tag=insights|logos|catalog|reviews) retained for compatibility. API reads no longer rely on this endpoint.
lib/i18n.ts         Typed EN/AR dictionary (single source of all copy)
public/             Default create-next-app SVGs, unused
.github/modernize/  Tooling runtime, ignore
```

## 4. Data flow / state

1. `app/[lang]/layout.tsx` wraps everything in `LanguageProvider` (client component).
2. `LanguageProvider` exposes `{ lang, home, href, t, toggleLang }` via `useLang()`.
   - `t` is the full active-language subtree of `DICTIONARY` (`lib/i18n.ts`).
   - Server sets html lang and dir according to the URL.
3. `views/home/Home.tsx` passes `openContact` to Header and Hero, which opens `/contact`.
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
- Brand terms stay Latin in Arabic copy: SAIP, MISA, EPC, AR/EN.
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
Performance rules for motion: anything that loops may animate only `transform` and `opacity`, on whole elements (never a part inside an `<svg>`, never `background-position`, `filter`, `box-shadow`, `stroke-dashoffset` or `offset-path`), and must pause off screen with `data-loop` + `:not([data-visible])`. One looping part inside an svg kept the main thread about half busy on the whole page, even at the footer. A light over text is a window with a counter-moving copy inside (AnnouncementBar .glint, HeroSkyline .window).

Extra motion in globals.css ("Extra motion" block): a light streak across `bg-primary` buttons on hover (not orbit buttons or the call button; fixed/absolute ones keep their position), and in the header a `.nav-progress` line that fills with scroll plus a glow on the pill once you leave the top (CSS scroll timelines, ignored by browsers without them). Service hero photos drift on scroll (parallax). No animated page backdrops: one was removed for causing lag. All still under reduced motion and [data-lite]. Reveal entrances: `revealUp` (default) and `revealScale` (`variant="scale"`).

- Paragraphs inherit alignment so English and Arabic keep natural word spacing. Preserve explicitly centered sections and avoid full justification.

- Large screens and display boards: past 1536px wide the root font size grows with the window (`html` in the base layer of globals.css; the height limits it on ultrawide screens), so everything in rem keeps its laptop proportions. Size new things in rem, not px. Globe.tsx scales its canvas measures by `unit`; the announcement bar's skyline tile is at least a third of the window, so its loop always fills the width.
- Logo cursor via `--cursor-logo` (globals.css). The SVG fill is baked per theme (dark, .light, .registry-theme); update the data URIs if the logo or primary colors change.
- Motion respects reduced motion and continuous animations pause outside the viewport.
- Tailwind v4: no config file, no `theme.extend`; add tokens in `@theme inline`.

## 7. Known gaps / intentional states

- The market entry card opens its detail page. Requests from other additional service cards and articles go to `/contact`; `lib/consultation.ts` carries the chosen service over in sessionStorage. Service pages fill their own form directly. An email draft is offered only on API failure.
- `components/ui/AnimatedNumber.tsx` is unused.
- The shadcn/ui field components use cx from class-variance-authority for simple class joins.
- Installed but unused: `@base-ui/react`, `class-variance-authority`, `cn`,
  `shadcn`, `tw-animate-css` (imported in CSS only).
- Article cards and metadata use dashboard authors, categories and update dates. Insights distinguishes API outages from empty results.
- No tests, no CI beyond `.github/modernize` tooling, protected POST /api/revalidate and GET /api/service?lang=ar&slug=… for published service bodies. See artifacts/PrimeLex-Backend-AR.html for the Arabic integration guide.
- `primelex-app.rar`, `.next/`, `node_modules/` are noise — never read them.

## 8. Recipes

- **New section**: create `views/home/X.tsx` (`"use client"` only if it uses state/
  browser APIs), add copy under a new `en`/`ar` key, mount in `views/home/Home.tsx`,
  add nav/footer anchor, use `<SectionHeading>` for the heading, wrap content in `<Reveal>`.
- **New practice pillar**: add key to `practice.pillars` in both languages, add
  icon in `Practice.tsx` `ICONS` map, extend `PillarKey`.
- **New service page**: add the slug to `SERVICE_SLUGS` and `SERVICE_PAGES` in `lib/routes.ts`, `lib/services/<slug>.json`, its entry in
  `lib/services.ts`, and its photo and icons in `views/services/presentation.ts`.
- **New article**: publish in the dashboard. Listing, search, related articles, sitemap and metadata read the API on demand.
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
