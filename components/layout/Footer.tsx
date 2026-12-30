import Link from "next/link";
import { Instagram, Facebook, MapPin, Phone, Pin } from "lucide-react";
import {
  ADDRESS,
  BRAND_NAME,
  CONTACT_EMAIL,
  PHONE_DISPLAY,
  SOCIAL_LINKS,
  WHATSAPP_URL,
} from "@/lib/config";
import { CATEGORIES } from "@/lib/data";

export default function Footer() {
  return (
    <footer id="contact" className="bg-charcoal text-ivory/80">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <p className="font-serif text-2xl font-semibold text-ivory">{BRAND_NAME}</p>
            <p className="mt-4 text-sm leading-relaxed">
              Custom furniture designed and manufactured for homes, offices, and
              commercial spaces — made to your dimensions, style, and budget.
            </p>
          </div>

          {/* Quick links */}
          <nav aria-label="Footer">
            <p className="text-sm font-medium uppercase tracking-wider text-oak">
              Quick Links
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link href="#home" className="hover:text-ivory">Home</Link></li>
              <li><Link href="#custom" className="hover:text-ivory">Custom Designs</Link></li>
              <li><Link href="#process" className="hover:text-ivory">Our Process</Link></li>
              <li><Link href="#enquiry" className="hover:text-ivory">Request a Quote</Link></li>
              <li><Link href="#faq" className="hover:text-ivory">FAQ</Link></li>
            </ul>
          </nav>

          {/* Categories */}
          <div>
            <p className="text-sm font-medium uppercase tracking-wider text-oak">
              Furniture
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {CATEGORIES.map((c) => (
                <li key={c.id}>
                  <Link href="#categories" className="hover:text-ivory">
                    {c.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="#enquiry" className="hover:text-ivory">
                  Get a Custom Quote
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-sm font-medium uppercase tracking-wider text-oak">
              Contact
            </p>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-oak" />
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="hover:text-ivory">
                  {PHONE_DISPLAY} (WhatsApp) — placeholder
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-oak" />
                <span>{ADDRESS} — placeholder</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-0.5 text-oak" aria-hidden="true">@</span>
                <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-ivory">
                  {CONTACT_EMAIL} — placeholder
                </a>
              </li>
            </ul>

            {/* Social links — placeholder URLs, replace before launch */}
            <div className="mt-6 flex gap-3">
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram (placeholder link)"
                className="flex h-10 w-10 items-center justify-center border border-ivory/20 transition-colors hover:border-oak hover:text-oak"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={SOCIAL_LINKS.pinterest}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Pinterest (placeholder link)"
                className="flex h-10 w-10 items-center justify-center border border-ivory/20 transition-colors hover:border-oak hover:text-oak"
              >
                <Pin className="h-4 w-4" />
              </a>
              <a
                href={SOCIAL_LINKS.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook (placeholder link)"
                className="flex h-10 w-10 items-center justify-center border border-ivory/20 transition-colors hover:border-oak hover:text-oak"
              >
                <Facebook className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-ivory/10 pt-8 text-xs text-ivory/60 md:flex-row">
          <p>© {new Date().getFullYear()} {BRAND_NAME}. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-ivory">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-ivory">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
