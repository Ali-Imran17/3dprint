"use client";

import React, { useState } from "react";
import { Star, ChevronLeft, ChevronRight, Quote, MapPin } from "lucide-react";
import { CLIENT_REVIEWS } from "@/data/reviews";

export function ReviewsCarousel() {
  const [startIndex, setStartIndex] = useState(0);

  const visibleReviews = [
    CLIENT_REVIEWS[startIndex % CLIENT_REVIEWS.length],
    CLIENT_REVIEWS[(startIndex + 1) % CLIENT_REVIEWS.length],
    CLIENT_REVIEWS[(startIndex + 2) % CLIENT_REVIEWS.length],
  ];

  const prev = () =>
    setStartIndex((i) => (i - 1 + CLIENT_REVIEWS.length) % CLIENT_REVIEWS.length);
  const next = () =>
    setStartIndex((i) => (i + 1) % CLIENT_REVIEWS.length);

  return (
    <section
      aria-labelledby="reviews-heading"
      className="bg-[#F5F7FA] py-14 sm:py-16 border-y border-slate-200"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="reviews-heading"
              className="text-2xl font-extrabold uppercase tracking-tight text-[#111827] sm:text-3xl"
            >
              Why Clients Love Us
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous client reviews"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:border-[#0066CC] hover:text-[#0066CC] transition-colors"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next client reviews"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:border-[#0066CC] hover:text-[#0066CC] transition-colors"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleReviews.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-md bg-neutral-100 px-2.5 py-1 text-[11px] font-bold text-[#111827]">
                    {review.highlight}
                  </span>
                  <Quote className="h-4 w-4 text-neutral-300" aria-hidden="true" />
                </div>

                <div className="mt-4 flex items-center gap-0.5" aria-label={`${review.rating} out of 5 stars`}>
                  {Array.from({ length: review.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-4 w-4 fill-[#111827] text-[#111827]"
                      aria-hidden="true"
                    />
                  ))}
                </div>

                <p className="mt-3 text-sm leading-relaxed text-neutral-700">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>

              <div className="mt-6 border-t border-neutral-100 pt-4">
                <p className="text-sm font-bold text-[#111827]">{review.name}</p>
                <p className="text-xs text-neutral-500">
                  {review.role} — {review.company}
                </p>
                <div className="mt-1.5 flex items-center justify-between text-[11px] text-neutral-400">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3 w-3 text-neutral-600" aria-hidden="true" />
                    {review.location}
                  </span>
                  <span className="font-medium text-neutral-600">{review.verifiedTag}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
