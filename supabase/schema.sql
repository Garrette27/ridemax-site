-- Ridemax Supabase schema
-- The app is prepared to read and write a single content bundle row plus contact messages.
-- This keeps the first admin iteration deep and simple while leaving room to normalize later.

create extension if not exists pgcrypto;

create table if not exists public.site_content_bundles (
  id text primary key,
  content jsonb not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  first_name text not null,
  last_name text not null default '',
  email text not null,
  message text not null,
  created_at timestamptz not null default now()
);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_site_content_bundles_updated_at on public.site_content_bundles;
create trigger trg_site_content_bundles_updated_at
before update on public.site_content_bundles
for each row
execute function public.set_updated_at();

insert into public.site_content_bundles (id, content)
values ('primary', '{}'::jsonb)
on conflict (id) do nothing;

alter table public.site_content_bundles enable row level security;
alter table public.contact_messages enable row level security;

-- Public visitors may submit contact messages, but only authenticated admins should read them.
drop policy if exists "contact_messages_public_insert" on public.contact_messages;
create policy "contact_messages_public_insert"
on public.contact_messages
for insert
to anon, authenticated
with check (true);

drop policy if exists "contact_messages_admin_read" on public.contact_messages;
create policy "contact_messages_admin_read"
on public.contact_messages
for select
to authenticated
using (auth.role() = 'authenticated');

-- Content bundle is read and written by the server-side service role in the app.
drop policy if exists "site_content_authenticated_read" on public.site_content_bundles;
create policy "site_content_authenticated_read"
on public.site_content_bundles
for select
to authenticated
using (auth.role() = 'authenticated');

drop policy if exists "site_content_authenticated_write" on public.site_content_bundles;
create policy "site_content_authenticated_write"
on public.site_content_bundles
for all
to authenticated
using (auth.role() = 'authenticated')
with check (auth.role() = 'authenticated');
