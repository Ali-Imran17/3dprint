import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { CATEGORIES, getCategoryBySlug } from "@/data/categories";
import { getProductsByCategory } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { TrustPillars } from "@/components/TrustPillars";
import { JsonLd } from "@/components/JsonLd";
import { SITE_CONFIG } from "@/data/site";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return CATEGORIES.filter((c) => c.slug !== "services").map((cat) => ({
    slug: cat.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) return {};

  return {
    title: category.seoTitle,
    description: category.seoDescription,
    alternates: {
      canonical: `/category/${category.slug}`,
    },
    openGraph: {
      title: category.seoTitle,
      description: category.seoDescription,
      images: [{ url: category.image, width: 640, height: 640 }],
    },
  };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();

  const items = getProductsByCategory(category.slug);

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_CONFIG.url,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: category.name,
        item: `${SITE_CONFIG.url}/category/${category.slug}`,
      },
    ],
  };

  return (
    <>
      <JsonLd data={breadcrumbSchema} />

      {/* Category Header */}
      <section className="bg-[#111827] text-white border-b border-slate-800">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-1.5 text-xs text-slate-400">
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="font-semibold text-white">{category.name}</span>
          </nav>

          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
            <div className="md:col-span-8">
              <h1 className="text-3xl font-extrabold uppercase tracking-tight text-white sm:text-4xl">
                {category.name} in Dubai, UAE
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300">
                {category.description}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {category.featuredTags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-slate-700 bg-slate-900 px-3 py-1 text-xs font-semibold text-slate-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <div className="md:col-span-4 flex justify-start md:justify-end">
              <div className="relative h-40 w-40 overflow-hidden rounded-2xl border border-slate-700 bg-[#F5F7FA]">
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  sizes="160px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Cluster Grid */}
      <section className="bg-[#F5F7FA] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-lg font-extrabold uppercase tracking-tight text-[#111827]">
              Showing {items.length} Curated {category.name}
            </h2>
            <Link
              href="/quote"
              className="text-xs font-bold uppercase tracking-wider text-[#0066CC] hover:underline"
            >
              Need B2B Bulk Quote? →
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {items.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {/* Related Category Clusters for Internal SEO Linking */}
          <div className="mt-14 border-t border-slate-200 pt-10">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#111827]">
              Explore Other Fabrication Clusters
            </h3>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {CATEGORIES.filter((c) => c.slug !== category.slug).map((other) => (
                <Link
                  key={other.slug}
                  href={other.href ?? `/category/${other.slug}`}
                  className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:border-[#0066CC] hover:text-[#0066CC] transition-colors"
                >
                  {other.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <TrustPillars />
    </>
  );
}
