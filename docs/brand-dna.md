# full/REFIT — BRAND DNA
## Visual Identity Foundation Document

**Version:** 3.1  
**Date:** February 2026  
**Status:** Brand Identity Locked — Pre-Logo Phase  
**Territory:** Carbon Forge  
**Companion Documents:** Brand Messaging Framework v1.0, ICA v3.0, Custom Instructions v3.0

---

## 1. COLOR SYSTEM

### Primary Palette

| Role | Name | HEX | RGB | Usage |
|------|------|-----|-----|-------|
| **Text / Deepest Dark** | Carbon Core | `#121010` | 18, 16, 16 | Body text, headlines, deepest dark backgrounds (footer) |
| **Action** | Forge Red | `#D43B2A` | 212, 59, 42 | CTAs, links, accent borders, key data points — the "act now" color |
| **Highlight** | Forge Gold | `#FFB400` | 255, 180, 0 | Highlights, secondary data viz, Layer 2 identity markers, hover states |
| **Dark Background** | Forge Dark | `#333130` | 51, 49, 48 | Dark section backgrounds, hero areas, dark-mode surfaces |
| **Light Background** | Ash White | `#F2F0EE` | 242, 240, 238 | Page backgrounds, light-mode canvas |
| **Content Surface** | Pure White | `#FFFFFF` | 255, 255, 255 | Cards, content panels, elevated surfaces on light backgrounds |

### Utility Colors

| Role | Name | HEX | RGB | Usage |
|------|------|-----|-----|-------|
| **Secondary Text** | Echo | `#878E88` | 135, 142, 136 | Metadata, secondary badges, tagline, category labels |
| **Borders** | Soft Gray | `#E5E3E0` | 229, 227, 224 | Borders, dividers, subtle separators |

Echo is a cool-toned gray that introduces temperature contrast against the warm red and gold accents. It functions as the "quiet professional" — present but never competing for attention.

### Color Hierarchy & Ratios

The palette operates on a **restraint-first** principle. Most of the visual surface is neutral. Color appears only where it means something.

**Light Mode (primary application — web, docs, proposals):**

- 50% Pure White — cards, content surfaces
- 20% Ash White — page canvas, section backgrounds
- 20% Carbon Core — text and structural elements
- 8% Forge Red — CTAs, links, accent moments
- 2% Forge Gold — highlights, secondary indicators, Layer 2 markers

**Dark Mode (secondary application — thumbnails, presentations, video overlays):**

- 50% Forge Dark — section backgrounds, surfaces
- 20% Carbon Core — deepest backgrounds, footer
- 15% Pure White / Ash White — text
- 10% Forge Red — accent, data points
- 5% Forge Gold — supporting highlights, emphasis

**Rule:** Forge Red is the signal color. It appears on buttons, links, key metrics, and anywhere the eye should go first. It should never be used for large background areas in light mode. Forge Gold supports and complements Forge Red through contrast, not competition — red says "act," gold says "notice."

### Dark Mode Layering

| Layer | Color | Usage |
|-------|-------|-------|
| Deepest (footer, behind-content) | Carbon Core #121010 | The floor — darkest surface |
| Surface (sections, hero) | Forge Dark #333130 | Primary dark background — visibly lighter than Carbon Core |
| Elevated (cards on dark) | Forge Dark + subtle lighter border or slight opacity lift | Cards and panels on dark sections |

### Accessibility Scores

| Combination | Ratio | WCAG Rating |
|-------------|-------|-------------|
| Carbon Core on Pure White | 16.5:1 | AAA |
| Carbon Core on Ash White | 13.8:1 | AAA |
| Forge Red on Pure White | 5.3:1 | AA / AAA large |
| Forge Red on Ash White | 4.7:1 | AA / AAA large |
| Forge Red on Forge Dark | 3.4:1 | AA large only |
| Forge Gold on Forge Dark | 7.3:1 | AAA |
| Forge Gold on Carbon Core | 10.7:1 | AAA |
| Forge Gold on Pure White | 1.8:1 | FAIL — fills only |
| Forge Gold on Ash White | 1.6:1 | FAIL — fills only |
| Ash White on Forge Dark | 10.8:1 | AAA |
| Ash White on Carbon Core | 13.8:1 | AAA |
| Pure White on Forge Dark | 12.1:1 | AAA |
| Pure White on Carbon Core | 16.5:1 | AAA |
| Echo on Pure White | 4.0:1 | AA |
| Echo on Ash White | 3.5:1 | AA large (14px+ bold) |
| Echo on Forge Dark | 3.0:1 | AA large only |

**Forge Gold on light backgrounds:** Never use as text color on Ash White or Pure White. Use as: badge/pill fills (with dark text on top), chart bars, progress indicators, icon fills, card accent borders, hover states, quote accent bars, section background fills, and decorative indicators.

### Color Roles — Two-Layer Value Model

| Layer | Color | Name | Application |
|-------|-------|------|-------------|
| Layer 1: Systems | `#D43B2A` | Forge Red | System deliverable markers, infrastructure indicators, "what we build" |
| Layer 2: People | `#FFB400` | Forge Gold | Enablement markers, capability indicators, "what the team becomes" |

Red = systems built. Gold = teams equipped.

---

## 2. TYPOGRAPHY

### Primary Typeface: Outfit

**Outfit** is a geometric sans-serif with clean proportions, modern character, and excellent weight range. It reads as professional without being corporate, technical without being cold.

Google Fonts: https://fonts.google.com/specimen/Outfit

### Type Scale

| Element | Weight | Size | Spacing | Notes |
|---------|--------|------|---------|-------|
| **Display/Hero** | Bold (700) | 44–56px | -0.03em | Large statements, hero headlines |
| **H1** | Bold (700) | 32–40px | -0.02em | Page titles, section headers |
| **H2** | SemiBold (600) | 24–28px | -0.01em | Subsection headers |
| **H3** | SemiBold (600) | 18–20px | 0 | Card titles, feature headers |
| **Body** | Regular (400) | 16px | 0 | Running text, descriptions. Line height 1.6–1.65 |
| **Small Body** | Regular (400) | 14px | 0 | Secondary text, captions |
| **Label/Tag** | SemiBold (600) | 11–12px | 0.08–0.14em | Category badges, metadata, all-caps labels |
| **Data** | Monospace* | Variable | 0 | Metrics, stats, technical values |

*Data/monospace: Use JetBrains Mono for numerical data, code snippets, and technical labels.

### Typography Rules

- No italics in headlines or brand applications
- All-caps acceptable ONLY for small labels, category tags, and metadata (always with letter-spacing)
- Tagline "Systems built. Teams equipped." renders in sentence case, regular weight
- Body text never in all-caps
- Weight contrast creates hierarchy — bold headlines against regular body

---

## 3. WORDMARK DIRECTION

### Brand Name in Plain Text

The brand name is written as **full/REFIT** in all plain text contexts — lowercase "full", forward slash, uppercase "REFIT". This applies to body copy, emails, social posts, documents, and conversation.

**Exception:** When the forward slash causes technical conflicts — CLI commands, file paths, URLs, code contexts — use **Full Refit** (standard title case, no slash) instead.

### Structure

```
full/REFIT
```

- **"full"** — lowercase, Regular weight (400), Outfit
- **"/"** — variable color (see Slash Color below), same weight as "full" or slightly heavier
- **"REFIT"** — uppercase, Bold weight (700), Outfit, letter-spacing 0.1–0.12em

### Slash Color

The slash can render in any of four brand colors depending on context:

| Slash Color | HEX | When to Use |
|-------------|-----|-------------|
| Forge Red | `#D43B2A` | Default / highest contrast |
| Forge Gold | `#FFB400` | Layer 2 emphasis, warm energy |
| Carbon Core | `#121010` | Subdued / formal on light backgrounds |
| Echo | `#878E88` | Minimal treatments where slash should recede |

On dark backgrounds, Carbon Core shifts to Ash White and Echo shifts to a lighter muted tone.

### Wordmark Behavior

| Context | "full" | "/" | "REFIT" |
|---------|--------|----|---------|
| Light backgrounds | Carbon Core | Red, Gold, Carbon Core, or Echo | Carbon Core |
| Dark backgrounds | Ash White or Pure White | Red, Gold, Ash/Pure White, or muted gray | Ash White or Pure White |
| Single-color (dark) | Carbon Core | Carbon Core | Carbon Core |
| Single-color (light) | Pure White | Pure White | Pure White |

### Tagline Lockup

```
full/REFIT
Systems built. Teams equipped.
```

- Tagline in Echo (#878E88), Regular weight (400), roughly 40–50% of wordmark height
- Positioned below wordmark with clear space equal to the height of the "R"

---

## 4. MATERIAL & TEXTURE LANGUAGE

### Primary Materials

| Material | Visual Quality | Where It Appears |
|----------|---------------|-----------------|
| Matte black anodized aluminum | Smooth, anti-reflective, precise | Hardware references, dark UI surfaces |
| Carbon fiber weave | Structured pattern, dark with subtle depth | Background textures, details |
| Tempered dark glass | Reflective surface catching warm light | Screen/dashboard references |
| Brushed dark steel | Directional grain, industrial but refined | Structural framing, borders |
| Polished concrete | Cool gray, minimal, architectural | Environmental backgrounds |

### Lighting Direction

- Warm directional side-lighting — single source, defined shadows
- Controlled gold glow at edges, seams, screen light (Forge Gold temperature)
- Deep shadow with detail — near-black but not crushed
- Avoid: flat overhead lighting, blue/cool lighting, neon, gradient washes

### Photography Style

- Editorial product photography aesthetic
- Shallow depth of field, material surfaces, precision details
- Dark controlled environments with warm accent light
- No stock clichés, no AI-generated tech abstraction

---

## 5. BRAND VOICE ↔ VISUAL ALIGNMENT

| Brand Voice Principle | Visual Expression |
|----------------------|-------------------|
| "Direct, competent, human" | Clean layout, high contrast, no clutter |
| "Specificity is the brand" | Data in monospaced type, precise metrics, real numbers |
| "Lead with the problem" | Hero sections show the human cost; tech appears in demos |
| "Demonstrate, don't describe" | Screenshots and dashboards over illustrations |
| "Contrarian credibility" | Bold statements in large type with negative space |
| "The Builder archetype" | Material language of tools and precision |
| "Two-layer value model" | Forge Red (systems) + Forge Gold (people) as visual code |

---

## 6. APPLICATION GUIDELINES

### Website

- Light-mode primary: Ash White canvas, Pure White cards, Carbon Core text, Forge Red CTAs
- Dark sections: Forge Dark backgrounds with Carbon Core footer
- Forge Gold for accent bars, badge fills, Layer 2 indicators
- Echo for secondary badges and metadata
- Maximum content width: 1200px, generous whitespace

### YouTube Thumbnails

- Forge Dark or Carbon Core backgrounds for shelf contrast
- Forge Red for text highlights, Forge Gold for secondary accents
- Face + text + one accent color = formula

### LinkedIn / Social

- Light-mode aesthetic, Forge Red for pull quotes
- Clean, minimal, no emojis

### Presentations

- Light slides default (Ash White), dark slides (Forge Dark) for section dividers
- Forge Red for metrics, Forge Gold for Layer 2 callouts
- One idea per slide

### Documents / Lead Magnets

- Light-mode primary, Forge Red headers, Carbon Core body
- Forge Gold sparingly for Layer 2 markers

---

## 7. VISUAL KEYWORDS

**Must-have:** Precise, Competent, Warm-but-controlled, Uncluttered, Specific

**Desirable:** Engineered, Grounded, Confident, Approachable

**Avoid:** Futuristic, Gradient-heavy, Neon, Corporate sterile, Playful, Abstract tech

---

## 8. PALETTE VALIDATION

**Realtime Colors:**  
https://www.realtimecolors.com/?colors=121010-f2f0ee-333130-d43b2a-ffb400&fonts=Outfit-Outfit

---

## 9. SCOPE BOUNDARY

This document covers brand identity: color, typography, wordmark direction, material language, and application guidelines.

**Not covered (separate phases):** Logo design, favicon, social templates, slide/lead magnet templates, business cards, email signatures, brand patterns, icon style, motion/animation.

---

## CHANGELOG

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | Feb 2026 | Initial palette lock (Carbon Forge with Warm Ember #F59E0B) |
| 2.0 | Feb 2026 | Replaced Warm Ember with Golden Corn (#F7CB15). Added Echo (#878E88). |
| 3.0 | Feb 2026 | Replaced Golden Corn with Forge Gold (#FFB400). Corrected typography to Outfit. Variable slash color. |
| 3.1 | Feb 2026 | Removed Soot Black (#0D0B0B). Replaced with Forge Dark (#333130) for visible dark layering. Added Pure White (#FFFFFF) explicitly. Simplified to 8 named colors total. |

---

*Carbon Forge: dark enough to feel modern, warm enough to feel human, precise enough to feel competent.*
