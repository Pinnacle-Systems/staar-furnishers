import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";

export default function HeroSection() {
  return (
    <section id="home" className="relative isolate overflow-hidden">
      {/* Full-width immersive photograph with text overlay */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/hero-interior.jpg"
          alt="Premium custom furniture in a bright modern living room"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/80 via-charcoal/55 to-charcoal/15" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-charcoal/60 to-transparent" />
      </div>

      {/* Asymmetrical content: left-weighted column */}
      <div className="mx-auto flex min-h-[88vh] max-w-7xl flex-col justify-center px-4 py-24 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-oak">
            Bespoke Furniture Studio
          </p>
          <h1 className="font-serif text-5xl font-semibold leading-[1.08] text-ivory sm:text-6xl lg:text-7xl">
            Interior Made for Your Space.{" "}
            <span className="italic text-sand">Designed Around You.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-ivory/85 sm:text-lg">
            From thoughtfully designed homes to productive workspaces, we create
            custom furniture that fits your dimensions, lifestyle, design
            preferences, and budget.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="#enquiry" size="lg">
              Design Your Furniture
              <ArrowRight className="h-4 w-4" />
            </ButtonLink>
            <ButtonLink
              href="#work"
              size="lg"
              variant="outline"
              className="border-ivory/40 text-ivory hover:bg-ivory hover:text-charcoal hover:border-ivory"
            >
              Explore Our Work
            </ButtonLink>
          </div>
          <p className="mt-10 text-xs uppercase tracking-[0.2em] text-ivory/70">
            Made to Measure · Crafted with Care · Built Around You
          </p>
        </div>
      </div>
    </section>
  );
}
