# Ridemax admin, UI, and database options

## Recommended admin path
Use the custom Next.js admin that now ships with the project.
It already edits the shared content bundle for careers, departments, jobs, events, news, awards, contact settings, and the alternating events-and-awards project list.

## Other admin options
1. Use Supabase Studio for technical content edits while the custom dashboard remains the day-to-day editor.
2. Keep a hybrid workflow: custom admin for content managers, Supabase Studio only for technical maintenance.
3. Normalize the data later into separate tables when reporting or team permissions become more complex.

## Recommended database path
Use Supabase Postgres with the `site_content_bundles` table first.
That lets the app read and write one jsonb bundle without forcing a broad rewrite or a large initial schema.

## When to normalize into more tables
Normalize earlier if you need any of the following:
1. Multi-step approvals for jobs or events.
2. Advanced reporting by department, event status, or campaign type.
3. Multiple admin roles with very specific edit permissions.

## Security options for admin and public job search
1. Current implementation: environment-based admin password gate plus published-only public job/event visibility.
2. Better production option: Supabase Auth with admin roles and row-level security.
3. Best long-term option: Supabase Auth plus audit logging and role-based write permissions.

## Supabase environment variables
Set these in your deployment environment:
- `NEXT_PUBLIC_SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`
- `RIDEMAX_ADMIN_PASSWORD`

## Current contact flow
The About Us contact form writes to `contact_messages` in Supabase when credentials are configured.
Without Supabase credentials, it falls back to `data/contact-messages.json` for local development.
