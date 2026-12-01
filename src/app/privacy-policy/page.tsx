import type { Metadata } from "next";
import { PolicyPageLayout } from "@/components/PolicyPageLayout";
import { SITE_CONFIG } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How 3DPRINTU.AE collects, protects, and handles personal and CAD order information in compliance with UAE Local Data Protection Laws.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <PolicyPageLayout
      title="Privacy Policy"
      currentPath="/privacy-policy"
      intro={
        <p>
          At <strong>3DPRINTU.AE</strong>, we are committed to protecting your privacy and handling your data in compliance with the <strong>Local Data Protection Laws</strong>.
        </p>
      }
    >
      <section>
        <h2 className="text-lg font-extrabold text-[#111827]">1. Information We Collect</h2>
        <ul className="mt-2.5 list-disc space-y-1.5 pl-5">
          <li>Personal information: Name, email, phone number, billing/delivery address, payment details.</li>
          <li>Technical data: IP address, browser type, device information.</li>
          <li>Optional: Customer communication records, uploaded documents for service requests.</li>
        </ul>
      </section>

      <section>
        <h2 className="text-lg font-extrabold text-[#111827]">2. How We Use Your Information</h2>
        <ul className="mt-2.5 list-disc space-y-1.5 pl-5">
          <li>To process and deliver orders.</li>
          <li>To provide customer support and technical assistance.</li>
          <li>To send service updates, promotions, or marketing communications (with consent).</li>
          <li>To comply with UAE regulatory, tax, and legal requirements.</li>
        </ul>
      </section>

      <section>
        <h2 className="text-lg font-extrabold text-[#111827]">3. Data Sharing &amp; Security</h2>
        <ul className="mt-2.5 list-disc space-y-1.5 pl-5">
          <li>We do not sell or trade customer data.</li>
          <li>Data may be shared with trusted third-party partners (payment processors, logistics providers, IT support) strictly for service delivery.</li>
        </ul>
      </section>

      <section>
        <h2 className="text-lg font-extrabold text-[#111827]">4. Data Retention &amp; Rights</h2>
        <ul className="mt-2.5 list-disc space-y-1.5 pl-5">
          <li>Customer data is retained only as long as required for business, tax, or legal purposes.</li>
          <li>You have the right to request access, correction, or deletion of your personal data as per UAE law.</li>
        </ul>
      </section>

      <section>
        <h2 className="text-lg font-extrabold text-[#111827]">5. Cookies</h2>
        <ul className="mt-2.5 list-disc space-y-1.5 pl-5">
          <li>Our website may use cookies to improve your browsing experience. You can manage cookie preferences in your browser settings.</li>
        </ul>
      </section>

      <section>
        <h2 className="text-lg font-extrabold text-[#111827]">6. Contact</h2>
        <p className="mt-2.5">
          For privacy inquiries, email us at{" "}
          <a href={`mailto:${SITE_CONFIG.email}`} className="font-bold text-[#111827] hover:text-[#0066CC] hover:underline transition-colors">
            {SITE_CONFIG.email}
          </a>
          .
        </p>
      </section>
    </PolicyPageLayout>
  );
}
