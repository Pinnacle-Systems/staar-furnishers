import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions | Atelier & Oak",
  description: "Terms and conditions placeholder — replace with your actual terms.",
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
      <h1 className="font-serif text-4xl text-charcoal">Terms & Conditions</h1>
      <p className="mt-6 leading-relaxed text-stone">
        This is a placeholder terms &amp; conditions page. Replace this content
        with your actual terms covering quotations, orders, manufacturing
        timelines, payments, delivery, and installation before going live.
      </p>
    </div>
  );
}
