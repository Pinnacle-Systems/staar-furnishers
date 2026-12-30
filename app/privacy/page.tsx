import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Atelier & Oak",
  description: "Privacy policy placeholder — replace with your actual policy.",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
      <h1 className="font-serif text-4xl text-charcoal">Privacy Policy</h1>
      <p className="mt-6 leading-relaxed text-stone">
        This is a placeholder privacy policy page. Replace this content with
        your actual privacy policy before going live, covering how customer
        enquiries, contact details, and any uploaded files are collected,
        stored, and used.
      </p>
    </div>
  );
}
