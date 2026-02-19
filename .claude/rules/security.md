# Security Rules

## Secrets & Credentials

- NEVER hardcode Supabase URL, anon key, or service role key in source code.
- All secrets go through environment variables: `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`.
- The Supabase service role key is NEVER exposed to the client. It's only used in edge functions or migrations.
- If you accidentally write a secret to a file, flag it immediately.

## Supabase Row Level Security (RLS)

- RLS policies must exist on EVERY table before any client-side code accesses it.
- Every SELECT policy: `auth.uid() = user_id`
- Every INSERT policy: `auth.uid() = user_id`
- Every UPDATE policy: `auth.uid() = user_id`
- Every DELETE policy: `auth.uid() = user_id`
- Test RLS by querying as an unauthenticated user — should return zero rows.

## Input Validation

- Tab URLs: validate format before inserting. Reject anything that isn't http/https.
- Tab titles: sanitize HTML entities. No raw HTML stored in the database.
- Notes: plain text only. Strip any HTML tags before saving.
- Import parser: handle malformed lines gracefully — skip them, don't crash.

## Frontend Safety

- No sensitive data in URL query parameters.
- Supabase auth tokens are stored in httpOnly cookies via Supabase's built-in auth, not manually in localStorage.
- CORS is handled by Supabase — do not add custom CORS headers.

## Before Completing Any Task

Ask yourself: "If User A's auth token were somehow used by User B, could User B see User A's data?" If yes, your RLS policy is wrong.
