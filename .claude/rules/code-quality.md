---
paths:
  - "src/**/*.ts"
  - "src/**/*.tsx"
---

# Code Quality Rules

## Principles

- Prefer composition over inheritance.
- Prefer explicit over implicit. No magic values or hidden side effects.
- Functions should do one thing. If a function needs a comment explaining a section, extract that section.
- Don't add abstractions for one-time operations. Three similar lines > premature helper function.
- No premature component extraction. Only extract when used in 3+ places or exceeds 150 lines.

## Naming

- Use descriptive names over abbreviations: `getUserProfile` not `getUP`.
- Boolean variables/props start with `is`, `has`, `should`, `can`.
- Event handlers: `onEventName` for props, `handleEventName` for implementations.
- Supabase queries: `fetchTabs`, `upsertTabMeta`, `deleteSession` — verb + noun.

## Error Handling

- Never swallow errors silently. Log or propagate.
- Async functions must have error boundaries. No unhandled promise rejections.
- Supabase queries: always check `.error` before using `.data`.
- Show user-facing errors as toast/banner, not console.log.

## Imports

- Group imports: react > external libs > internal modules > relative imports > types.
- No circular imports.

## React Patterns

- Prefer `useCallback` for functions passed as props to child components.
- Prefer `useMemo` for expensive computations in render path (filtering, sorting).
- Debounce writes to Supabase (notes, status updates) — 400ms minimum.
- Never call Supabase directly from JSX. Always go through a hook or lib function.
