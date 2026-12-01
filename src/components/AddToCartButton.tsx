"use client";

import React, { useState } from "react";
import { ShoppingCart, Plus, Minus } from "lucide-react";
import type { Product } from "@/data/products";
import { useCart } from "@/context/CartContext";

export function AddToCartButton({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const [qty, setQty] = useState(1);

  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="inline-flex h-12 items-center rounded-lg border border-slate-200 bg-[#F5F7FA]">
        <button
          type="button"
          onClick={() => setQty((q) => Math.max(1, q - 1))}
          aria-label="Decrease quantity"
          className="px-3.5 text-slate-700 hover:text-[#111827]"
        >
          <Minus className="h-4 w-4" />
        </button>
        <span className="min-w-8 text-center text-sm font-bold tabular-nums">
          {qty}
        </span>
        <button
          type="button"
          onClick={() => setQty((q) => q + 1)}
          aria-label="Increase quantity"
          className="px-3.5 text-slate-700 hover:text-[#111827]"
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>

      <button
        type="button"
        onClick={() => addToCart(product, qty)}
        className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-lg bg-[#111827] px-6 text-xs font-bold uppercase tracking-wider text-white shadow-sm hover:bg-[#0066CC] transition-colors"
      >
        <ShoppingCart className="h-4 w-4" />
        {product.badge === "PRE-ORDER" ? "Reserve Pre-Order" : "Add to Cart"}
      </button>
    </div>
  );
}
