# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A personal website / blog for Tam Nguyen, built with **Astro** (static output). Editorial,
typography-forward design with a light/dark theme. Deploys to **Cloudflare** as static assets
(`wrangler.jsonc` points at `./dist`) — no SSR adapter.

## Commands

| Command              | Action                                                        |
| :------------------- | :------------------------------------------------------------ |
| `pnpm dev`           | Dev server at `localhost:4321`                                |
| `pnpm build`         | Static build → `dist/` (also emits `/rss.xml`, `sitemap-*`)   |
| `pnpm preview`       | Serve the production build locally                            |
| `pnpm astro check`   | Type-check `.astro`/content/TS (run this as the lint/CI gate) |

- Prefer background mode for the dev server: `astro dev --background`, then manage it with
  `astro dev stop | status | logs`.
- **`astro check` requires TypeScript 6.x**, which is pinned in devDependencies. Do not bump
  `typescript` to 7.x — TS 7's native compiler drops the programmatic API `astro check` needs,
  and the check will fail to run. (The runtime build via `pnpm build` is unaffected.)

## Architecture

Pages: `/` (`pages/index.astro`), `/projects`, `/writing`, `/writing/<slug>`, and `/rss.xml`.

Content comes from two distinct sources — know which one you're editing:

1. **Typed data files in `src/data/`** — structured, hand-maintained lists rendered directly
   by pages. Pages import these and `.map()` over them; there is no CMS or fetch.
   - `site.ts` — name/title, taglines, nav, hero social icons, footer links, education.
     Exports the `site` object plus `LinkItem`/`NavItem`/`Education` types. Note `site.name`
     is the casual home-page hero headline ("hi, Tam here"); `site.title` ("Tam Nguyen") is the
     header wordmark, footer name, and `<title>`.
   - `experience.ts` — home-page experience timeline (`ExperienceItem[]`). Only items with
     `featured: true` are shown. Entries are text-only (no logos).
   - `skills.ts` — skill groups rendered as pills beside the experience timeline.

2. **MDX content collections**, defined in `src/content.config.ts` via the `glob()` loader + Zod
   schemas. Import `z` from `astro:schema` (not `astro:content`). An entry's `id` is its filename
   slug.
   - **`writing`** (`src/content/writing/`) — the blog. Schema: `title`, `description`,
     `pubDate`, `draft`, `tags`. Posts are read with
     `getCollection('writing', ({ data }) => !data.draft)` and sorted by `pubDate` desc in three
     places that must stay consistent: `pages/writing/index.astro`, `pages/writing/[...slug].astro`
     (which also calls `render()`), and `pages/rss.xml.ts`. Post URLs are `/writing/<id>`.
   - **`projects`** (`src/content/projects/`) — schema: `title`, `brief`, `order` (sort key,
     ascending), `tags`, optional `image` + `imageAlt` (alt is required when an image is set;
     covers live in `src/assets/projects/<name>/`), and `links` (first link is the primary one).
     The MDX body is the long-form write-up. The home page shows the first four by `order`;
     `/projects` shows all of them as cards. On both pages a card opens a `<dialog>` with the
     rendered body, provided by `components/ProjectDialogs.astro` (markup, open/close/history
     script, styles); any element with `data-project-trigger="<id>"` opens it. Dialogs are
     deep-linkable via `#<id>` on either page (the hash opens the dialog; closing clears it).

**Layouts** (`src/layouts/`): `BaseLayout.astro` owns `<head>` (meta/OG, font imports, canonical,
RSS link) and renders `Header`/`Footer` around a `<main class="container">` slot. `PostLayout.astro`
wraps a single essay and provides the `.prose` container. Every page/post routes through one of these.

**Theming** is CSS-variable driven, not class-toggled. `src/styles/global.css` defines all design
tokens under `:root` (light) and `:root[data-theme='dark']` (dark) — colors, the fluid type scale,
and the spacing scale. Components reference `var(--...)` only; they never hardcode colors. Theme is
set by an **inline `is:inline` script in `BaseLayout`'s `<head>`** (reads `localStorage.theme` →
`prefers-color-scheme`) so it applies before first paint (no flash); `ThemeToggle.astro` flips
`document.documentElement.dataset.theme` and persists it.

## Design conventions (keep these intact)

- **Fonts:** Fraunces (serif, all headings/wordmark via `--font-serif`) + IBM Plex Sans (sans body,
  `--font-sans`), self-hosted through `@fontsource-variable/*`, imported once in `BaseLayout`.
  Fraunces is the full-axis build (`full.css`) so the hero can use `opsz`/`SOFT`/`WONK` —
  the home hero is the site's one loud typographic moment; keep everything else quiet.
- **Dark theme is plum-tinted** (`--paper: #17131a`), derived from the accent — not neutral
  near-black. Text tokens (`--ink`/`--muted`/`--faint`) all clear WCAG AA on `--paper` in both
  themes; check contrast if you change them.
- **Accent (`--accent`, a soft pink) is used sparingly** — active-nav underline, link hover, small
  arrows, blockquote rule. Never as a background fill. Inline links stay ink-colored with a pink
  underline (`--accent-quiet`), going full pink only on hover (see `.prose a` / `.link` in
  `global.css`). Preserve this restraint when adding UI.
- **Spacing is deliberately compact** (`--section-gap`, `--stack`); avoid reintroducing large
  empty vertical stretches.
- Small secondary labels (dates, tag lists, group names) use `.meta` — **sentence case, no
  tracking**. Don't reintroduce uppercase labels, `·`-joined lists (join tags with `, `),
  or text arrows like "Read →". `.pill` chips are reserved for the skills list and dialogs.

## Before deploying

1. Confirm the production domain in `astro.config.mjs` (`site:`) — drives RSS/sitemap/canonical URLs.
2. Replace `public/resume.pdf` (currently a generated placeholder).
