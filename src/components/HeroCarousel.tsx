"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, CheckCircle2 } from "lucide-react";

interface HeroSlide {
  id: string;
  headline: string;
  subheadline: string;
  image: string;
  imageAlt: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  highlights: string[];
}

const SLIDES: HeroSlide[] = [
  {
    id: "printers",
    headline: "3D Printers in Dubai, Built for Production Speed.",
    subheadline:
      "Shop multicolor CoreXY 3D printers, 16K resin systems, and industrial consumables stocked in Al-Quoz Industrial Area 1. Same-day Dubai dispatch with zero international customs delays.",
    image: "/images/hero/hero-printers.webp",
    imageAlt: "Enclosed multicolor CoreXY 3D printer printing precision cobalt gear in Dubai",
    primaryCta: { label: "Shop 3D Printers", href: "/category/3d-printers" },
    secondaryCta: { label: "Request Printing Quote", href: "/quote" },
    highlights: [
      "Same-Day Dubai Delivery",
      "Official UAE Warranty",
      "5% VAT Tax Invoices",
    ],
  },
  {
    id: "scanners",
    headline: "Wireless Laser 3D Scanners for GCC Engineering.",
    subheadline:
      "Capture 0.02 mm volumetric precision on machined alloys, automotive components, and aerospace parts with standalone wireless blue-laser scanners ready in Dubai.",
    image: "/images/hero/hero-scanners.webp",
    imageAlt: "Wireless handheld laser 3D scanner scanning machined aluminum impeller",
    primaryCta: { label: "Explore 3D Scanners", href: "/category/3d-scanners" },
    secondaryCta: { label: "Book Al-Quoz Demo", href: "/contact" },
    highlights: [
      "0.02 mm Accuracy",
      "No-Spray Dark Surface Scan",
      "GCC Express Courier",
    ],
  },
  {
    id: "services",
    headline: "FDM, SLA, SLS, MJF & Metal 3D Printing in Dubai.",
    subheadline:
      "Upload your CAD files for rapid prototyping and batch end-use parts in PA12 nylon, engineering resins, or DMLS titanium & aluminum—produced locally in Al-Quoz.",
    image: "/images/hero/hero-services.webp",
    imageAlt: "Industrial SLS nylon, SLA resin, and DMLS metal 3D printed parts showcase",
    primaryCta: { label: "Get Instant Quote", href: "/quote" },
    secondaryCta: { label: "View Manufacturing Specs", href: "/services" },
    highlights: [
      "48h Rapid Turnaround",
      "NDA-Protected Uploads",
      "CAD Modeling Support",
    ],
  },
];

export function HeroCarousel() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActive((prev) => (prev + 1) % SLIDES.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, []);

  const current = SLIDES[active];

  return (
    <section
      aria-label="Featured Hardware and Prototyping Highlights"
      className="relative overflow-hidden bg-[#111827] text-white"
    >
      <div className="relative mx-auto max-w-7xl">
        <div className="relative min-h-[480px] sm:min-h-[540px] lg:min-h-[560px] flex items-center">
          {/* Slide Imagery */}
          {SLIDES.map((slide, idx) => (
            <div
              key={slide.id}
              aria-hidden={idx !== active}
              className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                idx === active ? "opacity-100 z-0" : "opacity-0 -z-10 pointer-events-none"
              }`}
            >
              <Image
                src={slide.image}
                alt={slide.imageAlt}
                fill
                priority={idx === 0}
                sizes="(max-width: 1280px) 100vw, 1280px"
                className="object-cover object-right"
              />
              {/* Directional contrast overlay for text readability while preserving the white bottom fade */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#111827]/95 via-[#111827]/85 to-[#111827]/45 sm:via-[#111827]/65 sm:to-transparent" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-white/95 via-white/40 to-transparent" />
            </div>
          ))}

          {/* Foreground Copy */}
          <div className="relative z-10 w-full max-w-2xl px-4 pt-12 pb-16 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
            <h1 className="text-3xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-4xl lg:text-5xl">
              {current.headline}
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-200 sm:text-base">
              {current.subheadline}
            </p>

            <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-neutral-200">
              {current.highlights.map((item) => (
                <li key={item} className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-neutral-300" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href={current.primaryCta.href}
                className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-[#111827] shadow-sm hover:bg-[#0066CC] hover:text-white transition-colors"
              >
                {current.primaryCta.label}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href={current.secondaryCta.href}
                className="inline-flex items-center gap-2 rounded-lg border border-neutral-500 bg-[#111827]/85 px-5 py-3.5 text-xs font-bold uppercase tracking-wider text-white hover:border-[#0066CC] hover:bg-[#0066CC] transition-colors"
              >
                {current.secondaryCta.label}
              </Link>
            </div>
          </div>

          {/* Slide Controls */}
          <div className="absolute bottom-8 right-4 z-10 flex items-center gap-3 sm:right-6 lg:right-8">
            <div className="flex items-center gap-1.5">
              {SLIDES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActive(idx)}
                  aria-label={`Show slide ${idx + 1}: ${s.headline}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx === active ? "w-7 bg-white hover:bg-[#0066CC]" : "w-2.5 bg-neutral-500 hover:bg-[#0066CC]"
                  }`}
                />
              ))}
            </div>
            <div className="hidden sm:flex items-center gap-1.5">
              <button
                type="button"
                onClick={() =>
                  setActive((prev) => (prev - 1 + SLIDES.length) % SLIDES.length)
                }
                aria-label="Previous slide"
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-neutral-700 bg-[#111827]/85 text-neutral-200 hover:border-[#0066CC] hover:bg-[#0066CC] hover:text-white transition-colors"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setActive((prev) => (prev + 1) % SLIDES.length)}
                aria-label="Next slide"
                className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-neutral-700 bg-[#111827]/85 text-neutral-200 hover:border-[#0066CC] hover:bg-[#0066CC] hover:text-white transition-colors"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
