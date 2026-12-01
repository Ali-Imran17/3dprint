"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  Lock,
  MapPin,
  ShieldCheck,
  Store,
  Truck,
  Building2,
  Banknote,
  ShoppingBag,
} from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatAED } from "@/lib/format";
import { SITE_CONFIG } from "@/data/site";

type DeliveryMode = "delivery" | "pickup";
type Step = "email" | "shipping" | "method" | "payment" | "confirmed";
type PaymentMethod = "card" | "wallet" | "bank" | "cod";

interface DeliveryOption {
  id: string;
  title: string;
  eta: string;
  price: number;
  modes: DeliveryMode[];
  countries?: string[];
}

const DELIVERY_OPTIONS: DeliveryOption[] = [
  {
    id: "pickup-alquoz",
    title: "Al-Quoz Warehouse Self-Pickup (Dubai, UAE)",
    eta: "Ready in 2 hours during showroom hours",
    price: 0,
    modes: ["pickup"],
  },
  {
    id: "dubai-sameday",
    title: "Dubai Same-Day Express Courier",
    eta: "Delivered today (orders before 3:00 PM GST)",
    price: 35,
    modes: ["delivery"],
    countries: ["United Arab Emirates"],
  },
  {
    id: "uae-nextday",
    title: "UAE Next-Day Standard Courier",
    eta: "1–3 working days across all Emirates",
    price: 25,
    modes: ["delivery"],
    countries: ["United Arab Emirates"],
  },
  {
    id: "gcc-express",
    title: "GCC Priority Air Freight (DHL / Aramex)",
    eta: "2–5 working days (Saudi Arabia, Oman, Qatar, Bahrain, Kuwait)",
    price: 180,
    modes: ["delivery"],
    countries: ["Saudi Arabia", "Oman", "Qatar", "Bahrain", "Kuwait"],
  },
  {
    id: "intl-courier",
    title: "International Express Air Courier",
    eta: "5–10 working days worldwide",
    price: 350,
    modes: ["delivery"],
    countries: ["International"],
  },
];

const COUNTRIES = [
  "United Arab Emirates",
  "Saudi Arabia",
  "Oman",
  "Qatar",
  "Bahrain",
  "Kuwait",
  "International",
];

function generateOrderRef(): string {
  return `3DP-${Date.now().toString().slice(-6)}`;
}

export function CheckoutClient() {
  const { items, subtotal, clearCart } = useCart();

  const [step, setStep] = useState<Step>("email");
  const [email, setEmail] = useState("");
  const [deliveryMode, setDeliveryMode] = useState<DeliveryMode>("delivery");
  const [country, setCountry] = useState("United Arab Emirates");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [selectedOptionId, setSelectedOptionId] = useState("dubai-sameday");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("card");
  const [orderRef, setOrderRef] = useState("");
  const [confirmedSnapshot, setConfirmedSnapshot] = useState<{
    items: typeof items;
    subtotal: number;
    shipping: number;
    vat: number;
    total: number;
  } | null>(null);

  const availableOptions = useMemo(() => {
    if (deliveryMode === "pickup") {
      return DELIVERY_OPTIONS.filter((o) => o.modes.includes("pickup"));
    }
    return DELIVERY_OPTIONS.filter(
      (o) =>
        o.modes.includes("delivery") &&
        (!o.countries || o.countries.includes(country))
    );
  }, [deliveryMode, country]);

  const activeOption = useMemo(() => {
    return (
      availableOptions.find((o) => o.id === selectedOptionId) ??
      availableOptions[0]
    );
  }, [availableOptions, selectedOptionId]);

  const shippingCost = activeOption ? activeOption.price : 0;
  const vatAmount = Math.round(subtotal * 0.05);
  const grandTotal = subtotal + shippingCost + vatAmount;

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep("shipping");
  };

  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (deliveryMode === "pickup") {
      setSelectedOptionId("pickup-alquoz");
    } else if (country === "United Arab Emirates") {
      setSelectedOptionId("dubai-sameday");
    } else if (country === "International") {
      setSelectedOptionId("intl-courier");
    } else {
      setSelectedOptionId("gcc-express");
    }
    setStep("method");
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const refCode = generateOrderRef();
    setConfirmedSnapshot({
      items: [...items],
      subtotal,
      shipping: shippingCost,
      vat: vatAmount,
      total: grandTotal,
    });
    setOrderRef(refCode);
    clearCart();
    setStep("confirmed");
  };

  if (step === "confirmed" && confirmedSnapshot) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="animate-fade-slide-up rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-10">
          <div className="flex flex-col items-center text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-neutral-100 text-[#111827]">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <p className="mt-4 text-xs font-bold uppercase tracking-wider text-neutral-500">
              Order Reference #{orderRef}
            </p>
            <h1 className="mt-1.5 text-2xl font-extrabold text-[#111827] sm:text-3xl">
              Thank You for Your Order
            </h1>
            <p className="mt-2 max-w-md text-sm text-neutral-600">
              A confirmation email with your 5% UAE VAT invoice summary has been queued for{" "}
              <strong className="text-[#111827]">{email}</strong>.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 rounded-xl border border-neutral-200 bg-[#F5F7FA] p-5 text-xs sm:grid-cols-2">
            <div>
              <p className="font-bold uppercase tracking-wider text-neutral-500">
                Fulfillment Method
              </p>
              <p className="mt-1 font-bold text-[#111827]">{activeOption.title}</p>
              <p className="mt-0.5 text-neutral-600">
                {deliveryMode === "pickup"
                  ? `${SITE_CONFIG.address.street}, ${SITE_CONFIG.address.district}`
                  : `${address}, ${city}, ${country}`}
              </p>
            </div>
            <div>
              <p className="font-bold uppercase tracking-wider text-neutral-500">
                Customer &amp; Contact
              </p>
              <p className="mt-1 font-bold text-[#111827]">{fullName}</p>
              <p className="mt-0.5 text-neutral-600 tabular-nums">{phone}</p>
              {company && <p className="text-neutral-600">{company}</p>}
            </div>
          </div>

          <div className="mt-6 border-t border-neutral-200 pt-5">
            <h2 className="text-xs font-bold uppercase tracking-wider text-neutral-500">
              Order Summary
            </h2>
            <ul className="mt-3 divide-y divide-neutral-100 text-xs">
              {confirmedSnapshot.items.map(({ product, quantity }) => (
                <li key={product.id} className="flex justify-between py-2.5">
                  <span className="font-semibold text-[#111827]">
                    {product.name} × {quantity}
                  </span>
                  <span className="font-bold text-[#111827] tabular-nums">
                    {formatAED(product.price * quantity)}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-4 space-y-1.5 border-t border-neutral-200 pt-4 text-xs">
              <div className="flex justify-between text-neutral-600">
                <span>Subtotal</span>
                <span className="tabular-nums">{formatAED(confirmedSnapshot.subtotal)}</span>
              </div>
              <div className="flex justify-between text-neutral-600">
                <span>Shipping / Pickup</span>
                <span className="tabular-nums">
                  {confirmedSnapshot.shipping === 0
                    ? "Free"
                    : formatAED(confirmedSnapshot.shipping)}
                </span>
              </div>
              <div className="flex justify-between text-neutral-600">
                <span>UAE VAT (5%)</span>
                <span className="tabular-nums">{formatAED(confirmedSnapshot.vat)}</span>
              </div>
              <div className="flex justify-between border-t border-neutral-200 pt-2.5 text-base font-extrabold text-[#111827]">
                <span>Total Paid / Due</span>
                <span className="tabular-nums">{formatAED(confirmedSnapshot.total)}</span>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-lg bg-[#111827] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#0066CC] transition-colors"
            >
              Return to Store
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center sm:px-6">
        <div className="rounded-2xl border border-neutral-200 bg-white p-10 shadow-xs">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#F5F7FA] text-neutral-500">
            <ShoppingBag className="h-6 w-6" />
          </div>
          <h1 className="mt-4 text-2xl font-extrabold text-[#111827]">
            Your Shopping Cart is Empty
          </h1>
          <p className="mt-2 text-sm text-neutral-600">
            Add 3D printers, scanners, filaments, or accessories before proceeding to checkout.
          </p>
          <Link
            href="/#featured-products"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#111827] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#0066CC] transition-colors"
          >
            Browse Hardware Catalog
          </Link>
        </div>
      </div>
    );
  }

  const emailComplete = step !== "email";
  const shippingComplete = step === "method" || step === "payment";
  const methodComplete = step === "payment";

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Sidebar: Shopping Cart Summary */}
        <aside className="order-2 lg:order-1 lg:col-span-5 lg:sticky lg:top-24">
          <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs">
            <div className="flex items-center justify-between border-b border-neutral-100 pb-4">
              <h2 className="text-xl font-extrabold tracking-tight text-[#111827]">
                Shopping Cart
              </h2>
              <Link
                href="/#featured-products"
                className="inline-flex items-center gap-1 text-xs font-semibold text-neutral-600 hover:text-[#0066CC] transition-colors"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Back to store
              </Link>
            </div>

            <ul className="divide-y divide-neutral-100">
              {items.map(({ product, quantity }) => (
                <li key={product.id} className="flex items-center gap-3.5 py-4">
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg border border-neutral-200 bg-[#F5F7FA]">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold text-[#111827]">
                      {product.name}
                    </p>
                    <p className="mt-0.5 text-[11px] text-neutral-500">
                      SKU: {product.sku} • Qty: {quantity}
                    </p>
                  </div>
                  <p className="text-sm font-bold text-[#111827] tabular-nums">
                    {formatAED(product.price * quantity)}
                  </p>
                </li>
              ))}
            </ul>

            <div className="mt-2 space-y-2 border-t border-neutral-200 pt-4 text-xs text-neutral-600">
              <div className="flex justify-between">
                <span>Subtotal (Excl. VAT)</span>
                <span className="font-semibold text-[#111827] tabular-nums">
                  {formatAED(subtotal)}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Shipping or delivery</span>
                <span className="font-semibold text-[#111827] tabular-nums">
                  {shippingCost === 0 ? "Free" : formatAED(shippingCost)}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Estimated UAE VAT (5%)</span>
                <span className="font-semibold text-[#111827] tabular-nums">
                  {formatAED(vatAmount)}
                </span>
              </div>
              <div className="flex justify-between border-t border-neutral-200 pt-3 text-base font-extrabold text-[#111827]">
                <span>TOTAL</span>
                <span className="tabular-nums">{formatAED(grandTotal)}</span>
              </div>
            </div>

            <div className="mt-5 flex items-center gap-2 rounded-lg bg-[#F5F7FA] px-3.5 py-2.5 text-[11px] text-neutral-600">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[#111827]" />
              Authorized UAE distributor • 5% VAT Tax Invoice included
            </div>
          </div>
        </aside>

        {/* Right Main Column: Progressive Checkout Steps */}
        <div className="order-1 lg:order-2 lg:col-span-7">
          <div className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-xs sm:p-8">
            <h1 className="text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl">
              Checkout
            </h1>

            {/* Step 1: Email */}
            <div className="mt-7 border-b border-neutral-200 pb-6">
              {emailComplete ? (
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[#111827]" />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                        Email
                      </p>
                      <p className="text-sm font-semibold text-[#111827]">
                        {email}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStep("email")}
                    className="text-xs font-bold text-neutral-600 hover:text-[#0066CC] hover:underline transition-colors"
                  >
                    Change email
                  </button>
                </div>
              ) : (
                <form onSubmit={handleEmailSubmit} className="space-y-4">
                  <div>
                    <h2 className="text-lg font-extrabold text-[#111827]">
                      1. Contact Email
                    </h2>
                    <p className="mt-1 text-xs text-neutral-500">
                      We&apos;ll send your order confirmation, tracking number, and UAE VAT invoice here.
                    </p>
                  </div>
                  <div>
                    <label
                      htmlFor="chk-email"
                      className="block text-xs font-bold text-[#111827]"
                    >
                      Email address
                    </label>
                    <input
                      id="chk-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.ae"
                      className="mt-1.5 w-full rounded-lg border border-neutral-300 px-3.5 py-2.5 text-sm text-[#111827] focus:border-[#0066CC] focus:ring-2 focus:ring-[#0066CC]/15 focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex h-11 min-w-[160px] items-center justify-center rounded-lg bg-[#111827] px-6 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#0066CC] transition-colors"
                  >
                    Continue
                  </button>
                </form>
              )}
            </div>

            {/* Step 2: Shipping & Delivery */}
            <div className="border-b border-neutral-200 py-6">
              {step === "shipping" ? (
                <form onSubmit={handleShippingSubmit} className="space-y-5">
                  <div>
                    <h2 className="text-xl font-extrabold text-[#111827]">
                      Shipping &amp; Delivery
                    </h2>
                    <p className="mt-1 text-xs text-neutral-500">
                      Select how you would like to receive your order:
                    </p>
                  </div>

                  {/* Delivery vs Pickup Cards */}
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={() => setDeliveryMode("delivery")}
                      className={`flex flex-col items-center justify-center gap-2 rounded-xl border-2 p-4 text-center transition-all ${
                        deliveryMode === "delivery"
                          ? "border-[#111827] bg-[#F5F7FA] text-[#111827]"
                          : "border-neutral-200 bg-white text-neutral-600 hover:border-[#0066CC] hover:text-[#0066CC]"
                      }`}
                    >
                      <Truck className="h-5 w-5" />
                      <span className="text-xs font-bold">
                        Deliver or ship to address
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setDeliveryMode("pickup")}
                      className={`flex flex-col items-center justify-center gap-2 rounded-xl border-2 p-4 text-center transition-all ${
                        deliveryMode === "pickup"
                          ? "border-[#111827] bg-[#F5F7FA] text-[#111827]"
                          : "border-neutral-200 bg-white text-neutral-600 hover:border-[#0066CC] hover:text-[#0066CC]"
                      }`}
                    >
                      <Store className="h-5 w-5" />
                      <span className="text-xs font-bold">
                        I&apos;ll pick it up myself (Dubai, UAE)
                      </span>
                    </button>
                  </div>

                  <p className="text-[11px] text-neutral-500">
                    All fields are required unless they&apos;re explicitly marked as optional.
                  </p>

                  {deliveryMode === "pickup" ? (
                    <div className="rounded-xl border border-neutral-200 bg-[#F5F7FA] p-4 text-xs text-neutral-700">
                      <p className="flex items-center gap-2 font-bold text-[#111827]">
                        <MapPin className="h-4 w-4" />
                        3DPRINTU.AE — Al-Quoz Industrial Area 1, Dubai
                      </p>
                      <p className="mt-1 text-neutral-600">
                        {SITE_CONFIG.address.street} • Mon–Fri 10:30 AM – 6:00 PM, Sat 11:00 AM – 2:00 PM
                      </p>
                    </div>
                  ) : (
                    <div>
                      <label
                        htmlFor="chk-country"
                        className="block text-xs font-bold text-[#111827]"
                      >
                        Country
                      </label>
                      <select
                        id="chk-country"
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        className="mt-1.5 w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-[#111827] focus:border-[#0066CC] focus:outline-none"
                      >
                        {COUNTRIES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
                    <div className="sm:col-span-7">
                      <label
                        htmlFor="chk-name"
                        className="block text-xs font-bold text-[#111827]"
                      >
                        First and last name
                      </label>
                      <input
                        id="chk-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Hurraira Yousafj"
                        className="mt-1.5 w-full rounded-lg border border-neutral-300 px-3.5 py-2.5 text-sm focus:border-[#0066CC] focus:outline-none"
                      />
                    </div>
                    <div className="sm:col-span-5">
                      <label
                        htmlFor="chk-phone"
                        className="block text-xs font-bold text-[#111827]"
                      >
                        Phone
                      </label>
                      <input
                        id="chk-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+971 50 000 0000"
                        className="mt-1.5 w-full rounded-lg border border-neutral-300 px-3.5 py-2.5 text-sm focus:border-[#0066CC] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="chk-company"
                      className="block text-xs font-bold text-[#111827]"
                    >
                      Company name (optional)
                    </label>
                    <input
                      id="chk-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Optional for B2B VAT invoices"
                      className="mt-1.5 w-full rounded-lg border border-neutral-300 px-3.5 py-2.5 text-sm focus:border-[#0066CC] focus:outline-none"
                    />
                  </div>

                  {deliveryMode === "delivery" && (
                    <div className="space-y-3">
                      <label
                        htmlFor="chk-address"
                        className="block text-xs font-bold text-[#111827]"
                      >
                        Address
                      </label>
                      <input
                        id="chk-address"
                        type="text"
                        required
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="Street address, apartment, suite, floor, etc"
                        className="w-full rounded-lg border border-neutral-300 px-3.5 py-2.5 text-sm focus:border-[#0066CC] focus:outline-none"
                      />
                      <input
                        id="chk-city"
                        type="text"
                        required
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="City / Emirate"
                        aria-label="City"
                        className="w-full rounded-lg border border-neutral-300 px-3.5 py-2.5 text-sm focus:border-[#0066CC] focus:outline-none"
                      />
                    </div>
                  )}

                  <button
                    type="submit"
                    className="inline-flex h-11 min-w-[160px] items-center justify-center rounded-lg bg-[#111827] px-6 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#0066CC] transition-colors"
                  >
                    Continue
                  </button>
                </form>
              ) : shippingComplete ? (
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[#111827]" />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                        Shipping &amp; Delivery
                      </p>
                      <p className="text-sm font-semibold text-[#111827]">
                        {fullName} •{" "}
                        {deliveryMode === "pickup"
                          ? "Self-Pickup (Al-Quoz, Dubai)"
                          : `${address}, ${city}, ${country}`}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStep("shipping")}
                    className="text-xs font-bold text-neutral-600 hover:text-[#0066CC] hover:underline transition-colors"
                  >
                    Edit
                  </button>
                </div>
              ) : (
                <div>
                  <p className="text-sm font-bold text-neutral-400">
                    Shipping &amp; Delivery
                  </p>
                  <p className="mt-0.5 text-xs text-neutral-400">
                    Enter your contact email first to unlock delivery &amp; pickup details.
                  </p>
                </div>
              )}
            </div>

            {/* Step 3: Delivery and pickup options */}
            <div className="border-b border-neutral-200 py-6">
              {step === "method" ? (
                <div className="space-y-4">
                  <div>
                    <h2 className="text-xl font-extrabold text-[#111827]">
                      Delivery and pickup options
                    </h2>
                    <p className="mt-1 text-xs text-neutral-500">
                      Choose your preferred courier speed or Dubai pickup schedule:
                    </p>
                  </div>

                  <div className="space-y-2.5">
                    {availableOptions.map((opt) => (
                      <label
                        key={opt.id}
                        className={`flex cursor-pointer items-center justify-between gap-4 rounded-xl border-2 p-4 transition-all ${
                          activeOption.id === opt.id
                            ? "border-[#111827] bg-[#F5F7FA]"
                            : "border-neutral-200 hover:border-[#0066CC]"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <input
                            type="radio"
                            name="delivery-option"
                            checked={activeOption.id === opt.id}
                            onChange={() => setSelectedOptionId(opt.id)}
                            className="h-4 w-4 accent-[#111827]"
                          />
                          <div>
                            <p className="text-sm font-bold text-[#111827]">
                              {opt.title}
                            </p>
                            <p className="text-xs text-neutral-500">{opt.eta}</p>
                          </div>
                        </div>
                        <span className="text-sm font-extrabold text-[#111827] tabular-nums">
                          {opt.price === 0 ? "Free" : formatAED(opt.price)}
                        </span>
                      </label>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setStep("payment")}
                    className="inline-flex h-11 min-w-[160px] items-center justify-center rounded-lg bg-[#111827] px-6 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#0066CC] transition-colors"
                  >
                    Continue
                  </button>
                </div>
              ) : methodComplete ? (
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[#111827]" />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                        Delivery &amp; Pickup Option
                      </p>
                      <p className="text-sm font-semibold text-[#111827]">
                        {activeOption.title} (
                        {activeOption.price === 0 ? "Free" : formatAED(activeOption.price)})
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setStep("method")}
                    className="text-xs font-bold text-neutral-600 hover:text-[#0066CC] hover:underline transition-colors"
                  >
                    Change
                  </button>
                </div>
              ) : (
                <div>
                  <p className="text-sm font-bold text-neutral-500">
                    Delivery and pickup options
                  </p>
                  <p className="mt-0.5 text-xs text-neutral-400">
                    Specify your details and choose how you&apos;ll be receiving your order.
                  </p>
                </div>
              )}
            </div>

            {/* Step 4: Payment information */}
            <div className="pt-6">
              {step === "payment" ? (
                <form onSubmit={handlePlaceOrder} className="space-y-5">
                  <div>
                    <h2 className="text-xl font-extrabold text-[#111827]">
                      Payment information
                    </h2>
                    <p className="mt-1 text-xs text-neutral-500">
                      Choose a secure payment method to complete your order:
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {[
                      {
                        id: "card" as const,
                        label: "Credit / Debit Card",
                        sub: "Visa, Mastercard, AMEX",
                        icon: CreditCard,
                      },
                      {
                        id: "wallet" as const,
                        label: "Apple Pay / Google Pay",
                        sub: "Express UAE checkout",
                        icon: Lock,
                      },
                      {
                        id: "bank" as const,
                        label: "Bank Transfer / B2B LPO",
                        sub: "Official 5% VAT invoice",
                        icon: Building2,
                      },
                      {
                        id: "cod" as const,
                        label: "Cash on Delivery (UAE)",
                        sub: "Pay courier at doorstep",
                        icon: Banknote,
                      },
                    ].map((pm) => {
                      const Icon = pm.icon;
                      return (
                        <button
                          key={pm.id}
                          type="button"
                          onClick={() => setPaymentMethod(pm.id)}
                          className={`flex items-start gap-3 rounded-xl border-2 p-3.5 text-left transition-all ${
                            paymentMethod === pm.id
                              ? "border-[#111827] bg-[#F5F7FA]"
                              : "border-neutral-200 hover:border-[#0066CC]"
                          }`}
                        >
                          <Icon className="mt-0.5 h-4 w-4 shrink-0 text-[#111827]" />
                          <div>
                            <p className="text-xs font-bold text-[#111827]">{pm.label}</p>
                            <p className="text-[11px] text-neutral-500">{pm.sub}</p>
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {paymentMethod === "card" && (
                    <div className="space-y-3 rounded-xl border border-neutral-200 bg-[#F5F7FA] p-4">
                      <div>
                        <label
                          htmlFor="chk-cardnum"
                          className="block text-xs font-bold text-[#111827]"
                        >
                          Card Number (Prototype Preview)
                        </label>
                        <input
                          id="chk-cardnum"
                          type="text"
                          required
                          placeholder="4242 •••• •••• 4242"
                          className="mt-1.5 w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2 text-sm tabular-nums focus:border-[#0066CC] focus:outline-none"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <input
                          type="text"
                          required
                          placeholder="MM / YY"
                          aria-label="Card expiry"
                          className="rounded-lg border border-neutral-300 bg-white px-3.5 py-2 text-sm tabular-nums focus:border-[#0066CC] focus:outline-none"
                        />
                        <input
                          type="text"
                          required
                          placeholder="CVC"
                          aria-label="Card security code"
                          className="rounded-lg border border-neutral-300 bg-white px-3.5 py-2 text-sm tabular-nums focus:border-[#0066CC] focus:outline-none"
                        />
                      </div>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#111827] px-6 text-xs font-bold uppercase tracking-wider text-white shadow-sm hover:bg-[#0066CC] transition-colors"
                  >
                    <Lock className="h-4 w-4" aria-hidden="true" />
                    Place Order — {formatAED(grandTotal)}
                  </button>
                </form>
              ) : (
                <div className="space-y-4">
                  <div>
                    <p className="text-sm font-bold text-neutral-500">
                      Payment information
                    </p>
                    <p className="mt-0.5 text-xs text-neutral-400">
                      Choose a payment method and enter your credentials.
                    </p>
                  </div>
                  <div className="border-t border-neutral-100 pt-4">
                    <p className="text-sm font-bold text-neutral-500">
                      Order confirmation
                    </p>
                    <p className="mt-0.5 text-xs text-neutral-400">
                      Place your order and receive a confirmation email.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
