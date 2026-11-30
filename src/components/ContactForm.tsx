"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Send } from "lucide-react";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="animate-fade-slide-up rounded-2xl border border-emerald-200 bg-emerald-50/60 p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h2 className="mt-4 text-lg font-extrabold text-[#111827]">
          Message Received — Thank You{name ? `, ${name}` : ""}
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          Our Al-Quoz engineering &amp; sales desk will reply to <strong>{email}</strong> shortly.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setName("");
            setEmail("");
            setPhone("");
            setMessage("");
          }}
          className="mt-5 rounded-lg bg-[#111827] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-slate-800 transition-colors"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <div className="flex items-center justify-between text-xs">
          <label htmlFor="c-name" className="font-bold text-[#111827]">
            First &amp; last name
          </label>
          <span className="text-slate-400">Required field</span>
        </div>
        <input
          id="c-name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="John Doe"
          className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-slate-400 transition-all focus:border-[#0066CC] focus:ring-2 focus:ring-[#0066CC]/15 focus:outline-none"
        />
      </div>

      <div>
        <div className="flex items-center justify-between text-xs">
          <label htmlFor="c-email" className="font-bold text-[#111827]">
            Email address
          </label>
          <span className="text-slate-400">Required field</span>
        </div>
        <input
          id="c-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Example@mail.com"
          className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-slate-400 transition-all focus:border-[#0066CC] focus:ring-2 focus:ring-[#0066CC]/15 focus:outline-none"
        />
      </div>

      <div>
        <label htmlFor="c-phone" className="block text-xs font-bold text-[#111827]">
          Phone
        </label>
        <input
          id="c-phone"
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="+971 50 000 0000"
          className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-slate-400 transition-all focus:border-[#0066CC] focus:ring-2 focus:ring-[#0066CC]/15 focus:outline-none"
        />
        <p className="mt-1.5 text-[11px] text-slate-500">
          A phone number helps us contact you faster — for example, to get more details about your request.
        </p>
      </div>

      <div>
        <div className="flex items-center justify-between text-xs">
          <label htmlFor="c-message" className="font-bold text-[#111827]">
            Message
          </label>
          <span className="text-slate-400">Required field</span>
        </div>
        <textarea
          id="c-message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Describe your question or request in detail"
          className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#111827] placeholder:text-slate-400 transition-all focus:border-[#0066CC] focus:ring-2 focus:ring-[#0066CC]/15 focus:outline-none"
        />
      </div>

      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
        <button
          type="submit"
          className="inline-flex h-11 min-w-[200px] items-center justify-center gap-2 rounded-md bg-[#111827] px-6 text-xs font-bold uppercase tracking-wider text-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0066CC] hover:shadow-md active:translate-y-0"
        >
          <Send className="h-3.5 w-3.5" aria-hidden="true" />
          Submit
        </button>
        <p className="text-[11px] leading-relaxed text-slate-500">
          By submitting this form, you agree to our{" "}
          <Link href="/privacy-policy" className="underline hover:text-[#111827]">
            Privacy Policy
          </Link>{" "}
          and Personal Data Processing Terms.
        </p>
      </div>
    </form>
  );
}
