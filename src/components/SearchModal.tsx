"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, X, ArrowRight } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { PRODUCTS } from "@/data/products";
import { CATEGORIES } from "@/data/categories";
import { formatAED } from "@/lib/format";
import { useModalLock } from "@/lib/useModalLock";

export function SearchModal() {
  const { isSearchOpen, closeSearch } = useCart();
  const [query, setQuery] = useState("");

  useModalLock(isSearchOpen, closeSearch);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 6);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.categoryName.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.shortSpec.toLowerCase().includes(q)
    ).slice(0, 8);
  }, [query]);

  if (!isSearchOpen) return null;

  return (
    <div
      onClick={closeSearch}
      className="fixed inset-0 z-50 flex items-start justify-center overscroll-contain bg-slate-950/60 px-4 pt-16 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Search 3DPRINTU.AE"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-fade-slide-up w-full max-w-2xl overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xl"
      >
        <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-3.5">
          <Search className="h-5 w-5 text-slate-400" />
          <input
            type="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Bambu Lab, 16K resin, Shining 3D scanner, PLA+..."
            className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={closeSearch}
            aria-label="Close search"
            className="rounded-lg p-1.5 text-slate-400 hover:bg-[#F5F7FA] hover:text-slate-900"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-[70vh] overflow-y-auto p-4">
          {/* Quick Category Pills */}
          <div className="mb-4 flex flex-wrap gap-1.5">
            {CATEGORIES.slice(0, 6).map((cat) => (
              <Link
                key={cat.slug}
                href={cat.href ?? `/category/${cat.slug}`}
                onClick={closeSearch}
                className="rounded-md border border-slate-200 bg-[#F5F7FA] px-2.5 py-1 text-xs font-medium text-slate-700 hover:border-[#0066CC] hover:text-[#0066CC]"
              >
                {cat.name}
              </Link>
            ))}
          </div>

          <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
            {query ? `Matching SKUs (${results.length})` : "Popular in Dubai Warehouse"}
          </p>

          {results.length === 0 ? (
            <div className="rounded-lg bg-[#F5F7FA] p-6 text-center text-sm text-slate-500">
              No hardware matched &ldquo;{query}&rdquo;. Try searching by brand or request a custom quote.
            </div>
          ) : (
            <ul className="divide-y divide-slate-100">
              {results.map((product) => (
                <li key={product.id}>
                  <Link
                    href={`/product/${product.slug}`}
                    onClick={closeSearch}
                    className="flex items-center gap-3.5 rounded-lg p-2.5 hover:bg-[#F5F7FA] transition-colors"
                  >
                    <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-md border border-slate-200 bg-[#F5F7FA]">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-slate-900">
                        {product.name}
                      </p>
                      <p className="truncate text-xs text-slate-500">
                        {product.brand} • {product.categoryName}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-[#111827] tabular-nums">
                        {formatAED(product.price)}
                      </p>
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-neutral-600 group-hover:text-[#0066CC]">
                        View <ArrowRight className="h-3 w-3" />
                      </span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
