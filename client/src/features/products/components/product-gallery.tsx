import { Badge } from "@/components/ui/badge"
import type { Product } from "../types/product"
import { Bookmark, Handshake } from "lucide-react"
import { capitalize } from "@/lib/utils"

interface ProductGalleryProps {
  product: Product
}

export default function ProductGallery({ product }: ProductGalleryProps) {
  const images = product.imageUrls

  if (!images || images.length === 0) return null

  return (
    <div className="flex-1/6 flex flex-col gap-4 relative">
      {product.status !== "available" && (
        <Badge
          className={`text-black absolute top-2 left-2 px-6 py-1.5 text-sm font-semibold ${product.status === "reserved" ? "bg-blue-300" : "bg-red-300"}`}
        >
          {capitalize(product.status)}
          {product.status === "reserved" ? <Bookmark /> : <Handshake />}
        </Badge>
      )}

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
