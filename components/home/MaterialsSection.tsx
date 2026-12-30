import Image from "next/image";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { MATERIALS } from "@/lib/data";

export default function MaterialsSection() {
  return (
    <section className="bg-sand/60">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 md:py-28 lg:px-8">
        <SectionHeading
          eyebrow="Finishes & Materials"
          title="The Feel of Fine Furniture"
          description="A glimpse of the finishes and materials we work with. Options shown are illustrative and subject to actual availability — we'll help you choose during your consultation."
        />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {MATERIALS.map((material, i) => (
            <Reveal key={material.name} delay={(i % 4) * 0.06}>
              <figure className="group">
                <div className="relative aspect-square overflow-hidden shadow-soft">
                  <Image
                    src={material.image}
                    alt={material.alt}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                  />
                </div>
                <figcaption className="pt-4">
                  <p className="font-serif text-lg font-semibold text-charcoal md:text-xl">
                    {material.name}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-stone md:text-sm">
                    {material.note}
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
