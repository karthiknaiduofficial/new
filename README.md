# AIBS Website

The marketing site for **AIBS (AI Business School)** — a single-page, static site built in pure HTML, CSS, and vanilla JavaScript on the locked AIBS brand system. No build step, no framework, no dependencies to run.

## Quick start

Any static server works. The simplest option:

```bash
npm run dev
```

This serves the site at `http://localhost:5173`. Or open `index.html` directly in a browser — everything runs client-side.

Other equivalents:

```bash
python3 -m http.server 5173      # then open http://localhost:5173
npx serve .                      # if you prefer serve directly
```

## Project structure

```
aibs-site/
├── index.html              # All page markup (14 sections, one page)
├── package.json            # Dev-server script only; no build dependencies
├── README.md
├── .gitignore
└── assets/
    ├── css/
    │   └── styles.css      # All styles, including light + dark themes
    ├── js/
    │   └── main.js         # All behaviour (see "What the JS does")
    └── brand/              # Locked brand assets — do not approximate these
        ├── aibs-logo-lockup.svg          # Full lockup, currentColor (used inline in header/footer)
        ├── aibs-logo-primary-navy.svg    # Full lockup, navy
        ├── aibs-logo-reversed-white.svg  # Full lockup, white
        ├── aibs-a-mark.svg               # A-mark only
        ├── aibs-app-icon.svg             # Favicon / app icon
        ├── aibs-pattern-tile.svg         # Tone-on-tone background pattern
        ├── aibs-tokens.css               # Brand design tokens (CSS variables)
        └── aibs-tokens.json              # Same tokens as JSON
```

> Note: the logos are also inlined directly inside `index.html` as `<svg>` so they inherit `currentColor` and swap correctly between light/dark themes. The files in `assets/brand/` are the canonical masters — use them for any new page or asset. Never redraw or regenerate the mark.

## Page sections (in order)

1. Navigation (sticky, theme toggle, mobile menu)
2. Hero (animated constellation mesh + product illustration)
3. Ticker (core modules marquee)
4. The Shift (problem framing)
5. Programmes (BBAI + MBAI cards)
6. What You Learn (curriculum: 8 core, electives, playbooks)
7. The Ladder (LEARN · APPLY · GROW · LEAD · SCALE)
8. Campus and Format
9. Faculty
10. What You Leave With (outcomes)
11. Brand Values (the five)
12. FAQ (accordion)
13. Closing CTA
14. Footer

## What the JS does (`assets/js/main.js`)

All vanilla, no libraries. In order:

- **Theme toggle** — light/dark, defaults to system preference, persists in `localStorage` under `aibs-theme`.
- **Offset-aware smooth scroll** — every in-page anchor scrolls with the sticky nav height subtracted, so section headings never hide behind the bar.
- **Scroll progress bar** + nav shrink-on-scroll.
- **Mobile menu** open/close.
- **Reveal-on-scroll** — `.rise` elements fade/rise in via IntersectionObserver.
- **Ladder cascade** — the five words stagger in.
- **Count-up** — proof-strip numbers animate from 0.
- **Active nav link** — highlights the section currently in view.
- **FAQ accordion** — smooth max-height expand/collapse.
- **Constellation mesh** — canvas particle field in the hero and CTA, cursor-reactive.
- **Magnetic CTA button** — subtle cursor follow.

Everything respects `prefers-reduced-motion`: when set, animations are disabled and content shows immediately.

## Theming

Colours, type, spacing, and radii are CSS custom properties defined at the top of `styles.css` (mirrored from `assets/brand/aibs-tokens.css`). Dark mode overrides a subset under `html[data-theme="dark"]`. To adjust the palette, edit the `:root` block; do not hard-code hex values in components.

## Brand rules baked in (do not break)

- Navy `#0D1B3D` and white dominate; cobalt `#2457E6` is for actions only.
- Montserrat throughout (loaded via Google Fonts; Inter/system as fallback).
- No pricing, no degree/UGC/MBA claims, no guarantees, no year or "EST.", no third-party vendor names, no em dashes in copy.
- Max three full-navy sections, never two adjacent.
- Logos are real vectors, never set as live text.

## Still to wire up

- Replace placeholders: hero photo, campus photography, four faculty portraits + names.
- Application form + CRM connection (currently the Apply buttons scroll to the CTA section).
- Legal pages behind Privacy / Terms / Admission Policy links.
- Optional: split into multiple pages (dedicated BBAI, MBAI, Campus, Franchise).
