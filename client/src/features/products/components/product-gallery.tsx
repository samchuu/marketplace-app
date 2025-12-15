import type { Product } from "../types/product"

interface ProductGalleryProps {
  product: Product
}

export default function ProductGallery({ product }: ProductGalleryProps) {
  const images = product.imageUrls

  if (!images || images.length === 0) return null

  return (
    <div className="flex-1/6 flex flex-col gap-4">
      <img src={images[0]} alt={product.title} className="w-full max-h-[599px] object-cover rounded-xl" />

      {images.length > 1 && (
        <div className="grid grid-cols-4 gap-2 md:gap-4">
          {images.slice(1).map((image, i) => (
            <img key={i} src={image} alt={product.title} className="w-full h-24 lg:h-40 object-cover rounded-xl" />
          ))}
        </div>
      )}
    </div>
  )
}
