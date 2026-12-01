"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Star, ShoppingCart, Eye } from "lucide-react";
import type { Product } from "@/data/products";
import { formatAED, getDiscountPercent } from "@/lib/format";
import { useCart } from "@/context/CartContext";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart, setQuickViewProduct } = useCart();
  const discount = getDiscountPercent(product.price, product.compareAtPrice);

  const badgeStyle =
    product.badge === "SALE"
      ? "bg-[#111827] text-white"
      : product.badge === "PRE-ORDER"
      ? "bg-neutral-200 text-[#111827]"
      : product.badge === "BEST SELLER"
      ? "bg-[#111827] text-white"
      : "bg-neutral-800 text-white";

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#0066CC] hover:shadow-[0_14px_30px_-10px_rgba(0,102,204,0.18)]">
      {/* Image Canvas */}
      <div className="relative aspect-square w-full overflow-hidden bg-[#F5F7FA]">
        <Link
          href={`/product/${product.slug}`}
          className="block h-full w-full"
          aria-label={product.name}
        >
          <Image
            src={product.image}
            alt={`${product.name} — ${product.brand} Dubai UAE`}
            fill
            loading="lazy"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
          />
        </Link>

        {/* Top-Left Promo Badge */}
        {product.badge && (
          <span
            className={`absolute left-3 top-3 rounded px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider shadow-xs ${badgeStyle}`}
          >
            {product.badge}
          </span>
        )}

        {/* Top-Right Discount Pill */}
        {discount !== null && (
          <span className="absolute right-3 top-3 rounded bg-white/95 px-2 py-0.5 text-[10px] font-bold text-[#111827] ring-1 ring-neutral-200 tabular-nums">
            -{discount}%
          </span>
        )}

        {/* Quick View Hover Trigger */}
        <button
          type="button"
          onClick={() => setQuickViewProduct(product)}
          aria-label={`Quick view ${product.name}`}
          className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-lg border border-neutral-200 bg-white/95 px-2.5 py-1.5 text-[11px] font-semibold text-neutral-700 opacity-0 shadow-sm backdrop-blur-xs transition-all duration-200 hover:border-[#0066CC] hover:text-[#0066CC] group-hover:opacity-100 focus:opacity-100"
        >
          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
          Quick View
        </button>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <div className="flex items-center justify-between gap-2 text-[11px]">
            <span className="font-bold uppercase tracking-wider text-neutral-500 transition-colors group-hover:text-[#0066CC]">
              {product.brand}
            </span>
            <span className="inline-flex items-center gap-1 font-medium text-neutral-600 tabular-nums">
              <Star className="h-3.5 w-3.5 fill-[#111827] text-[#111827]" aria-hidden="true" />
              {product.rating.toFixed(1)}
              <span className="text-neutral-400">({product.reviewCount})</span>
            </span>
          </div>

          <h3 className="mt-1.5 text-sm font-bold leading-snug text-[#111827] line-clamp-2">
            <Link
              href={`/product/${product.slug}`}
              className="hover:text-[#0066CC] transition-colors"
            >
              {product.name}
            </Link>
          </h3>

          <p className="mt-1 text-xs text-neutral-500 line-clamp-1">
            {product.shortSpec}
          </p>
        </div>

        <div className="mt-4 pt-3 border-t border-neutral-100">
          {/* Stock status */}
          <p className="mb-2 flex items-center gap-1.5 text-[11px] font-medium text-neutral-600">
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                product.stockStatus.startsWith("In Stock")
                  ? "bg-[#111827]"
                  : product.stockStatus.startsWith("Low Stock")
                  ? "bg-neutral-500"
                  : "bg-neutral-400"
              }`}
            />
            {product.stockStatus}
          </p>

          {/* Price + Quick-Buy */}
          <div className="flex items-end justify-between gap-2">
            <div>
              {product.compareAtPrice && (
                <p className="text-xs text-neutral-400 line-through tabular-nums">
                  {formatAED(product.compareAtPrice)}
                </p>
              )}
              <p className="text-base font-extrabold text-[#111827] tabular-nums">
                {formatAED(product.price)}
              </p>
            </div>

            <button
              type="button"
              onClick={() => addToCart(product, 1)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#111827] px-3 py-2 text-xs font-bold text-white hover:bg-[#0066CC] active:scale-[0.98] transition-all"
            >
              <ShoppingCart className="h-3.5 w-3.5" aria-hidden="true" />
              {product.badge === "PRE-ORDER" ? "Pre-Order" : "Buy Now"}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
