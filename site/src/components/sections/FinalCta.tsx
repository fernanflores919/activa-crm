import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { GlowOrb } from "@/components/ui/GlowOrb";
import { Reveal } from "@/components/motion/reveal";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";
import { siteConfig } from "@/lib/constants";

export function FinalCta() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <GlowOrb className="left-1/2 top-1/2 size-[40rem] -translate-x-1/2 -translate-y-1/2 bg-gradient-to-br from-accent-from/30 to-accent-to/30" />

      <Container>
        <Reveal className="relative mx-auto max-w-3xl rounded-[2rem] border border-border-strong bg-surface/60 px-8 py-16 text-center backdrop-blur-sm sm:px-16">
          <h2 className="text-balance text-3xl font-semibold tracking-tight text-fg sm:text-4xl md:text-5xl">
            ¿Listo para hacer crecer{" "}
            <span className="text-gradient">tu negocio</span>?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-balance leading-relaxed text-muted">
            Conversemos sin compromiso. En una llamada de 20 minutos revisamos
            tu situación actual y qué se puede mejorar primero.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button
              href={siteConfig.calendlyUrl}
              size="lg"
              icon={<ArrowRight className="size-4" />}
            >
              Agenda una reunión
            </Button>
            <Button
              href={siteConfig.whatsappUrl}
              variant="secondary"
              size="lg"
              icon={<WhatsAppIcon className="size-4" />}
            >
              Escribir por WhatsApp
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
