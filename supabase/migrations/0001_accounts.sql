-- PolyFive accounts: profiles and synced study state.
-- Targets Supabase (Postgres + Supabase Auth + PostgREST). Apply with the Supabase SQL editor or CLI.
-- Data minimization: no real names, birth dates, school or location. Email lives only in auth.users.

-- Profiles: one row per user, created by trigger when the auth user is created.
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text not null default 'Student' check (char_length(display_name) between 1 and 24),
  age_band text not null check (age_band in ('13plus')),        -- neutral age screen result; under-13 signup is blocked until parental consent exists
  created_at timestamptz not null default now()
);

-- Study state: the same validated document the app keeps in localStorage (progress, tests, bookmarks, misses, preferences).
create table public.user_state (
  user_id uuid primary key references auth.users (id) on delete cascade,
  state jsonb not null check (jsonb_typeof(state) = 'object' and pg_column_size(state) < 1000000),
  rev bigint not null default 1,                                 -- optimistic concurrency: clients update only if rev matches
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.user_state enable row level security;
revoke all on public.profiles, public.user_state from anon, authenticated, public;
grant select, update on public.profiles to authenticated;
grant select, insert, update, delete on public.user_state to authenticated;

-- Each user sees and changes only their own rows.
create policy "own profile read" on public.profiles for select to authenticated using (id = auth.uid());
create policy "own profile update" on public.profiles for update to authenticated using (id = auth.uid()) with check (id = auth.uid());
create policy "own state read" on public.user_state for select to authenticated using (user_id = auth.uid());
create policy "own state insert" on public.user_state for insert to authenticated with check (user_id = auth.uid());
create policy "own state update" on public.user_state for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "own state delete" on public.user_state for delete to authenticated using (user_id = auth.uid());

-- Users may change only their display name.
revoke update on public.profiles from authenticated;
grant update (display_name) on public.profiles to authenticated;

-- Bump rev and updated_at on every state write; the client never sets them.
create function public.bump_state() returns trigger language plpgsql set search_path = '' as $$
begin
  new.updated_at := now();
  new.rev := case when tg_op = 'INSERT' then 1 else old.rev + 1 end;
  return new;
end $$;
create trigger user_state_bump before insert or update on public.user_state for each row execute function public.bump_state();

-- Create the profile at signup. Signup is refused unless the neutral age screen returned 13 or older.
create function public.handle_new_user() returns trigger language plpgsql security definer set search_path = '' as $$
declare band text := new.raw_user_meta_data ->> 'age_band';
        nm text := left(coalesce(nullif(trim(new.raw_user_meta_data ->> 'display_name'), ''), 'Student'), 24);
begin
  if band is distinct from '13plus' then
    raise exception 'signup requires age_band 13plus';
  end if;
  insert into public.profiles (id, display_name, age_band) values (new.id, nm, band);
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

-- Account deletion by the signed-in user. Cascades to profiles and user_state.
create function public.delete_my_account() returns void language sql security definer set search_path = '' as $$
  delete from auth.users where id = auth.uid();
$$;
revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;
