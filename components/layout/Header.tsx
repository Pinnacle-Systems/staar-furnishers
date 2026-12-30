"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/lib/data";
import { BRAND_NAME } from "@/lib/config";
import { cn } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/Button";

function Logo() {
  return (
    <Link href="#home" className="flex items-center gap-2.5" aria-label={`${BRAND_NAME} — home`}>
      <span className="flex h-9 w-9 items-center justify-center bg-charcoal font-serif text-lg text-oak">
        A
      </span>
      <span className="font-serif text-xl tracking-wide text-charcoal">
        {BRAND_NAME}
      </span>
    </Link>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu with Escape; lock body scroll while open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b border-transparent bg-ivory/90 backdrop-blur-md transition-shadow",
        scrolled && "border-charcoal/10 shadow-soft"
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 md:h-20 lg:px-8">
        <Logo />

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-sm text-charcoal/80 transition-colors hover:text-charcoal"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden lg:block">
          <ButtonLink href="#enquiry" size="md">
            Get a Free Quote
          </ButtonLink>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center text-charcoal lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={cn(
          "overflow-hidden border-t border-charcoal/10 bg-ivory transition-[max-height] duration-300 lg:hidden",
          open ? "max-h-[480px]" : "max-h-0 border-t-0"
        )}
      >
        <nav aria-label="Mobile" className="px-4 py-4 sm:px-6">
          <ul className="flex flex-col divide-y divide-charcoal/10">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block py-3.5 text-base text-charcoal"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <ButtonLink
            href="#enquiry"
            className="mt-4 w-full"
            onClick={() => setOpen(false)}
          >
            Get a Free Quote
          </ButtonLink>
        </nav>
      </div>
    </header>
  );
}
