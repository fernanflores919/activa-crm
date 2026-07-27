"use client";

import { motion } from "framer-motion";
import { ArrowRight, PlayCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { GlowOrb } from "@/components/ui/GlowOrb";
import { DashboardMockup } from "./DashboardMockup";
import { siteConfig } from "@/lib/constants";
import { caseStudies } from "@/lib/data/case-studies";

const EASE = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-36 pb-24 sm:pt-44 sm:pb-32">
      <div className="absolute inset-0 -z-20 bg-grid [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]" />
      <GlowOrb className="left-1/2 top-[-10%] size-[36rem] -translate-x-1/2 bg-accent-from/25" />
      <GlowOrb className="right-[-10%] top-[20%] size-[26rem] bg-accent-to/20" />

      <Container className="relative flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <Eyebrow>{siteConfig.role}</Eyebrow>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: EASE }}
          className="mt-7 max-w-4xl text-balance text-4xl font-semibold leading-[1.1] tracking-tight text-fg sm:text-6xl"
        >
          Convierto contenido y publicidad en{" "}
          <span className="text-gradient">clientes reales</span> para tu
          negocio.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: EASE }}
          className="mt-6 max-w-2xl text-balance text-base leading-relaxed text-muted sm:text-lg"
        >
          Estrategia, Community Management y Meta Ads trabajando juntos para
          generar mensajes, citas y ventas — no solo likes.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: EASE }}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row"
        >
          <Button
            href={siteConfig.calendlyUrl}
            size="lg"
            icon={<ArrowRight className="size-4" />}
          >
            Agenda una reunión
          </Button>
          <Button
            href="#casos"
            variant="secondary"
            size="lg"
            icon={<PlayCircle className="size-4" />}
          >
            Ver casos de éxito
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-16 flex flex-col items-center gap-5"
        >
          <p className="text-xs uppercase tracking-[0.14em] text-muted">
            Marcas que ya trabajan conmigo
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
            {caseStudies.map((c) => (
              <span
                key={c.slug}
                className="text-sm font-medium text-muted/80 transition-colors hover:text-fg"
              >
                {c.client}
              </span>
            ))}
          </div>
        </motion.div>

        <div className="mt-20 w-full">
          <DashboardMockup />
        </div>
      </Container>
    </section>
  );
}
