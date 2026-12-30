import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { BRAND_NAME, SITE_URL } from "@/lib/config";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `Custom Furniture for Homes & Offices | ${BRAND_NAME}`,
  description:
    "Discover customized home and office furniture designed around your space, style, dimensions, and needs. Share your requirements and request a personalized quotation.",
  openGraph: {
    title: `Custom Furniture for Homes & Offices | ${BRAND_NAME}`,
    description:
      "Discover customized home and office furniture designed around your space, style, dimensions, and needs. Share your requirements and request a personalized quotation.",
    url: SITE_URL,
    siteName: BRAND_NAME,
    images: [
      {
        url: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "Custom furniture in a warm modern interior",
      },
    ],
    type: "website",
  },
  robots: { index: true, follow: true },
};

// TODO: Add LocalBusiness / FurnitureStore structured data ONLY when
// actual business information (name, address, phone) is available.
// const structuredData = { ... };

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="bg-ivory font-sans text-charcoal antialiased">
        {/* <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} /> */}
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
