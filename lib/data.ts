// ── Content data (kept separate from presentation components) ──────────
// Portfolio projects and testimonials below are clearly-marked SAMPLE /
// PLACEHOLDER content and must be replaced with real company projects and
// genuine customer reviews before launch.
// Image URLs are royalty-free Unsplash stand-ins — replace with real
// company photography.

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Home Furniture", href: "#categories" },
  { label: "Office Furniture", href: "#categories" },
  { label: "Custom Designs", href: "#custom" },
  { label: "Our Process", href: "#process" },
  { label: "About Us", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export interface FurnitureCategory {
  id: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  items: string[];
}

export const CATEGORIES: FurnitureCategory[] = [
  {
    id: "home",
    title: "Home Furniture",
    description:
      "Wardrobes, modular kitchens, TV units, beds, sofas and storage — designed around how you live.",
    image:
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=80",
    alt: "Custom sofa and living room furniture in a warm modern home interior",
    items: [
      "Custom wardrobes",
      "Modular kitchens",
      "TV units & entertainment consoles",
      "Beds & headboards",
      "Sofas & seating",
      "Dining tables",
      "Bookshelves & storage units",
      "Study tables",
      "Shoe racks & entryway furniture",
    ],
  },
  {
    id: "office",
    title: "Office Furniture",
    description:
      "Executive desks, workstations and meeting spaces built for focus, comfort and brand presence.",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
    alt: "Modern office interior with custom executive desks and workstations",
    items: [
      "Executive desks",
      "Workstations",
      "Conference tables",
      "Reception desks",
      "Office storage cabinets",
      "Ergonomic workstations",
      "Custom meeting room furniture",
      "Office partitions & collaborative furniture",
    ],
  },
  {
    id: "commercial",
    title: "Commercial Furniture",
    description:
      "Retail displays, hospitality and clinic furniture that serves your customers and your space.",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80",
    alt: "Restaurant interior with custom tables and commercial seating",
    items: [
      "Retail display units",
      "Reception & waiting-area furniture",
      "Hotel furniture",
      "Restaurant tables & seating",
      "Furniture for clinics & other commercial spaces",
    ],
  },
];

export const CUSTOMIZATION_OPTIONS = [
  {
    title: "Dimensions & Space Optimization",
    description:
      "Every piece is made to fit your exact measurements — even awkward corners and sloped ceilings.",
  },
  {
    title: "Material Selection",
    description:
      "Choose from solid woods, engineered boards, laminates and more, guided by use and budget.",
  },
  {
    title: "Wood & Finish Options",
    description:
      "Natural oak, walnut tones, matte or gloss finishes — matched to your interior palette.",
  },
  {
    title: "Colors & Textures",
    description:
      "From warm neutrals to bold accents, we coordinate colors and textures across your space.",
  },
  {
    title: "Hardware & Accessories",
    description:
      "Handles, hinges, soft-close mechanisms and fittings selected for feel and durability.",
  },
  {
    title: "Storage Configuration",
    description:
      "Shelves, drawers, hanging space and compartments arranged around what you actually own.",
  },
  {
    title: "Design Style",
    description:
      "Contemporary, minimalist, classic, industrial or fully eclectic — designed your way.",
  },
  {
    title: "Functional Requirements",
    description:
      "Cable management, ergonomics, lighting integration and special accessibility needs.",
  },
  {
    title: "Budget-Based Recommendations",
    description:
      "We propose honest options at different price points so you can decide with clarity.",
  },
];

export type ProjectCategory = "Home" | "Office" | "Commercial";

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  style: string;
  description: string;
  image: string;
  alt: string;
}

// ⚠️ SAMPLE portfolio content — replace with actual company projects.
export const PROJECTS: Project[] = [
  {
    id: "wardrobe",
    title: "Contemporary Home Wardrobe",
    category: "Home",
    style: "Modern Minimal",
    description:
      "Floor-to-ceiling walnut wardrobe with soft-close doors and integrated lighting.",
    image:
      "https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=1200&q=80",
    alt: "Sample project — contemporary custom wardrobe in walnut finish",
  },
  {
    id: "kitchen",
    title: "Modern Modular Kitchen",
    category: "Home",
    style: "Contemporary",
    description:
      "Handleless matte kitchen with tall units and a compact breakfast ledge.",
    image:
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1200&q=80",
    alt: "Sample project — modern modular kitchen with custom cabinetry",
  },
  {
    id: "home-office",
    title: "Minimalist Home Office",
    category: "Office",
    style: "Scandinavian",
    description:
      "Wall-length oak desk with open shelving and concealed cable management.",
    image:
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80",
    alt: "Sample project — minimalist home office with custom oak desk",
  },
  {
    id: "exec-office",
    title: "Executive Office Interior",
    category: "Office",
    style: "Executive Classic",
    description:
      "Executive desk suite with matching storage and a formal meeting area.",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80",
    alt: "Sample project — executive office with custom desks and storage",
  },
  {
    id: "tv-unit",
    title: "Custom Living Room TV Unit",
    category: "Home",
    style: "Warm Contemporary",
    description:
      "Floating entertainment console in oak with fluted panels and display niches.",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80",
    alt: "Sample project — custom living room TV unit and media console",
  },
  {
    id: "bedroom",
    title: "Space-Saving Bedroom Furniture",
    category: "Home",
    style: "Compact Modern",
    description:
      "Built-in bed with overhead storage and a fold-away study for a compact room.",
    image:
      "https://images.unsplash.com/photo-1567016432779-094069958ea5?auto=format&fit=crop&w=1200&q=80",
    alt: "Sample project — space-saving custom bedroom furniture",
  },
];

export const PROCESS_STEPS = [
  {
    step: 1,
    title: "Share Your Requirements",
    description:
      "Tell us about your space, furniture needs, preferred style, and approximate budget.",
  },
  {
    step: 2,
    title: "Design and Consultation",
    description:
      "We discuss dimensions, materials, finishes, functionality, and design concepts.",
  },
  {
    step: 3,
    title: "Approve Your Quote",
    description:
      "Review the proposed design, specifications, estimated price, and timeline before confirming.",
  },
  {
    step: 4,
    title: "Craft and Installation",
    description:
      "After approval, we manufacture your furniture and arrange delivery and installation according to the agreed terms.",
  },
];

export interface MaterialOption {
  name: string;
  note: string;
  image: string;
  alt: string;
}

// Illustrative options — subject to actual material availability.
export const MATERIALS: MaterialOption[] = [
  {
    name: "Natural Oak",
    note: "Warm, open grain that ages beautifully in living spaces.",
    image:
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=800&q=80",
    alt: "Natural oak wood furniture surface close-up",
  },
  {
    name: "Walnut Wood",
    note: "Rich, deep tones for statement pieces and executive spaces.",
    image:
      "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=800&q=80",
    alt: "Dark walnut wood interior close-up",
  },
  {
    name: "Matte White",
    note: "Clean and calm — a versatile base for any palette.",
    image:
      "https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=800&q=80",
    alt: "Matte white furniture and minimal interior",
  },
  {
    name: "Charcoal & Black",
    note: "Grounding depth for dramatic, architectural interiors.",
    image:
      "https://images.unsplash.com/photo-1615873968403-89e068629265?auto=format&fit=crop&w=800&q=80",
    alt: "Charcoal and black furniture interior close-up",
  },
  {
    name: "Neutral Beige",
    note: "Soft, earthy hues that blend seamlessly with textiles.",
    image:
      "https://images.unsplash.com/photo-1567016432779-094069958ea5?auto=format&fit=crop&w=800&q=80",
    alt: "Neutral beige bedroom furniture close-up",
  },
  {
    name: "Contemporary Laminates",
    note: "Durable, low-maintenance surfaces in a wide range of looks.",
    image:
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=800&q=80",
    alt: "Contemporary laminate kitchen surfaces close-up",
  },
  {
    name: "Textured Finishes",
    note: "Fluted, grooved and tactile surfaces that catch the light.",
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80",
    alt: "Textured finish furniture detail close-up",
  },
  {
    name: "Modern Metal Accents",
    note: "Slim metal frames and details for a crisp, modern edge.",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80",
    alt: "Modern metal accent furniture detail close-up",
  },
];

// ⚠️ PLACEHOLDER testimonials — replace with genuine customer reviews.
export const TESTIMONIALS_PLACEHOLDER = [
  {
    name: "[Customer Name]",
    projectType: "[Home Wardrobe]",
    quote:
      "[Placeholder — replace with a genuine customer review describing their project experience.]",
  },
  {
    name: "[Customer Name]",
    projectType: "[Office Workstations]",
    quote:
      "[Placeholder — replace with a genuine customer review describing their project experience.]",
  },
  {
    name: "[Customer Name]",
    projectType: "[Modular Kitchen]",
    quote:
      "[Placeholder — replace with a genuine customer review describing their project experience.]",
  },
];

export const FAQS = [
  {
    q: "Can I customize furniture to my exact dimensions?",
    a: "Yes — made-to-measure is our core service. Share your measurements (or book a consultation so we can measure for you) and we design around your exact space.",
  },
  {
    q: "Can you create furniture from a reference image?",
    a: "In most cases, yes. Share photos or sketches you like and we'll adapt the design to your dimensions, materials, and budget.",
  },
  {
    q: "Do you design furniture for small spaces?",
    a: "Absolutely. Space-efficient design — built-ins, lofted storage, fold-away and multi-purpose pieces — is one of our specialties.",
  },
  {
    q: "Can I choose the materials and finishes?",
    a: "Yes. We help you choose from available woods, boards, laminates, finishes, hardware, and fabrics based on your style, usage, and budget.",
  },
  {
    q: "How is the final price calculated?",
    a: "Pricing depends on dimensions, materials, hardware, finish complexity, and quantity. You'll receive a detailed, transparent quotation before any work begins.",
  },
  {
    q: "Do you provide installation?",
    a: "Yes, delivery and installation can be arranged as part of your project. The exact scope and terms are confirmed in your quotation.",
  },
  {
    q: "What is the typical manufacturing timeline?",
    a: "Timelines vary with design complexity and current workload. You'll receive an estimated timeline with your quotation before confirming.",
  },
  {
    q: "Do you accept home and office projects?",
    a: "Yes — we design and manufacture furniture for homes, offices, and commercial spaces such as retail, hospitality, and clinics.",
  },
  {
    q: "How can I request a quotation?",
    a: "Fill in the enquiry form below, message us on WhatsApp, or call us. We'll discuss your requirements and prepare a personalized quotation.",
  },
];

export const PROJECT_TYPES = ["Home", "Office", "Commercial", "Other"] as const;
export const HOME_CATEGORIES = [
  "Wardrobe",
  "Modular Kitchen",
  "TV Unit / Entertainment Console",
  "Bed / Headboard",
  "Sofa / Seating",
  "Dining Table",
  "Bookshelf / Storage",
  "Study Table",
  "Entryway / Shoe Rack",
  "Other",
];
export const OFFICE_CATEGORIES = [
  "Executive Desk",
  "Workstation",
  "Conference Table",
  "Reception Desk",
  "Storage Cabinet",
  "Meeting Room Furniture",
  "Partition / Collaborative",
  "Other",
];
export const COMMERCIAL_CATEGORIES = [
  "Retail Display",
  "Reception / Waiting Area",
  "Hotel Furniture",
  "Restaurant Table / Seating",
  "Clinic / Other Commercial",
  "Other",
];
export const DESIGN_STYLES = [
  "Contemporary",
  "Minimalist",
  "Classic / Traditional",
  "Scandinavian",
  "Industrial",
  "Modern Luxury",
  "Not sure — need guidance",
];
export const BUDGET_RANGES = [
  "Under ₹50,000",
  "₹50,000 – ₹1,00,000",
  "₹1,00,000 – ₹2,50,000",
  "₹2,50,000 – ₹5,00,000",
  "Above ₹5,00,000",
  "Prefer to discuss",
];
export const CONTACT_METHODS = ["Phone", "WhatsApp", "Email"] as const;
