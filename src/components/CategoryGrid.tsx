import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CATEGORIES } from "@/data/categories";

export function CategoryGrid() {
  return (
    <section
      id="categories"
      aria-labelledby="categories-heading"
      className="bg-white py-14 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="categories-heading"
              className="text-2xl font-extrabold uppercase tracking-tight text-[#111827] sm:text-3xl"
            >
              Shop by Category
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-600">
            Nine specialized hardware, consumable, and on-demand manufacturing verticals stocked in Dubai for UAE &amp; GCC engineers.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {CATEGORIES.map((category) => {
            const targetHref = category.href ?? `/category/${category.slug}`;
            return (
              <Link
                key={category.slug}
                href={targetHref}
                className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-[#F5F7FA] transition-all duration-300 hover:-translate-y-1 hover:border-[#0066CC] hover:shadow-[0_12px_28px_-8px_rgba(0,102,204,0.2)]"
              >
                <div className="relative aspect-square w-full overflow-hidden bg-[#F5F7FA]">
                  <Image
                    src={category.image}
                    alt={`${category.name} in Dubai UAE — 3DPRINTU.AE`}
                    fill
                    loading="lazy"
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 280px"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between bg-white p-3 border-t border-slate-100">
                  <div className="flex items-start justify-between gap-1">
                    <h3 className="text-lg font-bold text-[#111827] group-hover:text-[#0066CC] transition-colors leading-snug">
                      {category.shortName}
                    </h3>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 shrink-0 text-slate-400 group-hover:text-[#0066CC] transition-colors"
                      aria-hidden="true"
                    />
                  </div>
                
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
