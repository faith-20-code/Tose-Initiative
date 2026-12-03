-- new kinds
alter table public.opportunities drop constraint opportunities_kind_check;
alter table public.opportunities add constraint opportunities_kind_check
  check (kind in ('scholarship','job','internship','course','cv_class',
                  'volunteering','freelance','apprenticeship','quick_job'));

-- Zimbabwe flag and pathway tags
alter table public.opportunities
  add column is_zimbabwean boolean not null default false,
  add column pathways text[] not null default '{}';
create index on public.opportunities using gin (pathways);

-- feed view: adds status, and RLS still applies to the caller
create view public.opportunities_feed with (security_invoker = true) as
select o.*,
  case
    when o.deadline is not null and o.deadline < current_date then 'closed'
    when o.opens_on is not null and o.opens_on > current_date then 'opening_soon'
    else 'open'
  end as status
from public.opportunities o;
grant select on public.opportunities_feed to authenticated;