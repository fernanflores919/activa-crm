# Fernando Flores — Sitio Premium

Sitio personal de marketing para Fernando Flores (Paid Media Manager &
Community Manager). Next.js 15 + TypeScript + Tailwind CSS v4 + Framer Motion.

Este subproyecto vive dentro de `activa-crm/site` y es completamente
independiente del CRM que está en la raíz del repositorio.

## Desarrollo local

```bash
cd site
npm install
npm run dev
```

Abrir `http://localhost:3000`.

## Variables de entorno

Copiar `.env.example` a `.env.local` y completar con datos reales:

- `NEXT_PUBLIC_WHATSAPP_NUMBER`
- `NEXT_PUBLIC_CALENDLY_URL`
- `NEXT_PUBLIC_SITE_URL`
- `NEXT_PUBLIC_CONTACT_EMAIL`

## Contenido editable antes de publicar

Todo el contenido vive en `src/lib/data/` y `src/lib/constants.ts`:

| Archivo | Qué contiene |
| --- | --- |
| `lib/constants.ts` | WhatsApp, agenda, redes sociales |
| `lib/data/services.ts` | Tarjetas de servicios |
| `lib/data/methodology.ts` | Pasos de la metodología |
| `lib/data/case-studies.ts` | Casos de éxito (contenido placeholder, ver abajo) |
| `lib/data/results.ts` | KPIs agregados del home (cifras placeholder) |
| `lib/data/tools.ts` | Herramientas del stack |
| `lib/data/testimonials.ts` | Testimonios (placeholder, listo para capturas de WhatsApp vía campo `screenshot`) |

**Importante:** los textos en `case-studies.ts` y `results.ts` son
placeholders ("Agregar dato", cifras de ejemplo). Reemplazarlos con
información real y verificada antes de publicar el sitio — no se
inventó ningún resultado atribuido a un cliente real.

## Páginas de casos de éxito

`/casos/[slug]` es una ruta dinámica con `generateStaticParams`, generada a
partir de `case-studies.ts`. Actualmente produce:

- `/casos/geminis`
- `/casos/n4`
- `/casos/belle-ame`
- `/casos/edu-studio`

Para agregar un caso nuevo solo hace falta añadir una entrada al arreglo
`caseStudies` — no se necesita tocar la ruta ni el layout.

## Deploy en Netlify

Este directorio es un subproyecto dentro de un monorepo. En Netlify:

1. Crear un **sitio nuevo** (no reutilizar el del CRM).
2. **Base directory**: `site`
3. El `netlify.toml` de esta carpeta ya define `build.command`,
   `publish` y el plugin `@netlify/plugin-nextjs`.
4. Configurar las variables de entorno de la sección anterior en Netlify.

## Stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS v4
- Framer Motion
- Lucide Icons
