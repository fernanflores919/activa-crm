import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { RevealGroup, RevealItem } from "@/components/motion/reveal";
import { services } from "@/lib/data/services";

export function Services() {
  return (
    <section id="servicios" className="scroll-mt-24 py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Servicios"
          title="Todo lo que tu marca necesita para vender en redes"
          gradientWord="vender"
          description="Servicios independientes o combinados en una estrategia integral, según el momento de tu negocio."
        />

        <RevealGroup className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <RevealItem key={service.title}>
              <Card className="h-full hover:-translate-y-1">
                <div className="flex size-11 items-center justify-center rounded-xl bg-gradient-to-br from-accent-from/20 to-accent-to/20 text-accent-to transition-transform duration-300 group-hover:scale-110">
                  <service.icon className="size-5" />
                </div>
                <h3 className="mt-5 text-lg font-medium tracking-tight text-fg">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {service.description}
                </p>
              </Card>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
