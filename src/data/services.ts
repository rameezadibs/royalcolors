export interface RoyalService {
  id: string;
  index: string;
  number: number;
  title: string;
  shortTitle: string;
  slug: string;
  href: string;
  accent: string;
  aura: string;
  auraSoft: string;
  tagline: string;
  description: string;
  deliverables: string[];
  seoKeywords: string[];
  materialNote: string;
}

export const COMPANY_INFO = {
  name: "Royal Colors",
  legalName: "Royal Colors Design & Artwork Services L.L.C.",
  shortLegalName: "Design & Artwork Services L.L.C.",
  phoneDisplay: "+971 56 649 3087",
  phoneHref: "tel:+971566493087",
  whatsappUrl: "https://wa.me/971566493087",
  email: "info@royalcolors.ae",
  emailHref: "mailto:info@royalcolors.ae",
  websiteDisplay: "www.royalcolors.ae",
  websiteUrl: "https://www.royalcolors.ae",
  region: "Dubai, UAE",
  copyright: "© 2026 Royal Colors Design & Artwork Services L.L.C.",
} as const;

export const NAV_LINKS = [
  { id: "home", label: "Home", href: "/" },
  { id: "about", label: "About", href: "/about" },
  { id: "services", label: "Services", href: "/services/designing" },
  { id: "portfolio", label: "Portfolio", href: "/portfolio" },
  { id: "contact", label: "Contact", href: "/contact" },
] as const;

export const ROYAL_SERVICES: RoyalService[] = [
  {
    id: "designing",
    index: "01",
    number: 1,
    title: "Designing Services",
    shortTitle: "Designing",
    slug: "designing",
    href: "/services/designing",
    accent: "#F5D83D",
    aura: "rgba(245, 216, 61, 0.24)",
    auraSoft: "rgba(245, 216, 61, 0.08)",
    tagline: "Brand Identity, Print Layouts & Creative Direction",
    description:
      "Strategic visual identities, brand guidelines, packaging artwork, editorial print layouts, and pre-press production files crafted for commercial clarity.",
    deliverables: [
      "Logo & Brand Identity Systems",
      "Print & Editorial Artwork",
      "Packaging Structural Graphics",
      "Colour Calibration & Pre-Press",
    ],
    seoKeywords: ["Branding services Dubai", "Creative design UAE"],
    materialNote: "Studio Swatch & Vector Grid",
  },
  {
    id: "printing",
    index: "02",
    number: 2,
    title: "Printing Services",
    shortTitle: "Printing",
    slug: "printing",
    href: "/services/printing",
    accent: "#36BCE0",
    aura: "rgba(54, 188, 224, 0.22)",
    auraSoft: "rgba(54, 188, 224, 0.08)",
    tagline: "Digital, Offset & Large-Format Commercial Print",
    description:
      "Precision digital and offset printing across business stationery, catalogues, brochures, flyers, and specialty tactile paper stocks.",
    deliverables: [
      "Business Cards & Stationery",
      "Brochures, Catalogues & Flyers",
      "Foil, Emboss & Spot UV Finishes",
      "Large-Format Commercial Print",
    ],
    seoKeywords: [
      "Printing services Dubai",
      "Digital printing Dubai",
      "Offset printing UAE",
    ],
    materialNote: "CMYK Coated Stock & Spot Finish",
  },
  {
    id: "corporate-gifts",
    index: "03",
    number: 3,
    title: "Corporate Gift Items",
    shortTitle: "Corporate Gifts",
    slug: "corporate-gifts",
    href: "/services/corporate-gifts",
    accent: "#F39A24",
    aura: "rgba(243, 154, 36, 0.22)",
    auraSoft: "rgba(243, 154, 36, 0.08)",
    tagline: "Bespoke Branded Merchandise & Executive Sets",
    description:
      "Curated corporate gifting collections with UV print, laser engraving, and debossed branding across drinkware, stationery, and executive kits.",
    deliverables: [
      "Custom Notebooks & Metal Pens",
      "Insulated Flasks & Ceramic Mugs",
      "Curated Onboarding & VIP Boxes",
      "Laser Engraving & UV Branding",
    ],
    seoKeywords: ["Corporate gifts Dubai", "Branded merchandise UAE"],
    materialNote: "Matte Ceramic, Metal & Leatherette",
  },
  {
    id: "packaging",
    index: "04",
    number: 4,
    title: "Premium Packaging",
    shortTitle: "Packaging",
    slug: "packaging",
    href: "/services/packaging",
    accent: "#2857B8",
    aura: "rgba(40, 87, 184, 0.20)",
    auraSoft: "rgba(40, 87, 184, 0.07)",
    tagline: "Rigid Magnetic Boxes, Retail Bags & Structural Pack",
    description:
      "Custom-engineered luxury rigid boxes, magnetic closures, boutique carrier bags, and product sleeves built for tactile unboxing.",
    deliverables: [
      "Rigid Magnetic Presentation Boxes",
      "Luxury Branded Paper Bags",
      "Custom Die-Cut Inserts & Sleeves",
      "Foil Stamping & Soft-Touch Lamination",
    ],
    seoKeywords: ["Custom packaging UAE", "Luxury box manufacturing Dubai"],
    materialNote: "Soft-Touch Board & Foil Trim",
  },
  {
    id: "signage",
    index: "05",
    number: 5,
    title: "Signage Manufacturing",
    shortTitle: "Signage",
    slug: "signage",
    href: "/services/signage",
    accent: "#E52B38",
    aura: "rgba(229, 43, 56, 0.20)",
    auraSoft: "rgba(229, 43, 56, 0.07)",
    tagline: "3D Dimensional Lettering, Reception & Architectural Signs",
    description:
      "In-house fabrication of 3D illuminated and non-illuminated signage, acrylic reception logos, brass plaques, and commercial wayfinding systems.",
    deliverables: [
      "3D Channel & Acrylic Lettering",
      "Reception & Lobby Feature Signs",
      "Indoor & Outdoor Wayfinding",
      "Brushed Metal & LED Backlit Builds",
    ],
    seoKeywords: ["Signage manufacturing Dubai", "3D signage UAE"],
    materialNote: "Brushed Aluminium & Cast Acrylic",
  },
  {
    id: "exhibition-stands-mall-kiosks",
    index: "06",
    number: 6,
    title: "Exhibition Stands & Mall Kiosks",
    shortTitle: "Exhibitions & Kiosks",
    slug: "exhibition-stands-mall-kiosks",
    href: "/services/exhibition-stands-mall-kiosks",
    accent: "#38A64A",
    aura: "rgba(56, 166, 74, 0.20)",
    auraSoft: "rgba(56, 166, 74, 0.07)",
    tagline: "Custom Trade Show Pavilions & Retail Mall Units",
    description:
      "Turnkey design, carpentry, metalwork, and installation of custom exhibition booths, pop-up activations, and retail mall kiosks across the UAE.",
    deliverables: [
      "Bespoke Trade Show Exhibition Stands",
      "Retail Mall Kiosks & Counters",
      "Modular Display Podiums & Totems",
      "On-Site Fabrication & Build",
    ],
    seoKeywords: [
      "Exhibition stand manufacturing Dubai",
      "Mall kiosk manufacturing UAE",
    ],
    materialNote: "Architectural Timber & Powder-Coat",
  },
  {
    id: "glass-frosting",
    index: "07",
    number: 7,
    title: "Glass Frosting",
    shortTitle: "Glass Frosting",
    slug: "glass-frosting",
    href: "/services/glass-frosting",
    accent: "#28A9CE",
    aura: "rgba(40, 169, 206, 0.22)",
    auraSoft: "rgba(40, 169, 206, 0.08)",
    tagline: "Architectural Privacy Films & Decorative Etched Glass",
    description:
      "Precision-cut frosted vinyl, gradient privacy films, and architectural corporate glass graphics installed cleanly across offices and retail spaces.",
    deliverables: [
      "Precision-Plotter Cut Frost Patterns",
      "Corporate Office Partition Privacy",
      "Dusted Crystal & Gradient Films",
      "Manifestation & Safety Glass Strips",
    ],
    seoKeywords: ["Glass frosting Dubai", "Office glass film UAE"],
    materialNote: "Etched Satin Polymer Film",
  },
  {
    id: "office-vehicle-branding",
    index: "08",
    number: 8,
    title: "Office & Vehicle Branding",
    shortTitle: "Office & Vehicle",
    slug: "office-vehicle-branding",
    href: "/services/office-vehicle-branding",
    accent: "#C82333",
    aura: "rgba(200, 35, 51, 0.20)",
    auraSoft: "rgba(200, 35, 51, 0.07)",
    tagline: "Environmental Workspace Graphics & Commercial Fleet Wraps",
    description:
      "Cohesive physical branding across corporate interiors, wall murals, acoustic graphics, and high-durability commercial vehicle fleet wraps.",
    deliverables: [
      "Commercial Fleet & Van Branding",
      "Office Wall Murals & Brand Zones",
      "RTA-Compliant Vehicle Graphics",
      "Cast Vinyl Full & Partial Wraps",
    ],
    seoKeywords: ["Vehicle branding Dubai", "Office branding services"],
    materialNote: "Cast Automotive & Wall Vinyl",
  },
];
