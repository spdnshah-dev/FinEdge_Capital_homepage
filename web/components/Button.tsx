import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "accent" | "outline" | "ghost-light";

const styles: Record<Variant, string> = {
  primary: "bg-primary text-white hover:bg-primary-dark",
  // Amber is too light for white text, so it always carries dark ink.
  accent: "bg-accent text-ink hover:bg-[#ef8f42]",
  outline:
    "border-2 border-primary text-primary hover:bg-primary hover:text-white",
  "ghost-light": "border-2 border-white/70 text-white hover:bg-white hover:text-primary",
};

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
};

/** A link styled as a button. Every call-to-action on the site uses this. */
export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
}: Props) {
  return (
    <Link
      href={href}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors sm:text-base ${styles[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}
