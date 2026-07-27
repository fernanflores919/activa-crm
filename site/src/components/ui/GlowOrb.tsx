import { cn } from "@/lib/utils";

export function GlowOrb({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute rounded-full opacity-40 blur-[100px]",
        className
      )}
    />
  );
}
