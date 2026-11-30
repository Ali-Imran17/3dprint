import type { Metadata } from "next";
import { PolicyPageLayout } from "@/components/PolicyPageLayout";

export const metadata: Metadata = {
  title: "Shipping & Payment Info",
  description:
    "UAE & GCC shipping timelines, payment methods (Cards, Apple Pay, Google Pay, Bank Transfer, COD), and 5% UAE VAT information for 3DPRINTU.AE.",
  alternates: { canonical: "/shipping-and-payment" },
};

export default function ShippingAndPaymentPage() {
  return (
    <PolicyPageLayout
      title="Shipping & Payment Info"
      currentPath="/shipping-and-payment"
      intro={
        <p>
          At <strong>3DPRINTU.AE</strong>, we aim to deliver your orders quickly and securely across the UAE and GCC.
        </p>
      }
    >
      <section>
        <h2 className="text-lg font-extrabold text-[#111827]">1. Shipping &amp; Delivery</h2>
        <ul className="mt-2.5 list-disc space-y-1.5 pl-5">
          <li>
            <strong>UAE Delivery:</strong> Standard delivery across main areas of the UAE takes <strong>1–3 working days</strong>. For remote areas, an additional <strong>1–2 working days</strong> may be required depending on the courier service and delivery location.
          </li>
          <li>
            <strong>GCC Delivery:</strong> Orders shipped to GCC countries are typically delivered within <strong>7–14 working days</strong>, subject to customs clearance and local regulations.
          </li>
          <li>Orders placed after 3:00 PM may be processed the next working day.</li>
          <li>Customers will be notified of any shipping delays beyond our control.</li>
        </ul>
      </section>

      <section>
        <h2 className="text-lg font-extrabold text-[#111827]">2. Shipping Charges</h2>
        <ul className="mt-2.5 list-disc space-y-1.5 pl-5">
          <li>Shipping fees are displayed at checkout and vary based on delivery location and product size/weight.</li>
          <li>Free delivery may apply for selected orders/promotions.</li>
        </ul>
      </section>

      <section>
        <h2 className="text-lg font-extrabold text-[#111827]">3. Payment Methods</h2>
        <p className="mt-2.5">We accept the following secure payment options:</p>
        <ul className="mt-2 list-disc space-y-1.5 pl-5">
          <li>Credit/Debit Cards (Visa, MasterCard, AMEX), Apple Pay &amp; Google Pay</li>
          <li>Online payment gateways approved by the UAE central bank.</li>
          <li>Local &amp; International Bank Transfer.</li>
          <li>Cash on Delivery (COD) within UAE (area limits may apply).</li>
        </ul>
      </section>

      <section>
        <h2 className="text-lg font-extrabold text-[#111827]">4. Taxes &amp; Duties</h2>
        <ul className="mt-2.5 list-disc space-y-1.5 pl-5">
          <li>
            All prices are subject to <strong>UAE VAT (5%)</strong>, where applicable.
          </li>
          <li>For GCC deliveries, local customs duties and taxes may apply, payable by the customer.</li>
        </ul>
      </section>
    </PolicyPageLayout>
  );
}
