# Project: Tab Command Center

A context capture system for ADHD knowledge workers who accumulate 80+ browser tabs and lose track of what they were working on. Organizes tabs into categorized, searchable cards with notes, statuses, task checkboxes, and session snapshots.

## Stack

- **Runtime:** Node 22
- **Framework:** Vite 6 + React 19 + TypeScript (strict mode)
- **Database:** Supabase (PostgreSQL + Auth + RLS)
- **Styling:** Tailwind CSS 3.4 with custom brand theme
- **Testing:** Vitest + Playwright
- **Package Manager:** pnpm
- **Deployment:** Vercel

## Architecture

- `/src/app` — Page-level components (Dashboard, Auth, Settings)
- `/src/components` — Reusable UI components (TabCard, Sidebar, ImportModal, etc.)
- `/src/lib` — Supabase client, auth helpers, tab parser, URL normalization
- `/src/hooks` — Custom React hooks (useAuth, useTabs, useDebounce)
- `/src/types` — TypeScript interfaces and types
- `/src/styles` — Tailwind config, global CSS
- `/supabase` — Database migrations, RLS policies, seed data
- `/tests` — Vitest unit tests + Playwright e2e
- `/docs` — Product spec, brand DNA, architecture decisions
- `/reference` — Original artifact code (read-only reference)

## Commands

```bash
pnpm dev              # Start Vite dev server
pnpm build            # Production build
pnpm preview          # Preview production build locally
pnpm test             # Run Vitest unit tests
pnpm test:e2e         # Run Playwright e2e tests
pnpm lint             # ESLint check
pnpm typecheck        # TypeScript strict check
pnpm db:migrate       # Apply Supabase migrations
pnpm db:types         # Generate TypeScript types from Supabase schema
```

## Workflow Rules

1. **Plan before coding.** For non-trivial tasks, check `tasks/plan.md` and confirm the current step before implementing.
2. **Small diffs.** Prefer minimal, focused changes. No unrequested refactors.
3. **Verify your work.** Run `pnpm lint && pnpm typecheck` after changes. Run relevant tests.
4. **Never commit** unless I explicitly ask you to.
5. **Never modify** `.env`, `.env.*`, migration files already applied, or lockfiles without asking.
6. **Brand compliance.** All colors, typography, and spacing must match `docs/brand-dna.md`. Do not use default Tailwind colors. See the Tailwind config for the custom theme.

## Gotchas

- The brand uses Outfit font (Google Fonts), not Inter or system fonts. Load it via `@import` in the global CSS.
- Forge Gold (#FFB400) FAILS WCAG on light backgrounds. Never use as text on Ash White or Pure White. Only use as fills, badges, borders, and indicators.
- Tab URLs must be normalized before duplicate comparison — strip trailing slashes, ignore `www.`, compare hostname+path+search only.
- The tab import parser must handle: emoji prefixes in titles, pipes within URLs (rare but possible), blank lines, `chrome://` URLs (skip them), lines without the `|` delimiter.
- Supabase RLS policies must be applied to EVERY table. A missing policy means data leaks between users.
- Vercel auto-detects Vite and deploys from `dist/`. SPA rewrites are configured in `vercel.json`.

## Current Focus

Working on: Initial project scaffold and Phase 1 (Supabase schema + auth)
Branch: main
Key files: See `tasks/plan.md` for current step
