# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Start here

`INIT.md` is the detailed project map (file map, data flow, design tokens, known gaps, recipes). Read it before exploring, and update it whenever structure, routing, styling, or the i18n shape changes. This file only holds the essentials.

## Commands

- `npm run dev` — dev server (Turbopack). Note: `next dev` rewrites the Next.js blocks in `AGENTS.md`; commit those changes rather than reverting them.
- `npm run build` / `npm run start`
- `npm run lint` — ESLint (flat config, `eslint-config-next`). The only expected output is 4 unused-variable warnings from `.github/modernize/`.
- `npx tsc --noEmit` — typecheck

There is no test suite. Verify changes with lint + typecheck.

## Version caveat

Next.js **16.5.1**, React **19.3.1**, Tailwind **v4.3.3**. These are newer than most training data. Check `node_modules/next/dist/docs/` before using Next.js APIs. `next.config.ts` enables `cacheComponents`, `partialPrefetching`, and `experimental.agentFeedback`.

## Architecture

A bilingual (EN/AR) marketing site for a legal advisory firm: a homepage, an about page (`/about`), articles (`/insights`), a contact page (`/contact`), plus a detail page for each of the four services (`SERVICE_PAGES` in `lib/routes.ts`; commenting a slug out redirects its URL to the homepage `#services`). There are no API routes of its own. The backend is the PrimeLex API (`lib/api.ts`, base URL `NEXT_PUBLIC_API_URL`, default `https://primelex-api.fekritak.com`): articles (`lib/insights.ts`), client logos (`lib/logos.ts`), and practice areas, services and form choices (`lib/catalog.ts`, shared through `components/CatalogProvider.tsx`) are read on the server and cached for five minutes, falling back to the copy in the files when the API is unreachable; the consultation form posts from the browser and falls back to a `mailto:` draft when the API cannot be reached (it only answers browsers on `https://primelex-app.vercel.app`, so previews use the fallback; in development the browser reaches it through the dev server's `/backend` proxy). Reviews (`lib/reviews.ts`, `views/home/Reviews.tsx`) read approved reviews and post new ones the same way. Its reference is kept in `docs/`, which is not committed. Keep the form in the browser, not a server action or route handler: the API counts 10 requests an hour per address, which every visitor would share from the server. `POST /api/revalidate` (Bearer `REVALIDATE_SECRET`, optional `?tag=insights|logos|catalog|reviews`) refreshes the cached reads at once after the team publishes.

**Routing.** One `app/[lang]` tree serves every language; its `layout.tsx` is the root layout. English is public at `/` and Arabic under `/ar`. Rewrites in `next.config.ts` map the unprefixed URLs to `/en`, and `/en/*` redirects to the unprefixed URL.
- `lib/routes.ts` is the single source for languages (`LOCALES`), service slugs (`SERVICE_SLUGS`, also the article categories), the services with a detail page (`SERVICE_PAGES`), and URL helpers. Build links in client components with `href(path)` from `useLang()`; never hardcode `/ar`.
- Pages are `[lang]/page.tsx`, `[lang]/about/page.tsx`, `[lang]/insights/page.tsx`, `[lang]/insights/[slug]/page.tsx`, and `[lang]/services/[slug]/page.tsx`. `real-estate-registry` renders standalone, without the site header and footer; the other services use the full site layout. They render `views/home/Home.tsx`, `views/about/AboutPage.tsx`, and `views/services/ServiceDetails.tsx`.
- A new top-level page needs its own rewrite, or its English URL returns 404. Unknown service slugs are sent to a 404 by a `beforeFiles` rewrite, because Cache Components would otherwise answer them with status 200.
- `lib/seo.tsx` builds metadata, canonical/hreflang URLs, and JSON-LD, and feeds `app/sitemap.ts` and `app/robots.ts`. Service pages are picked up from `SERVICE_PAGES`.

**Adding a service.** Add the slug to `SERVICE_SLUGS` and `SERVICE_PAGES`, a `lib/services/<slug>.json` with the same shape as the others, its entry in `lib/services.ts`, and its photo and icons in `views/services/presentation.ts`. **Articles.** `lib/insights.ts` reads them from the API (GET /articles); real estate articles are held back until the registry launches. With no article yet, `generateStaticParams` returns a placeholder slug that answers 404, because Cache Components refuses an empty list. The listing keeps its filters in the URL. `ensureStatic = "navigation"` on the article page gives unknown slugs a real 404 and renders new articles on first visit.

**Adding a language:** add it to `LOCALES`, `lib/i18n.ts`, every service JSON file, the articles, and `home` in `lib/seo.tsx`, then check the `lang === "ar"` conditions in the components. TypeScript reports missing copy.

**Copy.** Components read `t`, `lang`, `href`, and `home` (the language's home path) from `useLang()`. Copy lives in three places:
- `lib/i18n.ts` (`DICTIONARY`, `as const`) — UI strings. `en` and `ar` must stay structurally identical (same keys, same array lengths), or TypeScript fails.
- `lib/services/*.json` — each service page's copy and metadata, passed to `ServiceDetails` as the `data` prop. Import `lib/services.ts` values only in server files; client components import its types.
- `lib/seo.tsx` — homepage and about page metadata text.

Several arrays are read by position, so reordering them silently changes labels, icons, or links: `t.nav` (Footer and the service breadcrumb), `t.services.list` (icons in `ServiceCards.tsx`, and the first nine `t.contact.services`), `t.aboutPage` values and licences (icons in `AboutPage.tsx`), and in each service JSON file `types`, `people`, `questions`, and the flattened services, which `views/services/presentation.ts` matches to icons, FAQ answers, and highlights.

Brand terms (SAIP, MISA, FIDIC, EPC) stay in Latin script in the Arabic copy.

**RTL.** Use logical classes (`ps`/`pe`, `start`/`end`, `text-start`, `rtl:` variants). Never hardcode left/right for text flow.

**Theming.** The homepage and service pages are themed differently:
- Home and about: dark is the default. Light mode is a `.light` class on `<html>`, toggled by `ThemeSwitcher`; the project does not use Tailwind's `dark:` model. Tokens and the custom `nash-*` utilities live in `app/globals.css`; there is no `tailwind.config`. Use them instead of hex values in JSX.
- Services: pages follow the site theme (light and dark, orange), with a `ThemeSwitcher`. Only `real-estate-registry` keeps its own dark gold palette: the `.registry-theme` tokens in `app/globals.css` plus `.gold` in `views/services/service.module.css`. Keep these colors off `body` and `:root`, because cached routes can stay mounted.

**Large screens.** Past 1536px wide the root font size grows with the window (`html` in `app/globals.css`), so the site keeps its laptop proportions on big displays. Size things in rem or Tailwind's scale, not px.

**Animation.** Done with CSS and IntersectionObserver, modelled on nash.ai. `motion` is installed but not imported anywhere. `components/SiteMotion.tsx`, mounted once in the root layout, drives every page: it sets `data-visible` on `[data-reveal]`, `[data-loop]`, orbit buttons and the turning logo; it also tags headings, cards, lists and forms inside `<main>` with `data-reveal="auto"` for scroll entrances (not in the first section, not inside `[data-no-reveal]`, `[data-loop]` or a `Reveal`), counts up `[data-count]` numbers, and moves the cursor glow on `[data-spotlight]` cards. Its first scan waits until the browser is idle after load, because attributes added before the page segment hydrates cause hydration errors. Put `data-no-reveal` on content that changes while the visitor types or has its own animation. Keep background effects static: an animated full-page backdrop was removed because it made the site lag. `components/ui/WordCycle.tsx` dissolves the home hero headline into the next phrase. `ServiceDetails.tsx` keeps its own observer for its buttons. Anything that loops may animate only `transform` and `opacity`, on whole elements (never a part inside an `<svg>`), and must pause off screen; see "Performance rules for motion" in `INIT.md`. Respect `prefers-reduced-motion`. SiteMotion puts `data-lite` on `<html>` on weak devices (`components/useLiteMode.ts`), which turns off looping effects, reveals, and blur; give any new looping or scroll-driven effect a still `[data-lite]` state.

## Environment variables (optional)

- `SITE_URL` — origin for canonical URLs, sitemap, and robots. Defaults to `https://primelexlawyers.com`.
- `NEXT_PUBLIC_API_URL` — the PrimeLex API. Defaults to `https://primelex-api.fekritak.com` (the dashboard host serves the admin site, not the API). Set in `.env`, which is not committed; set it on Vercel too.
- `REVALIDATE_SECRET` — protects `POST /api/revalidate`. Without it the route answers 401.
- `NEXT_PUBLIC_WHATSAPP_NUMBER` — turns the service pages' secondary hero link into a WhatsApp link instead of email. It does not affect the homepage or the floating WhatsApp button, whose number is hardcoded.

## Gotchas

- `components.json` (shadcn) points at `@/lib/utils`, which does not exist. Create it before running `npx shadcn add`.
- Don't read `.next/`, `.github/modernize/`, or `package-lock.json`.
- `README.md` is the unmodified create-next-app template.
