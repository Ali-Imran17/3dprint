import { Plane, Banknote, Truck, CreditCard } from "lucide-react";

const PILLARS = [
  { icon: Plane, label: "International Shipping" },
  { icon: Banknote, label: "Best Prices" },
  { icon: Truck, label: "Next-Day Delivery" },
  { icon: CreditCard, label: "Cards Accepted" },
];

export function TrustPillars() {
  const track = [...PILLARS, ...PILLARS, ...PILLARS, ...PILLARS];

  return (
    <section
      aria-label="Store Trust Guarantees"
      className="overflow-hidden border-y border-slate-200 bg-white py-5"
    >
      <div className="animate-marquee-rtl items-center">
        {track.map((pillar, index) => {
          const Icon = pillar.icon;
          return (
            <div
              key={`${pillar.label}-${index}`}
              className="mx-10 flex shrink-0 items-center gap-3 text-[#111827] sm:mx-14"
            >
              <Icon className="h-6 w-6 stroke-[1.75] text-[#111827]" aria-hidden="true" />
              <span className="whitespace-nowrap text-sm font-semibold tracking-tight sm:text-base">
                {pillar.label}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
