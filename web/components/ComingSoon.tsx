import { placeholderPages } from "@/lib/site";
import { ButtonLink } from "./Button";
import { Container } from "./Container";

type Props = { page: keyof typeof placeholderPages };

/** Shared placeholder for pages that are not built yet. */
export function ComingSoon({ page }: Props) {
  const { title, blurb } = placeholderPages[page];
  return (
    <Container className="py-20 sm:py-28">
      <div className="mx-auto max-w-xl text-center">
        <p className="text-sm font-semibold uppercase tracking-wider text-primary">{title}</p>
        <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
          This page is coming soon
        </h1>
        <p className="mt-4 leading-relaxed text-muted">
          {blurb} We are still building it. Until then, the home page has the essentials.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="/">Back to home</ButtonLink>
          <ButtonLink href="/#products" variant="outline">
            See our loans
          </ButtonLink>
        </div>
      </div>
    </Container>
  );
}

export function comingSoonMetadata(page: keyof typeof placeholderPages) {
  return { title: `${placeholderPages[page].title} (coming soon)` };
}
