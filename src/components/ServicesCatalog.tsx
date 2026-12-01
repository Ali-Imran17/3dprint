"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Star, Search, SlidersHorizontal, ArrowUpRight, ShoppingCart } from "lucide-react";
import { formatAED } from "@/lib/format";

interface ServiceItem {
  id: string;
  title: string;
  slug: string;
  brand: string;
  badge: string;
  image: string;
  description: string;
  rating: number;
  reviewCount: number;
  price: number;
  inStock: boolean;
  ctaLabel: string;
  href: string;
}

const SERVICE_ITEMS: ServiceItem[] = [
  {
    id: "srv-cad",
    title: "Product Design / CAD Modeling",
    slug: "product-design-cad-modeling",
    brand: "3DPRINTU.AE",
    badge: "REQUEST A QUOTE",
    image: "/images/categories/3d-scanners.webp",
    description:
      "Prices mentioned are starting prices. Please submit your requirements to receive a customized quotation.",
    rating: 5.0,
    reviewCount: 1,
    price: 350,
    inStock: true,
    ctaLabel: "Buy Now",
    href: "/quote?service=cad-modeling",
  },
  {
    id: "srv-print",
    title: "3D Printing Services",
    slug: "3d-printing-services-dubai",
    brand: "3DPRINTU.AE",
    badge: "REQUEST A QUOTE",
    image: "/images/categories/services.webp",
    description:
      "Prices mentioned are starting prices. Please submit your files to receive a customized quotation.",
    rating: 5.0,
    reviewCount: 2,
    price: 55,
    inStock: true,
    ctaLabel: "Buy Now",
    href: "/quote?service=3d-printing",
  },
  {
    id: "srv-scan",
    title: "3D Laser Scanning & Reverse Engineering",
    slug: "3d-scanning-reverse-engineering",
    brand: "3DPRINTU.AE",
    badge: "REQUEST A QUOTE",
    image: "/images/hero/hero-scanners.webp",
    description:
      "Prices mentioned are starting prices. Please bring or ship your part for 0.02 mm metrology scanning.",
    rating: 5.0,
    reviewCount: 4,
    price: 250,
    inStock: true,
    ctaLabel: "Request Quote",
    href: "/quote?service=3d-scanning",
  },
];

export function ServicesCatalog() {
  const [brandFilter, setBrandFilter] = useState(false);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [minPrice, setMinPrice] = useState(55);
  const [maxPrice, setMaxPrice] = useState(500);
  const [searchPhrase, setSearchPhrase] = useState("");
  const [sortBy, setSortBy] = useState<"default" | "price-asc" | "price-desc">("default");

  const filtered = useMemo(() => {
    const q = searchPhrase.trim().toLowerCase();
    const list = SERVICE_ITEMS.filter((item) => {
      if (brandFilter && item.brand !== "3DPRINTU.AE") return false;
      if (inStockOnly && !item.inStock) return false;
      if (item.price < minPrice || item.price > maxPrice) return false;
      if (
        q &&
        !item.title.toLowerCase().includes(q) &&
        !item.description.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });

    if (sortBy === "price-asc") return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === "price-desc") return [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [brandFilter, inStockOnly, minPrice, maxPrice, searchPhrase, sortBy]);

  const clearAll = () => {
    setBrandFilter(false);
    setInStockOnly(false);
    setMinPrice(55);
    setMaxPrice(500);
    setSearchPhrase("");
    setSortBy("default");
  };

  return (
    <div className="mt-8">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-4 text-xs">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 font-bold uppercase tracking-wider text-slate-600">
            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            Showing {filtered.length} of {SERVICE_ITEMS.length} Services
          </span>
          {(brandFilter || inStockOnly || searchPhrase || minPrice > 55 || maxPrice < 500) && (
            <button
              type="button"
              onClick={clearAll}
              className="rounded-full bg-[#F5F7FA] px-2.5 py-1 font-semibold text-[#111827] hover:bg-[#0066CC] hover:text-white transition-colors"
            >
              Clear Filters ×
            </button>
          )}
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="srv-sort" className="font-bold uppercase tracking-wider text-slate-500">
            Sort By:
          </label>
          <select
            id="srv-sort"
            value={sortBy}
            onChange={(e) =>
              setSortBy(e.target.value as "default" | "price-asc" | "price-desc")
            }
            className="rounded-md border border-slate-200 bg-white px-2.5 py-1.5 font-semibold text-[#111827] focus:border-[#0066CC] focus:outline-none"
          >
            <option value="default">Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Main 2-Column Storefront + Filter Sidebar */}
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Service Cards */}
        <div className="lg:col-span-9">
          {filtered.length === 0 ? (
            <div className="rounded-xl border border-slate-200 bg-[#F5F7FA] p-10 text-center">
              <p className="text-sm font-semibold text-slate-700">
                No services matched your filter settings.
              </p>
              <button
                type="button"
                onClick={clearAll}
                className="mt-4 rounded-lg bg-[#111827] px-4 py-2 text-xs font-bold text-white hover:bg-[#0066CC] transition-colors"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((item) => (
                <article
                  key={item.id}
                  className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#0066CC] hover:shadow-xl"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#111827]">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      loading="lazy"
                      sizes="(max-width: 640px) 100vw, 320px"
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <span className="absolute right-0 top-3 bg-[#111827] px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white shadow-sm">
                      {item.badge}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5 text-center">
                    <div>
                      <h2 className="text-base font-extrabold text-[#111827] group-hover:text-[#0066CC] transition-colors">
                        {item.title}
                      </h2>
                      <p className="mt-2.5 text-xs leading-relaxed text-slate-500">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-slate-100">
                      <div className="flex items-center justify-center gap-1 text-xs font-semibold text-slate-700 tabular-nums">
                        <span>{item.rating.toFixed(1)}</span>
                        <span className="flex items-center gap-0.5">
                          {Array.from({ length: 5 }).map((_, idx) => (
                            <Star
                              key={idx}
                              className="h-3.5 w-3.5 fill-[#111827] text-[#111827]"
                            />
                          ))}
                        </span>
                        <span className="text-slate-400">({item.reviewCount})</span>
                      </div>

                      <p className="mt-2 text-lg font-extrabold text-[#111827] tabular-nums">
                        {formatAED(item.price)}
                      </p>

                      <Link
                        href={item.href}
                        className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-md bg-[#111827] px-4 py-2.5 text-xs font-bold text-white transition-all duration-200 hover:bg-[#0066CC] group-hover:bg-[#0066CC]"
                      >
                        <ShoppingCart className="h-3.5 w-3.5" aria-hidden="true" />
                        {item.ctaLabel}
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>

        {/* Right Sidebar Filters (Matching Ecwid Services View) */}
        <aside className="lg:col-span-3">
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-sm font-extrabold text-[#111827]">Filters</h3>
              <button
                type="button"
                onClick={clearAll}
                className="text-xs font-semibold text-neutral-600 hover:text-[#0066CC] hover:underline"
              >
                Clear all
              </button>
            </div>

            {/* Brand */}
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-700">
                Brand
              </p>
              <label className="mt-2.5 flex cursor-pointer items-center justify-between text-xs text-slate-700">
                <span className="inline-flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={brandFilter}
                    onChange={(e) => setBrandFilter(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 accent-[#111827]"
                  />
                  3DPRINTU.AE
                </span>
                <span className="text-slate-400 tabular-nums">{SERVICE_ITEMS.length}</span>
              </label>
            </div>

            {/* Price */}
            <div>
              <div className="flex items-center justify-between">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-700">
                  Price (AED)
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setMinPrice(55);
                    setMaxPrice(500);
                  }}
                  className="text-[11px] font-semibold text-neutral-600 hover:text-[#0066CC] hover:underline"
                >
                  Clear
                </button>
              </div>
              <div className="mt-2.5 flex items-center gap-2">
                <input
                  type="number"
                  min={0}
                  max={maxPrice}
                  value={minPrice}
                  onChange={(e) => setMinPrice(Number(e.target.value) || 0)}
                  aria-label="Minimum price AED"
                  className="w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-xs tabular-nums focus:border-[#0066CC] focus:outline-none"
                />
                <span className="text-slate-400">–</span>
                <input
                  type="number"
                  min={minPrice}
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value) || 500)}
                  aria-label="Maximum price AED"
                  className="w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-xs tabular-nums focus:border-[#0066CC] focus:outline-none"
                />
              </div>
              <input
                type="range"
                min={55}
                max={500}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                aria-label="Price ceiling slider"
                className="mt-3 w-full accent-[#111827]"
              />
              <div className="mt-1 flex justify-between text-[11px] text-slate-500 tabular-nums">
                <span>AED 55</span>
                <span>AED {maxPrice}</span>
              </div>
            </div>

            {/* Availability */}
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-700">
                Availability
              </p>
              <label className="mt-2.5 flex cursor-pointer items-center justify-between text-xs text-slate-700">
                <span className="inline-flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={inStockOnly}
                    onChange={(e) => setInStockOnly(e.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 accent-[#111827]"
                  />
                  In stock (Dubai)
                </span>
                <span className="text-slate-400 tabular-nums">{SERVICE_ITEMS.length}</span>
              </label>
            </div>

            {/* Search by phrase */}
            <div>
              <label
                htmlFor="srv-search"
                className="block text-xs font-bold uppercase tracking-wider text-slate-700"
              >
                Search by phrase
              </label>
              <div className="relative mt-2">
                <Search className="pointer-events-none absolute left-2.5 top-2.5 h-3.5 w-3.5 text-slate-400" />
                <input
                  id="srv-search"
                  type="search"
                  value={searchPhrase}
                  onChange={(e) => setSearchPhrase(e.target.value)}
                  placeholder="Keyword or phrase"
                  className="w-full rounded-md border border-slate-300 py-2 pl-8 pr-3 text-xs focus:border-[#0066CC] focus:outline-none"
                />
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
