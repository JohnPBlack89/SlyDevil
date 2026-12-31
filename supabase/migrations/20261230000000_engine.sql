-- Apply once to a fresh Supabase project. Game definitions use engine names.
begin;

create table public.accounts (
  id uuid primary key references auth.users(id) on delete cascade,
  name text not null check (btrim(name) <> '')
);

create table public.games (
  name text primary key,
  description text not null default '',
  min_players integer not null check (min_players > 0),
  max_players integer not null check (max_players >= min_players)
);

create table public.roles (
  name text primary key,
  description text not null default ''
);

create table public.rules (
  name text primary key,
  rule_type text not null
);

create table public.game_rules (
  game_name text not null references public.games(name) on update cascade on delete cascade,
  rule_name text not null references public.rules(name) on update cascade,
  primary key (game_name, rule_name)
);

create table public.teams (
  name text primary key
);

create table public.abilities (
  name text primary key
);

create table public.goals (
  name text primary key
);

create table public.statuses (
  name text primary key
);

create table public.states (
  name text primary key
);

create table public.rooms (
  id uuid primary key default gen_random_uuid(),
  game_name text not null references public.games(name) on update cascade
);

create table public.players (
  id uuid primary key default gen_random_uuid(),
  room_id uuid not null references public.rooms(id) on delete cascade,
  account_id uuid not null references public.accounts(id) on delete cascade,
  unique (room_id, account_id)
);

create table public.game_roles (
  game_name text not null references public.games(name) on update cascade on delete cascade,
  role_name text not null references public.roles(name) on update cascade,
  primary key (game_name, role_name)
);

create table public.role_teams (
  role_name text not null references public.roles(name) on update cascade on delete cascade,
  team_name text not null references public.teams(name) on update cascade,
  primary key (role_name, team_name)
);

create table public.role_abilities (
  role_name text not null references public.roles(name) on update cascade on delete cascade,
  ability_name text not null references public.abilities(name) on update cascade,
  primary key (role_name, ability_name)
);

create table public.role_goals (
  role_name text not null references public.roles(name) on update cascade on delete cascade,
  goal_name text not null references public.goals(name) on update cascade,
  primary key (role_name, goal_name)
);

create table public.room_states (
  room_id uuid not null references public.rooms(id) on update cascade on delete cascade,
  state_name text not null references public.states(name) on update cascade,
  primary key (room_id, state_name)
);

create table public.room_goals (
  room_id uuid not null references public.rooms(id) on update cascade on delete cascade,
  goal_name text not null references public.goals(name) on update cascade,
  primary key (room_id, goal_name)
);

create table public.player_roles (
  player_id uuid not null references public.players(id) on update cascade on delete cascade,
  role_name text not null references public.roles(name) on update cascade,
  primary key (player_id, role_name)
);

create table public.player_statuses (
  player_id uuid not null references public.players(id) on update cascade on delete cascade,
  status_name text not null references public.statuses(name) on update cascade,
  primary key (player_id, status_name)
);

create table public.player_abilities (
  player_id uuid not null references public.players(id) on update cascade on delete cascade,
  ability_name text not null references public.abilities(name) on update cascade,
  primary key (player_id, ability_name)
);

create index players_by_account on public.players(account_id);

-- Only the trusted backend can access game data, including secret assignments.
alter table public.accounts enable row level security;
alter table public.games enable row level security;
alter table public.roles enable row level security;
alter table public.rules enable row level security;
alter table public.game_rules enable row level security;
alter table public.teams enable row level security;
alter table public.abilities enable row level security;
alter table public.goals enable row level security;
alter table public.statuses enable row level security;
alter table public.states enable row level security;
alter table public.rooms enable row level security;
alter table public.players enable row level security;
alter table public.game_roles enable row level security;
alter table public.role_teams enable row level security;
alter table public.role_abilities enable row level security;
alter table public.role_goals enable row level security;
alter table public.room_states enable row level security;
alter table public.room_goals enable row level security;
alter table public.player_roles enable row level security;
alter table public.player_statuses enable row level security;
alter table public.player_abilities enable row level security;

revoke all on
  public.accounts,
  public.games,
  public.roles,
  public.rules,
  public.game_rules,
  public.teams,
  public.abilities,
  public.goals,
  public.statuses,
  public.states,
  public.rooms,
  public.players,
  public.game_roles,
  public.role_teams,
  public.role_abilities,
  public.role_goals,
  public.room_states,
  public.room_goals,
  public.player_roles,
  public.player_statuses,
  public.player_abilities
from public, anon, authenticated;

grant select, insert, update, delete on
  public.accounts,
  public.games,
  public.roles,
  public.rules,
  public.game_rules,
  public.teams,
  public.abilities,
  public.goals,
  public.statuses,
  public.states,
  public.rooms,
  public.players,
  public.game_roles,
  public.role_teams,
  public.role_abilities,
  public.role_goals,
  public.room_states,
  public.room_goals,
  public.player_roles,
  public.player_statuses,
  public.player_abilities
to service_role;

grant select, insert (id, name), update (name) on public.accounts to authenticated;

create policy read_self on public.accounts for select to authenticated
  using (id = (select auth.uid()));
create policy create_self on public.accounts for insert to authenticated
  with check (id = (select auth.uid()));
create policy rename_self on public.accounts for update to authenticated
  using (id = (select auth.uid())) with check (id = (select auth.uid()));

-- Snapshot of src/engine. Ability and goal functions stay in TypeScript.
insert into public.games values
  ('Standard', 'Just a standard game', 5, 12),
  ('Wise Guys', '', 5, 12);
insert into public.roles values
  ('Corrupted Cop', ''),
  ('Devil', 'Choose a living player to attack each night.'),
  ('Oracle', 'See the future, taste the rainbow'),
  ('Villager', 'Just some random lady or dude'),
  ('Warden', 'Savior of... other... people I guess');
insert into public.rules values ('Open Vote', 'voting');
insert into public.teams values ('Evil'), ('Village'), ('outsider');
insert into public.abilities values ('Murder');
insert into public.goals values ('Evil Wins'), ('Town Wins');
insert into public.states values ('Live'), ('Finished');
insert into public.statuses values ('Dead');

insert into public.game_rules values ('Standard', 'Open Vote');
insert into public.game_roles values
  ('Standard', 'Devil'), ('Standard', 'Warden'), ('Standard', 'Oracle'),
  ('Standard', 'Villager'), ('Wise Guys', 'Corrupted Cop');
insert into public.role_teams values
  ('Devil', 'Evil'), ('Warden', 'Village'), ('Oracle', 'Village'), ('Villager', 'Village');
insert into public.role_goals values
  ('Devil', 'Evil Wins'), ('Warden', 'Town Wins'), ('Oracle', 'Town Wins'), ('Villager', 'Town Wins');
insert into public.role_abilities values ('Devil', 'Murder');

commit;
