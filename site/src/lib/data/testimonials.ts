/**
 * Placeholder editable. Cada testimonio puede reemplazarse por una captura
 * real de WhatsApp usando el campo `screenshot` (ruta en /public).
 */

export interface Testimonial {
  name: string;
  business: string;
  quote: string;
  screenshot?: string;
}

export const testimonials: Testimonial[] = [
  {
    name: "Cliente 1",
    business: "Agregar nombre del negocio",
    quote:
      "Agregar aquí el testimonio real del cliente sobre el trabajo realizado.",
  },
  {
    name: "Cliente 2",
    business: "Agregar nombre del negocio",
    quote:
      "Agregar aquí el testimonio real del cliente sobre el trabajo realizado.",
  },
  {
    name: "Cliente 3",
    business: "Agregar nombre del negocio",
    quote:
      "Agregar aquí el testimonio real del cliente sobre el trabajo realizado.",
  },
];
