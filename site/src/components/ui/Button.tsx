import Link from "next/link";
import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "lg";

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-gradient-to-r from-accent-from via-accent-via to-accent-to text-white shadow-[0_0_0_1px_rgba(255,255,255,0.08),0_8px_24px_-8px_rgba(124,109,242,0.55)] hover:shadow-[0_0_0_1px_rgba(255,255,255,0.14),0_12px_32px_-8px_rgba(124,109,242,0.7)] hover:brightness-110",
  secondary:
    "bg-white/[0.04] text-white border border-border-strong hover:bg-white/[0.08] hover:border-white/25",
  ghost: "text-fg/90 hover:text-white hover:bg-white/[0.06]",
};

const sizeClasses: Record<Size, string> = {
  md: "h-11 px-5 text-sm gap-2",
  lg: "h-14 px-7 text-base gap-2.5",
};

interface ButtonOwnProps {
  variant?: Variant;
  size?: Size;
  href?: string;
  icon?: ReactNode;
  className?: string;
  children: ReactNode;
}

type ButtonProps<T extends ElementType> = ButtonOwnProps &
  Omit<ComponentPropsWithoutRef<T>, keyof ButtonOwnProps>;

export function Button({
  variant = "primary",
  size = "md",
  href,
  icon,
  className,
  children,
  ...rest
}: ButtonProps<"button" | "a">) {
  const classes = cn(
    "inline-flex items-center justify-center rounded-full font-medium tracking-tight transition-all duration-300 active:scale-[0.97] whitespace-nowrap",
    variantClasses[variant],
    sizeClasses[size],
    className
  );

  const content = (
    <>
      {children}
      {icon}
    </>
  );

  if (href) {
    const isInternal = href.startsWith("/");
    if (isInternal) {
      return (
        <Link href={href} className={classes}>
          {content}
        </Link>
      );
    }
    const isExternal = /^https?:\/\//.test(href);
    return (
      <a
        href={href}
        className={classes}
        {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...(rest as ComponentPropsWithoutRef<"a">)}
      >
        {content}
      </a>
    );
  }

  return (
    <button className={classes} {...(rest as ComponentPropsWithoutRef<"button">)}>
      {content}
    </button>
  );
}
