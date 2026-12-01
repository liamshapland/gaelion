-- Gaelion crowd-rarity backend. Paste into Supabase → SQL Editor → Run.

create table if not exists public.answers (
  id          bigint generated always as identity primary key,
  created_at  timestamptz not null default now(),
  day         text not null,          -- YYYY-MM-DD (Kingston time)
  prompt_id   text not null,          -- id from js/prompts.js
  answer_key  text,                   -- matched answer slug, null if not on the list
  raw         text,                   -- matched answer as typed, or the wrong guesses ('a | b') on a miss
  player      text not null,          -- random id stored in the player's browser
  mode        text not null default 'daily'
);

-- One answer per player per prompt per day.
create unique index if not exists answers_one_per_day
  on public.answers (player, day, prompt_id);

create index if not exists answers_prompt_idx on public.answers (prompt_id, answer_key);

alter table public.answers enable row level security;

-- Anyone can submit an answer, with basic size limits. Nobody can read raw rows
-- through the public API (there is no select policy).
drop policy if exists "public can insert answers" on public.answers;
create policy "public can insert answers" on public.answers
  for insert to anon, authenticated
  with check (
    mode = 'daily'
    and char_length(day) = 10
    and char_length(prompt_id) <= 64
    and char_length(coalesce(answer_key, '')) <= 80
    and char_length(coalesce(raw, '')) <= 200
    and char_length(player) <= 64
  );

grant insert on public.answers to anon, authenticated;

-- Aggregated counts only: this is all the game reads.
create or replace function public.get_counts(p_prompt text)
returns table (answer_key text, n bigint)
language sql
stable
security definer
set search_path = public
as $$
  select a.answer_key, count(*)::bigint
  from public.answers a
  where a.prompt_id = p_prompt
    and a.answer_key is not null
  group by a.answer_key;
$$;

revoke all on function public.get_counts(text) from public;
grant execute on function public.get_counts(text) to anon, authenticated;

-- Handy query for you (run in the SQL editor, not exposed to players):
-- answers people typed that aren't on the list yet, most common first.
-- select prompt_id, lower(raw) as typed, count(*)
-- from public.answers where answer_key is null and raw <> ''
-- group by 1, 2 order by 3 desc limit 100;
