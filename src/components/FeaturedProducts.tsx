import { PRODUCTS } from "@/data/products";
import { ProductCatalogBrowser } from "@/components/ProductCatalogBrowser";

export function FeaturedProducts() {
  return (
    <section
      id="featured-products"
      aria-label="Featured Hardware & Materials"
      className="bg-[#F5F7FA] py-14 sm:py-16 border-y border-slate-200"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ProductCatalogBrowser
          products={PRODUCTS}
          heading="Featured Hardware & Materials"
          showCategoryFilter
        />
      </div>
    </section>
  );
}
