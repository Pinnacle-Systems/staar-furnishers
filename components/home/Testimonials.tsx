import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { TESTIMONIALS_PLACEHOLDER } from "@/lib/data";

export default function Testimonials() {
  return (
    <section className="bg-ivory">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-28 lg:px-8">
        <SectionHeading
          eyebrow="Testimonials"
          title="What Our Customers Say"
        />
        <div className="grid gap-8 md:grid-cols-3">
          {TESTIMONIALS_PLACEHOLDER.map((t, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <figure className="flex h-full flex-col border border-charcoal/10 bg-sand/50 p-8">
                <span
                  aria-hidden="true"
                  className="font-serif text-5xl leading-none text-oak"
                >
                  &ldquo;
                </span>
                <blockquote className="mt-2 flex-1 text-sm leading-relaxed text-stone italic">
                  {t.quote}
                </blockquote>
                <figcaption className="mt-6 border-t border-charcoal/10 pt-4">
                  <p className="font-serif text-lg font-semibold text-charcoal">{t.name}</p>
                  <p className="mt-0.5 text-xs uppercase tracking-wider text-bronze">
                    {t.projectType}
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
        <p className="mt-8 text-center text-xs text-stone">
          Placeholder content — genuine customer reviews will appear here once
          available.
        </p>
      </div>
    </section>
  );
}
