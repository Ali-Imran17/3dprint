export function formatAED(amount: number): string {
  return `AED ${amount.toLocaleString("en-AE", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })}`;
}

export function getDiscountPercent(price: number, compareAtPrice?: number): number | null {
  if (!compareAtPrice || compareAtPrice <= price) return null;
  return Math.round(((compareAtPrice - price) / compareAtPrice) * 100);
}

/**
 * Ecwid Integration Adapter Stub
 * When ready to connect the live Ecwid Storefront API, replace local data reads
 * with calls to `https://app.ecwid.com/api/v3/${ECWID_STORE_ID}/products`.
 */
export interface EcwidSyncConfig {
  storeId: string;
  currency: "AED";
  vatRate: 0.05;
}

export const ECWID_CONFIG_PLACEHOLDER: EcwidSyncConfig = {
  storeId: process.env.NEXT_PUBLIC_ECWID_STORE_ID ?? "ECWID_STORE_ID_PENDING",
  currency: "AED",
  vatRate: 0.05,
};
