-- ACTIVA CRM - WhatsApp Business add-on
-- Run this once in Supabase SQL Editor if your project was created before the
-- WhatsApp tables were added to supabase-schema.sql.
-- Never expose SUPABASE_SERVICE_ROLE_KEY in the frontend.

create extension if not exists pgcrypto;

create or replace function public.ensure_current_user_profile(profile_name text default null)
returns public.users
language plpgsql
security definer
set search_path = public, auth
as $$
declare
  result public.users;
begin
  insert into public.users (id, name, email, role, created_by, updated_by)
  values (
    auth.uid(),
    coalesce(nullif(profile_name, ''), split_part((auth.jwt()->>'email'), '@', 1), 'Usuario'),
    auth.jwt()->>'email',
    'admin',
    auth.uid(),
    auth.uid()
  )
  on conflict (id) do update set
    name = coalesce(public.users.name, excluded.name),
    email = coalesce(public.users.email, excluded.email),
    updated_at = now(),
    updated_by = auth.uid()
  returning * into result;

  return result;
end;
$$;

create table if not exists public.whatsapp_connections (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  provider text not null default 'meta' check (provider in ('meta', 'bsp')),
  status text not null default 'not_connected' check (status in ('not_connected', 'pending', 'connected', 'disabled', 'error')),
  business_account_id text,
  phone_number_id text,
  display_phone_number text,
  business_name text,
  connected_at timestamptz,
  last_webhook_at timestamptz,
  error_message text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  created_by uuid references auth.users(id),
  updated_by uuid references auth.users(id)
);

create table if not exists public.whatsapp_webhook_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.users(id) on delete set null,
  whatsapp_connection_id uuid references public.whatsapp_connections(id) on delete set null,
  provider_message_id text,
  event_type text not null,
  payload jsonb not null,
  processed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  created_by uuid references auth.users(id),
  updated_by uuid references auth.users(id)
);

create index if not exists whatsapp_connections_user_idx on public.whatsapp_connections(user_id, status);
create index if not exists whatsapp_connections_phone_number_idx on public.whatsapp_connections(phone_number_id);
create index if not exists whatsapp_webhook_events_connection_idx on public.whatsapp_webhook_events(whatsapp_connection_id, created_at desc);

drop trigger if exists whatsapp_connections_touch_updated_at on public.whatsapp_connections;
create trigger whatsapp_connections_touch_updated_at before update on public.whatsapp_connections for each row execute function public.touch_updated_at();

drop trigger if exists whatsapp_webhook_events_touch_updated_at on public.whatsapp_webhook_events;
create trigger whatsapp_webhook_events_touch_updated_at before update on public.whatsapp_webhook_events for each row execute function public.touch_updated_at();

alter table public.whatsapp_connections enable row level security;
alter table public.whatsapp_webhook_events enable row level security;
alter table public.whatsapp_connections force row level security;
alter table public.whatsapp_webhook_events force row level security;

drop trigger if exists whatsapp_connections_set_owner on public.whatsapp_connections;
create trigger whatsapp_connections_set_owner before insert on public.whatsapp_connections for each row execute function public.set_owner_fields();

drop policy if exists whatsapp_connections_owner_admin_select on public.whatsapp_connections;
drop policy if exists whatsapp_connections_owner_admin_write on public.whatsapp_connections;
create policy whatsapp_connections_owner_admin_select on public.whatsapp_connections for select using (user_id = auth.uid() and public.current_user_role() = 'admin');
create policy whatsapp_connections_owner_admin_write on public.whatsapp_connections for all using (user_id = auth.uid() and public.current_user_role() = 'admin') with check (user_id = auth.uid() and public.current_user_role() = 'admin');

drop policy if exists whatsapp_webhook_events_owner_admin_select on public.whatsapp_webhook_events;
create policy whatsapp_webhook_events_owner_admin_select on public.whatsapp_webhook_events for select using (user_id = auth.uid() and public.current_user_role() = 'admin');

grant select, insert, update, delete on table public.whatsapp_connections to authenticated;
grant select on table public.whatsapp_webhook_events to authenticated;
grant execute on function public.ensure_current_user_profile(text) to authenticated;
