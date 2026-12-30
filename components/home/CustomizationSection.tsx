import Image from "next/image";
import { Check } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { CUSTOMIZATION_OPTIONS } from "@/lib/data";
import { ButtonLink } from "@/components/ui/Button";

export default function CustomizationSection() {
  return (
    <section id="custom" className="bg-sand/60">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-28 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Image side */}
          <Reveal className="relative order-2 lg:order-1">
            <div className="relative aspect-[4/5] overflow-hidden shadow-lift">
              <Image
                src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=80"
                alt="Custom armchair and tailored interior details showing craftsmanship"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-4 hidden bg-charcoal px-6 py-5 text-ivory shadow-lift md:block">
              <p className="font-serif text-3xl text-oak">100%</p>
              <p className="mt-1 text-xs uppercase tracking-wider text-ivory/70">
                Made to Measure
              </p>
            </div>
          </Reveal>

          {/* Details side */}
          <div className="order-1 lg:order-2">
            <SectionHeading
              align="left"
              eyebrow="Full Personalization"
              title="Your Ideas. Our Craftsmanship."
              description="Every piece we make is designed around you. Personalize each aspect of your furniture — or bring us a blank slate and we'll shape it together."
            />
            <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {CUSTOMIZATION_OPTIONS.map((option) => (
                <li key={option.title} className="flex gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-oak/15">
                    <Check className="h-3 w-3 text-bronze" />
                  </span>
                  <div>
                    <p className="text-sm font-medium text-charcoal">
                      {option.title}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-stone">
                      {option.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-10">
              <ButtonLink href="#enquiry" size="lg">
                Discuss Your Custom Design
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
