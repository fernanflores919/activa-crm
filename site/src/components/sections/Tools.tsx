import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { tools } from "@/lib/data/tools";

export function Tools() {
  const items = [...tools, ...tools];

  return (
    <section className="py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Herramientas"
          title="El stack detrás de cada estrategia"
          gradientWord="stack"
        />
      </Container>

      <div className="group relative mt-14 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="flex w-max animate-marquee gap-4 group-hover:[animation-play-state:paused]">
          {items.map((tool, i) => (
            <div
              key={`${tool.name}-${i}`}
              className="flex items-center gap-2.5 rounded-full border border-border bg-surface/50 px-5 py-3 text-sm text-muted"
            >
              <tool.icon className="size-4 text-accent-to" />
              {tool.name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
