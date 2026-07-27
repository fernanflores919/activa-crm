import Link from "next/link";
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  Layers,
  Microscope,
  Rocket,
  SlidersHorizontal,
  Sparkles,
  UserSearch,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/reveal";
import { KpiGrid } from "./KpiGrid";
import type { CaseStudy } from "@/lib/data/case-studies";
import { siteConfig } from "@/lib/constants";

const processBlocks = (study: CaseStudy) => [
  { icon: Microscope, title: "Investigación", text: study.detail.research },
  { icon: UserSearch, title: "Buyer Persona", text: study.detail.buyerPersona },
  { icon: CalendarDays, title: "Calendario", text: study.detail.calendar },
  { icon: Sparkles, title: "Creativos", text: study.detail.creatives },
  { icon: Rocket, title: "Campañas", text: study.detail.campaigns },
  {
    icon: SlidersHorizontal,
    title: "Optimización",
    text: study.detail.optimization,
  },
];

export function CaseStudyView({ study }: { study: CaseStudy }) {
  return (
    <>
      <section className="relative overflow-hidden pt-32 pb-16 sm:pt-40">
        <div className="absolute inset-0 -z-20 bg-grid [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]" />
        <Container>
          <Reveal>
            <Link
              href="/#casos"
              className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-fg"
            >
              <ArrowLeft className="size-4" />
              Volver a casos de éxito
            </Link>

            <div className="mt-8 flex items-center gap-4">
              <span className="flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-accent-from/20 to-accent-to/20 text-lg font-semibold text-accent-to">
                {study.initials}
              </span>
              <div>
                <Eyebrow>{study.industry}</Eyebrow>
                <h1 className="mt-2 text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
                  {study.client}
                </h1>
              </div>
            </div>

            <p className="mt-6 max-w-2xl text-balance text-base leading-relaxed text-muted sm:text-lg">
              {study.summary}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {study.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-border bg-white/[0.02] px-3 py-1 text-xs text-muted"
                >
                  {tag}
                </span>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="py-4">
        <Container>
          <RevealGroup className="grid gap-5 sm:grid-cols-2">
            <RevealItem className="rounded-2xl border border-border bg-surface/60 p-6">
              <h2 className="text-sm font-medium uppercase tracking-[0.1em] text-accent-to">
                Problema
              </h2>
              <p className="mt-3 leading-relaxed text-muted">
                {study.problem}
              </p>
            </RevealItem>
            <RevealItem className="rounded-2xl border border-border bg-surface/60 p-6">
              <h2 className="text-sm font-medium uppercase tracking-[0.1em] text-accent-to">
                Objetivo
              </h2>
              <p className="mt-3 leading-relaxed text-muted">{study.goal}</p>
            </RevealItem>
          </RevealGroup>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <Reveal>
            <h2 className="flex items-center gap-2 text-xl font-medium tracking-tight text-fg">
              <Layers className="size-5 text-accent-to" />
              Qué hice
            </h2>
          </Reveal>
          <RevealGroup className="mt-6 grid gap-4 sm:grid-cols-3">
            {study.whatIDid.map((item) => (
              <RevealItem
                key={item}
                className="flex gap-3 rounded-xl border border-border bg-surface/40 p-5"
              >
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-accent-to" />
                <p className="text-sm leading-relaxed text-muted">{item}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <Reveal>
            <h2 className="text-xl font-medium tracking-tight text-fg">
              Proceso completo
            </h2>
          </Reveal>
          <RevealGroup className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {processBlocks(study).map((block) => (
              <RevealItem
                key={block.title}
                className="rounded-2xl border border-border bg-surface/40 p-6"
              >
                <block.icon className="size-5 text-accent-to" />
                <h3 className="mt-4 text-base font-medium tracking-tight text-fg">
                  {block.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {block.text}
                </p>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <Reveal>
            <h2 className="text-xl font-medium tracking-tight text-fg">
              KPIs del proyecto
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="mt-8">
            <KpiGrid kpis={study.detail.kpis} />
          </Reveal>
        </Container>
      </section>

      <section className="py-16 pb-28">
        <Container>
          <Reveal className="rounded-2xl border border-border-strong bg-gradient-to-br from-accent-from/10 via-transparent to-accent-to/10 p-8 sm:p-10">
            <h2 className="text-xl font-medium tracking-tight text-fg">
              Resultados finales
            </h2>
            <p className="mt-3 max-w-2xl leading-relaxed text-muted">
              {study.detail.finalResults}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href={siteConfig.calendlyUrl}>
                Quiero resultados así
              </Button>
              <Button href={siteConfig.whatsappUrl} variant="secondary">
                Escribir por WhatsApp
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
