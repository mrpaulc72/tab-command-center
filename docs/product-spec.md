# Tab Command Center — Product Specification

## Product Vision

A context capture system for ADHD knowledge workers who accumulate 80+ browser tabs and lose track of what they were working on. The core insight: this isn't a bookmark manager. It's a work journal that preserves the "what was I doing?" context that disappears when you context-switch.

## Target User

Knowledge workers (consultants, marketers, developers, entrepreneurs) who:
- Have ADD/ADHD or ADHD-adjacent attention patterns
- Routinely have 50-100+ browser tabs open
- Experience "out of sight, out of mind" — closing a tab means forgetting about it
- Context-switch between multiple projects/clients throughout the day
- Need to capture *what they were doing* and *what the next step was*, not just the URL

## Core Features (MVP)

### 1. Tab Catalog
- Grid of tab cards showing: title, favicon, domain, category badge
- Auto-categorization by domain (Claude AI, Google Workspace, Marketing, Dev, CRM, AI, Media, Communications)
- Category sidebar with counts and filtering
- Search across titles, domains, and notes
- Sort by: default, domain, status, has-notes, completed

### 2. Context Notes
- Each tab card has an expandable note editor
- Placeholder prompt: "What were you working on? What's the next step?"
- Debounced auto-save (400ms)
- Notes are searchable
- Note preview shown on collapsed cards (italic, truncated)

### 3. Status Tracking
- Five statuses: None, Active, Review, Blocked, Done
- Color-coded badges on cards
- Inline status selector when note editor is expanded
- Sort-by-status option

### 4. Task Checkboxes
- Every tab card has a checkbox (left side)
- Checked = completed (dimmed, strikethrough)
- "Hide Completed" toggle in top bar
- Untoggle to see completed items
- Completion timestamp stored for review

### 5. Tab Import
- Upload `.txt` file in `Title | URL` format (one per line)
- Parser handles: emoji prefixes, blank lines, malformed lines, chrome:// URLs
- Automatic duplicate detection by normalized URL
- Auto-categorization of imported tabs
- Import results: "X new tabs imported, Y duplicates skipped"

### 6. Sessions (Snapshots)
- "Save Session" captures current visible tabs as a named snapshot
- Sessions list: name, date, tab count
- "Restore" filters view to show only that session's tabs
- "Delete" removes the session record, not the tabs themselves
- Use case: "Tuesday afternoon — Tracker social posts automation"

### 7. Export
- Export all tabs (or current filtered view) as Markdown
- Includes: title, URL, category, status, completion state, notes
- Downloads as `.md` file

### 8. Auth & Billing
- Magic link email login (Supabase Auth)
- Free tier: 50 tabs, 3 sessions
- Paid tier ($5/month): unlimited tabs, unlimited sessions
- Stripe Checkout for upgrades
- Clear messaging when limits are hit

## UI Design

### Layout
- Left sidebar: brand wordmark, stats, category nav, actions
- Top bar: search, sort, filter toggles
- Main area: responsive grid of tab cards
- Sidebar collapsible for more space

### Visual Identity: full/REFIT Carbon Forge
All design decisions follow `docs/brand-dna.md`. Key points:
- **Font:** Outfit (Google Fonts). JetBrains Mono for data/metrics.
- **Colors:** Light mode primary. Ash White (#F2F0EE) canvas, Pure White (#FFFFFF) cards, Carbon Core (#121010) text, Forge Red (#D43B2A) CTAs, Forge Gold (#FFB400) highlights, Echo (#878E88) secondary text.
- **Principle:** Restraint-first. Most surface is neutral. Color appears only where it means something.
- **Anti-patterns to avoid:** Purple gradients, centered-everything, uniform rounded corners, Inter font, generic AI aesthetic.

### Tab Card Anatomy
```
┌─────────────────────────────────────────────┐
│ ☐  🌐  Title of Tab (clickable link)        │
│         domain.com   [Category Badge]  STATUS│
│         Note preview in italic...            │
├─────────────────────────────────────────────┤
│     + Note          │         Open ↗         │
└─────────────────────────────────────────────┘
```

When note is expanded:
```
┌─────────────────────────────────────────────┐
│ ☐  🌐  Title of Tab (clickable link)        │
│         domain.com   [Category Badge]        │
│  ┌──────────────────────────────────────┐   │
│  │ What were you working on?            │   │
│  │ What's the next step?                │   │
│  └──────────────────────────────────────┘   │
│  [None] [Active] [Review] [Blocked] [Done]  │
├─────────────────────────────────────────────┤
│     Close           │         Open ↗         │
└─────────────────────────────────────────────┘
```

## Category Definitions

| Key | Label | Auto-Detect Domains |
|-----|-------|---------------------|
| claude | Claude AI | claude.ai |
| google | Google Workspace | google.com, docs.google, drive.google, sheets.google |
| marketing | Marketing & Content | canva.com, gamma.app, linkedin.com, airtable (with "Social" in URL) |
| dev | Dev & Automation | n8n, render.com, netlify, trigger.dev, airtable, elementor, slack api |
| crm | CRM & Business | zoho.com, wrike.com, intuit.com, quickbooks |
| ai | AI Platforms | chatgpt.com, openai.com, perplexity.ai, superwhisper |
| media | Media & Research | youtube.com, riverside, loom.com, awwwards, realtimecolors |
| comms | Communications | zoom.us, podmatch |

Default category for unmatched domains: `dev`

## Future Roadmap (NOT in MVP)

- Chrome extension for one-click tab capture
- "What was I doing?" landing view (5-8 most recent active tabs)
- Snooze feature (hide tab until a specific date)
- Mobile-optimized view
- Team/shared sessions
- AI-powered note suggestions based on tab content
