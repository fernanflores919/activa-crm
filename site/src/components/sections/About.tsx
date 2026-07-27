import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { GlowOrb } from "@/components/ui/GlowOrb";
import { Reveal } from "@/components/motion/reveal";
import { BarChart3, MessagesSquare, Target } from "lucide-react";

const pillars = [
  { icon: Target, label: "Objetivos medibles" },
  { icon: MessagesSquare, label: "Community Management" },
  { icon: BarChart3, label: "Meta Ads y análisis de datos" },
];

export function About() {
  return (
    <section className="relative py-24 sm:py-32">
      <GlowOrb className="left-[-10%] top-1/3 size-[24rem] bg-accent-to/10" />

      <Container className="grid items-center gap-16 lg:grid-cols-[0.85fr_1.15fr]">
        <Reveal className="relative mx-auto flex aspect-square w-full max-w-sm items-center justify-center">
          <div className="absolute inset-0 rounded-full border border-border" />
          <div className="absolute inset-8 rounded-full border border-border" />
          <div className="relative flex size-40 items-center justify-center rounded-full bg-gradient-to-br from-accent-from via-accent-via to-accent-to text-4xl font-bold text-white shadow-[0_0_60px_-10px_rgba(124,109,242,0.6)]">
            FF
          </div>

          {pillars.map((pillar, i) => {
            const angle = (i / pillars.length) * 2 * Math.PI - Math.PI / 2;
            const radius = 46;
            const x = 50 + radius * Math.cos(angle);
            const y = 50 + radius * Math.sin(angle);
            return (
              <div
                key={pillar.label}
                style={{ left: `${x}%`, top: `${y}%` }}
                className="absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-full border border-border-strong bg-surface px-3 py-2 text-xs font-medium text-fg shadow-lg"
              >
                <pillar.icon className="size-3.5 text-accent-to" />
                <span className="hidden sm:inline">{pillar.label}</span>
              </div>
            );
          })}
        </Reveal>

        <Reveal delay={0.1}>
          <Eyebrow>Sobre mí</Eyebrow>
          <p className="mt-6 text-balance text-2xl font-semibold leading-snug tracking-tight text-fg sm:text-3xl">
            No creo en publicar por publicar.
          </p>
          <p className="mt-5 text-balance text-base leading-relaxed text-muted sm:text-lg">
            Cada estrategia debe tener un objetivo medible. Combino{" "}
            <span className="text-fg">Community Management</span>,{" "}
            <span className="text-fg">Meta Ads</span> y{" "}
            <span className="text-fg">análisis de datos</span> para convertir
            tus redes sociales en un canal de ventas real, no solo en una
            vitrina.
          </p>
          <p className="mt-5 text-balance leading-relaxed text-muted">
            Trabajo como un socio estratégico, no como un proveedor más:
            investigo antes de publicar, mido antes de opinar y optimizo antes
            de escalar. Si una acción no se puede medir, no entra en el plan.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
