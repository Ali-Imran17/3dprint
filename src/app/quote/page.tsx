"use client";

import React, { useState } from "react";
import { ShieldCheck, Upload, CheckCircle2, FileCode2 } from "lucide-react";

export default function QuotePage() {
  const [submitted, setSubmitted] = useState(false);
  const [process, setProcess] = useState("SLS PA12 Nylon");
  const [material, setMaterial] = useState("PA12 Dyed Black (Vapor Smoothed)");
  const [quantity, setQuantity] = useState("10");
  const [ndaRequired, setNdaRequired] = useState(true);
  const [fileName, setFileName] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-[#F5F7FA] py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-6">
            <div>
              <h1 className="text-2xl font-extrabold uppercase tracking-tight text-[#111827] sm:text-4xl">
                Request a 3D Printing &amp; Prototyping Quote
              </h1>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-neutral-100 px-3 py-1 text-xs font-bold text-[#111827]">
              <ShieldCheck className="h-4 w-4" />
              NDA-Protected Dubai Studio
            </span>
          </div>

          {submitted ? (
            <div className="py-10 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-neutral-100 text-[#111827]">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h2 className="mt-4 text-xl font-extrabold text-[#111827]">
                Quote Request Received
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-slate-600">
                Our Al-Quoz engineering team will review your <strong>{process}</strong> specification ({quantity} pcs) and reply with an itemized AED quotation within 2 business hours.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-6 rounded-lg bg-[#111827] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#0066CC] transition-colors"
              >
                Submit Another Request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-8 space-y-6">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="q-name" className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                    Full Name / Engineer
                  </label>
                  <input
                    id="q-name"
                    type="text"
                    required
                    placeholder="e.g. Tariq Al-Mansoori"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0066CC] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="q-company" className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                    Company / Organization (UAE &amp; GCC)
                  </label>
                  <input
                    id="q-company"
                    type="text"
                    placeholder="Optional for personal projects"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0066CC] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="q-email" className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                    Work Email
                  </label>
                  <input
                    id="q-email"
                    type="email"
                    required
                    placeholder="name@company.ae"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0066CC] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="q-phone" className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                    UAE / GCC Phone or WhatsApp
                  </label>
                  <input
                    id="q-phone"
                    type="tel"
                    required
                    placeholder="+971 50 000 0000"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0066CC] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                <div>
                  <label htmlFor="q-process" className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                    Process
                  </label>
                  <select
                    id="q-process"
                    value={process}
                    onChange={(e) => setProcess(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#0066CC] focus:outline-none"
                  >
                    <option>FDM Industrial Polymer</option>
                    <option>SLA 16K Precision Resin</option>
                    <option>SLS PA12 Nylon</option>
                    <option>HP MJF Multi Jet Fusion</option>
                    <option>SLM / DMLS Metal 3D Printing</option>
                    <option>CAD Modeling / 3D Scanning</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="q-material" className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                    Preferred Material
                  </label>
                  <input
                    id="q-material"
                    type="text"
                    value={material}
                    onChange={(e) => setMaterial(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0066CC] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="q-qty" className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                    Quantity (Parts)
                  </label>
                  <input
                    id="q-qty"
                    type="number"
                    min={1}
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm tabular-nums focus:border-[#0066CC] focus:outline-none"
                  />
                </div>
              </div>

              {/* CAD File Picker */}
              <div>
                <span className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                  Attach CAD File (STEP, IGES, STL, 3MF, OBJ)
                </span>
                <label className="mt-1.5 flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-[#F5F7FA] p-6 text-center hover:border-[#0066CC] transition-colors">
                  {fileName ? (
                    <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#111827]">
                      <FileCode2 className="h-5 w-5" />
                      {fileName}
                    </span>
                  ) : (
                    <>
                      <Upload className="h-6 w-6 text-slate-400" />
                      <span className="mt-2 text-xs font-semibold text-slate-700">
                        Click to attach .STL, .STEP, .3MF, or .ZIP
                      </span>
                      <span className="mt-0.5 text-[11px] text-slate-400">
                        Encrypted transfer • Or share link in project notes below
                      </span>
                    </>
                  )}
                  <input
                    type="file"
                    accept=".stl,.step,.stp,.iges,.igs,.3mf,.obj,.zip"
                    onChange={(e) => setFileName(e.target.files?.[0]?.name ?? "")}
                    className="hidden"
                  />
                </label>
              </div>

              <div>
                <label htmlFor="q-notes" className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                  Dimensional Tolerances, Surface Finish &amp; Delivery Location
                </label>
                <textarea
                  id="q-notes"
                  rows={3}
                  placeholder="Specify target Emirates/GCC city, deadline, thread inserts, or CAD modeling scope..."
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-[#0066CC] focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-2.5">
                <input
                  id="q-nda"
                  type="checkbox"
                  checked={ndaRequired}
                  onChange={(e) => setNdaRequired(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 accent-[#111827]"
                />
                <label htmlFor="q-nda" className="text-xs font-medium text-slate-700">
                  Include standard Enterprise Mutual NDA protection before file review
                </label>
              </div>

              <button
                type="submit"
                className="w-full rounded-lg bg-[#111827] px-6 py-4 text-xs font-bold uppercase tracking-wider text-white shadow-sm hover:bg-[#0066CC] transition-colors"
              >
                Submit Quote Request (AED)
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
