import { Link } from "react-router"
import type { Product } from "../types/product"
import { Swiper, SwiperSlide } from "swiper/react"
import { Pagination } from "swiper/modules"

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link to={`/products/${product.id}`}>
      <Swiper
        pagination={{
          dynamicBullets: true,
        }}
        modules={[Pagination]}
      >
        {product.imageUrls?.map((img, i) => {
          return (
            <SwiperSlide key={i} className="w-full aspect-square overflow-hidden rounded-lg">
              <img
                loading="lazy"
                src={img}
                alt={product.title}
                className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
              />
            </SwiperSlide>
          )
        })}
      </Swiper>
      <div className="flex flex-col gap-1">
        <p className="font-bold mt-2">€{product.price}</p>
        <h3 className="text-sm font-medium">{product.title}</h3>
        <p className="text-xs text-gray-600 truncate">{product.description}</p>
      </div>
    </Link>
  )
}
