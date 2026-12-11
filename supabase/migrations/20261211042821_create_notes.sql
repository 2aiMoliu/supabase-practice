-- Notes table: one row per note, owned by the user who created it.
create table public.notes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  title text not null check (char_length(title) between 1 and 200),
  body text not null default '',
  created_at timestamptz not null default now()
);

-- Index for the only read pattern: a user's notes, newest first.
create index notes_user_id_created_at_idx
  on public.notes (user_id, created_at desc);

alter table public.notes enable row level security;

revoke all on public.notes from anon;
grant select, insert, update, delete on public.notes to authenticated;

-- Wrap auth.uid() in a subquery so Postgres evaluates it once per query.
create policy "users read own notes"
  on public.notes for select
  to authenticated
  using ((select auth.uid()) = user_id);

create policy "users insert own notes"
  on public.notes for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

create policy "users update own notes"
  on public.notes for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "users delete own notes"
  on public.notes for delete
  to authenticated
  using ((select auth.uid()) = user_id);
