-- Local development only: the roles and schema that hosted Supabase already provides.
create role anon nologin noinherit;
create role authenticated nologin noinherit;
create role service_role nologin noinherit bypassrls;
create role authenticator login noinherit password 'local-dev-only';
grant anon, authenticated, service_role to authenticator;
create role supabase_auth_admin login createrole noinherit password 'local-dev-only';
create schema auth authorization supabase_auth_admin;
grant usage on schema auth to anon, authenticated, service_role, postgres;
grant usage on schema public to anon, authenticated, service_role;
alter role supabase_auth_admin set search_path = auth;

-- Minimal stand-in for the Supabase Auth tables the app's schema references (hosted Supabase creates the real ones).
create extension if not exists pgcrypto;
create table auth.users (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  encrypted_password text not null,
  raw_user_meta_data jsonb not null default '{}',
  email_confirmed_at timestamptz,
  created_at timestamptz not null default now()
);
create table auth.tokens (token text primary key, user_id uuid not null references auth.users (id) on delete cascade, kind text not null, created_at timestamptz not null default now());
alter table auth.users owner to supabase_auth_admin;
alter table auth.tokens owner to supabase_auth_admin;
-- Same contract as Supabase: the user id comes from the verified JWT claims PostgREST sets per request.
create function auth.uid() returns uuid language sql stable as $$
  select nullif(current_setting('request.jwt.claims', true)::jsonb ->> 'sub', '')::uuid
$$;
grant execute on function auth.uid() to anon, authenticated, service_role;
