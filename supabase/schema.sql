-- Intern Journal database schema
-- Supabase SQL Editor で実行してください。
-- auth.users は Supabase Auth が自動管理するため、ここでは作成しません。

-- ============================================================
-- companies: ユーザーごとの企業マスタ
-- ============================================================
create table if not exists public.companies (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  industry text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, name)
);

create index if not exists companies_user_id_idx on public.companies(user_id);

-- ============================================================
-- journals: インターン・説明会などの参加記録
-- ============================================================
create table if not exists public.journals (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  company_id uuid not null references public.companies(id) on delete cascade,
  event_date date not null,
  format text not null check (format in ('online', 'offline')),
  content_summary text,
  learnings text,
  impression text,
  aspiration_level smallint check (aspiration_level between 1 and 5),
  culture_level smallint check (culture_level between 1 and 5),
  job_interest_level smallint check (job_interest_level between 1 and 5),
  growth_env_level smallint check (growth_env_level between 1 and 5),
  free_memo text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists journals_user_id_idx on public.journals(user_id);
create index if not exists journals_company_id_idx on public.journals(company_id);
create index if not exists journals_event_date_idx on public.journals(event_date desc);

-- ============================================================
-- updated_at 自動更新
-- ============================================================
create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists companies_set_updated_at on public.companies;
create trigger companies_set_updated_at
  before update on public.companies
  for each row execute function public.set_updated_at();

drop trigger if exists journals_set_updated_at on public.journals;
create trigger journals_set_updated_at
  before update on public.journals
  for each row execute function public.set_updated_at();

-- ============================================================
-- Row Level Security: 自分のデータのみ CRUD 可能
-- ============================================================
alter table public.companies enable row level security;
alter table public.journals enable row level security;

drop policy if exists "companies_select_own" on public.companies;
create policy "companies_select_own" on public.companies
  for select using (auth.uid() = user_id);

drop policy if exists "companies_insert_own" on public.companies;
create policy "companies_insert_own" on public.companies
  for insert with check (auth.uid() = user_id);

drop policy if exists "companies_update_own" on public.companies;
create policy "companies_update_own" on public.companies
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "companies_delete_own" on public.companies;
create policy "companies_delete_own" on public.companies
  for delete using (auth.uid() = user_id);

drop policy if exists "journals_select_own" on public.journals;
create policy "journals_select_own" on public.journals
  for select using (auth.uid() = user_id);

drop policy if exists "journals_insert_own" on public.journals;
create policy "journals_insert_own" on public.journals
  for insert with check (auth.uid() = user_id);

drop policy if exists "journals_update_own" on public.journals;
create policy "journals_update_own" on public.journals
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "journals_delete_own" on public.journals;
create policy "journals_delete_own" on public.journals
  for delete using (auth.uid() = user_id);
