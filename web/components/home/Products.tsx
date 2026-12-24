import { formatINR } from "@/lib/format";
import { products } from "@/lib/site";
import { ButtonLink } from "../Button";
import { Container } from "../Container";
import { RupeeCardIcon, ScooterIcon, ShieldIcon } from "../Icons";
import { SectionHeading } from "./SectionHeading";

const icons = { personal: RupeeCardIcon, "two-wheeler": ScooterIcon } as const;

export function Products() {
  return (
    <section id="products" aria-labelledby="products-title" className="py-16 sm:py-20">
      <Container>
        <SectionHeading
          id="products-title"
          eyebrow="Our loans"
          title="Two loans, explained plainly"
          intro="No hidden fees and no fine print surprises. Here is what each loan offers."
        />

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {products.map((p) => {
            const Icon = icons[p.id as keyof typeof icons] ?? ShieldIcon;
            return (
              <article
                key={p.id}
                aria-labelledby={`product-${p.id}`}
                className="flex flex-col rounded-2xl border border-line bg-white p-6 shadow-sm sm:p-8"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-light text-primary">
                    <Icon className="h-7 w-7" />
                  </span>
                  <h3 id={`product-${p.id}`} className="text-xl font-extrabold">
                    {p.name}
                  </h3>
                </div>
                <p className="mt-4 leading-relaxed text-muted">{p.summary}</p>

                <dl className="mt-6 grid grid-cols-1 gap-3 rounded-xl bg-canvas p-4 min-[400px]:grid-cols-3">
                  <div>
                    <dt className="text-xs font-medium uppercase tracking-wide text-muted">Amount</dt>
                    <dd className="mt-1 font-heading text-sm font-bold text-ink">
                      {formatINR(p.minAmount)} to {formatINR(p.maxAmount)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium uppercase tracking-wide text-muted">Tenure</dt>
                    <dd className="mt-1 font-heading text-sm font-bold text-ink">
                      {p.minTenureMonths} to {p.maxTenureMonths} months
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium uppercase tracking-wide text-muted">Interest</dt>
                    <dd className="mt-1 font-heading text-sm font-bold text-ink">
                      From {p.rateFrom}% p.a.
                    </dd>
                  </div>
                </dl>

                <ul className="mt-6 space-y-2 text-sm">
                  {p.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <span aria-hidden="true" className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-accent" />
                      {h}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-8">
                  <ButtonLink href={p.href} variant="outline">
                    Know more<span className="sr-only"> about the {p.name}</span>
                  </ButtonLink>
                </div>
              </article>
            );
          })}
        </div>
        <p className="mt-4 text-xs text-muted">
          Final rate depends on your credit profile. All figures are fictional.
        </p>
      </Container>
    </section>
  );
}
