# Tab Command Center — Claude Code Kickoff

## What You're Building

A deployable web app called **Tab Command Center** — a context capture system for knowledge workers with ADD/ADHD who accumulate 80+ browser tabs and lose track of what they were working on. This is NOT a bookmark manager. It's a work-context journal that happens to organize browser tabs.

The app already exists as a working Claude artifact (React, inline styles, Claude artifact storage). Your job is to turn it into a production-ready, deployable web app with real auth, real persistence, and a Chrome extension for frictionless tab capture.

## Before You Write Any Code

1. Read `CLAUDE.md` in the project root for stack, commands, and architecture.
2. Read `tasks/plan.md` for the full implementation plan with verification steps.
3. Read `docs/product-spec.md` for the complete feature spec.
4. Read `docs/brand-dna.md` for the visual identity system (colors, typography, spacing rules).
5. Read `reference/artifact-v2.jsx` for the existing working code — this is your design reference and starting point for component logic.
6. Read the `.claude/rules/` directory for code quality, security, and testing standards.

## Repository

- **GitHub:** `git@github.com:mrpaulc72/tab-command-center.git`
- **Branch:** `main`
- **Deploy target:** Vercel (connect to GitHub repo for auto-deploy)

## Required Accounts (Owner Will Provide Credentials)

- **Supabase:** Create a new project called `tab-command-center`. The owner has an existing Supabase account.
- **Stripe:** For subscription billing. Test mode first.
- **Vercel:** The owner has a Vercel account for deployment.

## Tech Stack (Locked — Do Not Change)

- **Runtime:** Node 22
- **Framework:** Vite 6 + React 19 + TypeScript (strict mode)
- **Database:** Supabase (PostgreSQL + Auth + Row Level Security)
- **Styling:** Tailwind CSS 3.4 with custom theme from Brand DNA
- **Testing:** Vitest + Playwright
- **Package Manager:** pnpm
- **Linting:** ESLint + Prettier (via hooks, not manual)
- **Deployment:** Vercel (static site, Supabase handles backend)

## What NOT to Build (Out of Scope for MVP)

- Mobile-first design (desktop-primary, mobile is view-only)
- AI auto-summarization of tab content
- Collaboration/sharing between users
- Integrations with other productivity tools
- Offline/PWA support (future phase)
- The Chrome extension (Phase 2 — scaffold the API endpoint but don't build the extension yet)

## Implementation Order

Follow `tasks/plan.md` exactly. The order matters — each phase builds on the previous one. Do not skip ahead. Verify each step before moving to the next.

**Phase 1:** Project setup, Supabase schema, auth flow
**Phase 2:** Core UI — sidebar, tab cards, search, filtering
**Phase 3:** Notes, statuses, checkboxes, persistence
**Phase 4:** Tab import (file upload with duplicate detection)
**Phase 5:** Sessions (tab snapshots with restore)
**Phase 6:** Stripe integration (free/paid tiers)
**Phase 7:** Polish, testing, deploy to Vercel

## Key Design Decisions (Already Made — Don't Revisit)

1. **Supabase for everything.** Auth (magic link), database (Postgres), RLS for multi-tenant isolation. No custom backend server.
2. **No SSR.** This is a client-side SPA. Vite builds static assets, Vercel serves them. Supabase handles all server-side logic via RLS policies and edge functions.
3. **Tailwind with custom theme.** All colors, fonts, and spacing come from the Brand DNA doc. Do not use default Tailwind colors.
4. **Component architecture.** Flat structure, no premature abstraction. Extract components only when they're used in 3+ places or exceed 150 lines.
5. **State management.** React state + context for UI state. Supabase real-time subscriptions for data sync. No Redux, no Zustand unless a specific need emerges.
6. **Import format.** Tab exports are plain text files with the format: `Tab Title | https://url.com` (one per line). The parser must handle edge cases (emojis in titles, pipes in URLs, blank lines, malformed lines).

Now execute `tasks/plan.md` starting from Phase 1, Step 1.
