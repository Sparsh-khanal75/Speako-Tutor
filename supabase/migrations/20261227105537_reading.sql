-- Marking a lesson as read saves an attempt with no answers.
alter table public.lesson_attempts drop constraint lesson_attempts_total_check;
alter table public.lesson_attempts add constraint lesson_attempts_total_check check (total >= 0);

-- Reading earns 10 XP once per lesson. Practice keeps its own rule.
-- Both match src/lib/progress.ts.
create or replace function public.get_progress() returns jsonb
language sql stable security invoker set search_path = '' as $$
  select jsonb_build_object(
    'xp', (select coalesce(sum(10 + correct) filter (where total > 0), 0)
        + 10 * count(distinct lesson_id) filter (where total = 0) from public.lesson_attempts),
    'days', (select coalesce(jsonb_agg(distinct day), '[]') from public.lesson_attempts),
    'read', (select coalesce(jsonb_agg(distinct lesson_id), '[]') from public.lesson_attempts where total = 0),
    'best', (select coalesce(jsonb_object_agg(b.lesson_id,
        jsonb_build_object('correct', b.correct, 'total', b.total)), '{}')
      from (select distinct on (lesson_id) lesson_id, correct, total
        from public.lesson_attempts where total > 0 order by lesson_id, correct desc) b)
  );
$$;
