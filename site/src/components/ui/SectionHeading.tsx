import { cn } from "@/lib/utils";
import { Eyebrow } from "./Eyebrow";
import { Reveal } from "@/components/motion/reveal";

export function SectionHeading({
  eyebrow,
  title,
  gradientWord,
  description,
  align = "center",
  className,
}: {
  eyebrow?: string;
  title: string;
  gradientWord?: string;
  description?: string;
  align?: "center" | "left";
  className?: string;
}) {
  const parts = gradientWord ? title.split(gradientWord) : [title];

  return (
    <Reveal
      className={cn(
        "max-w-2xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className
      )}
    >
      {eyebrow && <Eyebrow className="mb-5">{eyebrow}</Eyebrow>}
      <h2 className="text-balance text-3xl font-semibold tracking-tight text-fg sm:text-4xl md:text-5xl">
        {gradientWord ? (
          <>
            {parts[0]}
            <span className="text-gradient">{gradientWord}</span>
            {parts[1]}
          </>
        ) : (
          title
        )}
      </h2>
      {description && (
        <p className="mt-5 text-balance text-base leading-relaxed text-muted sm:text-lg">
          {description}
        </p>
      )}
    </Reveal>
  );
}
