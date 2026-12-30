// ── Business configuration ─────────────────────────────────────────────
// Replace these placeholders with real business information before
// going live. Do NOT invent contact details, social URLs, or addresses.
export const BRAND_NAME = "Atelier & Oak";

const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "0000000000";
export const WHATSAPP_URL = `https://wa.me/${whatsappNumber}`;

export const CONTACT_EMAIL =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "hello@example.com";

export const PHONE_DISPLAY = "+XX XXXXX XXXXX"; // TODO: replace with real number
export const ADDRESS = "Your studio address, City"; // TODO: replace with real address

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.example.com";

// Social profile URLs — placeholders, replace with real handles.
export const SOCIAL_LINKS = {
  instagram: "https://instagram.com/yourbrand",
  pinterest: "https://pinterest.com/yourbrand",
  facebook: "https://facebook.com/yourbrand",
};
