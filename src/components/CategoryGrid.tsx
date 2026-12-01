import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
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
          <h2
            id="categories-heading"
            className="text-2xl font-extrabold uppercase tracking-tight text-[#111827] sm:text-3xl"
          >
            Shop by Category
          </h2>
          <p className="max-w-md text-sm text-neutral-600">
            Nine specialized hardware, consumable, and on-demand manufacturing verticals stocked in Dubai for UAE &amp; GCC engineers.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((category) => {
            const targetHref = category.href ?? `/category/${category.slug}`;

            return (
              <Link
                key={category.slug}
                href={targetHref}
                className="group relative flex min-h-[210px] items-stretch overflow-hidden rounded-3xl border border-neutral-200 bg-white shadow-[0_8px_28px_-10px_rgba(0,0,0,0.10)] transition-all duration-300 hover:-translate-y-1 hover:border-[#0066CC] hover:shadow-[0_18px_38px_-12px_rgba(0,102,204,0.18)]"
              >
                {/* Soft Cool-Gray Curved Backdrop on Right */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 400 260"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                >
                  <path
                    d="M210,0 L400,0 L400,260 L165,260 C195,205 170,130 215,65 C235,36 225,14 210,0 Z"
                    fill="#F3F4F6"
                  />
                  <path
                    d="M270,0 L400,0 L400,260 L225,260 C260,200 245,115 280,55 C292,32 285,12 270,0 Z"
                    fill="#E5E7EB"
                    opacity="0.8"
                  />
                </svg>

                {/* Left Column: Title, Subtitle, Black Pill CTA */}
                <div className="relative z-10 flex w-[56%] flex-col items-start justify-between p-5 sm:p-6">
                  <div>
                    <h3 className="mt-1 text-lg font-extrabold tracking-tight text-[#111827] sm:text-xl">
                      {category.shortName}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-neutral-600 line-clamp-2">
                      {category.tagline}
                    </p>
                  </div>

                  <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#111827] px-4 py-2 text-xs font-bold text-white shadow-xs transition-all duration-200 group-hover:bg-[#0066CC] group-hover:gap-2">
                    {category.ctaLabel}
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>

                {/* Right Column: Floating Hardware Image */}
                <div className="relative z-10 flex w-[44%] items-center justify-center p-3 pr-4">
                  <div className="relative h-36 w-full sm:h-40">
                    <Image
                      src={category.cutoutImage}
                      alt={`${category.name} in Dubai UAE — 3DPRINTU.AE`}
                      fill
                      loading="lazy"
                      sizes="(max-width: 768px) 44vw, 220px"
                      className="object-contain object-center drop-shadow-[0_10px_18px_rgba(0,0,0,0.16)] transition-transform duration-500 ease-out group-hover:-translate-y-1 group-hover:scale-105"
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
