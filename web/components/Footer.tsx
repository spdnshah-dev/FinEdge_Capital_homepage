import Link from "next/link";
import { site } from "@/lib/site";
import { Container } from "./Container";
import { Logo } from "./Logo";

const columns = [
  {
    heading: "Loans",
    links: [
      { label: "Personal Loan", href: "/personal-loan" },
      { label: "Two-Wheeler Loan", href: "/two-wheeler-loan" },
      { label: "EMI Calculator", href: "/emi-calculator" },
    ],
  },
  {
    heading: "For borrowers",
    links: [
      { label: "My Loan", href: "/my-loan" },
      { label: "Pay EMI", href: "/pay-emi" },
      { label: "FAQs", href: "/faqs" },
    ],
  },
  {
    heading: "Help",
    links: [
      { label: "Contact us", href: "/contact" },
      { label: "Raise a concern", href: "/contact" },
    ],
  },
];

// Inlined at build time. Set NEXT_PUBLIC_ASSISTANT_VERSION to change it.
const assistantVersion =
  process.env.NEXT_PUBLIC_ASSISTANT_VERSION || "not installed";

export function Footer() {
  const { grievance } = site;

  return (
    // Extra bottom padding keeps the fixed chat button clear of footer text.
    <footer className="mt-auto bg-primary-dark pb-28 pt-12 text-white/85 sm:pb-24">
      <Container>
        <div className="grid gap-10 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <Logo inverted />
            <p className="mt-4 max-w-xs text-sm leading-relaxed">
              Personal and two-wheeler loans with clear terms and people who
              pick up the phone.
            </p>
          </div>

          {columns.map((col) => (
            <nav key={col.heading} aria-label={col.heading}>
              <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-accent">
                {col.heading}
              </h2>
              <ul className="mt-3 space-y-2 text-sm">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="hover:text-white hover:underline">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-10 rounded-xl bg-white/5 p-4 text-sm leading-relaxed">
          <p>
            <strong className="font-semibold text-white">Grievances:</strong>{" "}
            Write to our {grievance.officer} at{" "}
            <a href={`mailto:${grievance.email}`} className="underline hover:text-white">
              {grievance.email}
            </a>{" "}
            or call{" "}
            <a href={`tel:${grievance.phone.replace(/\s/g, "")}`} className="underline hover:text-white">
              {grievance.phone}
            </a>{" "}
            ({grievance.hours}). We reply within 7 working days.
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-white/15 pt-6 text-xs leading-relaxed sm:flex-row sm:items-start sm:justify-between">
          <p className="max-w-2xl">{site.disclaimer}</p>
          <div className="flex shrink-0 flex-col gap-2 sm:items-end">
            <span className="inline-flex w-fit items-center rounded-full border border-white/25 px-3 py-1 font-mono text-[11px] text-white/90">
              Assistant version: {assistantVersion}
            </span>
            <span>© FinEdge Capital. A fictional training brand.</span>
          </div>
        </div>
      </Container>
    </footer>
  );
}
