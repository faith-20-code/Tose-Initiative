create or replace function public.my_account_type()
returns text language sql stable security definer set search_path = ''
as $$ select account_type from public.profiles where id = (select auth.uid()); $$;

create table public.announcements (
  id uuid primary key default gen_random_uuid(),
  kind text not null default 'announcement' check (kind in ('announcement','cohort_session')),
  title text not null,
  body text,
  audience text[] not null default '{}',   -- account types; empty = everyone
  starts_at timestamptz,                   -- sessions: when it happens
  ends_at timestamptz,
  is_published boolean not null default false,
  created_at timestamptz not null default now()
);
create index on public.announcements (is_published, starts_at);

create table public.session_links (
  announcement_id uuid primary key references public.announcements(id) on delete cascade,
  meet_link text not null
);

create table public.event_signups (
  user_id uuid not null references public.profiles(id) on delete cascade,
  announcement_id uuid not null references public.announcements(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, announcement_id)
);

alter table public.announcements enable row level security;
alter table public.session_links enable row level security;
alter table public.event_signups enable row level security;

-- announcements: published ones for the right audience; admins manage all
create policy "board select" on public.announcements
  for select to authenticated using (
    public.is_admin()
    or (is_published and (audience = '{}' or public.my_account_type() = any(audience))));
create policy "board admin write" on public.announcements
  for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- meet link: only registered users and admins
create policy "link select registered" on public.session_links
  for select to authenticated using (
    public.is_admin()
    or exists (select 1 from public.event_signups s
               where s.announcement_id = session_links.announcement_id
                 and s.user_id = (select auth.uid())));
create policy "link admin write" on public.session_links
  for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- sign-ups: own rows only, and only for published sessions you can see
create policy "signup select own" on public.event_signups
  for select to authenticated using (user_id = (select auth.uid()) or public.is_admin());
create policy "signup insert own" on public.event_signups
  for insert to authenticated with check (
    user_id = (select auth.uid())
    and exists (select 1 from public.announcements a
                where a.id = announcement_id and a.kind = 'cohort_session' and a.is_published));
create policy "signup delete own" on public.event_signups
  for delete to authenticated using (user_id = (select auth.uid()));