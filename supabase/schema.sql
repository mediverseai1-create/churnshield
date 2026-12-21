-- Run in the Supabase SQL editor.
create table if not exists public.accounts (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  name text not null check (char_length(name) between 1 and 120),
  contact_email text,
  arr numeric(12,2) not null default 0 check (arr >= 0),
  renewal_date date,
  logins_30d int not null default 0 check (logins_30d >= 0),
  open_tickets int not null default 0 check (open_tickets >= 0),
  seats_used int not null default 0 check (seats_used >= 0),
  seats_total int not null default 1 check (seats_total >= 1),
  created_at timestamptz not null default now()
);
create index if not exists accounts_owner_idx on public.accounts(owner_id);
alter table public.accounts enable row level security;
create policy "owner select" on public.accounts for select using (owner_id = auth.uid());
create policy "owner insert" on public.accounts for insert with check (owner_id = auth.uid());
create policy "owner update" on public.accounts for update using (owner_id = auth.uid()) with check (owner_id = auth.uid());
create policy "owner delete" on public.accounts for delete using (owner_id = auth.uid());

-- Table privileges for the API roles (RLS still restricts rows to their owner).
grant usage on schema public to authenticated;
grant select, insert, update, delete on public.accounts to authenticated;
