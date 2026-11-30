import type { Metadata } from "next";
import { PolicyPageLayout } from "@/components/PolicyPageLayout";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms and Conditions governing purchases, Return to Base (RTB) warranty, AED pricing, and services at 3DPRINTU.AE Dubai, UAE.",
  alternates: { canonical: "/terms-and-conditions" },
};

export default function TermsPage() {
  return (
    <PolicyPageLayout
      title="Terms & Conditions"
      currentPath="/terms-and-conditions"
      intro={
        <p>
          Thank you for choosing <strong>3DPRINTU.AE</strong>. By continuing with your purchase or engaging with our services, you agree to the following Terms and Conditions:
        </p>
      }
    >
      <section>
        <h2 className="text-lg font-extrabold text-[#111827]">1. Product Warranty</h2>
        <ul className="mt-2.5 list-disc space-y-1.5 pl-5">
          <li>
            All new machines sold on <strong>3DPRINTU.AE</strong> are covered by manufacturer&apos;s warranty. Warranty claims will be processed once the product is returned to our base. This is also known as <strong>Return to Base (RTB) Warranty</strong>. Shipping costs for warranty-related returns are the responsibility of the customer unless otherwise specified.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-lg font-extrabold text-[#111827]">2. Use of Website &amp; Services</h2>
        <ul className="mt-2.5 list-disc space-y-1.5 pl-5">
          <li>You must be at least 18 years old or have parental/guardian consent to use this website.</li>
          <li>You agree not to misuse our services for unlawful, harmful, or fraudulent purposes.</li>
          <li>We reserve the right to refuse service, cancel orders, or restrict accounts if misuse or violation of these terms is detected.</li>
        </ul>
      </section>

      <section>
        <h2 className="text-lg font-extrabold text-[#111827]">3. Pricing &amp; Availability</h2>
        <ul className="mt-2.5 list-disc space-y-1.5 pl-5">
          <li>All prices are listed in <strong>AED (UAE Dirhams)</strong> and are inclusive VAT as applicable.</li>
          <li>Product availability may vary. If an item is out of stock, we will inform you and suggest alternatives or refund the payment.</li>
        </ul>
      </section>

      <section>
        <h2 className="text-lg font-extrabold text-[#111827]">4. Intellectual Property</h2>
        <ul className="mt-2.5 list-disc space-y-1.5 pl-5">
          <li>
            All content, logos, graphics, product images, and text on this website are the property of <strong>3DPRINTU.AE</strong> or their respective owners (such as partnered brands and manufacturers). They may not be copied, reproduced, modified, or distributed in any form without prior written consent from <strong>3DPRINTU.AE</strong> or the respective rights holder.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-lg font-extrabold text-[#111827]">5. Liability Limitation</h2>
        <ul className="mt-2.5 list-disc space-y-1.5 pl-5">
          <li>We strive for accuracy, but we do not guarantee uninterrupted or error-free website operation.</li>
          <li>
            <strong>3DPRINTU.AE</strong> shall not be liable for indirect losses, misuse of products, or delays beyond our control.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-lg font-extrabold text-[#111827]">6. Governing Law &amp; Disputes</h2>
        <ul className="mt-2.5 list-disc space-y-1.5 pl-5">
          <li>
            These Terms are governed by the laws of the <strong>United Arab Emirates</strong>.
          </li>
          <li>Any disputes will be subject to the exclusive jurisdiction of the courts of Dubai, UAE.</li>
        </ul>
      </section>

      <section>
        <h2 className="text-lg font-extrabold text-[#111827]">7. Changes to Terms</h2>
        <ul className="mt-2.5 list-disc space-y-1.5 pl-5">
          <li>
            <strong>3DPRINTU.AE</strong> reserves the right to update or modify these Terms and Conditions at any time.
          </li>
        </ul>
      </section>
    </PolicyPageLayout>
  );
}
