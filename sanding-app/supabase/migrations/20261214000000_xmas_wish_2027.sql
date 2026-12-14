-- Christmas card Secret Santa: each person's wish for 2027 (2026-12-14).
-- Written when they join (required in the form) or later from their private page.
-- Read only by the person themselves and by the person who drew them; the organiser view never selects it.
-- The app keeps working before this runs: joins still succeed, the wish is just not stored (an error is logged).
alter table public.xmas_members
  add column if not exists wish_2027 text not null default '' check (char_length(wish_2027) <= 300);
