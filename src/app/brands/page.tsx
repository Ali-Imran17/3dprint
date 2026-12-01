import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { PARTNER_BRANDS } from "@/data/brands";
import { getProductsByBrand } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";

export const metadata: Metadata = {
  title: "Authorized 3D Printer & Scanner Brands in UAE",
  description:
    "Explore authorized UAE & GCC hardware from Bambu Lab, Creality, Flashforge, Anycubic, Elegoo, Snapmaker, Phrozen, Shining 3D, XPLORER 3D, and xTool.",
  alternates: { canonical: "/brands" },
};

export default function BrandsPage() {
  return (
    <div className="bg-white">
      <section className="bg-[#111827] text-white py-14 border-b border-slate-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-extrabold uppercase tracking-tight sm:text-4xl">
            10 Flagship Hardware &amp; Metrology Partners
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300">
            Every machine sold by 3DPRINTU.AE comes directly from official manufacturer channels with local Al-Quoz spare parts, warranty service, and technical support across Dubai and the GCC.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          {PARTNER_BRANDS.map((brand) => {
            const brandProducts = getProductsByBrand(brand.name);
            return (
              <div
                key={brand.slug}
                id={brand.slug}
                className="rounded-2xl border border-slate-200 bg-[#F5F7FA] p-6 sm:p-8"
              >
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                  <div>
                    <div className="mb-3 inline-flex h-14 items-center rounded-lg border border-slate-200 bg-white px-4">
                      <Image
                        src={brand.logo}
                        alt={`${brand.name} logo`}
                        width={160}
                        height={48}
                        className="max-h-10 w-auto object-contain"
                      />
                    </div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h2 className="text-2xl font-extrabold uppercase tracking-tight text-[#111827]">
                        {brand.name}
                      </h2>
                      <span className="inline-flex items-center gap-1 rounded-full bg-neutral-200/80 px-2.5 py-0.5 text-[11px] font-bold text-[#111827]">
                        <ShieldCheck className="h-3.5 w-3.5" />
                        {brand.origin}
                      </span>
                    </div>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-slate-500">
                      {brand.specialty}
                    </p>
                    <p className="mt-2.5 max-w-3xl text-sm text-slate-600">
                      {brand.summary}
                    </p>
                  </div>
                  <Link
                    href="/quote"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#111827] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#0066CC] transition-colors"
                  >
                    Request Fleet / B2B Pricing
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>

                {brandProducts.length > 0 && (
                  <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {brandProducts.map((product) => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
