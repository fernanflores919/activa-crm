/**
 * Datos editables del sitio. Reemplazar los valores de contacto reales
 * (WhatsApp, agenda, redes) antes de publicar en producción.
 */

const RAW_WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "50688888888";

export const siteConfig = {
  name: "Fernando Flores",
  role: "Paid Media Manager & Community Manager",
  tagline: "Marketing Digital basado en datos, no en suposiciones.",
  locale: "es-CR",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://fernandoflores.cr",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "hola@fernandoflores.cr",
  whatsappNumber: RAW_WHATSAPP_NUMBER,
  whatsappMessage:
    "Hola Fernando, vi tu web y quiero conversar sobre publicidad para mi negocio.",
  get whatsappUrl() {
    return `https://wa.me/${RAW_WHATSAPP_NUMBER}?text=${encodeURIComponent(
      this.whatsappMessage
    )}`;
  },
  calendlyUrl: process.env.NEXT_PUBLIC_CALENDLY_URL ?? "https://cal.com/fernandoflores",
  socials: {
    instagram: "https://instagram.com/fernandoflores",
    tiktok: "https://tiktok.com/@fernandoflores",
    linkedin: "https://linkedin.com/in/fernandoflores",
  },
} as const;

export const navItems = [
  { label: "Servicios", href: "#servicios" },
  { label: "Metodología", href: "#metodologia" },
  { label: "Casos de éxito", href: "#casos" },
  { label: "Resultados", href: "#resultados" },
  { label: "Testimonios", href: "#testimonios" },
] as const;
