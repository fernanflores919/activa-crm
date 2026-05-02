# ACTIVA CRM - Produccion MVP

Esta guia deja el demo preparado para operar como MVP con Netlify, Supabase Auth y Supabase Database.

## Netlify / hosting

- Sitio actual: `activa-crm-demo`.
- Publicacion: carpeta raiz `activa-crm`.
- HTTPS/SSL: Netlify lo activa automaticamente en `*.netlify.app` y tambien al conectar dominio propio.
- Dominio: para venta oficial conviene conectar un dominio propio desde Netlify Domain management.
- Configuracion: `netlify.toml` define carpeta publica, funciones, rutas SPA y headers de seguridad.
- Funcion publica: `/api/public-config` entrega solo configuracion publica para el navegador.

## Variables de entorno en Netlify

Configurar en Site configuration > Environment variables:

- `APP_ENV=production`
- `SUPABASE_URL=https://tu-proyecto.supabase.co`
- `SUPABASE_ANON_KEY=anon-public-key`
- `WHATSAPP_VERIFY_TOKEN=token-largo-aleatorio`
- `WHATSAPP_APP_SECRET=meta-app-secret`
- `WHATSAPP_APP_ID=meta-app-id`
- `WHATSAPP_CONFIG_ID=meta-embedded-signup-config-id`
- `SUPABASE_SERVICE_ROLE_KEY=service-role-key-solo-backend`

No configurar ni exponer en frontend:

- claves privadas de WhatsApp, Meta, Stripe, PayPal o cualquier proveedor de pago.

Nota: para procesar webhooks de WhatsApp y escribir mensajes/clientes automaticamente,
`SUPABASE_SERVICE_ROLE_KEY` puede usarse solo en Netlify Functions como secreto de backend,
nunca en `index.html`, `app.js` ni codigo que llegue al navegador.

## Headers de seguridad

Aplicados en `netlify.toml`:

- `Content-Security-Policy`
- `X-Frame-Options`
- `X-Content-Type-Options`
- `Referrer-Policy`
- `Permissions-Policy`
- `Strict-Transport-Security`
- `Cross-Origin-Opener-Policy`
- `Cross-Origin-Resource-Policy`

Nota: el CSP todavia permite `unsafe-inline` porque el MVP usa eventos inline como `onclick`. Antes de escalar, conviene mover esos eventos a listeners en JavaScript y endurecer el CSP.

## Supabase

Pasos:

1. Crear proyecto en Supabase.
2. Activar Supabase Auth con email y password.
3. Ejecutar `supabase-schema.sql` en Supabase SQL Editor.
4. Si el proyecto ya existia antes del modulo WhatsApp, ejecutar tambien `supabase-whatsapp-addon.sql`.
5. Confirmar que RLS este activo y forzado en las tablas publicas.
6. Probar con dos usuarios distintos que uno no pueda ver datos del otro.

Tablas protegidas:

- `users`
- `internal_tags`
- `clients`
- `follow_ups`
- `templates`
- `notes`
- `messages`
- `whatsapp_connections`
- `whatsapp_webhook_events`
- `products`
- `quotations`
- `orders`
- `change_history`

## Politicas RLS aplicadas

- Cada tabla sensible queda amarrada a `user_id = auth.uid()`.
- `admin`: puede gestionar sus propios datos.
- `ventas`: puede trabajar clientes, seguimientos, notas, mensajes, cotizaciones y pedidos propios.
- `produccion`: solo puede ver/actualizar pedidos propios aprobados o en produccion.
- `empaque`: solo puede ver/actualizar pedidos propios listos para entrega o entregados.
- `templates` permite leer plantillas globales con `user_id is null`.
- `change_history` queda visible solo para admin dentro del mismo dueño de datos.
- `whatsapp_connections` queda visible/editable solo para admin del dueño.
- `whatsapp_webhook_events` queda visible solo para admin del dueño.

Importante: para multiusuario real por negocio hace falta agregar una tabla de negocios/equipos, por ejemplo `organizations` y `organization_members`. Mientras eso no exista, no se debe abrir acceso cruzado entre usuarios aunque tengan rol admin.

## Autenticacion

- El login real usa Supabase Auth cuando las variables estan configuradas.
- En produccion, si Supabase no esta configurado, la app no permite entrar al CRM con modo demo local.
- En archivo local o localhost, el modo demo sigue disponible para pruebas.
- Al iniciar, la app revisa sesion activa con Supabase.
- Si no hay sesion, se limpia el usuario local y se muestra la parte publica/login.

## Validacion y proteccion

- Formularios principales limpian texto, telefonos y montos.
- Botones de login se bloquean mientras procesan para evitar doble envio.
- No se guarda informacion bancaria ni tarjetas.
- La clave `service_role` se bloquea si por error se coloca como `SUPABASE_ANON_KEY`.

## Backups y recuperacion

MVP minimo:

- Exportar semanalmente CSV de `clients`, `orders`, `quotations`, `products` y `follow_ups`.
- Antes de cambios grandes, exportar tablas sensibles desde Supabase Table Editor.
- Guardar una copia del SQL de `supabase-schema.sql`.
- Al pasar a plan pago de Supabase, activar backups automaticos y evaluar Point-in-Time Recovery.

## Rendimiento

- Para MVP, Netlify sirve el frontend estatico rapido.
- Al conectar CRUD real, usar paginacion en clientes, pedidos y mensajes.
- No traer todos los clientes o mensajes en una sola consulta cuando haya volumen.
- Mantener indices por `user_id`, estados y fechas de seguimiento.

## Riesgos pendientes antes de lanzamiento oficial

- Falta conectar todo el CRUD local a Supabase.
- Falta modelo multiusuario por negocio/equipo.
- Falta crear app de Meta, configurar Embedded Signup y aprobar permisos de WhatsApp.
- Falta configurar webhook de WhatsApp en Meta con `/api/whatsapp/webhook`.
- Falta auditoria automatica real en `change_history`.
- Falta paginacion real contra Supabase en listas grandes.
- Falta quitar eventos inline para endurecer el CSP.
- Falta probar dominio propio, emails transaccionales y recuperacion de contrasena.
- Falta politica legal final revisada por abogado para terminos, privacidad y uso aceptable.

## Cuando pasar a plan pago

- Netlify: cuando uses dominio critico, mas trafico, equipo colaborando, deploys frecuentes, soporte u observabilidad.
- Supabase: cuando ya haya clientes/pedidos reales diarios, necesites backups automaticos, mas capacidad, logs, soporte o recuperacion punto-en-tiempo.
