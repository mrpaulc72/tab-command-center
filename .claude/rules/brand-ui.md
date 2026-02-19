---
paths:
  - "src/**/*.tsx"
  - "src/**/*.css"
  - "tailwind.config.*"
---

# Brand & UI Rules — full/REFIT Carbon Forge Identity

## Typography

- Primary font: Outfit (Google Fonts). Load via `@import` in global CSS.
- Monospace for data/metrics: JetBrains Mono.
- Never use Inter, Arial, or system-ui as visible font. Outfit is the only brand typeface.
- No italics in headlines. All-caps only for small labels/tags with letter-spacing 0.08-0.14em.
- See `docs/brand-dna.md` Section 2 for complete type scale.

## Colors — Use ONLY These

| Tailwind Token | HEX | Usage |
|---|---|---|
| `carbon-core` | #121010 | Body text, headlines, deepest backgrounds |
| `forge-red` | #D43B2A | CTAs, links, accent borders, key data points |
| `forge-gold` | #FFB400 | Highlights, badge fills, hover states, Layer 2 markers |
| `forge-dark` | #333130 | Dark section backgrounds |
| `ash-white` | #F2F0EE | Page canvas, light section backgrounds |
| `pure-white` | #FFFFFF | Cards, elevated surfaces |
| `echo` | #878E88 | Secondary text, metadata, muted labels |
| `soft-gray` | #E5E3E0 | Borders, dividers |

- NEVER use default Tailwind colors (blue-500, gray-300, etc.). Everything comes from the brand palette.
- Forge Gold on Pure White or Ash White: FAILS WCAG. Never as text. Only as fills, badges, icon fills, border accents.
- Forge Red is the signal color — buttons, links, key metrics. Never as large background areas in light mode.

## Layout

- Light-mode primary: Ash White canvas, Pure White cards, Carbon Core text, Forge Red CTAs.
- Max content width: 1200px with generous whitespace.
- Color ratio (light mode): 50% Pure White, 20% Ash White, 20% Carbon Core (text), 8% Forge Red, 2% Forge Gold.
- No purple gradients, no centered-everything layouts, no generic rounded corners on all elements.

## Components

- Buttons: Forge Red background + Pure White text for primary CTAs. Ghost variant: transparent bg + Forge Red text + soft border.
- Cards: Pure White bg, soft-gray border, subtle shadow on hover (not rounded-2xl — use rounded-lg max).
- Checkboxes: Forge Red fill when checked, soft-gray border when unchecked.
- Status badges: Use each status's color as bg at 10% opacity with the color as text.
- The brand wordmark renders as: `full` (regular weight) + `/` (Forge Red) + `REFIT` (bold, letter-spacing 0.1em).
