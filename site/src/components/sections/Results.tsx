import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { resultMetrics } from "@/lib/data/results";

export function Results() {
  return (
    <section id="resultados" className="scroll-mt-24 py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Resultados"
          title="Números que respaldan la estrategia"
          gradientWord="respaldan"
          description="Métricas agregadas de campañas gestionadas. Cifras de referencia, actualizadas por proyecto."
        />

        <RevealGroup className="mt-16 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">
          {resultMetrics.map((metric) => (
            <RevealItem
              key={metric.label}
              className="rounded-2xl border border-border bg-surface/50 p-6 text-center"
            >
              <AnimatedCounter
                value={metric.value}
                prefix={metric.prefix}
                suffix={metric.suffix}
                decimals={metric.decimals}
                className="text-2xl font-semibold tracking-tight text-fg sm:text-3xl"
              />
              <p className="mt-2 text-xs text-muted">{metric.label}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
