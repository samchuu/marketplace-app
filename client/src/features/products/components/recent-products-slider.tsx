import { Swiper, SwiperSlide } from "swiper/react"
import { useGetRecentProducts } from "../api/get-recent-products"
import { ProductCard } from "./product-card"
import { RecentProductsSliderSkeleton } from "./recent-products-slider-skeleton"

export function RecentProductsSlider() {
  const { data: products, isLoading, isError } = useGetRecentProducts()

  if (isLoading) return <RecentProductsSliderSkeleton />
  if (isError) return <div className="text-red-600">Failed to load products. Please try again later.</div>
  if (!products) return <div className="text-center py-8">No products available</div>

  return (
    <section className="my-16 text-left">
      <h2 className="text-xl md:text-2xl font-semibold mb-4">Recently Added</h2>
      <Swiper
        spaceBetween={20}
        slidesPerView={1.5}
        breakpoints={{
          640: { slidesPerView: 3 },
          1024: { slidesPerView: 4 },
          1280: { slidesPerView: 5 },
        }}
      >
        {products.map((product) => (
          <SwiperSlide key={product.id}>
            <ProductCard product={product} />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  )
}
