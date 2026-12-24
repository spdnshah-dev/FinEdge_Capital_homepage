import { ButtonLink } from "@/components/Button";
import { Container } from "@/components/Container";

export default function NotFound() {
  return (
    <Container className="py-20 text-center sm:py-28">
      <h1 className="text-3xl font-extrabold sm:text-4xl">We could not find that page</h1>
      <p className="mt-4 text-muted">The link may be old or mistyped.</p>
      <div className="mt-8">
        <ButtonLink href="/">Back to home</ButtonLink>
      </div>
    </Container>
  );
}
