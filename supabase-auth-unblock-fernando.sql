-- ACTIVA CRM - Desbloqueo puntual de login para el usuario administrador.
-- Ejecutar una sola vez en Supabase SQL Editor.
-- Esto confirma el correo existente y asegura que exista el perfil en public.users.

update auth.users
set
  email_confirmed_at = coalesce(email_confirmed_at, now()),
  confirmed_at = coalesce(confirmed_at, now()),
  updated_at = now()
where lower(email) = 'fernanflores919@gmail.com';

insert into public.users (id, name, email, role, plan, created_by, updated_by)
select
  id,
  coalesce(raw_user_meta_data->>'name', 'Fernando Flores'),
  email,
  'admin',
  'basico',
  id,
  id
from auth.users
where lower(email) = 'fernanflores919@gmail.com'
on conflict (id) do update set
  name = excluded.name,
  email = excluded.email,
  role = 'admin',
  updated_at = now(),
  updated_by = excluded.id;
