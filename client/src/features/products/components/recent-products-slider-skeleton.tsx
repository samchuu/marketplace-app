import { Swiper, SwiperSlide } from "swiper/react"
import { SkeletonProductCard } from "./product-card-skeleton"

export function RecentProductsSliderSkeleton() {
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
        {Array.from({ length: 5 }).map((_, i) => (
          <SwiperSlide key={i}>
            <SkeletonProductCard />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  )
}
