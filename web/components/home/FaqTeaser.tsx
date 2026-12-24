import Link from "next/link";
import { faqTeaser } from "@/lib/site";
import { Container } from "../Container";
import { ArrowRightIcon, ChevronDownIcon } from "../Icons";
import { SectionHeading } from "./SectionHeading";

/** Uses native <details> so it works with the keyboard and without JavaScript. */
export function FaqTeaser() {
  return (
    <section aria-labelledby="faq-title" className="bg-white py-16 sm:py-20">
      <Container className="max-w-3xl">
        <SectionHeading id="faq-title" eyebrow="FAQs" title="Questions borrowers often ask" />

        <div className="mt-8 divide-y divide-line rounded-2xl border border-line">
          {faqTeaser.map((faq) => (
            <details key={faq.question} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-heading font-bold text-ink [&::-webkit-details-marker]:hidden">
                {faq.question}
                <ChevronDownIcon className="h-5 w-5 shrink-0 text-primary transition-transform group-open:rotate-180" />
              </summary>
              <p className="px-5 pb-5 leading-relaxed text-muted">{faq.answer}</p>
            </details>
          ))}
        </div>

        <Link
          href="/faqs"
          className="mt-6 inline-flex items-center gap-2 font-semibold text-primary underline-offset-4 hover:underline"
        >
          See all FAQs
          <ArrowRightIcon className="h-5 w-5" />
        </Link>
      </Container>
    </section>
  );
}
