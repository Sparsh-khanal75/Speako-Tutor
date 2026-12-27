-- Lesson content lives in src/content. The database holds only learner data.

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text not null default '' check (char_length(display_name) <= 60),
  created_at timestamptz not null default now()
);

create table public.lesson_attempts (
  -- Made in the browser, so sending the same attempt twice stores it once.
  id uuid primary key,
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  lesson_id text not null check (char_length(lesson_id) <= 100),
  correct int not null check (correct >= 0),
  total int not null check (total > 0),
  completed_at timestamptz not null default now(),
  check (correct <= total)
);
create index on public.lesson_attempts (user_id, lesson_id);

-- The first answer to each exercise. Wrong ones will become flashcards.
create table public.exercise_answers (
  attempt_id uuid not null references public.lesson_attempts (id) on delete cascade,
  exercise_id text not null check (char_length(exercise_id) <= 100),
  answer jsonb not null,
  correct boolean not null,
  primary key (attempt_id, exercise_id)
);

alter table public.profiles enable row level security;
alter table public.lesson_attempts enable row level security;
alter table public.exercise_answers enable row level security;

revoke all on public.profiles, public.lesson_attempts, public.exercise_answers
  from anon, authenticated;
grant select, update (display_name) on public.profiles to authenticated;
grant select, insert on public.lesson_attempts, public.exercise_answers to authenticated;

create policy "read own profile" on public.profiles
  for select to authenticated using (id = (select auth.uid()));
create policy "update own profile" on public.profiles
  for update to authenticated
  using (id = (select auth.uid())) with check (id = (select auth.uid()));

create policy "read own attempts" on public.lesson_attempts
  for select to authenticated using (user_id = (select auth.uid()));
create policy "add own attempts" on public.lesson_attempts
  for insert to authenticated with check (user_id = (select auth.uid()));

create policy "read own answers" on public.exercise_answers
  for select to authenticated using (exists (
    select 1 from public.lesson_attempts a
    where a.id = attempt_id and a.user_id = (select auth.uid())));
create policy "add own answers" on public.exercise_answers
  for insert to authenticated with check (exists (
    select 1 from public.lesson_attempts a
    where a.id = attempt_id and a.user_id = (select auth.uid())));

-- Every new account gets a profile.
create function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, left(coalesce(new.raw_user_meta_data ->> 'display_name', ''), 60));
  return new;
end $$;
revoke execute on function public.handle_new_user() from public, anon, authenticated;

create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- Saves an attempt and its answers together. Runs as the caller, so the
-- policies above still apply.
create function public.record_attempt(p_id uuid, p_lesson_id text, p_answers jsonb)
returns void language plpgsql security invoker set search_path = '' as $$
begin
  if exists (select 1 from public.lesson_attempts where id = p_id) then
    return;
  end if;
  insert into public.lesson_attempts (id, lesson_id, correct, total)
  select p_id, p_lesson_id, count(*) filter (where (a ->> 'correct')::boolean), count(*)
  from jsonb_array_elements(p_answers) a;
  insert into public.exercise_answers (attempt_id, exercise_id, answer, correct)
  select p_id, a ->> 'exercise_id', a -> 'answer', (a ->> 'correct')::boolean
  from jsonb_array_elements(p_answers) a;
end $$;
revoke execute on function public.record_attempt(uuid, text, jsonb) from public, anon;
grant execute on function public.record_attempt(uuid, text, jsonb) to authenticated;
