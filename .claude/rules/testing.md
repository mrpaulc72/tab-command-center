---
paths:
  - "src/**/*.ts"
  - "src/**/*.tsx"
  - "tests/**/*"
---

# Testing Rules

## When to Write Tests

- Add tests for every new lib function (parser, URL normalization, category detection).
- Add tests for every Supabase data operation (via mocked client).
- If you fix a bug, write a regression test that fails without the fix.
- UI components: test critical user interactions (checkbox toggle, import flow, search filtering), not render snapshots.

## Test Structure

- Arrange-Act-Assert pattern.
- Test names describe behavior: `"skips duplicate URLs during import"` not `"test import"`.
- Co-locate test files: `src/lib/parse-tabs.ts` → `src/lib/parse-tabs.test.ts`.

## Mocking

- Mock Supabase client in unit tests. Never hit the real database in unit tests.
- Playwright e2e tests can use a test Supabase project with seed data.
- Clean up test data in `afterEach`.

## Priority Tests for This Project

1. Tab import parser (edge cases: emojis, blank lines, malformed URLs, pipes in titles)
2. URL normalization and duplicate detection
3. Auto-categorization logic
4. Auth flow (login, session persistence, logout)
5. RLS policies (user isolation — test that User A can't see User B's tabs)

## Running Tests

- `pnpm test` — Vitest unit tests
- `pnpm test:e2e` — Playwright browser tests
- Run relevant test file after changes, full suite before marking a phase complete.
