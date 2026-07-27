"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { testimonials } from "@/lib/data/testimonials";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const active = testimonials[index];

  function go(next: number) {
    setDirection(next > index || (index === testimonials.length - 1 && next === 0) ? 1 : -1);
    setIndex((next + testimonials.length) % testimonials.length);
  }

  return (
    <section id="testimonios" className="scroll-mt-24 py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Testimonios"
          title="Lo que dicen quienes ya trabajaron conmigo"
          gradientWord="dicen"
        />

        <div className="mx-auto mt-14 max-w-2xl">
          <div className="relative overflow-hidden rounded-2xl border border-border bg-surface/50 p-8 sm:p-10">
            <Quote className="size-8 text-accent-to/40" />

            <div className="relative mt-4 min-h-32">
              <AnimatePresence mode="wait" custom={direction} initial={false}>
                <motion.div
                  key={index}
                  custom={direction}
                  initial={{ opacity: 0, x: direction * 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -direction * 24 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                >
                  {active.screenshot ? (
                    <Image
                      src={active.screenshot}
                      alt={`Testimonio de ${active.name}`}
                      width={480}
                      height={320}
                      className="rounded-xl border border-border"
                    />
                  ) : (
                    <p className="text-balance text-lg leading-relaxed text-fg/90">
                      “{active.quote}”
                    </p>
                  )}

                  <div className="mt-6 flex items-center gap-3">
                    <span className="flex size-10 items-center justify-center rounded-full bg-gradient-to-br from-accent-from/30 to-accent-to/30 text-sm font-medium text-fg">
                      {active.name.charAt(0)}
                    </span>
                    <div>
                      <p className="text-sm font-medium text-fg">
                        {active.name}
                      </p>
                      <p className="text-xs text-muted">{active.business}</p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-center gap-4">
            <button
              type="button"
              aria-label="Testimonio anterior"
              onClick={() => go(index - 1)}
              className="flex size-9 items-center justify-center rounded-full border border-border text-muted transition-colors hover:border-border-strong hover:text-fg"
            >
              <ChevronLeft className="size-4" />
            </button>

            <div className="flex items-center gap-2">
              {testimonials.map((t, i) => (
                <button
                  key={t.name}
                  aria-label={`Ir al testimonio ${i + 1}`}
                  onClick={() => go(i)}
                  className={`size-1.5 rounded-full transition-all ${
                    i === index ? "w-5 bg-accent-to" : "bg-white/20"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              aria-label="Siguiente testimonio"
              onClick={() => go(index + 1)}
              className="flex size-9 items-center justify-center rounded-full border border-border text-muted transition-colors hover:border-border-strong hover:text-fg"
            >
              <ChevronRight className="size-4" />
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
