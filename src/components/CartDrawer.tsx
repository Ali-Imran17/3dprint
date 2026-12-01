"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight, ShieldCheck } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatAED } from "@/lib/format";
import { useModalLock } from "@/lib/useModalLock";

export function CartDrawer() {
  const {
    items,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    subtotal,
  } = useCart();

  useModalLock(isCartOpen, closeCart);

  if (!isCartOpen) return null;

  const estimatedVat = Math.round(subtotal * 0.05);

  return (
    <div
      onClick={closeCart}
      className="fixed inset-0 z-50 flex justify-end overscroll-contain bg-slate-950/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Cart"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#111827]" />
            <h2 className="text-base font-bold uppercase tracking-wide text-[#111827]">
              Your Cart
            </h2>
          </div>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close cart"
            className="rounded-lg p-1.5 text-slate-500 hover:bg-[#F5F7FA] hover:text-slate-900"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#F5F7FA] text-slate-400">
                <ShoppingBag className="h-6 w-6" />
              </div>
              <p className="text-sm font-semibold text-slate-900">Your cart is empty</p>
              <p className="mt-1 max-w-xs text-xs text-slate-500">
                Browse 3D printers, scanners, and materials stocked locally in Al-Quoz, Dubai.
              </p>
              <button
                type="button"
                onClick={closeCart}
                className="mt-5 rounded-lg bg-[#111827] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#0066CC] transition-colors"
              >
                Explore Hardware
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-slate-100">
              {items.map(({ product, quantity }) => (
                <li key={product.id} className="flex gap-3.5 py-4">
                  <Link
                    href={`/product/${product.slug}`}
                    onClick={closeCart}
                    className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg border border-slate-200 bg-[#F5F7FA]"
                  >
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          href={`/product/${product.slug}`}
                          onClick={closeCart}
                          className="text-xs font-semibold text-slate-900 hover:text-[#0066CC] line-clamp-2"
                        >
                          {product.name}
                        </Link>
                        <button
                          type="button"
                          onClick={() => removeFromCart(product.id)}
                          aria-label={`Remove ${product.name}`}
                          className="text-slate-400 hover:text-[#DC2626]"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <p className="mt-0.5 text-[11px] text-slate-500">
                        SKU: {product.sku}
                      </p>
                    </div>
                    <div className="mt-2 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-md border border-slate-200 bg-[#F5F7FA]">
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, quantity - 1)}
                          aria-label="Decrease quantity"
                          className="px-2 py-1 text-slate-600 hover:text-slate-900"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="px-2.5 text-xs font-semibold tabular-nums">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(product.id, quantity + 1)}
                          aria-label="Increase quantity"
                          className="px-2 py-1 text-slate-600 hover:text-slate-900"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <span className="text-sm font-bold text-[#111827] tabular-nums">
                        {formatAED(product.price * quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-slate-200 bg-[#F5F7FA] px-5 py-4">
            <div className="space-y-1.5 text-xs text-slate-600">
              <div className="flex justify-between">
                <span>Subtotal (Excl. VAT)</span>
                <span className="font-semibold text-slate-900 tabular-nums">
                  {formatAED(subtotal)}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Estimated UAE VAT (5%)</span>
                <span className="tabular-nums">{formatAED(estimatedVat)}</span>
              </div>
              <div className="flex justify-between border-t border-slate-200 pt-2 text-sm font-bold text-[#111827]">
                <span>Total (Incl. VAT)</span>
                <span className="tabular-nums">{formatAED(subtotal + estimatedVat)}</span>
              </div>
            </div>

            <div className="mt-3 flex items-center gap-1.5 text-[11px] text-slate-500">
              <ShieldCheck className="h-3.5 w-3.5 text-[#111827]" />
              Ready for Ecwid Checkout • B2B LPO &amp; GCC Shipping Supported
            </div>

            <div className="mt-3 flex flex-col gap-2">
              <Link
                href="/quote?mode=order"
                onClick={closeCart}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#111827] px-4 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#0066CC] transition-colors"
              >
                Proceed to Checkout / LPO
                <ArrowRight className="h-4 w-4" />
              </Link>
              <button
                type="button"
                onClick={clearCart}
                className="text-center text-xs font-medium text-slate-500 hover:text-[#DC2626]"
              >
                Clear Cart
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
