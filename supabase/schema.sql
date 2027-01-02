-- Fullstack Studio: per-user lesson progress.
-- Run once in Supabase Dashboard → SQL Editor.

create table if not exists public.lesson_progress (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  lesson_id text not null check (char_length(lesson_id) between 1 and 200),
  completed_at timestamptz not null default now(),
  primary key (user_id, lesson_id)
);

alter table public.lesson_progress enable row level security;

drop policy if exists "Users read own progress" on public.lesson_progress;
create policy "Users read own progress" on public.lesson_progress
  for select to authenticated using ((select auth.uid()) = user_id);

drop policy if exists "Users add own progress" on public.lesson_progress;
create policy "Users add own progress" on public.lesson_progress
  for insert to authenticated with check ((select auth.uid()) = user_id);

drop policy if exists "Users update own progress" on public.lesson_progress;
create policy "Users update own progress" on public.lesson_progress
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

drop policy if exists "Users remove own progress" on public.lesson_progress;
create policy "Users remove own progress" on public.lesson_progress
  for delete to authenticated using ((select auth.uid()) = user_id);

grant select, insert, update, delete on public.lesson_progress to authenticated;
revoke all on public.lesson_progress from anon;
