-- ACTIVA CRM - Supabase production baseline
-- Run this in Supabase SQL Editor after creating the project.
-- Never expose the service_role key in the frontend.

create extension if not exists pgcrypto;

do $$ begin
  create type public.user_role as enum ('admin', 'ventas', 'produccion', 'empaque');
exception when duplicate_object then null;
end $$;

do $$ begin
  create type public.commercial_status as enum ('Nuevo', 'En conversacion', 'Interesado', 'Cotizado', 'Pendiente de pago', 'Vendido', 'Perdido', 'Recuperar despues');
exception when duplicate_object then null;
end $$;

do $$ begin
  create type public.order_status as enum ('borrador', 'aprobado', 'produccion', 'listo_entrega', 'entregado', 'cancelado');
exception when duplicate_object then null;
end $$;

create or replace function public.touch_updated_at()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  new.updated_at = now();
  new.updated_by = auth.uid();
  return new;
end;
$$;

create table if not exists public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  name text not null,
  email text not null unique,
  role public.user_role not null default 'admin',
  plan text not null default 'basico' check (plan in ('basico', 'pro', 'agencia')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  created_by uuid references auth.users(id),
  updated_by uuid references auth.users(id)
);

create or replace function public.current_user_role()
returns public.user_role
language sql
stable
security definer
set search_path = public
as $$
  select role from public.users where id = auth.uid()
$$;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select coalesce(public.current_user_role() = 'admin', false)
$$;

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

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.users (id, name, email, role, created_by, updated_by)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'name', split_part(new.email, '@', 1), 'Usuario'),
    new.email,
    coalesce((new.raw_user_meta_data->>'role')::public.user_role, 'admin'),
    new.id,
    new.id
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

create table if not exists public.internal_tags (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  name text not null,
  color text not null default 'blue',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  created_by uuid references auth.users(id),
  updated_by uuid references auth.users(id)
);

create table if not exists public.clients (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  name text not null,
  phone text not null,
  source text not null check (source in ('WhatsApp', 'Facebook', 'Instagram', 'Referido', 'Otro')),
  product_interest text,
  status text not null check (status in ('Nuevo', 'En conversación', 'Interesado', 'Cotizado', 'Pendiente de pago', 'Vendido', 'Perdido', 'Recuperar después')),
  interest_level text not null check (interest_level in ('Frío', 'Tibio', 'Caliente')),
  tag_id uuid references public.internal_tags(id) on delete set null,
  whatsapp_contact_id text,
  whatsapp_last_message_at timestamptz,
  estimated_value numeric(12, 2) default 0,
  first_contact_date date,
  last_contact_date date,
  next_follow_up_date date,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  created_by uuid references auth.users(id),
  updated_by uuid references auth.users(id)
);

create table if not exists public.follow_ups (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  client_id uuid not null references public.clients(id) on delete cascade,
  title text not null,
  description text,
  due_date date not null,
  status text not null default 'Pendiente' check (status in ('Pendiente', 'Realizado')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  completed_at timestamptz,
  created_by uuid references auth.users(id),
  updated_by uuid references auth.users(id)
);

create table if not exists public.templates (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.users(id) on delete cascade,
  category text not null,
  title text not null,
  message text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  created_by uuid references auth.users(id),
  updated_by uuid references auth.users(id)
);

create table if not exists public.notes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  client_id uuid not null references public.clients(id) on delete cascade,
  note text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  created_by uuid references auth.users(id),
  updated_by uuid references auth.users(id)
);

create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  client_id uuid not null references public.clients(id) on delete cascade,
  whatsapp_message_id text,
  direction text not null check (direction in ('in', 'out')),
  text text not null,
  read boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  created_by uuid references auth.users(id),
  updated_by uuid references auth.users(id)
);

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

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  name text not null,
  sku text,
  category text,
  price numeric(12, 2) default 0,
  stock integer not null default 0,
  min_stock integer not null default 0,
  status text not null default 'Activo',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  created_by uuid references auth.users(id),
  updated_by uuid references auth.users(id)
);

create table if not exists public.quotations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  client_id uuid not null references public.clients(id) on delete cascade,
  status text not null default 'borrador' check (status in ('borrador', 'enviada', 'aprobada', 'rechazada', 'vencida')),
  total numeric(12, 2) not null default 0,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  created_by uuid references auth.users(id),
  updated_by uuid references auth.users(id)
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  client_id uuid not null references public.clients(id) on delete cascade,
  quotation_id uuid references public.quotations(id) on delete set null,
  status public.order_status not null default 'borrador',
  total numeric(12, 2) not null default 0,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  created_by uuid references auth.users(id),
  updated_by uuid references auth.users(id)
);

create table if not exists public.change_history (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.users(id) on delete set null,
  table_name text not null,
  record_id uuid,
  action text not null check (action in ('insert', 'update', 'delete')),
  old_data jsonb,
  new_data jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  created_by uuid references auth.users(id),
  updated_by uuid references auth.users(id)
);

create index if not exists clients_user_status_idx on public.clients(user_id, status);
create index if not exists clients_user_interest_idx on public.clients(user_id, interest_level);
create index if not exists clients_user_tag_idx on public.clients(user_id, tag_id);
create index if not exists follow_ups_due_idx on public.follow_ups(user_id, due_date, status);
create index if not exists notes_client_idx on public.notes(client_id, created_at desc);
create index if not exists messages_client_idx on public.messages(client_id, created_at desc);
create index if not exists whatsapp_connections_user_idx on public.whatsapp_connections(user_id, status);
create index if not exists whatsapp_webhook_events_connection_idx on public.whatsapp_webhook_events(whatsapp_connection_id, created_at desc);
create index if not exists products_user_idx on public.products(user_id, status);
create index if not exists quotations_user_status_idx on public.quotations(user_id, status);
create index if not exists orders_user_status_idx on public.orders(user_id, status);
create index if not exists change_history_user_idx on public.change_history(user_id, created_at desc);

drop trigger if exists users_touch_updated_at on public.users;
create trigger users_touch_updated_at before update on public.users for each row execute function public.touch_updated_at();
drop trigger if exists internal_tags_touch_updated_at on public.internal_tags;
create trigger internal_tags_touch_updated_at before update on public.internal_tags for each row execute function public.touch_updated_at();
drop trigger if exists clients_touch_updated_at on public.clients;
create trigger clients_touch_updated_at before update on public.clients for each row execute function public.touch_updated_at();
drop trigger if exists follow_ups_touch_updated_at on public.follow_ups;
create trigger follow_ups_touch_updated_at before update on public.follow_ups for each row execute function public.touch_updated_at();
drop trigger if exists templates_touch_updated_at on public.templates;
create trigger templates_touch_updated_at before update on public.templates for each row execute function public.touch_updated_at();
drop trigger if exists notes_touch_updated_at on public.notes;
create trigger notes_touch_updated_at before update on public.notes for each row execute function public.touch_updated_at();
drop trigger if exists messages_touch_updated_at on public.messages;
create trigger messages_touch_updated_at before update on public.messages for each row execute function public.touch_updated_at();
drop trigger if exists whatsapp_connections_touch_updated_at on public.whatsapp_connections;
create trigger whatsapp_connections_touch_updated_at before update on public.whatsapp_connections for each row execute function public.touch_updated_at();
drop trigger if exists whatsapp_webhook_events_touch_updated_at on public.whatsapp_webhook_events;
create trigger whatsapp_webhook_events_touch_updated_at before update on public.whatsapp_webhook_events for each row execute function public.touch_updated_at();
drop trigger if exists products_touch_updated_at on public.products;
create trigger products_touch_updated_at before update on public.products for each row execute function public.touch_updated_at();
drop trigger if exists quotations_touch_updated_at on public.quotations;
create trigger quotations_touch_updated_at before update on public.quotations for each row execute function public.touch_updated_at();
drop trigger if exists orders_touch_updated_at on public.orders;
create trigger orders_touch_updated_at before update on public.orders for each row execute function public.touch_updated_at();
drop trigger if exists change_history_touch_updated_at on public.change_history;
create trigger change_history_touch_updated_at before update on public.change_history for each row execute function public.touch_updated_at();

alter table public.users enable row level security;
alter table public.internal_tags enable row level security;
alter table public.clients enable row level security;
alter table public.follow_ups enable row level security;
alter table public.templates enable row level security;
alter table public.notes enable row level security;
alter table public.messages enable row level security;
alter table public.whatsapp_connections enable row level security;
alter table public.whatsapp_webhook_events enable row level security;
alter table public.products enable row level security;
alter table public.quotations enable row level security;
alter table public.orders enable row level security;
alter table public.change_history enable row level security;
alter table public.users force row level security;
alter table public.internal_tags force row level security;
alter table public.clients force row level security;
alter table public.follow_ups force row level security;
alter table public.templates force row level security;
alter table public.notes force row level security;
alter table public.messages force row level security;
alter table public.whatsapp_connections force row level security;
alter table public.whatsapp_webhook_events force row level security;
alter table public.products force row level security;
alter table public.quotations force row level security;
alter table public.orders force row level security;
alter table public.change_history force row level security;

-- Production hardening for MVP SaaS:
-- Until ACTIVA has a business/account membership table, never let one user's role
-- open rows that belong to another user. Roles are enforced inside the owner scope.
create or replace function public.set_owner_fields()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.user_id is null then
    new.user_id = auth.uid();
  end if;
  if new.created_by is null then
    new.created_by = auth.uid();
  end if;
  if new.updated_by is null then
    new.updated_by = auth.uid();
  end if;
  return new;
end;
$$;

drop trigger if exists internal_tags_set_owner on public.internal_tags;
create trigger internal_tags_set_owner before insert on public.internal_tags for each row execute function public.set_owner_fields();
drop trigger if exists clients_set_owner on public.clients;
create trigger clients_set_owner before insert on public.clients for each row execute function public.set_owner_fields();
drop trigger if exists follow_ups_set_owner on public.follow_ups;
create trigger follow_ups_set_owner before insert on public.follow_ups for each row execute function public.set_owner_fields();
drop trigger if exists notes_set_owner on public.notes;
create trigger notes_set_owner before insert on public.notes for each row execute function public.set_owner_fields();
drop trigger if exists messages_set_owner on public.messages;
create trigger messages_set_owner before insert on public.messages for each row execute function public.set_owner_fields();
drop trigger if exists whatsapp_connections_set_owner on public.whatsapp_connections;
create trigger whatsapp_connections_set_owner before insert on public.whatsapp_connections for each row execute function public.set_owner_fields();
drop trigger if exists products_set_owner on public.products;
create trigger products_set_owner before insert on public.products for each row execute function public.set_owner_fields();
drop trigger if exists quotations_set_owner on public.quotations;
create trigger quotations_set_owner before insert on public.quotations for each row execute function public.set_owner_fields();
drop trigger if exists orders_set_owner on public.orders;
create trigger orders_set_owner before insert on public.orders for each row execute function public.set_owner_fields();
drop trigger if exists change_history_set_owner on public.change_history;
create trigger change_history_set_owner before insert on public.change_history for each row execute function public.set_owner_fields();

drop policy if exists users_select_self_or_admin on public.users;
drop policy if exists users_update_self_or_admin on public.users;
drop policy if exists users_admin_delete on public.users;
drop policy if exists users_select_self on public.users;
drop policy if exists users_update_self on public.users;
create policy users_select_self on public.users for select using (id = auth.uid());
create policy users_update_self on public.users for update using (id = auth.uid()) with check (id = auth.uid());

drop policy if exists own_rows_select on public.internal_tags;
drop policy if exists own_rows_insert on public.internal_tags;
drop policy if exists own_rows_update on public.internal_tags;
drop policy if exists own_rows_delete on public.internal_tags;
drop policy if exists internal_tags_owner_select on public.internal_tags;
drop policy if exists internal_tags_owner_insert on public.internal_tags;
drop policy if exists internal_tags_owner_update on public.internal_tags;
drop policy if exists internal_tags_owner_delete on public.internal_tags;
create policy internal_tags_owner_select on public.internal_tags for select using (user_id = auth.uid());
create policy internal_tags_owner_insert on public.internal_tags for insert with check (user_id = auth.uid());
create policy internal_tags_owner_update on public.internal_tags for update using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy internal_tags_owner_delete on public.internal_tags for delete using (user_id = auth.uid());

drop policy if exists clients_sales_select on public.clients;
drop policy if exists clients_sales_insert on public.clients;
drop policy if exists clients_sales_update on public.clients;
drop policy if exists clients_admin_delete on public.clients;
drop policy if exists clients_owner_sales_select on public.clients;
drop policy if exists clients_owner_sales_insert on public.clients;
drop policy if exists clients_owner_sales_update on public.clients;
drop policy if exists clients_owner_admin_delete on public.clients;
create policy clients_owner_sales_select on public.clients for select using (user_id = auth.uid() and public.current_user_role() in ('admin', 'ventas'));
create policy clients_owner_sales_insert on public.clients for insert with check (user_id = auth.uid() and public.current_user_role() in ('admin', 'ventas'));
create policy clients_owner_sales_update on public.clients for update using (user_id = auth.uid() and public.current_user_role() in ('admin', 'ventas')) with check (user_id = auth.uid() and public.current_user_role() in ('admin', 'ventas'));
create policy clients_owner_admin_delete on public.clients for delete using (user_id = auth.uid() and public.current_user_role() = 'admin');

drop policy if exists follow_ups_sales_select on public.follow_ups;
drop policy if exists follow_ups_sales_insert on public.follow_ups;
drop policy if exists follow_ups_sales_update on public.follow_ups;
drop policy if exists follow_ups_admin_delete on public.follow_ups;
drop policy if exists follow_ups_owner_sales_select on public.follow_ups;
drop policy if exists follow_ups_owner_sales_insert on public.follow_ups;
drop policy if exists follow_ups_owner_sales_update on public.follow_ups;
drop policy if exists follow_ups_owner_admin_delete on public.follow_ups;
create policy follow_ups_owner_sales_select on public.follow_ups for select using (user_id = auth.uid() and public.current_user_role() in ('admin', 'ventas'));
create policy follow_ups_owner_sales_insert on public.follow_ups for insert with check (user_id = auth.uid() and public.current_user_role() in ('admin', 'ventas'));
create policy follow_ups_owner_sales_update on public.follow_ups for update using (user_id = auth.uid() and public.current_user_role() in ('admin', 'ventas')) with check (user_id = auth.uid() and public.current_user_role() in ('admin', 'ventas'));
create policy follow_ups_owner_admin_delete on public.follow_ups for delete using (user_id = auth.uid() and public.current_user_role() = 'admin');

drop policy if exists templates_auth_select on public.templates;
drop policy if exists templates_admin_write on public.templates;
drop policy if exists templates_auth_select_safe on public.templates;
drop policy if exists templates_owner_admin_write on public.templates;
create policy templates_auth_select_safe on public.templates for select using (user_id is null or user_id = auth.uid());
create policy templates_owner_admin_write on public.templates for all using (user_id = auth.uid() and public.current_user_role() = 'admin') with check (user_id = auth.uid() and public.current_user_role() = 'admin');

drop policy if exists notes_sales_select on public.notes;
drop policy if exists notes_sales_insert on public.notes;
drop policy if exists notes_sales_update on public.notes;
drop policy if exists notes_admin_delete on public.notes;
drop policy if exists notes_owner_sales_select on public.notes;
drop policy if exists notes_owner_sales_insert on public.notes;
drop policy if exists notes_owner_sales_update on public.notes;
drop policy if exists notes_owner_admin_delete on public.notes;
create policy notes_owner_sales_select on public.notes for select using (user_id = auth.uid() and public.current_user_role() in ('admin', 'ventas'));
create policy notes_owner_sales_insert on public.notes for insert with check (user_id = auth.uid() and public.current_user_role() in ('admin', 'ventas'));
create policy notes_owner_sales_update on public.notes for update using (user_id = auth.uid() and public.current_user_role() in ('admin', 'ventas')) with check (user_id = auth.uid() and public.current_user_role() in ('admin', 'ventas'));
create policy notes_owner_admin_delete on public.notes for delete using (user_id = auth.uid() and public.current_user_role() = 'admin');

drop policy if exists messages_sales_select on public.messages;
drop policy if exists messages_sales_write on public.messages;
drop policy if exists messages_owner_sales_select on public.messages;
drop policy if exists messages_owner_sales_write on public.messages;
create policy messages_owner_sales_select on public.messages for select using (user_id = auth.uid() and public.current_user_role() in ('admin', 'ventas'));
create policy messages_owner_sales_write on public.messages for all using (user_id = auth.uid() and public.current_user_role() in ('admin', 'ventas')) with check (user_id = auth.uid() and public.current_user_role() in ('admin', 'ventas'));

drop policy if exists whatsapp_connections_owner_admin_select on public.whatsapp_connections;
drop policy if exists whatsapp_connections_owner_admin_write on public.whatsapp_connections;
create policy whatsapp_connections_owner_admin_select on public.whatsapp_connections for select using (user_id = auth.uid() and public.current_user_role() = 'admin');
create policy whatsapp_connections_owner_admin_write on public.whatsapp_connections for all using (user_id = auth.uid() and public.current_user_role() = 'admin') with check (user_id = auth.uid() and public.current_user_role() = 'admin');

drop policy if exists whatsapp_webhook_events_owner_admin_select on public.whatsapp_webhook_events;
create policy whatsapp_webhook_events_owner_admin_select on public.whatsapp_webhook_events for select using (user_id = auth.uid() and public.current_user_role() = 'admin');

drop policy if exists products_staff_select on public.products;
drop policy if exists products_sales_write on public.products;
drop policy if exists products_owner_staff_select on public.products;
drop policy if exists products_owner_sales_write on public.products;
create policy products_owner_staff_select on public.products for select using (user_id = auth.uid() and public.current_user_role() in ('admin', 'ventas', 'produccion', 'empaque'));
create policy products_owner_sales_write on public.products for all using (user_id = auth.uid() and public.current_user_role() in ('admin', 'ventas')) with check (user_id = auth.uid() and public.current_user_role() in ('admin', 'ventas'));

drop policy if exists quotations_sales_select on public.quotations;
drop policy if exists quotations_sales_write on public.quotations;
drop policy if exists quotations_owner_sales_select on public.quotations;
drop policy if exists quotations_owner_sales_write on public.quotations;
create policy quotations_owner_sales_select on public.quotations for select using (user_id = auth.uid() and public.current_user_role() in ('admin', 'ventas'));
create policy quotations_owner_sales_write on public.quotations for all using (user_id = auth.uid() and public.current_user_role() in ('admin', 'ventas')) with check (user_id = auth.uid() and public.current_user_role() in ('admin', 'ventas'));

drop policy if exists orders_role_select on public.orders;
drop policy if exists orders_sales_insert on public.orders;
drop policy if exists orders_role_update on public.orders;
drop policy if exists orders_admin_delete on public.orders;
drop policy if exists orders_owner_role_select on public.orders;
drop policy if exists orders_owner_sales_insert on public.orders;
drop policy if exists orders_owner_role_update on public.orders;
drop policy if exists orders_owner_admin_delete on public.orders;
create policy orders_owner_role_select on public.orders for select using (
  user_id = auth.uid()
  and (
    public.current_user_role() in ('admin', 'ventas')
    or (public.current_user_role() = 'produccion' and status in ('aprobado', 'produccion'))
    or (public.current_user_role() = 'empaque' and status in ('listo_entrega', 'entregado'))
  )
);
create policy orders_owner_sales_insert on public.orders for insert with check (user_id = auth.uid() and public.current_user_role() in ('admin', 'ventas'));
create policy orders_owner_role_update on public.orders for update using (
  user_id = auth.uid()
  and (
    public.current_user_role() in ('admin', 'ventas')
    or (public.current_user_role() = 'produccion' and status in ('aprobado', 'produccion'))
    or (public.current_user_role() = 'empaque' and status in ('listo_entrega', 'entregado'))
  )
) with check (
  user_id = auth.uid()
  and (
    public.current_user_role() in ('admin', 'ventas')
    or (public.current_user_role() = 'produccion' and status in ('aprobado', 'produccion'))
    or (public.current_user_role() = 'empaque' and status in ('listo_entrega', 'entregado'))
  )
);
create policy orders_owner_admin_delete on public.orders for delete using (user_id = auth.uid() and public.current_user_role() = 'admin');

drop policy if exists change_history_admin_select on public.change_history;
drop policy if exists change_history_admin_insert on public.change_history;
drop policy if exists change_history_owner_admin_select on public.change_history;
drop policy if exists change_history_owner_admin_insert on public.change_history;
create policy change_history_owner_admin_select on public.change_history for select using (user_id = auth.uid() and public.current_user_role() = 'admin');
create policy change_history_owner_admin_insert on public.change_history for insert with check (user_id = auth.uid() and public.current_user_role() = 'admin');

-- API grants:
-- RLS decides which rows each signed-in user can access. These grants only allow
-- authenticated users to reach the protected tables through Supabase APIs.
grant usage on schema public to anon, authenticated;

grant select, insert, update, delete on table
  public.users,
  public.internal_tags,
  public.clients,
  public.follow_ups,
  public.templates,
  public.notes,
  public.messages,
  public.whatsapp_connections,
  public.whatsapp_webhook_events,
  public.products,
  public.quotations,
  public.orders,
  public.change_history
to authenticated;

grant execute on function public.current_user_role() to authenticated;
grant execute on function public.is_admin() to authenticated;
grant execute on function public.ensure_current_user_profile(text) to authenticated;
