import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { WHATSAPP_URL } from "@/lib/config";

export default function FinalCTA() {
  return (
    <section className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <Image
          src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2000&q=80"
          alt="Premium custom interior with bespoke furniture"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-charcoal/70" />
      </div>
      <div className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6 md:py-32">
        <h2 className="font-serif text-4xl font-semibold leading-tight text-ivory md:text-5xl">
          Your Space. Your Style. <span className="italic text-sand">Your Furniture.</span>
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-ivory/85 md:text-lg">
          Tell us what you have in mind. We&apos;ll help you turn your
          requirements into a thoughtfully designed furniture solution.
        </p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="#enquiry" size="lg">
            Request a Free Quote
          </ButtonLink>
          <ButtonLink href={WHATSAPP_URL} size="lg" variant="whatsapp" external>
            <MessageCircle className="h-4 w-4" />
            Chat on WhatsApp
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
