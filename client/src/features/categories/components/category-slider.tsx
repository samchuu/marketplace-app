import { useGetCategories } from "../api/get-categories"
import CategoryCard from "./category-card"
import { Swiper, SwiperSlide } from "swiper/react"

export default function CategorySlider() {
  const { data: categories, isLoading, isError } = useGetCategories()

  if (isLoading) return <div>Loading...</div>
  if (isError) return <div className="text-red-600">Failed to load categories. Please try again later.</div>
  if (!categories) return <div className="text-center py-8">No categories available</div>

  const topLevelCategories = categories.filter((cat) => cat.parentId === null)

  return (
    <section className="my-8 max-w-7xl mx-auto">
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
        {topLevelCategories.map((cat) => (
          <SwiperSlide key={cat.id} className="overflow-hidden rounded-lg">
            <CategoryCard name={cat.name} id={cat.id} slug={cat.slug} />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  )
}
