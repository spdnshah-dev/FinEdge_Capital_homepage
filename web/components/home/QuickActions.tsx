import Link from "next/link";
import { Container } from "../Container";
import { ArrowRightIcon, DocumentIcon, HelpIcon, WalletIcon } from "../Icons";

const actions = [
  {
    title: "Pay EMI",
    body: "Pay this month's instalment by UPI, net banking or debit card.",
    href: "/pay-emi",
    Icon: WalletIcon,
  },
  {
    title: "View my loan",
    body: "See what you owe, your next due date and your payment history.",
    href: "/my-loan",
    Icon: DocumentIcon,
  },
  {
    title: "Raise a concern",
    body: "Something not right? Tell us and track it until it is resolved.",
    href: "/contact",
    Icon: HelpIcon,
  },
];

export function QuickActions() {
  return (
    <section aria-labelledby="quick-actions-title" className="relative z-10">
      <Container className="-mt-6 sm:-mt-10">
        <div className="rounded-2xl border border-line bg-white p-5 shadow-sm sm:p-6">
          <h2 id="quick-actions-title" className="text-lg font-bold sm:text-xl">
            Already a borrower?
          </h2>
          <ul className="mt-4 grid gap-3 md:grid-cols-3">
            {actions.map(({ title, body, href, Icon }) => (
              <li key={title}>
                <Link
                  href={href}
                  className="group flex h-full items-start gap-4 rounded-xl border border-line p-4 transition-colors hover:border-primary hover:bg-primary-light"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary-light text-primary group-hover:bg-white">
                    <Icon />
                  </span>
                  <span className="flex-1">
                    <span className="flex items-center justify-between gap-2 font-heading font-bold text-ink">
                      {title}
                      <ArrowRightIcon className="h-5 w-5 text-primary transition-transform group-hover:translate-x-0.5" />
                    </span>
                    <span className="mt-1 block text-sm leading-relaxed text-muted">{body}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
