-- ACTIVA CRM - Permisos backend para Netlify Functions.
-- Ejecutar una sola vez en Supabase SQL Editor.
-- Permite que las funciones seguras de Netlify lean/escriban las tablas necesarias.

grant usage on schema public to service_role;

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
to service_role;

grant usage, select on all sequences in schema public to service_role;

alter default privileges in schema public
grant select, insert, update, delete on tables to service_role;
