import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, Star, Check } from "lucide-react";
import { PRODUCTS, getProductBySlug, getProductsByCategory } from "@/data/products";
import { formatAED, getDiscountPercent } from "@/lib/format";
import { AddToCartButton } from "@/components/AddToCartButton";
import { ProductCard } from "@/components/ProductCard";
import { JsonLd } from "@/components/JsonLd";
import { SITE_CONFIG } from "@/data/site";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};

  return {
    title: `${product.name} | Buy in Dubai UAE`,
    description: `${product.description} Stocked locally in Al-Quoz, Dubai for ${formatAED(product.price)} with UAE warranty and GCC delivery.`,
    alternates: {
      canonical: `/product/${product.slug}`,
    },
    openGraph: {
      title: `${product.name} — ${formatAED(product.price)}`,
      description: product.description,
      images: [{ url: product.image, width: 640, height: 640 }],
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const discount = getDiscountPercent(product.price, product.compareAtPrice);
  const related = getProductsByCategory(product.categorySlug)
    .filter((p) => p.id !== product.id)
    .slice(0, 4);

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: `${SITE_CONFIG.url}${product.image}`,
    description: product.description,
    sku: product.sku,
    brand: {
      "@type": "Brand",
      name: product.brand,
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: product.rating,
      reviewCount: product.reviewCount,
    },
    offers: {
      "@type": "Offer",
      url: `${SITE_CONFIG.url}/product/${product.slug}`,
      priceCurrency: "AED",
      price: product.price,
      availability:
        product.badge === "PRE-ORDER"
          ? "https://schema.org/PreOrder"
          : "https://schema.org/InStock",
      seller: {
        "@type": "Organization",
        name: SITE_CONFIG.name,
      },
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.url },
      {
        "@type": "ListItem",
        position: 2,
        name: product.categoryName,
        item: `${SITE_CONFIG.url}/category/${product.categorySlug}`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: product.name,
        item: `${SITE_CONFIG.url}/product/${product.slug}`,
      },
    ],
  };

  return (
    <>
      <JsonLd data={productSchema} />
      <JsonLd data={breadcrumbSchema} />

      <div className="bg-white py-8 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
            <Link href="/" className="hover:text-[#0066CC]">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <Link
              href={`/category/${product.categorySlug}`}
              className="hover:text-[#0066CC]"
            >
              {product.categoryName}
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="font-semibold text-[#111827]">{product.name}</span>
          </nav>

          {/* Main Product Layout */}
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Image */}
            <div className="lg:col-span-6">
              <div className="relative aspect-square overflow-hidden rounded-2xl border border-slate-200 bg-[#F5F7FA]">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 600px"
                  className="object-cover"
                />
                {product.badge && (
                  <span
                    className={`absolute left-4 top-4 rounded px-3 py-1 text-xs font-extrabold uppercase tracking-wider ${
                      product.badge === "SALE"
                        ? "bg-[#DC2626] text-white"
                        : product.badge === "PRE-ORDER"
                        ? "bg-[#F59E0B] text-[#111827]"
                        : "bg-[#111827] text-white"
                    }`}
                  >
                    {product.badge}
                  </span>
                )}
              </div>
            </div>

            {/* Details */}
            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#0066CC]">
                  {product.brand} • SKU {product.sku}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 tabular-nums">
                  <Star className="h-4 w-4 fill-[#F59E0B] text-[#F59E0B]" />
                  {product.rating.toFixed(1)} ({product.reviewCount} verified reviews)
                </span>
              </div>

              <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl">
                {product.name}
              </h1>

              <p className="mt-2 text-sm font-medium text-slate-500">
                {product.shortSpec}
              </p>

              {/* Pricing Block */}
              <div className="mt-6 flex flex-wrap items-baseline gap-3 rounded-xl border border-slate-200 bg-[#F5F7FA] p-4">
                <span className="text-3xl font-extrabold text-[#111827] tabular-nums">
                  {formatAED(product.price)}
                </span>
                {product.compareAtPrice && (
                  <span className="text-base text-slate-400 line-through tabular-nums">
                    {formatAED(product.compareAtPrice)}
                  </span>
                )}
                {discount !== null && (
                  <span className="rounded bg-[#DC2626] px-2 py-0.5 text-xs font-bold text-white tabular-nums">
                    Save {discount}%
                  </span>
                )}
                <span className="ml-auto text-xs font-semibold text-emerald-700">
                  {product.stockStatus}
                </span>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-slate-600">
                {product.description}
              </p>

              <ul className="mt-5 space-y-2">
                {product.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0066CC]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7">
                <AddToCartButton product={product} />
              </div>

              {/* Technical Spec Table */}
              <div className="mt-8">
                <h2 className="text-sm font-extrabold uppercase tracking-wider text-[#111827]">
                  Key Technical Specifications
                </h2>
                <dl className="mt-3 divide-y divide-slate-200 rounded-xl border border-slate-200">
                  {Object.entries(product.specs).map(([key, val]) => (
                    <div
                      key={key}
                      className="grid grid-cols-3 gap-4 px-4 py-3 text-xs odd:bg-[#F5F7FA]"
                    >
                      <dt className="font-semibold text-slate-600">{key}</dt>
                      <dd className="col-span-2 font-bold text-[#111827]">{val}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>

          {/* Dedicated Product Description Section for All Products */}
          <section
            aria-labelledby="product-description-heading"
            className="mt-14 rounded-2xl border border-slate-200 bg-[#F5F7FA] p-6 sm:p-10"
          >
            <h2
              id="product-description-heading"
              className="text-xl font-extrabold uppercase tracking-tight text-[#111827] sm:text-2xl"
            >
              Product Description &amp; Overview
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="space-y-4 text-sm leading-relaxed text-slate-700 lg:col-span-7">
                <p>
                  <strong>{product.name}</strong> by <strong>{product.brand}</strong> is supplied directly through 3DPRINTU.AE&apos;s authorized regional distribution hub in <strong>Al-Quoz Industrial Area 1, Dubai</strong>. Engineered for dependable repeatability and clean part quality, this {product.categoryName.toLowerCase()} solution is ready for studios, engineering departments, schools, and commercial workshops across the UAE and GCC.
                </p>
                <p>{product.description}</p>
                <p>
                  Every order includes local UAE technical assistance, genuine spare-part backing from our Dubai warehouse, and official 5% UAE VAT documentation for B2B procurement and LPO purchasing. Delivery estimate: <strong>{product.deliveryEstimate}</strong>.
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#111827]">
                  Why Buy {product.brand} from 3DPRINTU.AE
                </h3>
                <ul className="mt-4 space-y-2.5 text-xs text-slate-700">
                  {product.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0066CC]" />
                      <span>{item}</span>
                    </li>
                  ))}
                  <li className="flex items-start gap-2">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0066CC]" />
                    <span>Direct Al-Quoz showroom pickup or express UAE &amp; GCC courier</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0066CC]" />
                    <span>Authorized {product.brand} regional warranty &amp; spares</span>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Related Products */}
          {related.length > 0 && (
            <section className="mt-14 border-t border-slate-200 pt-12">
              <h2 className="text-xl font-extrabold uppercase tracking-tight text-[#111827]">
                Related {product.categoryName}
              </h2>
              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {related.map((item) => (
                  <ProductCard key={item.id} product={item} />
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </>
  );
}
