import type { Metadata } from "next";
import { PolicyPageLayout } from "@/components/PolicyPageLayout";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Return & Refund Policy",
  description:
    "7-day return eligibility, 48-hour defective item notice, refund timelines, and exchanges at 3DPRINTU.AE Dubai, UAE.",
  alternates: { canonical: "/return-and-refund-policy" },
};

export default function ReturnAndRefundPolicyPage() {
  return (
    <PolicyPageLayout
      title="Return & Refund Policy"
      currentPath="/return-and-refund-policy"
      intro={
        <p>
          We want you to be fully satisfied with your purchase. This policy explains how returns, refunds, and exchanges are handled, in compliance with <strong>Consumer Protection Laws</strong>.
        </p>
      }
    >
      <section>
        <h2 className="text-lg font-extrabold text-[#111827]">1. Eligibility for Returns</h2>
        <ul className="mt-2.5 list-disc space-y-1.5 pl-5">
          <li>
            Returns are accepted within <strong>7 days</strong> of delivery.
          </li>
          <li>Products must be unused, undamaged, and in original packaging with proof of purchase.</li>
          <li>
            <strong>Non-returnable items include:</strong> opened consumables (filaments, resins), software/digital items, custom orders, and clearance items.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-lg font-extrabold text-[#111827]">2. Defective or Damaged Products</h2>
        <p className="mt-2.5">If the product is defective, damaged, or incorrect:</p>
        <ul className="mt-2 list-disc space-y-1.5 pl-5">
          <li>
            Notify us within <strong>48 hours</strong> of delivery.
          </li>
          <li>
            Depending on the case, you may be offered:
            <ul className="mt-1.5 list-circle space-y-1 pl-5">
              <li><strong>Repair</strong>,</li>
              <li>A <strong>replacement</strong>,</li>
              <li><strong>Store credit</strong>, or</li>
              <li>A <strong>full refund</strong> (excluding shipping charges).</li>
            </ul>
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-lg font-extrabold text-[#111827]">3. Refunds</h2>
        <ul className="mt-2.5 list-disc space-y-1.5 pl-5">
          <li>
            Refunds are processed within <strong>7–14 business days (depending on the payment method used)</strong> after product inspection.
          </li>
          <li>Refunds are made to the original payment method (bank/credit card timelines may vary depending on the card and bank type).</li>
          <li>Shipping fees are non-refundable, unless the product was defective or wrongly supplied.</li>
        </ul>
      </section>

      <section>
        <h2 className="text-lg font-extrabold text-[#111827]">4. Exchanges</h2>
        <ul className="mt-2.5 list-disc space-y-1.5 pl-5">
          <li>Exchanges are only allowed for defective items or upgrades (price difference applies).</li>
        </ul>
      </section>

      <section>
        <h2 className="text-lg font-extrabold text-[#111827]">5. Service Refusal</h2>
        <ul className="mt-2.5 list-disc space-y-1.5 pl-5">
          <li>We reserve the right to refuse or cancel orders if fraud, abuse, or violation of law is suspected.</li>
          <li>In such cases, payments will be refunded (excluding shipping/handling).</li>
        </ul>
      </section>

      <section>
        <h2 className="text-lg font-extrabold text-[#111827]">6. Contact Us</h2>
        <p className="mt-2.5">For return &amp; refund support:</p>
        <ul className="mt-2 space-y-1.5">
          <li>
            Email:{" "}
            <a href={`mailto:${SITE_CONFIG.email}`} className="font-bold text-[#111827] hover:text-[#0066CC] hover:underline transition-colors">
              {SITE_CONFIG.email}
            </a>
          </li>
          <li>
            Phone/WhatsApp:{" "}
            <a href="tel:+97142660321" className="font-bold text-[#111827] hover:text-[#0066CC] hover:underline tabular-nums transition-colors">
              {SITE_CONFIG.phoneLandline}
            </a>
          </li>
        </ul>
      </section>
    </PolicyPageLayout>
  );
}
