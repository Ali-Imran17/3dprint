"use client";

import React, { useMemo, useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { CATEGORIES } from "@/data/categories";
import { ProductCard } from "@/components/ProductCard";

export function FeaturedProducts() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc">("featured");

  const filteredProducts = useMemo(() => {
    const base =
      selectedCategory === "all"
        ? PRODUCTS
        : PRODUCTS.filter((p) => p.categorySlug === selectedCategory);

    if (sortBy === "price-asc") {
      return [...base].sort((a, b) => a.price - b.price);
    }
    if (sortBy === "price-desc") {
      return [...base].sort((a, b) => b.price - a.price);
    }
    return base;
  }, [selectedCategory, sortBy]);

  return (
    <section
      id="featured-products"
      aria-labelledby="featured-products-heading"
      className="bg-[#F5F7FA] py-14 sm:py-16 border-y border-slate-200"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading + Sort */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2
              id="featured-products-heading"
              className="text-2xl font-extrabold uppercase tracking-tight text-[#111827] sm:text-3xl"
            >
              Featured Hardware &amp; Materials
            </h2>
          </div>

          <div className="flex items-center gap-2.5 self-start lg:self-auto">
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

        {/* Category Cluster Filter Tabs */}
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
                ? "bg-[#111827] text-white"
                : "border border-slate-200 bg-white text-slate-700 hover:border-[#0066CC] hover:text-[#0066CC]"
            }`}
          >
            All Products ({PRODUCTS.length})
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
                  ? "bg-[#0066CC] text-white"
                  : "border border-slate-200 bg-white text-slate-700 hover:border-[#0066CC] hover:text-[#0066CC]"
              }`}
            >
              {cat.shortName} ({cat.skuCount})
            </button>
          ))}
        </div>

        {/* 4-Column Product Grid */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
