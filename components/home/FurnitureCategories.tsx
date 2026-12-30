import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { CATEGORIES } from "@/lib/data";

export default function FurnitureCategories() {
  return (
    <section id="categories" className="bg-ivory">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-28 lg:px-8">
        <SectionHeading
          eyebrow="What We Make"
          title="Every Space Has Its Own Story"
          description="Homes, offices, and commercial spaces each demand something different. We design and manufacture furniture for all three — always made to measure."
        />

        <div className="grid gap-8 lg:grid-cols-3">
          {CATEGORIES.map((category, i) => (
            <Reveal key={category.id} delay={i * 0.08}>
              <article className="group flex h-full flex-col bg-white shadow-soft">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={category.image}
                    alt={category.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6 md:p-8">
                  <h3 className="font-serif text-2xl font-semibold text-charcoal">
                    {category.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-stone">
                    {category.description}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {category.items.slice(0, 4).map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-charcoal/10 px-3 py-1 text-xs text-charcoal/70"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#enquiry"
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-bronze transition-colors hover:text-walnut"
                  >
                    Explore Designs
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
