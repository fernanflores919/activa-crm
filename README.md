# ACTIVA CRM

MVP funcional para gestionar ventas por WhatsApp: clientes, estados, seguimientos, plantillas ACTIVA, métricas y botón para abrir WhatsApp con código de Costa Rica `+506`.

## Cómo abrir

Abrí `index.html` directamente en el navegador.

Para produccion en Netlify, revisar `PRODUCCION.md`.

> Nota: la carpeta `site/` contiene un proyecto Next.js separado (sitio
> personal de marketing de Fernando Flores). Es independiente de este CRM;
> ver `site/README.md`.

## Incluye

- Login/registro demo con almacenamiento local y preparacion para Supabase Auth en produccion.
- Landing pública con planes, prueba gratis, FAQ y footer legal.
- Dashboard con métricas y embudo ACTIVA.
- CRUD de clientes.
- Filtros por estado, interés, nombre y teléfono.
- Etiquetas internas con menú desplegable y filtro por etiqueta.
- Ficha de cliente con notas, plantillas recomendadas y WhatsApp.
- Seguimientos vencidos, de hoy y próximos.
- Conector demo con Google Calendar mediante enlace de creación de evento.
- Sistema demo de planes Básico, Pro y Agencia con funciones Pro bloqueadas.
- Inbox ACTIVA demo con mensajes, reglas automáticas y respuesta sugerida.
- Inventario interno con límites por plan.
- Biblioteca de plantillas ACTIVA.
- Configuración inicial.
- Esquema SQL de produccion para Supabase en `supabase-schema.sql`.
- Headers de seguridad y redirects en `netlify.toml`.

## Próximo paso técnico

La app usa `localStorage` como base temporal cuando Supabase no esta configurado. Para finalizar la conexion de datos, reemplazar las funciones del objeto `store` en `app.js` por consultas a:

- `users`
- `clients`
- `follow_ups`
- `templates`
- `notes`
- `internal_tags`
- `messages`
- `products`
- `quotations`
- `orders`
- `change_history`

El conector de Google Calendar del MVP abre un evento prellenado con el seguimiento. Para sincronización real se debe agregar OAuth de Google, guardar tokens por usuario y crear eventos desde el backend.

Para WhatsApp Pro, la ruta recomendada es WhatsApp Business Platform: webhooks para mensajes entrantes, creación automática de clientes, plantillas aprobadas y reglas de automatización. Las etiquetas internas viven en ACTIVA; las etiquetas nativas de WhatsApp deben tratarse como integración Pro según el proveedor/API disponible.

## WhatsApp Business

La base tecnica queda preparada para una conexion oficial por Meta:

- Endpoint de webhook: `/api/whatsapp/webhook`.
- Variables de entorno: `WHATSAPP_VERIFY_TOKEN`, `WHATSAPP_APP_SECRET`, `WHATSAPP_APP_ID`, `WHATSAPP_CONFIG_ID`.
- Para que el webhook cree clientes/mensajes en Supabase: `SUPABASE_SERVICE_ROLE_KEY` solo en Netlify Functions.
- Tablas: `whatsapp_connections` y `whatsapp_webhook_events`.
- Si el proyecto Supabase ya existia antes de este modulo, ejecutar `supabase-whatsapp-addon.sql`.

No se usa una sesion no oficial tipo WhatsApp Web. El camino recomendado es Embedded Signup de Meta / WhatsApp Business Platform.
