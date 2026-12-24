import Link from "next/link";
import { mainNav, myLoanLink } from "@/lib/site";
import { ButtonLink } from "./Button";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";
import { Container } from "./Container";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas/95 backdrop-blur">
      <Container className="relative flex h-16 items-center justify-between gap-4">
        <Link href="/" className="shrink-0" aria-label="FinEdge Capital home">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {mainNav.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="rounded-full px-3 py-2 text-sm font-medium text-ink hover:bg-primary-light hover:text-primary"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <ButtonLink href={myLoanLink.href}>{myLoanLink.label}</ButtonLink>
          </div>
          <MobileMenu />
        </div>
      </Container>
    </header>
  );
}
