import {
  Users,
  Target,
  PenTool,
  Megaphone,
  SearchCheck,
  Compass,
  type LucideIcon,
} from "lucide-react";

export interface Service {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const services: Service[] = [
  {
    icon: Users,
    title: "Community Management",
    description:
      "Gestión de contenido y conversación que construye una comunidad activa y leal alrededor de tu marca.",
  },
  {
    icon: Target,
    title: "Paid Media",
    description:
      "Estrategia de pauta multiplataforma enfocada en adquisición de clientes y retorno medible.",
  },
  {
    icon: PenTool,
    title: "Copywriting",
    description:
      "Mensajes que conectan y convierten, escritos para vender sin sonar a venta.",
  },
  {
    icon: Megaphone,
    title: "Meta Ads",
    description:
      "Campañas en Facebook e Instagram optimizadas para mensajes, leads y ventas reales.",
  },
  {
    icon: SearchCheck,
    title: "Auditorías",
    description:
      "Diagnóstico profundo de tus redes y campañas para encontrar oportunidades reales de crecimiento.",
  },
  {
    icon: Compass,
    title: "Consultoría",
    description:
      "Acompañamiento estratégico para tomar decisiones de marketing basadas en datos, no en intuición.",
  },
];
