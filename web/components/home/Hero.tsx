import { ButtonLink } from "../Button";
import { Container } from "../Container";
import { ArrowRightIcon } from "../Icons";

/** Abstract illustration: stacked tiles and a rising path, all SVG. */
function HeroArt() {
  return (
    <svg viewBox="0 0 360 320" className="h-auto w-full max-w-md" aria-hidden="true">
      <circle cx="250" cy="90" r="70" fill="#F4A261" opacity="0.9" />
      <rect x="40" y="70" width="220" height="200" rx="28" fill="#0A3641" />
      <rect x="70" y="110" width="160" height="22" rx="11" fill="#FFFFFF" opacity="0.9" />
      <rect x="70" y="146" width="110" height="14" rx="7" fill="#FFFFFF" opacity="0.45" />
      <rect x="70" y="200" width="28" height="44" rx="6" fill="#F4A261" />
      <rect x="110" y="184" width="28" height="60" rx="6" fill="#F4A261" opacity="0.8" />
      <rect x="150" y="166" width="28" height="78" rx="6" fill="#F4A261" opacity="0.65" />
      <rect x="190" y="146" width="28" height="98" rx="6" fill="#FFFFFF" opacity="0.9" />
      <rect x="200" y="210" width="130" height="80" rx="20" fill="#FAFAF7" />
      <circle cx="232" cy="250" r="14" fill="#0F4C5C" />
      <path d="M226 250l4.5 4.5 8-8" stroke="#FFFFFF" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="256" y="240" width="56" height="8" rx="4" fill="#0F4C5C" opacity="0.8" />
      <rect x="256" y="254" width="36" height="8" rx="4" fill="#0F4C5C" opacity="0.35" />
      <path d="M20 300 C 110 290, 170 250, 340 40" stroke="#F4A261" strokeWidth="3" strokeDasharray="2 10" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden bg-primary text-white">
      {/* Soft background shapes */}
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/5" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 -left-16 h-80 w-80 rounded-full bg-accent/10" />

      <Container className="relative grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <p className="inline-flex rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-white">
            Trusted by about 2 lakh borrowers
          </p>
          <h1
            id="hero-title"
            className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl"
          >
            Loans that are easy to take and easier to manage.
          </h1>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/85">
            Check your dues, pay your EMI or apply for a new loan in a few minutes,
            right from your phone.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/my-loan" variant="accent">
              Check my loan
              <ArrowRightIcon className="h-5 w-5" />
            </ButtonLink>
            <ButtonLink href="#products" variant="ghost-light">
              Explore loans
            </ButtonLink>
          </div>
        </div>

        <div className="hidden justify-center sm:flex lg:justify-end">
          <HeroArt />
        </div>
      </Container>
    </section>
  );
}
