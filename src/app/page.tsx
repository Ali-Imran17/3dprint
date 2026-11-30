import { HeroCarousel } from "@/components/HeroCarousel";
import { CategoryGrid } from "@/components/CategoryGrid";
import { FeaturedProducts } from "@/components/FeaturedProducts";
import { BrandStrip } from "@/components/BrandStrip";
import { AboutSeoSection } from "@/components/AboutSeoSection";
import { ReviewsCarousel } from "@/components/ReviewsCarousel";
import { TrustPillars } from "@/components/TrustPillars";
import { ScrollReveal } from "@/components/ScrollReveal";

export default function HomePage() {
  return (
    <>
      <HeroCarousel />
      <ScrollReveal>
        <CategoryGrid />
      </ScrollReveal>
      <ScrollReveal delayMs={40}>
        <FeaturedProducts />
      </ScrollReveal>
      <ScrollReveal delayMs={40}>
        <BrandStrip />
      </ScrollReveal>
      <ScrollReveal delayMs={40}>
        <AboutSeoSection />
      </ScrollReveal>
      <ScrollReveal delayMs={40}>
        <ReviewsCarousel />
      </ScrollReveal>
      <TrustPillars />
    </>
  );
}
