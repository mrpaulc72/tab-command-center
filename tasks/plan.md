# Task: Tab Command Center — MVP Build

**Branch:** `main`
**Repository:** `git@github.com:mrpaulc72/tab-command-center.git`
**Date Started:** 2026-02-19
**Status:** Planning

## Goal

Deploy a production-ready Tab Command Center web app to Vercel with Supabase auth, persistent storage, tab import with duplicate detection, task checkboxes, session snapshots, and Stripe subscription billing. The app must match the full/REFIT Brand DNA exactly.

## Constraints

- [ ] All colors, fonts, and spacing must match `docs/brand-dna.md`
- [ ] No default Tailwind colors — only brand palette tokens
- [ ] Supabase RLS on every table — no data leaks between users
- [ ] TypeScript strict mode — no `any` types except where absolutely necessary
- [ ] No SSR — pure client-side SPA deployed as static files
- [ ] Chrome extension is Phase 2 — scaffold the API endpoint but don't build the extension

---

## Phase 1: Project Setup & Supabase Schema

- [ ] **Step 1.1:** Initialize Vite + React + TypeScript project with pnpm
  - `pnpm create vite tab-command-center --template react-ts`
  - Install deps: `tailwindcss`, `postcss`, `autoprefixer`, `@supabase/supabase-js`, `lucide-react`, `stripe`, `@stripe/stripe-js`
  - Verify: `pnpm dev` starts without errors

- [ ] **Step 1.2:** Configure Tailwind with brand theme
  - Custom colors in `tailwind.config.ts`: carbon-core, forge-red, forge-gold, forge-dark, ash-white, pure-white, echo, soft-gray
  - Custom font family: `outfit` pointing to Google Fonts Outfit
  - Global CSS: `@import url()` for Outfit + JetBrains Mono, body bg ash-white, text carbon-core
  - Verify: Create a test page with brand colors — visually confirm they match `docs/brand-dna.md`

- [ ] **Step 1.3:** Set up Supabase client
  - `src/lib/supabase.ts` — client initialization from env vars
  - `.env.local` with `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` (ask owner for values)
  - Add `.env.local` to `.gitignore`
  - Verify: Import supabase client in a component, confirm no build errors

- [ ] **Step 1.4:** Create Supabase database schema
  - Migration: `supabase/migrations/001_initial_schema.sql`
  - Tables:
    ```
    tabs (
      id uuid default gen_random_uuid() primary key,
      user_id uuid references auth.users(id) not null,
      title text not null,
      url text not null,
      category text not null default 'dev',
      normalized_url text not null,
      created_at timestamptz default now(),
      updated_at timestamptz default now()
    )

    tab_meta (
      id uuid default gen_random_uuid() primary key,
      tab_id uuid references tabs(id) on delete cascade not null,
      user_id uuid references auth.users(id) not null,
      note text default '',
      status text default 'none' check (status in ('none','active','review','blocked','done')),
      completed boolean default false,
      completed_at timestamptz,
      updated_at timestamptz default now()
    )

    sessions (
      id uuid default gen_random_uuid() primary key,
      user_id uuid references auth.users(id) not null,
      name text not null,
      description text default '',
      tab_ids uuid[] not null default '{}',
      created_at timestamptz default now()
    )

    user_settings (
      user_id uuid references auth.users(id) primary key,
      stripe_customer_id text,
      subscription_status text default 'free' check (subscription_status in ('free','active','canceled','past_due')),
      tab_limit integer default 50,
      created_at timestamptz default now(),
      updated_at timestamptz default now()
    )
    ```
  - Indexes: `tabs(user_id)`, `tabs(normalized_url, user_id)` unique, `tab_meta(tab_id)`, `sessions(user_id)`
  - RLS policies on ALL tables: user can only CRUD their own rows
  - Verify: Query each table as unauthenticated — should return zero rows. Query as authenticated user — should only see own data.

- [ ] **Step 1.5:** Auth flow (magic link)
  - `src/lib/auth.ts` — signInWithOtp, signOut, onAuthStateChange
  - `src/app/Auth.tsx` — login page with email input + magic link flow
  - `src/hooks/useAuth.ts` — auth state hook wrapping onAuthStateChange
  - Route guard: redirect to /auth if not authenticated
  - Verify: Send a magic link, click it, confirm redirect to dashboard. Refresh page — session persists. Sign out — redirects to /auth.

- [ ] **Step 1.6:** Generate TypeScript types from Supabase
  - `pnpm db:types` script using `supabase gen types typescript`
  - `src/types/database.ts` — auto-generated, do not edit manually
  - Verify: Import types in a component, confirm Tab, TabMeta, Session types are available with correct fields

---

## Phase 2: Core UI

- [ ] **Step 2.1:** App layout shell
  - `src/app/Dashboard.tsx` — flex layout with sidebar + main content
  - Sidebar: brand wordmark, stats, category nav, action buttons
  - Top bar: search input, sort dropdown, filter toggles
  - Match layout exactly from `reference/artifact-v2.jsx`
  - Verify: Layout renders with placeholder content. Brand colors correct. Sidebar collapses.

- [ ] **Step 2.2:** Sidebar component
  - `src/components/Sidebar.tsx`
  - Brand wordmark: `full` (400 weight) + `/` (forge-red) + `REFIT` (700 weight, 0.1em spacing)
  - Stat tiles: Noted, Active, Done, Showing — with live counts
  - Category navigation with colored dots and counts
  - Import / Export / Reset actions at bottom
  - Verify: Category counts update when data changes. Active category highlights correctly.

- [ ] **Step 2.3:** Tab card component
  - `src/components/TabCard.tsx`
  - Favicon from Google's favicon service
  - Title (clickable link), domain, category badge
  - Checkbox, note preview, status indicator
  - Action bar: Note toggle + Open link
  - Verify: All interactive elements work. Hover states match brand. Links open in new tab.

- [ ] **Step 2.4:** Search and filtering
  - `src/hooks/useTabs.ts` — fetch tabs from Supabase, apply client-side filters
  - Search across title, domain, and notes
  - Filter by category
  - Sort by: default, domain, status, has-notes, completed
  - Hide completed toggle
  - Verify: Search returns matches across all fields. Category filter works. Sort order is correct. Hide completed toggle works.

---

## Phase 3: Notes, Statuses & Persistence

- [ ] **Step 3.1:** Note editing with debounced save
  - Expand/collapse note editor on each tab card
  - Textarea with placeholder: "What were you working on? What's the next step?"
  - Debounce upsert to Supabase tab_meta: 400ms after last keystroke
  - Verify: Type a note, wait, refresh page — note persists. Edit note — old text appears.

- [ ] **Step 3.2:** Status selector
  - Status options: None, Active, Review, Blocked, Done
  - Inline selector appears when note is expanded
  - Immediate save (no debounce — status is a quick toggle)
  - Verify: Set status, refresh — status persists. Status badge shows on card.

- [ ] **Step 3.3:** Task checkboxes
  - Checkbox on each tab card (left side)
  - Toggles `completed` boolean + sets `completed_at` timestamp
  - Completed tabs: dimmed opacity, strikethrough title
  - "Hide Completed" toggle in top bar
  - Verify: Check a tab, refresh — still checked. Uncheck — checkbox clears. Hide completed toggle hides them. Untoggle — they reappear.

---

## Phase 4: Tab Import

- [ ] **Step 4.1:** Import parser
  - `src/lib/parse-tabs.ts` — parse `Title | URL` format
  - Handle: emoji prefixes, blank lines, lines without `|`, chrome:// URLs (skip)
  - `src/lib/normalize-url.ts` — strip trailing slashes, remove www., compare hostname+path+search
  - `src/lib/auto-category.ts` — domain-based category detection
  - Verify: Unit tests pass for all edge cases (write tests FIRST for this)

- [ ] **Step 4.2:** Import modal
  - `src/components/ImportModal.tsx`
  - File upload (.txt, .csv, .md)
  - Show results: X imported, Y duplicates skipped
  - Insert new tabs to Supabase, skip duplicates by normalized_url + user_id unique constraint
  - Verify: Upload a file, see count. Upload same file again — zero new imports. Upload file with mix of new + existing — correct count.

- [ ] **Step 4.3:** Export functionality
  - Export all tabs (or filtered view) as Markdown
  - Include: title, URL, category, status, completion state, notes
  - Download as `.md` file
  - Verify: Export, open file — all data present and formatted correctly.

---

## Phase 5: Sessions

- [ ] **Step 5.1:** Session creation
  - "Save Session" button — captures current filtered/visible tab IDs + user-provided name
  - Saves to `sessions` table
  - Verify: Create session, check Supabase — row exists with correct tab_ids array.

- [ ] **Step 5.2:** Session management UI
  - Sessions panel (sidebar or modal) showing saved sessions
  - Each session: name, date, tab count
  - "Restore" action: filters view to only show tabs in that session
  - "Delete" action: removes session (not the tabs)
  - Verify: Create session, restore it — only those tabs visible. Delete session — tabs still exist.

---

## Phase 6: Stripe Integration

- [ ] **Step 6.1:** Supabase Edge Function for Stripe webhooks
  - `supabase/functions/stripe-webhook/index.ts`
  - Handle: `checkout.session.completed`, `customer.subscription.updated`, `customer.subscription.deleted`
  - Update `user_settings.subscription_status` and `tab_limit`
  - Verify: Send test webhook from Stripe dashboard — user_settings row updates.

- [ ] **Step 6.2:** Pricing / upgrade flow
  - Free tier: 50 tabs, 3 sessions
  - Paid tier ($5/month): unlimited tabs, unlimited sessions
  - Settings page with current plan info and upgrade button
  - Stripe Checkout redirect for upgrades
  - Enforce tab_limit on import — show clear message when limit hit
  - Verify: Free user hits 50 tab limit — blocked with upgrade prompt. Pay — limit removed. Cancel — reverts to free.

---

## Phase 7: Polish & Deploy

- [ ] **Step 7.1:** Error handling & loading states
  - Skeleton loaders for tab cards during fetch
  - Toast/banner for errors (import failures, save failures, auth errors)
  - Empty states with helpful copy
  - Verify: Disconnect network, try to save — error shown. Reconnect — works again.

- [ ] **Step 7.2:** Responsive layout
  - Desktop-primary but usable on tablet
  - Sidebar collapses to overlay on narrow screens
  - Cards go single-column below 480px
  - Verify: Resize browser — layout adapts without breaking.

- [ ] **Step 7.3:** Testing
  - Unit tests for: parser, URL normalization, auto-categorization, auth helpers
  - E2E tests for: login flow, import flow, note/status persistence, session create/restore
  - Verify: `pnpm test` all pass. `pnpm test:e2e` all pass.

- [ ] **Step 7.4:** Deploy to Vercel
  - `vercel.json` with build command, output directory, and SPA rewrites
  - Environment variables set in Vercel dashboard
  - Verify: Push to main, Vercel builds, site loads at URL, auth works, data persists.

---

## Decisions Made

- Supabase over custom backend: simpler to deploy, RLS handles auth at the DB level, no server to maintain (2026-02-18)
- Vite over Next.js: no SSR needed, faster builds, simpler deployment to Vercel as static site (2026-02-18)
- pnpm over npm: faster installs, strict node_modules structure prevents phantom deps (2026-02-18)
- Tabs + tab_meta as separate tables: allows adding metadata without duplicating tab rows, cleaner import/dedup logic (2026-02-18)
- Sessions store tab_ids as array, not a join table: simpler queries, sessions are read-heavy not write-heavy (2026-02-18)
- Magic link auth over OAuth: fewer dependencies, simpler UX, works on all devices (2026-02-18)

## Review Notes

_Fill in when complete._
