"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Search, ShoppingBag, Menu, X, ChevronDown, ArrowRight } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { CATEGORIES } from "@/data/categories";
import { useCart } from "@/context/CartContext";

export function Header() {
  const { totalItems, openCart, openSearch } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsMenuOpen, setProductsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-md print:hidden">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:h-[72px] sm:px-6 lg:px-8">
        <BrandLogo variant="light" />

        {/* Desktop Main Menu */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-7">
          <div
            className="relative"
            onMouseEnter={() => setProductsMenuOpen(true)}
            onMouseLeave={() => setProductsMenuOpen(false)}
          >
            <Link
              href="/#featured-products"
              className="inline-flex items-center gap-1 py-2 text-sm font-semibold text-slate-800 hover:text-[#0066CC] transition-colors"
            >
              Products
              <ChevronDown className="h-4 w-4 text-slate-400" aria-hidden="true" />
            </Link>

            {productsMenuOpen && (
              <div className="absolute left-0 top-full w-[540px] rounded-xl border border-slate-200 bg-white p-4 shadow-xl">
                <div className="mb-2 flex items-center justify-between border-b border-slate-100 pb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Hardware &amp; Material Clusters
                  </span>
                  <Link
                    href="/#categories"
                    onClick={() => setProductsMenuOpen(false)}
                    className="text-xs font-semibold text-[#111827] hover:text-[#0066CC] hover:underline transition-colors"
                  >
                    All 9 Categories
                  </Link>
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {CATEGORIES.map((cat) => (
                    <Link
                      key={cat.slug}
                      href={cat.href ?? `/category/${cat.slug}`}
                      onClick={() => setProductsMenuOpen(false)}
                      className="flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-[#F5F7FA] hover:text-[#0066CC] transition-colors"
                    >
                      <span>{cat.name}</span>
                      <span className="text-xs text-slate-400 tabular-nums">
                        {cat.skuCount}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link
            href="/brands"
            className="text-sm font-semibold text-slate-800 hover:text-[#0066CC] transition-colors"
          >
            Top Brands
          </Link>
          <Link
            href="/services"
            className="text-sm font-semibold text-slate-800 hover:text-[#0066CC] transition-colors"
          >
            Services
          </Link>
          <Link
            href="/contact"
            className="text-sm font-semibold text-slate-800 hover:text-[#0066CC] transition-colors"
          >
            Contact Us
          </Link>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={openSearch}
            aria-label="Search catalog"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-[#F5F7FA] text-slate-700 hover:border-slate-300 hover:text-[#0066CC] transition-colors"
          >
            <Search className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={openCart}
            aria-label="Open shopping cart"
            className="relative inline-flex h-10 items-center gap-2 rounded-lg border border-slate-200 bg-[#F5F7FA] px-3 text-sm font-semibold text-slate-800 hover:border-[#0066CC] hover:text-[#0066CC] transition-colors"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">Cart</span>
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#111827] px-1.5 text-[11px] font-bold text-white tabular-nums">
              {totalItems}
            </span>
          </button>

          <Link
            href="/quote"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-[#111827] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-sm hover:bg-[#0066CC] transition-colors"
          >
            3D Printing Quote
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-1">
            <Link
              href="/#featured-products"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-800 hover:bg-[#F5F7FA]"
            >
              Products
            </Link>
            <Link
              href="/brands"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-800 hover:bg-[#F5F7FA]"
            >
              Top Brands
            </Link>
            <Link
              href="/services"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-800 hover:bg-[#F5F7FA]"
            >
              Services
            </Link>
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-800 hover:bg-[#F5F7FA]"
            >
              Contact Us
            </Link>
            <div className="mt-2 pt-2 border-t border-slate-100">
              <Link
                href="/quote"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#111827] px-4 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#0066CC] transition-colors"
              >
                3D Printing Quote
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
