import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, ShieldCheck, Layers, Ruler } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { ServicesCatalog } from "@/components/ServicesCatalog";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Services | 3D Printing, Scanning & CAD Modeling Dubai UAE",
  description:
    "On-demand 3D printing, 3D laser scanning, and CAD product design modeling services in Al-Quoz, Dubai. FDM, SLA, SLS, MJF, SLM & DMLS prototyping for UAE & GCC.",
  alternates: { canonical: "/services" },
};

const PROCESSES = [
  {
    code: "FDM / FFF",
    title: "Industrial Polymer Prototyping",
    materials: "PLA+, PETG-CF, ABS, ASA, PC, PAHT-CF, TPU 75A–95A",
    turnaround: "24 – 48 Hours",
  },
  {
    code: "SLA",
    title: "High-Detail Photopolymer Resin",
    materials: "ABS-Like Tough, Optical Clear, 220°C High-Temp, Dental",
    turnaround: "24 – 48 Hours",
  },
  {
    code: "SLS / MJF",
    title: "Production Nylon Sintering",
    materials: "PA12 Nylon, PA12 Glass-Filled, Vapor-Smoothed Black",
    turnaround: "48 – 72 Hours",
  },
  {
    code: "SLM / DMLS",
    title: "Direct Metal Additive Manufacturing",
    materials: "Aluminum AlSi10Mg, Stainless 316L, Titanium Ti6Al4V",
    turnaround: "5 – 7 Business Days",
  },
];

export default function ServicesPage() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "On-Demand 3D Printing, Scanning & CAD Design Modeling",
    provider: {
      "@type": "LocalBusiness",
      name: SITE_CONFIG.name,
      address: `${SITE_CONFIG.address.street}, ${SITE_CONFIG.address.district}, Dubai, UAE`,
    },
    areaServed: ["AE", "SA", "OM", "QA", "BH", "KW"],
  };

  return (
    <>
      <JsonLd data={serviceSchema} />

      <div className="bg-white py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Page Header + Breadcrumb matching Store Layout */}
          <h1 className="text-4xl font-extrabold tracking-tight text-[#111827]">
            Services
          </h1>
          <nav
            aria-label="Breadcrumb"
            className="mt-2 flex items-center gap-1.5 text-xs text-slate-500"
          >
            <Link href="/" className="hover:text-[#0066CC]">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <Link href="/#featured-products" className="hover:text-[#0066CC]">
              Store
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="font-semibold text-[#111827]">Services</span>
          </nav>

          {/* Centered Subtitle + Info Bar */}
          <div className="mt-8 text-center">
            <h2 className="text-base font-extrabold text-[#111827] sm:text-lg">
              3D Printing Scanning 3D Design Modeling Services
            </h2>
            <div className="mt-4 border-y border-slate-200 bg-[#F5F7FA]/70 py-3 text-xs text-slate-600">
              Unable to Find what you&apos;re looking for? Email us at{" "}
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="font-bold text-[#111827] hover:text-[#0066CC] hover:underline transition-colors"
              >
                {SITE_CONFIG.email}
              </a>
            </div>
          </div>

          {/* Interactive Service Cards + Filter Sidebar */}
          <ServicesCatalog />
        </div>
      </div>

      {/* Industrial Manufacturing Capabilities Summary */}
      <section className="border-t border-slate-200 bg-[#F5F7FA] py-12 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="text-2xl font-extrabold uppercase tracking-tight text-[#111827]">
              Industrial Processes Available in Dubai
            </h2>
            <Link
              href="/quote"
              className="text-xs font-bold uppercase tracking-wider text-[#111827] hover:text-[#0066CC] hover:underline transition-colors"
            >
              Upload CAD for NDA Quote →
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESSES.map((proc) => (
              <div
                key={proc.code}
                className="rounded-xl border border-slate-200 bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0066CC] hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded bg-[#111827] px-2 py-0.5 text-[11px] font-extrabold uppercase text-white">
                    {proc.code}
                  </span>
                  <span className="text-[11px] font-bold text-neutral-600">
                    {proc.turnaround}
                  </span>
                </div>
                <h3 className="mt-3 text-sm font-extrabold text-[#111827]">
                  {proc.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {proc.materials}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#111827]" />
              <div>
                <h3 className="text-xs font-bold uppercase text-[#111827]">
                  Enterprise NDA Security
                </h3>
                <p className="mt-1 text-xs text-slate-600">
                  Confidential STEP, IGES &amp; STL handling for UAE aerospace, defense &amp; R&amp;D.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4">
              <Ruler className="mt-0.5 h-5 w-5 shrink-0 text-[#111827]" />
              <div>
                <h3 className="text-xs font-bold uppercase text-[#111827]">
                  Metrology 3D Scanning
                </h3>
                <p className="mt-1 text-xs text-slate-600">
                  0.02 mm Shining 3D reverse engineering at our Al-Quoz facility.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4">
              <Layers className="mt-0.5 h-5 w-5 shrink-0 text-[#111827]" />
              <div>
                <h3 className="text-xs font-bold uppercase text-[#111827]">
                  Finishing &amp; Assembly
                </h3>
                <p className="mt-1 text-xs text-slate-600">
                  Vapor smoothing, heat-set inserts, painting, and CNC tolerance finishing.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
