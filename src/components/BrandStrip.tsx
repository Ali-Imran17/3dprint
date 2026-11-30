import Image from "next/image";
import Link from "next/link";
import { PARTNER_BRANDS } from "@/data/brands";

export function BrandStrip() {
  return (
    <section
      aria-labelledby="brands-heading"
      className="bg-white py-14 sm:py-16 border-b border-slate-200"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-end">
          <div>

            <h2
              id="brands-heading"
              className="text-3xl font-extrabold uppercase tracking-tight text-[#111827] sm:text-4xl"
            >
              Our Brands
            </h2>
          </div>
          <Link
            href="/brands"
            className="text-xs font-bold uppercase tracking-wider text-[#0066CC] hover:underline"
          >
            View All 10 Brands →
          </Link>
        </div>

        <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
          {PARTNER_BRANDS.map((brand) => (
            <li key={brand.slug}>
              <Link
                href={`/brands#${brand.slug}`}
                aria-label={`${brand.name} — ${brand.origin}`}
                className="group flex min-h-[128px] flex-col items-center justify-between rounded-xl border border-slate-200 bg-white p-5 text-center shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#0066CC] hover:shadow-[0_12px_28px_-8px_rgba(0,102,204,0.18)]"
              >
                <div className="flex h-16 w-full items-center justify-center px-2">
                  <Image
                    src={brand.logo}
                    alt={`${brand.name} official partner logo`}
                    width={180}
                    height={64}
                    loading="lazy"
                    className="max-h-14 w-auto max-w-full object-contain opacity-90 transition-all duration-300 group-hover:scale-105 group-hover:opacity-100"
                  />
                </div>
                <span className="mt-2 inline-block text-[11px] font-semibold uppercase tracking-wider text-slate-400 group-hover:text-[#0066CC] transition-colors">
                  {brand.badge}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
