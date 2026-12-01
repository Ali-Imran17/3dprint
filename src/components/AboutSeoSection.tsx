import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function AboutSeoSection() {
  return (
    <section
      aria-labelledby="about-seo-heading"
      className="bg-white py-14 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl">
          <h2
            id="about-seo-heading"
            className="text-2xl font-extrabold uppercase tracking-tight text-[#111827] sm:text-3xl"
          >
            The Largest 3D Printer &amp; Digital Fabrication Distributor in the Middle East
          </h2>

          <div className="mt-5 space-y-4 text-sm leading-relaxed text-slate-600 sm:text-base">
            <p>
              Headquartered in <strong>Al-Quoz Industrial Area 1, Dubai</strong>,{" "}
              <strong>3DPRINTU.AE</strong> is the premier GCC 3D printing platform serving engineers, industrial manufacturers, universities, dental laboratories, architectural studios, and makers across the{" "}
              <strong>UAE, Saudi Arabia, Oman, Qatar, Bahrain, and Kuwait</strong>.
            </p>
            <p>
              As an authorized regional reseller for{" "}
              <strong>Bambu Lab, Creality, Elegoo, Shining 3D, Flashforge, Anycubic, Snapmaker, Phrozen, XPLORER 3D, and xTool</strong>, we hold live local inventory in Dubai—eliminating international freight delays, customs clearance friction, and overseas warranty headaches. Every in-stock multicolor high-speed 3D printer, 16K resin printer, wireless laser 3D scanner, and PLA+ 1.75mm spool ships with same-day or next-day UAE delivery and official VAT tax documentation.
            </p>
            <p>
              Beyond desktop fabrication hardware, our Al-Quoz facility operates an{" "}
              <strong>enterprise NDA-protected on-demand 3D printing &amp; CAD modeling studio</strong> covering{" "}
              <strong>FDM, SLA, SLS, MJF, SLM, and DMLS</strong> metal rapid prototyping—making 3DPRINTU.AE a single hybrid B2C and B2B partner from prototype to production.
            </p>
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-lg bg-[#111827] px-5 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#0066CC] transition-colors"
            >
              Explore 3D Printing Services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-5 py-3 text-xs font-bold uppercase tracking-wider text-slate-800 hover:border-[#0066CC] hover:text-[#0066CC] transition-colors"
            >
              Visit Al-Quoz Showroom
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
