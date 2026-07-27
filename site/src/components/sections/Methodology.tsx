import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { methodologySteps } from "@/lib/data/methodology";

export function Methodology() {
  return (
    <section id="metodologia" className="scroll-mt-24 py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Metodología"
          title="Un proceso claro, no una improvisación"
          gradientWord="claro"
          description="Siete pasos que conectan investigación con resultados medibles, aplicados en cada proyecto."
        />

        <RevealGroup
          stagger={0.12}
          className="relative mx-auto mt-20 max-w-2xl border-l border-border pl-8 sm:pl-10"
        >
          {methodologySteps.map((step, i) => (
            <RevealItem key={step.title} className="relative pb-12 last:pb-0">
              <span className="absolute -left-[calc(2rem+1px)] top-0.5 flex size-8 -translate-x-1/2 items-center justify-center rounded-full border border-border-strong bg-surface text-xs font-semibold text-accent-to sm:-left-[calc(2.5rem+1px)]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="flex items-center gap-2.5">
                <step.icon className="size-4 text-accent-to" />
                <h3 className="text-base font-medium tracking-tight text-fg">
                  {step.title}
                </h3>
              </div>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-muted">
                {step.description}
              </p>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
