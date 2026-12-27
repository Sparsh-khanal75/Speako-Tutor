-- The learner's own calendar day, sent by the browser. Streaks count these.
alter table public.lesson_attempts add column day date;
update public.lesson_attempts set day = (completed_at at time zone 'Asia/Kathmandu')::date;
alter table public.lesson_attempts
  alter column day set default current_date,
  alter column day set not null;

-- Same as before, plus the day. It has a default, so older callers still work.
drop function public.record_attempt(uuid, text, jsonb);
create function public.record_attempt(p_id uuid, p_lesson_id text, p_answers jsonb, p_day date default null)
returns void language plpgsql security invoker set search_path = '' as $$
begin
  if exists (select 1 from public.lesson_attempts where id = p_id) then
    return;
  end if;
  insert into public.lesson_attempts (id, lesson_id, correct, total, day)
  select p_id, p_lesson_id, count(*) filter (where (a ->> 'correct')::boolean), count(*),
    -- Somewhere it is already tomorrow, but never later than that.
    least(coalesce(p_day, current_date), current_date + 1)
  from jsonb_array_elements(p_answers) a;
  insert into public.exercise_answers (attempt_id, exercise_id, answer, correct)
  select p_id, a ->> 'exercise_id', a -> 'answer', (a ->> 'correct')::boolean
  from jsonb_array_elements(p_answers) a;
end $$;
revoke execute on function public.record_attempt(uuid, text, jsonb, date) from public, anon;
grant execute on function public.record_attempt(uuid, text, jsonb, date) to authenticated;

-- Everything the lessons page shows, in one call. Policies limit it to the caller's rows.
-- XP uses the same rule as attemptXp() in src/lib/progress.ts.
create function public.get_progress() returns jsonb
language sql stable security invoker set search_path = '' as $$
  select jsonb_build_object(
    'xp', (select coalesce(sum(10 + correct), 0) from public.lesson_attempts),
    'days', (select coalesce(jsonb_agg(distinct day), '[]') from public.lesson_attempts),
    'best', (select coalesce(jsonb_object_agg(b.lesson_id,
        jsonb_build_object('correct', b.correct, 'total', b.total)), '{}')
      from (select distinct on (lesson_id) lesson_id, correct, total
        from public.lesson_attempts order by lesson_id, correct desc) b)
  );
$$;
revoke execute on function public.get_progress() from public, anon;
grant execute on function public.get_progress() to authenticated;
