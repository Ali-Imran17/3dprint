export interface ClientReview {
  id: string;
  name: string;
  role: string;
  company: string;
  location: string;
  rating: number;
  highlight: string;
  quote: string;
  verifiedTag: string;
}

export const CLIENT_REVIEWS: ClientReview[] = [
  {
    id: "rev-1",
    name: "Tariq Mansoori",
    role: "Lead Prototyping Engineer",
    company: "Emirates Autonomous Systems",
    location: "Dubai, UAE",
    rating: 5,
    highlight: "Same-Day Dubai Delivery",
    quote:
      "Ordered two Bambu Lab X1C Combos and PAHT-CF spools at 10:45 AM—delivered to our Al-Quoz workshop the very same afternoon with full UAE VAT invoicing. Zero customs delays.",
    verifiedTag: "Verified B2B Hardware Order",
  },
  {
    id: "rev-2",
    name: "Sarah Lindqvist",
    role: "Architectural Model Director",
    company: "Studio Arcadia MENA",
    location: "Dubai Design District (d3)",
    rating: 5,
    highlight: "After-Hours Technical Support",
    quote:
      "When a deadline print jammed at 8 PM before a DIFC client presentation, their engineer walked us through nozzle recovery over WhatsApp and had spare hotends ready first thing in the morning.",
    verifiedTag: "Verified Studio Account",
  },
  {
    id: "rev-3",
    name: "Faisal Al-Qahtani",
    role: "R&D Metrology Manager",
    company: "Gulf Precision Tooling",
    location: "Riyadh, Saudi Arabia",
    rating: 5,
    highlight: "Hard-to-Source Regional Hardware",
    quote:
      "3DPRINTU.AE was the only authorized GCC supplier holding real stock of Shining 3D wireless scanners and 16K resin setups. DHL Express cleared Riyadh customs in 48 hours.",
    verifiedTag: "Verified GCC Export Client",
  },
  {
    id: "rev-4",
    name: "Dr. Nadia Haddad",
    role: "Prosthodontics Lab Lead",
    company: "Jumeirah Dental Craft",
    location: "Dubai, UAE",
    rating: 5,
    highlight: "NDA Custom Prototyping & SLA",
    quote:
      "We rely on both their Phrozen 16K printers and their Al-Quoz on-demand SLA service for tight-tolerance surgical guides. Consistent tolerances and strict confidentiality.",
    verifiedTag: "Verified Medical & Dental Client",
  },
  {
    id: "rev-5",
    name: "Omar Abdullah",
    role: "Industrial Product Designer",
    company: "Muscat FabLab Partners",
    location: "Muscat, Oman",
    rating: 5,
    highlight: "Next-Day Regional Dispatch",
    quote:
      "Having a real physical showroom in Al-Quoz with live demos and stocked consumables saves our studio weeks compared to ordering directly from overseas manufacturers.",
    verifiedTag: "Verified GCC Partner",
  },
];
