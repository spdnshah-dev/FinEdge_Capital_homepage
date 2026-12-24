type Props = { id?: string; eyebrow: string; title: string; intro?: string };

/** Shared heading block used at the top of each home page section. */
export function SectionHeading({ id, eyebrow, title, intro }: Props) {
  return (
    <div className="max-w-2xl">
      <p className="text-sm font-semibold uppercase tracking-wider text-primary">
        {eyebrow}
      </p>
      <h2 id={id} className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
        {title}
      </h2>
      {intro && <p className="mt-3 text-base leading-relaxed text-muted">{intro}</p>}
    </div>
  );
}
