export interface Category {
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  ctaLabel: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
  image: string;
  cutoutImage: string;
  skuCount: number;
  featuredTags: string[];
  href?: string;
}

export const CATEGORIES: Category[] = [
  {
    slug: "3d-printers",
    name: "3D Printers",
    shortName: "3D Printers",
    tagline: "Bring your ideas to life with precision and speed.",
    ctaLabel: "Shop Now",
    description:
      "Authorized UAE stock of multicolor CoreXY FDM, 16K MSLA resin, and industrial desktop 3D printers from Bambu Lab, Creality, Elegoo, Anycubic, Flashforge, and Phrozen.",
    seoTitle: "3D Printers in Dubai UAE | FDM & 16K Resin Printers | 3DPRINTU.AE",
    seoDescription:
      "Shop high-speed multicolor CoreXY and 16K resin 3D printers in Dubai UAE with local warehouse stock, VAT invoices, warranty, and next-day GCC delivery.",
    image: "/images/categories/3d-printers.webp",
    cutoutImage: "/images/categories/3d-printers-cutout.webp",
    skuCount: 8,
    featuredTags: ["Multicolour CoreXY", "16K Resin MSLA", "High-Temp Engineering"],
  },
  {
    slug: "3d-scanners",
    name: "3D Scanners",
    shortName: "3D Scanners",
    tagline: "Capture high-accuracy 3D geometry wirelessly.",
    ctaLabel: "Shop Now",
    description:
      "Metrology-grade wireless blue-laser and structured-light 3D scanners for reverse engineering, automotive inspection, dental, and heritage preservation.",
    seoTitle: "3D Scanners in Dubai UAE | Wireless Laser Metrology | 3DPRINTU.AE",
    seoDescription:
      "Buy wireless laser 3D scanners in Dubai UAE from Shining 3D, Creality, and Revopoint. Local calibration support and GCC shipping.",
    image: "/images/categories/3d-scanners.webp",
    cutoutImage: "/images/categories/3d-scanners-cutout.webp",
    skuCount: 4,
    featuredTags: ["Wireless Laser", "0.02mm Metrology", "Reverse Engineering"],
  },
  {
    slug: "materials",
    name: "Materials",
    shortName: "Materials",
    tagline: "High-speed filaments and 16K engineering resins.",
    ctaLabel: "Shop Now",
    description:
      "Climate-controlled Dubai stock of 1.75mm & 2.85mm PLA+, PETG-CF, PAHT-CF, TPU 75A–95A filaments, and 8K/16K/high-temp photopolymer resins.",
    seoTitle: "3D Printing Filaments & Resins Dubai UAE | PLA+ & Engineering | 3DPRINTU.AE",
    seoDescription:
      "Order PLA+ 1.75mm filament, carbon-fiber nylon, TPU, and 16K engineering resins in Dubai UAE with same-day dispatch.",
    image: "/images/categories/materials.webp",
    cutoutImage: "/images/categories/materials-cutout.webp",
    skuCount: 6,
    featuredTags: ["PLA+ 1.75mm", "Carbon Fiber Nylon", "16K Engineering Resin"],
  },
  {
    slug: "parts-accessories",
    name: "Parts & Accessories",
    shortName: "Parts & Accessories",
    tagline: "Genuine hotends, ruby nozzles, and PEI plates.",
    ctaLabel: "Shop Now",
    description:
      "Genuine hardened-steel hotends, ruby nozzles, textured PEI spring steel build plates, AMS hubs, filament dryers, and high-torque stepper motors.",
    seoTitle: "3D Printer Parts & Accessories Dubai UAE | Nozzles & PEI Plates | 3DPRINTU.AE",
    seoDescription:
      "Genuine 3D printer hotends, ruby nozzles, textured PEI plates, and filament dryers stocked in Al-Quoz, Dubai.",
    image: "/images/categories/parts-accessories.webp",
    cutoutImage: "/images/categories/parts-accessories-cutout.webp",
    skuCount: 4,
    featuredTags: ["Hardened Hotends", "Textured PEI", "Ruby Nozzles"],
  },
  {
    slug: "laser-cutters",
    name: "Laser Cutters",
    shortName: "Laser Cutters",
    tagline: "Cut and engrave acrylic, wood, and metal safely.",
    ctaLabel: "Shop Now",
    description:
      "Class-1 enclosed CO2, diode, and IR desktop laser cutters and engravers from xTool and Creality for signage, acrylic, wood, leather, and anodized metal.",
    seoTitle: "Laser Cutters & Engravers Dubai UAE | xTool & CO2 Lasers | 3DPRINTU.AE",
    seoDescription:
      "Shop enclosed xTool CO2 and 40W diode laser cutters in Dubai UAE with local warranty, safety enclosures, and GCC delivery.",
    image: "/images/categories/laser-cutters.webp",
    cutoutImage: "/images/categories/laser-cutters-cutout.webp",
    skuCount: 3,
    featuredTags: ["CO2 Smart Laser", "40W Diode", "Rotary Compatible"],
  },
  {
    slug: "uv-printers",
    name: "UV Printers",
    shortName: "UV Printers",
    tagline: "Direct-to-object full-color & 3D texture prints.",
    ctaLabel: "Shop Now",
    description:
      "Compact desktop UV flatbed printers for direct-to-object full-color & embossed 3D texture printing on acrylic, metal, leather, phone cases, and promotional gifts.",
    seoTitle: "Desktop UV Flatbed Printers Dubai UAE | Direct-to-Object | 3DPRINTU.AE",
    seoDescription:
      "Buy desktop UV flatbed printers in Dubai UAE for textured direct-to-substrate printing. Ideal for workshops and retail customization.",
    image: "/images/categories/uv-printers.webp",
    cutoutImage: "/images/categories/uv-printers-cutout.webp",
    skuCount: 2,
    featuredTags: ["3D Texture UV", "Direct-to-Object", "White + Varnish Ink"],
  },
  {
    slug: "cnc-machines",
    name: "CNC Machines",
    shortName: "CNC Machines",
    tagline: "Precision desktop milling for aluminum and wood.",
    ctaLabel: "Shop Now",
    description:
      "Precision desktop 3-axis and 4-axis CNC milling systems and 3-in-1 modular fabrication stations for aluminum, brass, carbon fiber, and hardwood machining.",
    seoTitle: "Desktop CNC Machines Dubai UAE | Aluminum & Multi-Axis Milling | 3DPRINTU.AE",
    seoDescription:
      "Precision desktop CNC mills and modular 3-in-1 fabrication machines in Dubai UAE from Snapmaker and Makera.",
    image: "/images/categories/cnc-machines.webp",
    cutoutImage: "/images/categories/cnc-machines-cutout.webp",
    skuCount: 2,
    featuredTags: ["Aluminum Milling", "3-in-1 Modular", "Auto-Probing"],
  },
  {
    slug: "vacuum-former",
    name: "Vacuum Former",
    shortName: "Vacuum Former",
    tagline: "Rapid thermoforming for molds and prototypes.",
    ctaLabel: "Shop Now",
    description:
      "Industrial-grade desktop thermoforming and pressure-forming machines for rapid food-safe molds, packaging prototypes, and clear polycarbonate shells.",
    seoTitle: "Desktop Vacuum Formers Dubai UAE | Thermoforming Machines | 3DPRINTU.AE",
    seoDescription:
      "Buy Mayku desktop vacuum and pressure formers in Dubai UAE for rapid packaging, chocolate molds, and aerospace prototypes.",
    image: "/images/categories/vacuum-former.webp",
    cutoutImage: "/images/categories/vacuum-former-cutout.webp",
    skuCount: 1,
    featuredTags: ["Thermoforming", "Food-Safe Molds", "Rapid Packaging"],
  },
  {
    slug: "services",
    name: "Services",
    shortName: "Services",
    tagline: "NDA rapid prototyping in FDM, SLA, SLS & DMLS.",
    ctaLabel: "Get Quote",
    description:
      "Enterprise NDA-protected on-demand 3D printing and CAD engineering in Dubai: FDM, SLA, SLS, MJF, SLM & DMLS metal prototyping with fast GCC turnaround.",
    seoTitle: "3D Printing Services in Dubai UAE | FDM SLA SLS MJF DMLS | 3DPRINTU.AE",
    seoDescription:
      "On-demand industrial 3D printing, rapid prototyping, and CAD modeling services in Al-Quoz, Dubai with NDA protection.",
    image: "/images/categories/services.webp",
    cutoutImage: "/images/categories/services-cutout.webp",
    skuCount: 2,
    featuredTags: ["FDM / SLA / SLS", "MJF & DMLS Metal", "NDA Protected"],
    href: "/services",
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}
