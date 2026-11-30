"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { X, Check, ShoppingCart, ArrowRight } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatAED } from "@/lib/format";

export function QuickViewModal() {
  const { quickViewProduct, setQuickViewProduct, addToCart } = useCart();

  useEffect(() => {
    if (!quickViewProduct) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setQuickViewProduct(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [quickViewProduct, setQuickViewProduct]);

  if (!quickViewProduct) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label={quickViewProduct.name}
      onClick={() => setQuickViewProduct(null)}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-fade-slide-up relative grid max-h-[90vh] w-full max-w-3xl grid-cols-1 overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl md:grid-cols-2"
      >
        <button
          type="button"
          onClick={() => setQuickViewProduct(null)}
          aria-label="Close quick view"
          className="absolute right-3 top-3 z-10 rounded-full bg-white/95 p-1.5 text-slate-600 shadow hover:text-slate-950"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="relative aspect-square bg-[#F5F7FA]">
          <Image
            src={quickViewProduct.image}
            alt={quickViewProduct.name}
            fill
            sizes="(max-width: 768px) 100vw, 384px"
            className="object-cover"
          />
        </div>

        <div className="flex flex-col justify-between p-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#0066CC]">
              {quickViewProduct.brand} • {quickViewProduct.categoryName}
            </p>
            <h3 className="mt-1.5 text-xl font-extrabold text-[#111827]">
              {quickViewProduct.name}
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              SKU: {quickViewProduct.sku} • {quickViewProduct.deliveryEstimate}
            </p>

            <div className="mt-4 flex items-baseline gap-2.5">
              <span className="text-2xl font-extrabold text-[#111827] tabular-nums">
                {formatAED(quickViewProduct.price)}
              </span>
              {quickViewProduct.compareAtPrice && (
                <span className="text-sm text-slate-400 line-through tabular-nums">
                  {formatAED(quickViewProduct.compareAtPrice)}
                </span>
              )}
            </div>

            <p className="mt-3 text-xs leading-relaxed text-slate-600">
              {quickViewProduct.description}
            </p>

            <ul className="mt-4 space-y-1.5">
              {quickViewProduct.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2 text-xs text-slate-700">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0066CC]" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 flex flex-col gap-2.5">
            <button
              type="button"
              onClick={() => {
                const p = quickViewProduct;
                setQuickViewProduct(null);
                addToCart(p, 1);
              }}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0066CC] px-5 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#2563EB]"
            >
              <ShoppingCart className="h-4 w-4" />
              Add to Cart
            </button>
            <Link
              href={`/product/${quickViewProduct.slug}`}
              onClick={() => setQuickViewProduct(null)}
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-slate-200 px-5 py-2.5 text-xs font-semibold text-slate-700 hover:border-[#0066CC] hover:text-[#0066CC]"
            >
              View Full Technical Specs
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
