import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { caseStudies } from "@/lib/data/case-studies";

export function CaseStudies() {
  return (
    <section id="casos" className="scroll-mt-24 py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Casos de éxito"
          title="Resultados reales, no promesas vacías"
          gradientWord="reales"
          description="Cada proyecto tiene un problema, un objetivo y un plan de acción concreto detrás."
        />

        <RevealGroup className="mt-16 grid gap-5 sm:grid-cols-2">
          {caseStudies.map((study) => (
            <RevealItem key={study.slug}>
              <a href={`/casos/${study.slug}`} className="block h-full">
                <Card className="h-full hover:-translate-y-1">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="flex size-11 items-center justify-center rounded-xl bg-gradient-to-br from-accent-from/20 to-accent-to/20 text-sm font-semibold text-accent-to">
                        {study.initials}
                      </span>
                      <div>
                        <h3 className="text-base font-medium tracking-tight text-fg">
                          {study.client}
                        </h3>
                        <p className="text-xs text-muted">{study.industry}</p>
                      </div>
                    </div>
                    <ArrowUpRight className="size-4 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg" />
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-muted">
                    {study.summary}
                  </p>

                  <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-border pt-5 text-xs">
                    <div>
                      <dt className="font-medium text-fg/80">Problema</dt>
                      <dd className="mt-1 line-clamp-2 text-muted">
                        {study.problem}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-medium text-fg/80">Objetivo</dt>
                      <dd className="mt-1 line-clamp-2 text-muted">
                        {study.goal}
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {study.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-border bg-white/[0.02] px-2.5 py-1 text-[11px] text-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-fg">
                    Ver caso completo
                    <ArrowUpRight className="size-3.5" />
                  </span>
                </Card>
              </a>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
