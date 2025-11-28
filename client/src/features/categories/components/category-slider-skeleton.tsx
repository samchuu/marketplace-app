import { Swiper, SwiperSlide } from "swiper/react"
import { SkeletonCard } from "./category-card-skeleton"

export function CategorySliderSkeleton() {
  return (
    <section className="my-8">
      <h2 className="text-2xl font-semibold mb-4 text-left">Browse Categories</h2>
      <Swiper
        spaceBetween={10}
        slidesPerView={1}
        breakpoints={{
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
          1280: { slidesPerView: 4 },
        }}
      >
        {Array.from({ length: 4 }).map((_, i) => (
          <SwiperSlide key={i}>
            <SkeletonCard />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  )
}
