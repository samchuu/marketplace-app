import { Swiper, SwiperSlide } from "swiper/react"
import { useGetProducts } from "../api/get-products"
import { Link } from "react-router"

export function RecentProductsSlider() {
  const { data: products, isLoading, isError } = useGetProducts()

  if (isLoading) return <div>Loading products...</div>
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
          <SwiperSlide key={product.id} className="overflow-hidden rounded-lg b-[#F2F3F7]">
            <Link to={`products/${product.id}`} className="bg-gray-50">
              <img src={"https://placehold.co/300x300"} alt="placeholder image" className="w-full rounded-lg" />
              <div className="flex flex-col gap-1">
                <p className="font-bold mt-2">€{product.price}</p>
                <h3 className="text-sm font-medium">{product.title}</h3>
                <p className="text-xs text-gray-600 truncate">{product.description}</p>
              </div>
            </Link>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  )
}
