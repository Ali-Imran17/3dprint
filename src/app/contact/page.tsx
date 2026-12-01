import type { Metadata } from "next";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us | Dubai Al-Quoz Showroom",
  description:
    "Ask a question, request engineering assistance, or visit the 3DPRINTU.AE showroom at Al-Quoz Industrial Area 1, Dubai. Phone +971 4 266 0321.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="bg-white">
      {/* Centered Contact Form Section */}
      <section className="mx-auto max-w-2xl px-4 pt-12 pb-14 sm:px-6 sm:pt-16">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold tracking-tight text-[#111827]">
            Contact Us
          </h1>
          <p className="mt-2.5 text-sm text-slate-600">
            Ask us a question, request assistance, or share feedback.
          </p>
        </div>

        <div className="mt-9 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-shadow duration-300 hover:shadow-md sm:p-8">
          <ContactForm />
        </div>
      </section>

      {/* Visit Us + Embedded Map Section */}
      <section
        id="visit-us"
        className="border-t border-slate-200 bg-[#F5F7FA] py-14 sm:py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            {/* Left Info */}
            <div className="lg:col-span-5">
              <h2 className="text-3xl font-extrabold tracking-tight text-[#111827]">
                Visit Us
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Our services facility &amp; pickup location
              </p>

              <div className="mt-7 space-y-6 text-sm">
                <div>
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                    Address
                  </h3>
                  <p className="mt-1.5 font-medium text-[#111827]">
                    3DPRINT UAE, {SITE_CONFIG.address.district} {SITE_CONFIG.address.city}
                  </p>
                  <p className="text-xs text-slate-500">{SITE_CONFIG.address.street}</p>
                  <a
                    href="https://maps.google.com/?q=3DPRINT+UAE+Al-Quoz+Industrial+Area+1+Dubai"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-flex items-center gap-1 text-xs font-bold text-[#111827] hover:text-[#0066CC] hover:underline transition-colors"
                  >
                    Get directions
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>

                <div>
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                    Open Hours
                  </h3>
                  <div className="mt-1.5 space-y-1 text-slate-700 tabular-nums">
                    <p>Monday to Friday 10:30 AM — 6:00 PM</p>
                    <p className="text-xs text-slate-500">Saturday 11:00 AM — 2:00 PM</p>
                  </div>
                </div>

                <div>
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                    Contact Info
                  </h3>
                  <p className="mt-1.5 text-slate-800 tabular-nums">
                    <a href="tel:+97142660321" className="hover:text-[#0066CC]">
                      +971(0)4-266-0321
                    </a>{" "}
                    |{" "}
                    <a href="tel:+971529492077" className="hover:text-[#0066CC]">
                      +971(0)52-949-2077
                    </a>
                  </p>
                  <p className="mt-1">
                    <a
                      href={`mailto:${SITE_CONFIG.email}`}
                      className="text-slate-800 hover:text-[#0066CC]"
                    >
                      {SITE_CONFIG.email}
                    </a>
                  </p>
                </div>

                {/* Social Circles */}
                <div className="flex items-center gap-3 pt-1">
                  <a
                    href={SITE_CONFIG.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="WhatsApp 3DPRINTU.AE"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0066CC] hover:text-[#0066CC] hover:shadow-sm"
                  >
                    <MessageCircle className="h-4 w-4" />
                  </a>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0066CC] hover:text-[#0066CC] hover:shadow-sm"
                  >
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                    </svg>
                  </a>
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0066CC] hover:text-[#0066CC] hover:shadow-sm"
                  >
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                    </svg>
                  </a>
                  <a
                    href="https://youtube.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="YouTube"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0066CC] hover:text-[#0066CC] hover:shadow-sm"
                  >
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
                      <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
                    </svg>
                  </a>
                </div>

                <div className="pt-1">
                  <a
                    href={SITE_CONFIG.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-md bg-[#111827] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0066CC] hover:shadow-md"
                  >
                    WhatsApp Now
                  </a>
                </div>
              </div>
            </div>

            {/* Right Interactive Google Map */}
            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow duration-300 hover:shadow-lg">
                <iframe
                  title="3DPRINT UAE — Al-Quoz Industrial Area 1 Dubai Location Map"
                  src="https://maps.google.com/maps?q=Al%20Quoz%20Industrial%20Area%201%20Dubai%203DPRINT&t=&z=14&ie=UTF8&iwloc=&output=embed"
                  className="h-[400px] w-full border-0 sm:h-[440px]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
