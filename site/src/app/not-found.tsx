import { Home } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";

export default function NotFound() {
  return (
    <section className="py-40">
      <Container className="text-center">
        <Eyebrow>Error 404</Eyebrow>
        <h1 className="mt-6 text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
          Esta página no existe
        </h1>
        <p className="mx-auto mt-4 max-w-md text-balance leading-relaxed text-muted">
          El contenido que buscas se movió o nunca existió. Volvamos al
          inicio.
        </p>
        <div className="mt-8 flex justify-center">
          <Button href="/" icon={<Home className="size-4" />}>
            Volver al inicio
          </Button>
        </div>
      </Container>
    </section>
  );
}
