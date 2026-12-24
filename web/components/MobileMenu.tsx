"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { mainNav, myLoanLink } from "@/lib/site";
import { CloseIcon, MenuIcon } from "./Icons";

/** Hamburger menu shown below the lg breakpoint. */
export function MobileMenu() {
  const [open, setOpen] = useState(false);

  // Close with the Escape key.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        className="inline-flex h-11 w-11 items-center justify-center rounded-full text-primary hover:bg-primary-light"
      >
        {open ? <CloseIcon /> : <MenuIcon />}
        <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
      </button>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Main"
          className="absolute inset-x-0 top-full border-b border-line bg-canvas shadow-lg"
        >
          <ul className="mx-auto flex max-w-6xl flex-col px-4 py-3 sm:px-6">
            {mainNav.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={close}
                  className="block rounded-lg px-3 py-3 font-medium text-ink hover:bg-primary-light"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="mt-2 border-t border-line pt-3">
              <Link
                href={myLoanLink.href}
                onClick={close}
                className="flex min-h-11 items-center justify-center rounded-full bg-primary px-5 font-semibold text-white hover:bg-primary-dark"
              >
                {myLoanLink.label}
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </div>
  );
}
