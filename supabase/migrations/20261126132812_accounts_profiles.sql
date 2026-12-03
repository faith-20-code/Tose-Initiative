-- under 18 (or no date of birth) counts as a minor
create or replace function public.is_minor(dob date)
returns boolean language sql stable
as $$ select dob is null or dob > (current_date - interval '18 years')::date; $$;

-- new profile columns
alter table public.profiles
  add column account_type text not null default 'youth'
    check (account_type in ('student','youth','recruiter')),
  add column date_of_birth date,
  add column headline text,
  add column bio text,
  add column avatar_path text,
  add column open_to_opportunities boolean not null default false,
  add column identity_verified boolean not null default false,
  add column is_volunteer_mentor boolean not null default false,
  add column mentor_topics text[] not null default '{}';

-- users may edit only these columns (not date_of_birth, account_type or identity_verified)
revoke update on public.profiles from authenticated;
grant update (full_name, country, nationality, cv_path, onboarded, headline, bio,
  avatar_path, open_to_opportunities, is_volunteer_mentor, mentor_topics)
  on public.profiles to authenticated;

-- minors and recruiters can never be discoverable
create or replace function public.profiles_guard()
returns trigger language plpgsql as $$
begin
  if public.is_minor(new.date_of_birth) or new.account_type = 'recruiter' then
    new.open_to_opportunities := false;
  end if;
  return new;
end;
$$;
create trigger profiles_guard_trg before insert or update on public.profiles
  for each row execute function public.profiles_guard();

-- sign-up trigger now reads name, account type and date of birth
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = ''
as $$
declare
  t text := new.raw_user_meta_data ->> 'account_type';
  dob date;
begin
  if t is null or t not in ('student','youth','recruiter') then t := 'youth'; end if;
  begin dob := (new.raw_user_meta_data ->> 'date_of_birth')::date;
  exception when others then dob := null; end;
  if dob > current_date then dob := null; end if;
  insert into public.profiles (id, full_name, account_type, date_of_birth)
  values (new.id, new.raw_user_meta_data ->> 'full_name', t, dob);
  insert into public.preferences (user_id) values (new.id);
  return new;
end;
$$;

-- recruiter company details
create table public.recruiter_details (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  company_name text not null,
  website text,
  contact_email text,
  verified boolean not null default false,
  created_at timestamptz not null default now()
);
alter table public.recruiter_details enable row level security;
revoke insert, update on public.recruiter_details from authenticated;
grant insert (user_id, company_name, website, contact_email),
      update (company_name, website, contact_email)
  on public.recruiter_details to authenticated;

create policy "recruiter select own or admin" on public.recruiter_details
  for select to authenticated using (user_id = (select auth.uid()) or public.is_admin());
create policy "recruiter insert own" on public.recruiter_details
  for insert to authenticated with check (
    user_id = (select auth.uid())
    and exists (select 1 from public.profiles p
                where p.id = (select auth.uid()) and p.account_type = 'recruiter'));
create policy "recruiter update own" on public.recruiter_details
  for update to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

-- pathways: a user can follow several, one is primary
create table public.user_pathways (
  user_id uuid not null references public.profiles(id) on delete cascade,
  pathway text not null check (pathway in ('study_learn','work','entrepreneurship')),
  is_primary boolean not null default false,
  primary key (user_id, pathway)
);
create unique index one_primary_pathway on public.user_pathways (user_id) where is_primary;
alter table public.user_pathways enable row level security;

create policy "pathways select own" on public.user_pathways
  for select to authenticated using (user_id = (select auth.uid()));
create policy "pathways insert own" on public.user_pathways
  for insert to authenticated with check (user_id = (select auth.uid()));
create policy "pathways update own" on public.user_pathways
  for update to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy "pathways delete own" on public.user_pathways
  for delete to authenticated using (user_id = (select auth.uid()));

-- switch primary pathway (frontend calls this instead of editing rows)
create or replace function public.set_primary_pathway(p text)
returns void language plpgsql set search_path = ''
as $$
begin
  insert into public.user_pathways (user_id, pathway)
  values ((select auth.uid()), p) on conflict do nothing;
  update public.user_pathways set is_primary = false
    where user_id = (select auth.uid()) and pathway <> p and is_primary;
  update public.user_pathways set is_primary = true
    where user_id = (select auth.uid()) and pathway = p;
end;
$$;

-- what recruiters may see: adults who opted in, and only to recruiters
create view public.public_profiles as
select p.id, p.full_name, p.headline, p.bio, p.avatar_path,
       p.identity_verified, p.account_type, p.country
from public.profiles p
where p.open_to_opportunities
  and p.account_type <> 'recruiter'
  and not public.is_minor(p.date_of_birth)
  and exists (select 1 from public.profiles me
              where me.id = (select auth.uid()) and me.account_type = 'recruiter');
revoke all on public.public_profiles from anon, authenticated;
grant select on public.public_profiles to authenticated;

-- private avatar bucket: 2 MB images, files under <user_id>/
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('avatars', 'avatars', false, 2097152, array['image/jpeg','image/png','image/webp'])
on conflict (id) do nothing;

create policy "avatars read" on storage.objects
  for select to authenticated using (
    bucket_id = 'avatars' and (
      (storage.foldername(name))[1] = (select auth.uid())::text
      or public.is_admin()
      or exists (select 1 from public.public_profiles pp
                 where pp.id::text = (storage.foldername(name))[1])));
create policy "avatars insert own" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'avatars' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy "avatars update own" on storage.objects
  for update to authenticated
  using (bucket_id = 'avatars' and (storage.foldername(name))[1] = (select auth.uid())::text);
create policy "avatars delete own" on storage.objects
  for delete to authenticated
  using (bucket_id = 'avatars' and (storage.foldername(name))[1] = (select auth.uid())::text);