import { Container } from "../Container";
import { SectionHeading } from "./SectionHeading";

const steps = [
  {
    title: "Apply",
    body: "Fill a short form with your basic details and the amount you need. It takes about five minutes.",
  },
  {
    title: "Get verified",
    body: "Upload your KYC and income documents. Our team checks them and calls you if anything is missing.",
  },
  {
    title: "Receive funds",
    body: "Sign your loan agreement online. The money reaches your bank account, or your dealer, usually within 48 hours.",
  },
];

export function HowItWorks() {
  return (
    <section aria-labelledby="how-title" className="bg-white py-16 sm:py-20">
      <Container>
        <SectionHeading
          id="how-title"
          eyebrow="How it works"
          title="From form to funds in three steps"
        />
        <ol className="mt-10 grid gap-6 md:grid-cols-3">
          {steps.map((step, i) => (
            <li key={step.title} className="relative rounded-2xl border border-line bg-canvas p-6">
              <span
                aria-hidden="true"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-primary font-heading text-lg font-extrabold text-white"
              >
                {i + 1}
              </span>
              <h3 className="mt-4 text-lg font-bold">
                <span className="sr-only">Step {i + 1}: </span>
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{step.body}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
