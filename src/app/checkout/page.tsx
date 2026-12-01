import type { Metadata } from "next";
import { CheckoutClient } from "@/components/CheckoutClient";

export const metadata: Metadata = {
  title: "Checkout",
  description:
    "Complete your hardware or consumable order with Dubai self-pickup, UAE courier, or GCC express delivery.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function CheckoutPage() {
  return (
    <div className="bg-[#F5F7FA] min-h-[70vh]">
      <CheckoutClient />
    </div>
  );
}
