-- Christmas party card with a Secret Santa exchange (2026-12-11). Separate tables: nothing here touches
-- orders, rsvps or any wedding card. Only the service role (server routes) can read or write them; the
-- organiser key is stored as a hash, and receivers are never sent to the organiser or the public card.

create table public.xmas_events (
  id          text primary key check (id ~ '^[a-z0-9]{10}$'),
  key_hash    text not null unique,
  details     jsonb not null default '{}'::jsonb,
  headcount   int check (headcount between 2 and 200),
  auto_draw   boolean not null default true,
  drawn_at    timestamptz,
  draw_round  int not null default 0,
  created_at  timestamptz not null default now()
);

create table public.xmas_members (
  id          uuid primary key,
  event_id    text not null references public.xmas_events(id) on delete cascade,
  name        text not null check (char_length(name) between 2 and 40),
  wish        text not null default '' check (char_length(wish) <= 300),
  token       text not null unique check (token ~ '^[A-Za-z0-9]{32}$'),
  receiver_id uuid references public.xmas_members(id) on delete set null,
  created_at  timestamptz not null default now()
);
create unique index xmas_members_name_idx on public.xmas_members(event_id, lower(name));
create index xmas_members_event_idx on public.xmas_members(event_id, created_at);

alter table public.xmas_events  enable row level security;
alter table public.xmas_members enable row level security;
revoke all on public.xmas_events, public.xmas_members from anon, authenticated;
grant select, insert, update, delete on public.xmas_events, public.xmas_members to service_role;

-- Join, unless the draw is done or the name is taken. Locks the event row so a join cannot slip in
-- between the draw reading the member list and writing the receivers.
create or replace function public.xmas_join(p_id uuid, p_event text, p_name text, p_wish text, p_token text)
returns text language plpgsql security definer set search_path = public as $$
declare ev xmas_events;
begin
  select * into ev from xmas_events where id = p_event for update;
  if not found or ev.drawn_at is not null then return 'drawn'; end if;
  if exists (select 1 from xmas_members where event_id = p_event and lower(name) = lower(p_name)) then return 'dup'; end if;
  insert into xmas_members(id, event_id, name, wish, token) values (p_id, p_event, p_name, p_wish, p_token);
  return 'ok';
end $$;

-- Writes every receiver and the draw time at once, only if drawn_at still equals p_expect (null for the
-- first draw, the previous time for a confirmed redraw) and the pairs cover exactly the current members.
create or replace function public.xmas_apply_draw(p_event text, p_pairs jsonb, p_drawn_at timestamptz, p_expect timestamptz)
returns boolean language plpgsql security definer set search_path = public as $$
declare ev xmas_events; n int; m int;
begin
  select * into ev from xmas_events where id = p_event for update;
  if not found or ev.drawn_at is distinct from p_expect then return false; end if;
  select count(*) into n from xmas_members where event_id = p_event;
  select count(*) into m from jsonb_array_elements(p_pairs) p
    join xmas_members g on g.id = (p->>'giverId')::uuid and g.event_id = p_event
    join xmas_members r on r.id = (p->>'receiverId')::uuid and r.event_id = p_event
    where g.id <> r.id;
  if n < 2 or m <> n or jsonb_array_length(p_pairs) <> n then return false; end if;
  update xmas_members x set receiver_id = (p->>'receiverId')::uuid
    from jsonb_array_elements(p_pairs) p where x.id = (p->>'giverId')::uuid and x.event_id = p_event;
  update xmas_events set drawn_at = p_drawn_at, draw_round = draw_round + 1 where id = p_event;
  return true;
end $$;

revoke execute on function public.xmas_join(uuid,text,text,text,text) from public, anon, authenticated;
revoke execute on function public.xmas_apply_draw(text,jsonb,timestamptz,timestamptz) from public, anon, authenticated;
grant execute on function public.xmas_join(uuid,text,text,text,text) to service_role;
grant execute on function public.xmas_apply_draw(text,jsonb,timestamptz,timestamptz) to service_role;
