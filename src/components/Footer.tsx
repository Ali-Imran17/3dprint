import Link from "next/link";
import { SITE_CONFIG } from "@/data/site";

export function Footer() {
  return (
    <footer className="bg-[#23252A] text-slate-300 print:hidden">
      {/* Upper Footer */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Catalog Links (3 Sub-columns like main site) */}
          <div className="lg:col-span-6">
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-400">
              Catalog
            </h3>
            <div className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm sm:grid-cols-3">
              <Link href="/category/3d-printers" className="text-slate-300 hover:text-white transition-colors">
                3D Printers
              </Link>
              <Link href="/category/3d-scanners" className="text-slate-300 hover:text-white transition-colors">
                3D Scanners
              </Link>
              <Link href="/category/materials" className="text-slate-300 hover:text-white transition-colors">
                Materials
              </Link>
              <Link href="/category/parts-accessories" className="text-slate-300 hover:text-white transition-colors">
                Parts &amp; Accessories
              </Link>
              <Link href="/category/laser-cutters" className="text-slate-300 hover:text-white transition-colors">
                Laser Cutter &amp; Engravers
              </Link>
              <Link href="/category/uv-printers" className="text-slate-300 hover:text-white transition-colors">
                UV Printers
              </Link>
              <Link href="/category/cnc-machines" className="text-slate-300 hover:text-white transition-colors">
                CNC Machines
              </Link>
              <Link href="/category/vacuum-former" className="text-slate-300 hover:text-white transition-colors">
                Vacuum Former
              </Link>
              <Link href="/#featured-products" className="text-slate-300 hover:text-white transition-colors">
                View All
              </Link>
            </div>
          </div>

          {/* Helpful Links */}
          <div className="lg:col-span-3">
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-400">
              Helpful Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/#featured-products" className="text-slate-300 hover:text-white transition-colors">
                  Search Products
                </Link>
              </li>
              <li>
                <Link href="/brands" className="text-slate-300 hover:text-white transition-colors">
                  Top Brands
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-slate-300 hover:text-white transition-colors">
                  3D Printing Services
                </Link>
              </li>
              <li>
                <Link href="/quote" className="text-slate-300 hover:text-white transition-colors">
                  Request a Quote
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-slate-300 hover:text-white transition-colors">
                  Al-Quoz Showroom
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Us */}
          <div className="lg:col-span-3">
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-400">
              Contact Us
            </h3>
            <address className="not-italic space-y-3 text-sm text-white">
              <p className="leading-relaxed">
                {SITE_CONFIG.address.district},
                <br />
                {SITE_CONFIG.address.city}, {SITE_CONFIG.address.country} 🇦🇪
              </p>
              <div className="space-y-1 text-xs text-slate-200 tabular-nums">
                <p>Mon–Fri: 10:30 AM — 6:00 PM</p>
                <p>Sat: 11:00 AM — 2:00 PM</p>
              </div>
              <div className="space-y-1 text-xs pt-1">
                <p>
                  <a href="tel:+97142660321" className="underline decoration-slate-500 underline-offset-4 hover:text-white tabular-nums">
                    +97142660321
                  </a>
                </p>
                <p>
                  <a href={`mailto:${SITE_CONFIG.email}`} className="underline decoration-slate-500 underline-offset-4 hover:text-white">
                    {SITE_CONFIG.email}
                  </a>
                </p>
              </div>
            </address>
          </div>
        </div>
      </div>

      {/* Lower Footer Band */}
      <div className="bg-[#1C1E22] border-t border-slate-700/60">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 text-xs text-slate-300 md:grid-cols-12">
            <ul className="space-y-2.5 md:col-span-3">
              <li>
                <Link href="/terms-and-conditions" className="hover:text-white transition-colors">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link href="/shipping-and-payment" className="hover:text-white transition-colors">
                  Shipping &amp; Payment Info
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Report Abuse
                </Link>
              </li>
            </ul>

            <ul className="space-y-2.5 md:col-span-3">
              <li>
                <Link href="/privacy-policy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/return-and-refund-policy" className="hover:text-white transition-colors">
                  Return &amp; Refund Policy
                </Link>
              </li>
            </ul>

            <div className="md:col-span-6">
              <p className="leading-relaxed text-slate-400">
                <strong className="text-slate-200">3DPRINTU.AE</strong> is the Middle East&apos;s premier online destination for high-precision 3D printing &amp; desktop fabrication solutions. From rapid prototyping to custom manufacturing, we empower innovators across the GCC with cutting-edge technology and seamless delivery.
              </p>
            </div>
          </div>

          <div className="mt-8 border-t border-slate-700/60 pt-6 text-xs text-slate-400">
            <p>
              © <strong className="text-white">3DPRINTU.AE</strong> - All rights Reserved | Designed with ❤️ in <strong className="text-white">DUBAI</strong>, the United Arab Emirates 🇦🇪
            </p>
            <p className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] uppercase tracking-wider text-slate-400">
              <span>UAE 🇦🇪</span>
              <span className="text-slate-600">|</span>
              <span>SAUDI ARABIA 🇸🇦</span>
              <span className="text-slate-600">|</span>
              <span>OMAN 🇴🇲</span>
              <span className="text-slate-600">|</span>
              <span>QATAR 🇶🇦</span>
              <span className="text-slate-600">|</span>
              <span>BAHRAIN 🇧🇭</span>
              <span className="text-slate-600">|</span>
              <span>KUWAIT 🇰🇼</span>
              <span className="text-slate-600">|</span>
              <span>WORLDWIDE 🌍</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
