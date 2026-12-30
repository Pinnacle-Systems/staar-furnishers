# Premium Custom Furniture Website

A premium, responsive landing page for a customized furniture company —
built with Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion,
Lucide icons, and React Hook Form + Zod.

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run typecheck  # TypeScript check
npm run lint       # ESLint
```

## Configuration

Copy `.env.example` to `.env.local` and set:

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Business WhatsApp number (digits only, country code) |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Business contact email |
| `NEXT_PUBLIC_SITE_URL` | Production site URL (used for sitemap/OG/canonical) |

Additional placeholders to replace in `lib/config.ts`: brand name, phone
display, address, and social profile URLs. Do not invent business details.

## Enquiry form submission

The multi-step enquiry form (`components/home/EnquiryForm.tsx`) is fully
functional on the client (validation, steps, progress, loading/error
states). The actual submission is an explicit **TODO** in `onSubmit` — no
fake success message is shown until you connect a backend (API route,
email service, or CRM). Point users to WhatsApp in the meantime.

## Before going live

1. Replace all Unsplash stand-in images with real company photography.
2. Replace sample portfolio projects and placeholder testimonials with
   genuine content (they are clearly marked as placeholders).
3. Fill in real contact details, social links, and business address.
4. Write real Privacy Policy and Terms pages.
5. Add LocalBusiness/FurnitureStore structured data in `app/layout.tsx`
   once real business info exists.

## Structure

See `app/`, `components/layout`, `components/home`, `components/ui`,
`lib/data.ts` (content), `lib/config.ts` (business config).
