type MarkProps = { className?: string; title?: string };

/**
 * The FinEdge mark: a teal tile with a white "F" and an amber step
 * that suggests steady progress. Original artwork, drawn in SVG.
 */
export function LogoMark({ className = "h-9 w-9", title }: MarkProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <rect width="40" height="40" rx="10" fill="#0F4C5C" />
      <path d="M12 9h17v5.5H17.5V18H26v5.5h-8.5V31H12z" fill="#FFFFFF" />
      <path d="M22 31l9-9v9z" fill="#F4A261" />
    </svg>
  );
}

type LogoProps = { inverted?: boolean };

/** Mark plus wordmark. Use `inverted` on dark backgrounds. */
export function Logo({ inverted = false }: LogoProps) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <LogoMark />
      <span
        className={`font-heading text-lg font-extrabold leading-none tracking-tight ${
          inverted ? "text-white" : "text-primary"
        }`}
      >
        FinEdge
        <span className={inverted ? "text-accent" : "text-ink"}> Capital</span>
      </span>
    </span>
  );
}
