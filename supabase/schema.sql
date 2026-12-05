-- GreenChemAI: студент нәтижелеріне арналған Supabase кестесі.
-- Supabase → SQL Editor → осы файлдың мазмұнын қойып, Run басыңыз.
-- Ескерту: алғашқы сынақ кезінде құрылған бос test_results кестесі өшіріледі.

drop table if exists public.test_results;

create table if not exists public.submissions (
  id            text primary key,          -- сайттағы жұмыс ID-і (қайталанбайды)
  created_at    timestamptz not null default now(),
  submitted_at  timestamptz,
  course        text,
  student_name  text,
  student_group text,
  student_email text,
  kind          text,                       -- test | industry | project | case
  item_id       text,
  title         text,
  percent       int,
  score         text,
  passed        boolean,
  attempt       text,
  duration_sec  int,
  summary       text,                       -- мәтіндік толық есеп
  payload       jsonb                       -- барлық жауап (JSON)
);

-- Қауіпсіздік: студенттер (anon) тек жаңа нәтиже ҚОСА алады,
-- ешкімнің нәтижесін оқи да, өзгерте де алмайды.
-- Мұғалім барлық нәтижені Table Editor → submissions бөлімінен көреді.
alter table public.submissions enable row level security;

drop policy if exists "students_insert" on public.submissions;
create policy "students_insert" on public.submissions
  for insert to anon with check (true);

grant insert on public.submissions to anon;

create index if not exists submissions_created_idx on public.submissions (created_at desc);
