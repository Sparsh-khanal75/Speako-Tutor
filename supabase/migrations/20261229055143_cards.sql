-- Flashcard reviews. The cards themselves come from src/content: words of lessons
-- the learner has read, and exercises they got wrong. The next date of a card is
-- worked out from its reviews, so this list is all there is to keep.
create table public.card_reviews (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  card_id text not null check (char_length(card_id) between 1 and 200),
  -- The learner's own calendar day. A card counts once a day: its first answer.
  day date not null,
  knew boolean not null,
  primary key (user_id, card_id, day)
);

alter table public.card_reviews enable row level security;
revoke all on public.card_reviews from anon, authenticated;
grant select, insert on public.card_reviews to authenticated;

create policy "read own reviews" on public.card_reviews
  for select to authenticated using (user_id = (select auth.uid()));
create policy "add own reviews" on public.card_reviews
  for insert to authenticated with check (user_id = (select auth.uid()));

-- Saves a batch. Sending the same review twice stores it once.
create function public.record_reviews(p_reviews jsonb) returns void
language sql security invoker set search_path = '' as $$
  insert into public.card_reviews (card_id, day, knew)
  -- Somewhere it is already tomorrow, but never later than that.
  select r.card, least(r.day, current_date + 1), r.knew
  from jsonb_to_recordset(p_reviews) as r (card text, day date, knew boolean)
  on conflict do nothing;
$$;
revoke execute on function public.record_reviews(jsonb) from public, anon;
grant execute on function public.record_reviews(jsonb) to authenticated;

-- Everything the cards page needs, in one call. Policies limit it to the caller's rows.
create function public.get_cards() returns jsonb
language sql stable security invoker set search_path = '' as $$
  select jsonb_build_object(
    'missed', (select coalesce(jsonb_agg(distinct a.lesson_id || '/' || e.exercise_id), '[]')
      from public.exercise_answers e join public.lesson_attempts a on a.id = e.attempt_id
      where not e.correct),
    'reviews', (select coalesce(jsonb_agg(jsonb_build_object('card', card_id, 'day', day, 'knew', knew)
        order by day), '[]') from public.card_reviews)
  );
$$;
revoke execute on function public.get_cards() from public, anon;
grant execute on function public.get_cards() to authenticated;

-- A day with cards keeps the streak too.
create or replace function public.get_progress() returns jsonb
language sql stable security invoker set search_path = '' as $$
  select jsonb_build_object(
    'xp', (select coalesce(sum(10 + correct) filter (where total > 0), 0)
        + 10 * count(distinct lesson_id) filter (where total = 0) from public.lesson_attempts),
    'days', (select coalesce(jsonb_agg(day), '[]') from (
        select day from public.lesson_attempts union select day from public.card_reviews) d),
    'read', (select coalesce(jsonb_agg(distinct lesson_id), '[]') from public.lesson_attempts where total = 0),
    'best', (select coalesce(jsonb_object_agg(b.lesson_id,
        jsonb_build_object('correct', b.correct, 'total', b.total)), '{}')
      from (select distinct on (lesson_id) lesson_id, correct, total
        from public.lesson_attempts where total > 0 order by lesson_id, correct desc) b)
  );
$$;
