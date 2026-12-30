import {
  Building2,
  FileText,
  Hammer,
  HeartHandshake,
  Maximize,
  Palette,
  PencilRuler,
  Ruler,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

const REASONS = [
  {
    icon: Ruler,
    title: "Made-to-Measure Furniture",
    description: "Built to your exact dimensions — no gaps, no compromises.",
  },
  {
    icon: PencilRuler,
    title: "Tailored to Your Requirements",
    description: "Every design starts from how you actually live and work.",
  },
  {
    icon: Maximize,
    title: "Space-Efficient Solutions",
    description: "Smart storage and layouts that make the most of every corner.",
  },
  {
    icon: Palette,
    title: "Materials & Finishes of Your Choice",
    description: "A wide palette of woods, laminates, colors and hardware.",
  },
  {
    icon: FileText,
    title: "Transparent Quotations",
    description: "Clear, itemized quotes reviewed with you before any work begins.",
  },
  {
    icon: Hammer,
    title: "Quality-Focused Craftsmanship",
    description: "Careful joinery, finishes and fittings, checked at every stage.",
  },
  {
    icon: Building2,
    title: "Residential & Commercial Expertise",
    description: "From a single wardrobe to full office and retail fit-outs.",
  },
  {
    icon: HeartHandshake,
    title: "Personalized Support",
    description: "One point of contact guiding you from enquiry to installation.",
  },
];

export default function WhyChooseUs() {
  return (
    <section id="about" className="bg-ivory">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-28 lg:px-8">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="Thoughtful Design. Made to Fit."
          description="We focus on what matters — furniture that fits your space, your style, and your budget, delivered through a process you can trust."
        />
        <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {REASONS.map((reason, i) => (
            <Reveal key={reason.title} delay={(i % 4) * 0.07}>
              <div>
                <span className="flex h-12 w-12 items-center justify-center border border-oak/40 text-bronze">
                  <reason.icon className="h-5 w-5" strokeWidth={1.5} />
                </span>
                <h3 className="mt-5 font-serif text-xl font-semibold text-charcoal">
                  {reason.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone">
                  {reason.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
