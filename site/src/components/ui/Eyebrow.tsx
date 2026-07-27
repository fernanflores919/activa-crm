import { cn } from "@/lib/utils";

export function Eyebrow({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-border bg-white/[0.03] px-3.5 py-1.5 text-xs font-medium uppercase tracking-[0.14em] text-muted",
        className
      )}
    >
      <span className="size-1.5 rounded-full bg-gradient-to-r from-accent-from to-accent-to" />
      {children}
    </span>
  );
}
