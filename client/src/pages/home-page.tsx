import CategorySlider from "@/features/categories/components/category-slider"
import HeroSection from "@/components/hero-section"
import { RecentProductsSlider } from "@/features/products/components/recent-products-slider"
import AllProductsGrid from "@/features/products/components/all-products-grid"

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CategorySlider />
      <RecentProductsSlider />
      <AllProductsGrid />
    </>
  )
}
