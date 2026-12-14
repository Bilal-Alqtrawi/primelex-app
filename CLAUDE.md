# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Start here

`INIT.md` is the detailed project map (file map, data flow, design tokens, known gaps, recipes). Read it before exploring, and update it whenever structure, routing, styling, or the i18n shape changes. This file only holds the essentials.

## Commands

- `npm run dev` — dev server (Turbopack). Note: `next dev` rewrites the Next.js blocks in `AGENTS.md`; commit those changes rather than reverting them.
- `npm run build` / `npm run start`
- `npm run lint` — ESLint (flat config, `eslint-config-next`)
- `npx tsc --noEmit` — typecheck

There is no test suite. Verify changes with lint + typecheck.

## Version caveat

Next.js **16.5.1**, React **19.3.1**, Tailwind **v4.3.3**, `motion` v15 (import from `motion/react`). These are newer than most training data. Check `node_modules/next/dist/docs/` before using Next.js APIs. `next.config.ts` enables `cacheComponents`, `partialPrefetching`, and `experimental.agentFeedback`.

## Architecture

A bilingual (EN/AR) single-page marketing site for a legal advisory firm. It is fully client-side: no API routes, no backend, and the consultation form only fakes submission.

- `app/layout.tsx` loads the fonts and wraps the app in `LanguageProvider`.
- `app/page.tsx` is a thin `"use client"` composition of the sections in `views/home/*`. It owns the single `consultOpen` state and passes `onOpenConsult` to Header, Hero, Practice, and Footer.
- **i18n:** every visible string lives in `lib/i18n.ts` (`DICTIONARY`, `as const`). Components read `t` from `useLang()` (`components/LanguageProvider.tsx`), which also sets `<html lang dir>` and saves the choice to localStorage.
  - `en` and `ar` must stay structurally identical (same keys, same array lengths), or TypeScript fails.
  - Some components index arrays by position (for example, Footer uses `t.nav[0]`, `t.nav[1]`, `t.nav[3]`), so reordering arrays silently changes labels.
  - Brand terms (SAIP, MISA, FIDIC, EPC) stay in Latin script in the Arabic copy.
- **RTL:** use logical classes (`ps`/`pe`, `start`/`end`, `text-start`, `rtl:` variants). Never hardcode left/right.
- **Theming:** dark is the default. Light mode is opt-in through a `.light` class on `<html>`, toggled by `ThemeSwitcher`; the project does not use Tailwind's `dark:` model. All tokens and the custom `.nash-*` utilities live in `app/globals.css` under `@theme inline`; there is no `tailwind.config`. Use the tokens and `nash-*` classes instead of hex values in JSX.
  - `.nash-pill-nav` and `.nash-card` are defined twice in `globals.css`; the later block wins.
- `globals.css` sets `cursor: none` for `pointer: fine`, so `CustomCursor` must stay mounted.

## Gotchas

- `components.json` (shadcn) points at `@/lib/utils`, which does not exist. Create it before running `npx shadcn add`.
- Don't read `primelex-app.rar`, `.next/`, `.github/modernize/`, or `package-lock.json`.
