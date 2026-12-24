import { Container } from "../Container";
import { HeadsetIcon, MessageIcon, ReceiptIcon, ShieldIcon } from "../Icons";
import { SectionHeading } from "./SectionHeading";

const points = [
  {
    title: "Transparent charges",
    body: "Every fee is listed in your loan agreement before you sign. Nothing is added later.",
    Icon: ReceiptIcon,
  },
  {
    title: "Secure payments",
    body: "Payments run over encrypted connections. We never ask for your OTP or PIN on a call.",
    Icon: ShieldIcon,
  },
  {
    title: "Fair communication",
    body: "We contact you only during reasonable hours, in a polite tone, and in the language you prefer.",
    Icon: MessageIcon,
  },
  {
    title: "Grievance support",
    body: "A named grievance officer reviews every complaint, with a reply within 7 working days.",
    Icon: HeadsetIcon,
  },
];

const stats = [
  { value: "2 lakh+", label: "borrowers served" },
  { value: "₹1,800 crore", label: "disbursed since we started" },
  { value: "48 hours", label: "typical time to disburse" },
];

export function Trust() {
  return (
    <section aria-labelledby="trust-title" className="py-16 sm:py-20">
      <Container>
        <SectionHeading
          id="trust-title"
          eyebrow="Why FinEdge"
          title="A lender you can actually talk to"
        />

        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {points.map(({ title, body, Icon }) => (
            <li key={title}>
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-light text-primary">
                <Icon />
              </span>
              <h3 className="mt-4 font-bold">{title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">{body}</p>
            </li>
          ))}
        </ul>

        <dl className="mt-12 grid gap-4 rounded-2xl bg-primary p-6 text-white sm:grid-cols-3 sm:p-8">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse">
              <dt className="text-sm text-white/80">{s.label}</dt>
              <dd className="font-heading text-3xl font-extrabold text-accent">{s.value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-3 text-xs text-muted">Figures are invented for this training website.</p>
      </Container>
    </section>
  );
}
