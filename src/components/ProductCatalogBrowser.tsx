"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { SlidersHorizontal, Tag, X } from "lucide-react";
import type { Product } from "@/data/products";
import { CATEGORIES } from "@/data/categories";
import { ProductCard } from "@/components/ProductCard";

interface ProductCatalogBrowserProps {
  products: Product[];
  heading: string;
  showCategoryFilter?: boolean;
  rightActionHref?: string;
  rightActionLabel?: string;
}

export function ProductCatalogBrowser({
  products,
  heading,
  showCategoryFilter = false,
  rightActionHref,
  rightActionLabel,
}: ProductCatalogBrowserProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedBrand, setSelectedBrand] = useState<string>("all");
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc">("featured");

  const categoryFiltered = useMemo(() => {
    if (!showCategoryFilter || selectedCategory === "all") return products;
    return products.filter((p) => p.categorySlug === selectedCategory);
  }, [products, showCategoryFilter, selectedCategory]);

  const availableBrands = useMemo(() => {
    const counts = new Map<string, number>();
    for (const item of categoryFiltered) {
      counts.set(item.brand, (counts.get(item.brand) ?? 0) + 1);
    }
    return Array.from(counts.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
  }, [categoryFiltered]);

  const activeBrand =
    selectedBrand !== "all" &&
    availableBrands.some((b) => b.name === selectedBrand)
      ? selectedBrand
      : "all";

  const filteredProducts = useMemo(() => {
    const base =
      activeBrand === "all"
        ? categoryFiltered
        : categoryFiltered.filter((p) => p.brand === activeBrand);

    if (sortBy === "price-asc") {
      return [...base].sort((a, b) => a.price - b.price);
    }
    if (sortBy === "price-desc") {
      return [...base].sort((a, b) => b.price - a.price);
    }
    return base;
  }, [categoryFiltered, activeBrand, sortBy]);

  const hasActiveFilter =
    (showCategoryFilter && selectedCategory !== "all") ||
    activeBrand !== "all" ||
    sortBy !== "featured";

  const resetFilters = () => {
    setSelectedCategory("all");
    setSelectedBrand("all");
    setSortBy("featured");
  };

  return (
    <div>
      {/* Top Heading + Brand Select + Sort */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2 className="text-2xl font-extrabold uppercase tracking-tight text-[#111827] sm:text-3xl">
            {heading}
          </h2>
          <p className="mt-1 text-xs font-medium text-slate-500 tabular-nums">
            Showing {filteredProducts.length} of {products.length} products
            {activeBrand !== "all" ? ` • Brand: ${activeBrand}` : ""}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 self-start lg:self-auto">
          {rightActionHref && rightActionLabel && (
            <Link
              href={rightActionHref}
              className="text-xs font-bold uppercase tracking-wider text-[#111827] hover:text-[#0066CC] hover:underline mr-2 transition-colors"
            >
              {rightActionLabel}
            </Link>
          )}

          {/* Brand Dropdown */}
          <div className="flex items-center gap-2">
            <Tag className="h-4 w-4 text-slate-500" aria-hidden="true" />
            <label htmlFor="brand-filter-select" className="text-xs font-semibold text-slate-600">
              Brand:
            </label>
            <select
              id="brand-filter-select"
              value={activeBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-800 focus:border-[#0066CC] focus:outline-none"
            >
              <option value="all">All Brands ({categoryFiltered.length})</option>
              {availableBrands.map((b) => (
                <option key={b.name} value={b.name}>
                  {b.name} ({b.count})
                </option>
              ))}
            </select>
          </div>

          {/* Sort Dropdown */}
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4 text-slate-500" aria-hidden="true" />
            <label htmlFor="catalog-sort" className="text-xs font-semibold text-slate-600">
              Sort:
            </label>
            <select
              id="catalog-sort"
              value={sortBy}
              onChange={(e) =>
                setSortBy(e.target.value as "featured" | "price-asc" | "price-desc")
              }
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-800 focus:border-[#0066CC] focus:outline-none"
            >
              <option value="featured">Curated Bestsellers</option>
              <option value="price-asc">Price: Low to High (AED)</option>
              <option value="price-desc">Price: High to Low (AED)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Category Filter Tabs (Homepage) */}
      {showCategoryFilter && (
        <div
          role="tablist"
          aria-label="Filter products by category"
          className="mt-6 flex flex-wrap gap-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === "all"}
            onClick={() => setSelectedCategory("all")}
              className={`rounded-lg px-3.5 py-2 text-xs font-bold transition-colors ${
                selectedCategory === "all"
                  ? "bg-[#111827] text-white hover:bg-[#0066CC]"
                  : "border border-slate-200 bg-white text-slate-700 hover:border-[#0066CC] hover:text-[#0066CC]"
              }`}
            >
              All Products ({products.length})
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat.slug}
                onClick={() => setSelectedCategory(cat.slug)}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                  selectedCategory === cat.slug
                    ? "bg-[#111827] text-white hover:bg-[#0066CC]"
                    : "border border-slate-200 bg-white text-slate-700 hover:border-[#0066CC] hover:text-[#0066CC]"
                }`}
              >
                {cat.shortName} ({cat.skuCount})
              </button>
            ))}
          </div>
        )}

        {/* Brand Quick-Filter Pills */}
        <div
          role="group"
          aria-label="Filter products by brand"
          className="mt-4 flex flex-wrap items-center gap-2"
        >
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mr-1">
            Brands:
          </span>
          <button
            type="button"
            onClick={() => setSelectedBrand("all")}
            className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
              activeBrand === "all"
                ? "bg-[#111827] text-white hover:bg-[#0066CC]"
                : "border border-slate-200 bg-white text-slate-700 hover:border-[#0066CC] hover:text-[#0066CC]"
            }`}
          >
            All ({categoryFiltered.length})
          </button>
          {availableBrands.map((brand) => (
            <button
              key={brand.name}
              type="button"
              onClick={() => setSelectedBrand(brand.name)}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                activeBrand === brand.name
                  ? "bg-[#111827] text-white shadow-xs hover:bg-[#0066CC]"
                  : "border border-slate-200 bg-white text-slate-700 hover:border-[#0066CC] hover:text-[#0066CC]"
              }`}
            >
              {brand.name} ({brand.count})
            </button>
          ))}

          {hasActiveFilter && (
            <button
              type="button"
              onClick={resetFilters}
              className="ml-1 inline-flex items-center gap-1 rounded-full bg-slate-200/80 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-[#0066CC] hover:text-white transition-colors"
            >
              <X className="h-3 w-3" aria-hidden="true" />
              Reset
            </button>
          )}
        </div>

        {/* Responsive Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-10 text-center">
            <p className="text-sm font-semibold text-slate-700">
              No products matched the selected filters.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 rounded-lg bg-[#111827] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#0066CC] transition-colors"
            >
              Show All Products
            </button>
          </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
