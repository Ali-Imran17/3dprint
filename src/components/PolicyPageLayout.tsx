"use client";

import React from "react";
import Link from "next/link";
import { ChevronRight, Printer } from "lucide-react";

const POLICY_LINKS = [
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Shipping & Payment Info", href: "/shipping-and-payment" },
  { label: "Return & Refund Policy", href: "/return-and-refund-policy" },
];

interface PolicyPageLayoutProps {
  title: string;
  currentPath: string;
  lastUpdated?: string;
  intro: React.ReactNode;
  children: React.ReactNode;
}

export function PolicyPageLayout({
  title,
  currentPath,
  lastUpdated = "1st September 2025",
  intro,
  children,
}: PolicyPageLayoutProps) {
  return (
    <div className="bg-white py-10 sm:py-14 print:py-0">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 print:max-w-none print:px-0">
        <h1 className="text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl">
          {title}
        </h1>

        <nav
          aria-label="Breadcrumb"
          className="mt-2 flex flex-wrap items-center gap-1.5 text-xs text-slate-500 print:hidden"
        >
          <Link href="/" className="hover:text-[#0066CC]">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <Link href="/#featured-products" className="hover:text-[#0066CC]">
            Store
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="font-semibold text-[#111827]">{title}</span>
        </nav>

        {/* Policy Cross-Navigation */}
        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-b border-slate-200 pb-4 text-xs font-medium print:hidden">
          {POLICY_LINKS.map((item) => {
            const active = item.href === currentPath;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`transition-colors ${
                  active
                    ? "font-bold text-[#111827] underline decoration-[#111827] decoration-2 underline-offset-8"
                    : "text-neutral-600 hover:text-[#0066CC] hover:underline"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        <div className="mt-6 space-y-6 text-sm leading-relaxed text-slate-700">
          <p className="text-xs text-slate-600">
            <strong className="text-[#111827]">Last Updated:</strong> {lastUpdated}
          </p>
          <div>{intro}</div>

          <div className="space-y-6">{children}</div>
        </div>

        <div className="mt-10 border-t border-slate-200 pt-6 print:hidden">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-5 py-2 text-xs font-semibold text-[#111827] transition-all hover:border-[#0066CC] hover:text-[#0066CC]"
          >
            <Printer className="h-3.5 w-3.5" aria-hidden="true" />
            Print
          </button>
        </div>
      </div>
    </div>
  );
}
