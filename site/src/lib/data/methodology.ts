import {
  Microscope,
  UserSearch,
  Lightbulb,
  FileEdit,
  Rocket,
  SlidersHorizontal,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";

export interface MethodologyStep {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const methodologySteps: MethodologyStep[] = [
  {
    icon: Microscope,
    title: "Investigación",
    description:
      "Analizo tu marca, tu mercado y a tu competencia antes de mover un solo colón en pauta.",
  },
  {
    icon: UserSearch,
    title: "Buyer Persona",
    description:
      "Defino con precisión quién es tu cliente ideal: qué piensa, qué le duele y qué lo hace comprar.",
  },
  {
    icon: Lightbulb,
    title: "Estrategia",
    description:
      "Diseño un plan claro que conecta los objetivos de negocio con acciones concretas de marketing.",
  },
  {
    icon: FileEdit,
    title: "Contenido",
    description:
      "Creo piezas y mensajes que representan tu marca y generan conversación real con tu audiencia.",
  },
  {
    icon: Rocket,
    title: "Publicidad",
    description:
      "Lanzo campañas en Meta Ads con segmentación, presupuesto y creativos pensados para convertir.",
  },
  {
    icon: SlidersHorizontal,
    title: "Optimización",
    description:
      "Reviso métricas constantemente y ajusto lo que no está funcionando, sin apegos ni suposiciones.",
  },
  {
    icon: TrendingUp,
    title: "Escalado",
    description:
      "Una vez el sistema funciona, invierto más presupuesto donde el retorno es real y comprobado.",
  },
];
