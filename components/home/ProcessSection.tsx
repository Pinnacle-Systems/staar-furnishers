import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { PROCESS_STEPS } from "@/lib/data";

export default function ProcessSection() {
  return (
    <section id="process" className="bg-charcoal text-ivory">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-28 lg:px-8">
        <SectionHeading
          eyebrow="How It Works"
          title="From Idea to Installation"
          description="A clear, four-step process so you always know what happens next — from first conversation to final fitting."
        />
        {/* eyebrow color override for dark bg */}
        <style>{`#process .text-bronze{color:#A68B6B}`}</style>

        <ol className="relative grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* Connecting line on desktop */}
          <span
            aria-hidden="true"
            className="absolute left-0 right-0 top-7 hidden border-t border-ivory/15 lg:block"
          />
          {PROCESS_STEPS.map((step, i) => (
            <Reveal key={step.step} delay={i * 0.1}>
              <li className="relative flex gap-5 lg:flex-col lg:gap-0">
                <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-oak bg-charcoal font-serif text-2xl font-semibold text-oak">
                  {step.step}
                </div>
                <div className="lg:mt-6">
                  <h3 className="font-serif text-2xl font-semibold text-ivory">{step.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ivory/70">
                    {step.description}
                  </p>
                </div>
                {i < PROCESS_STEPS.length - 1 ? (
                  <span
                    aria-hidden="true"
                    className="absolute left-7 top-14 h-full w-px border-l border-dashed border-ivory/20 lg:hidden"
                  />
                ) : null}
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
