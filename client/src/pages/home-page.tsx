import CategorySlider from "@/features/categories/components/category-slider"
import HeroSection from "@/components/hero-section"
import { RecentProductsSlider } from "@/features/products/components/recent-products-slider"

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CategorySlider />
      <RecentProductsSlider />
    </>
  )
}
