# Todals design system

## Visual direction

Todals is a gothic digital archive: blackletter headings, classical serif project titles,
monospace metadata, near-black surfaces, purple actions and wine-red editorial accents.
The original burgundy T, framed reaper and moving archive ribbon are signature elements.
Do not redesign these as part of a routine styling or code cleanup.

## Where to make changes

The root layout continues importing `src/app/globals.css`, `src/styles/public.css`
and `src/styles/workspace.css` in that order. These three files are import-only
entry points; edit the file that owns the design instead. Keep the import order.

| File (under `src/styles/`) | Responsibility |
| --- | --- |
| `foundation/tokens.css` | Font imports, palette, font families, spacing and layout tokens |
| `foundation/base.css` | Reset, document defaults, focus and selection |
| `foundation/shared.css` | Site shell, shared cards, buttons, links, metadata |
| `foundation/accessibility.css` | Screen-reader helpers, skip link, reduced motion |
| `public/layout.css` | Public layout and default heading styles |
| `public/navbar.css` | Sticky navigation, burgundy logo and availability |
| `public/hero.css` | Wordmark, text, CTAs, barcode, reaper placement |
| `public/archive-ribbon.css` | 32-second marquee, pause control, reduced motion |
| `public/portfolio.css` | Section headings, archive grid, project cards and filters |
| `public/socials.css` | Social cards, capability cards and embeds |
| `public/manifesto.css` | Wine-red Memento vivere section |
| `public/pages.css` | Case studies, prose pages, footer, footer CTA, links |
| `public/responsive.css` | Public breakpoint overrides and final public typography override |
| `workspace/modules.css` | Dashboard grid and module foundations |
| `workspace/content.css` | Notes, ideas, archive, links and empty states |
| `workspace/auth.css` | Authentication, shell and form fields |
| `workspace/sidebar.css` | Dashboard navigation, layout and sidebar |
| `workspace/responsive.css` | Final workspace overrides, compact layout |

Responsive overrides remain at the end of each entry point to preserve the existing cascade.
The ribbon's motion accessibility rules stay with the ribbon. The global reduced-motion
rules stay in the foundation. This refactor deliberately does not change any CSS values,
selectors or their relative order, including existing component-specific colour values.

## Design tokens

Edit the palette in `foundation/tokens.css` before changing shared colours in multiple files.

| Role | Token | Value |
| --- | --- | --- |
| Canvas | `--bg` | `#0a090e` |
| Panels | `--panel` | `#15111a` |
| Borders | `--border` | `#342d3b` |
| Primary text | `--text` | `#f2eff5` |
| Muted text | `--text-muted` | `#b2aab9` |
| Purple action | `--primary` | `#49246b` |
| Accent | `--accent` | `#a77ad3` |
| Light accent/focus | `--accent-light` | `#dfc5ff` |

The legacy workspace aliases (`--text-primary`, `--bg-secondary`, etc.) remain in place
for compatibility. Do not remove them until their consumers are migrated. Component-specific
hero and manifesto colours are preserved, rather than silently altered during cleanup.

Typography: `--font-display` (UnifrakturMaguntia), `--font-serif` (Newsreader),
`--font-body` (Inter), and `--font-mono` (JetBrains Mono).

## Assets

- `public/reaper-hero.webp`: the finished hero image. Its border and star field are already
  in the artwork. Do not add a second frame, background or opacity effect.
- `public/todals-mark.svg`: the original burgundy T used in navigation.
- `src/app/icon.svg`: Next.js favicon convention. Keep it even if it matches the logo.
- `design/reaper-source.svg`: original editable illustration; not the deployed hero asset.
- `public/reaper.png`: previous unframed raster asset. Check local references before moving
  or deleting it. Keep a source copy if it is still useful.

Keep editable design originals, visual references and documentation in `design/`;
keep only website-ready assets in `public/`. Existing artwork paths have not been moved.
If the design folder grows, use `design/source/` for originals and `design/references/`
for mockups rather than adding empty folders now.

## Working conventions

- Use existing CSS variables and BEM-style component selectors.
- One declaration per line; comments explain intent and unusual decisions, not obvious syntax.
- Prefer component-specific selectors over global overrides; don't repeat shared button styles.
- Keep class names and stylesheet import order stable during refactors.
- Preserve keyboard focus, readable body text, reduced motion and the ribbon pause control.
- When changing a component, check its responsive overrides as well as its main stylesheet.

## Installing this cleanup

This update is based on the cleaned redesign plus the latest hero/navigation restoration.
It contains only CSS and this design document. It does not update React components,
assets, dependencies, configuration or content. Back up or compare local changes to the
three old stylesheets and this document before extracting. A local `styles.d.ts` file
should remain untouched.

Run `npm run typecheck`, `npm run build`, and `npm run dev` from the project root.
Compare the hero, navigation, moving ribbon, portfolio, socials and dashboard before and
after on desktop and mobile. The expanded CSS was compared against the reference version
using a parser; the selectors, declarations and rule order matched. A full Next.js build
and browser comparison have not been performed in the user's local environment.
