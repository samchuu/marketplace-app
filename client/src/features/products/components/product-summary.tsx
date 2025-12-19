import { BadgeCheck, Heart } from "lucide-react"
import { useProductFavorite } from "../../favorites/hooks/use-product-favorite"
import type { Product } from "../types/product"

interface ProductSummaryProps {
  product: Product
}

export default function ProductSummary({ product }: ProductSummaryProps) {
  const { isFavorite, isProductOwner, handleToggle } = useProductFavorite(product)

  return (
    <>
      <div className="flex justify-between items-center">
        <p className="mt-1 text-sm font-medium text-gray-500">{product.brand}</p>
        {!isProductOwner && (
          <Heart
            aria-label="favorite icon"
            size={24}
            className={`cursor-pointer transition-all duration-300 ease-out transform ${
              isFavorite ? "fill-red-500 stroke-red-500" : "fill-none stroke-gray-400 hover:stroke-red-500"
            }`}
            onClick={handleToggle}
          />
        )}
      </div>
      <h2 className="text-2xl font-bold leading-tight sm:text-3xl">{product.title}</h2>
      <p className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 mt-2 text-xs font-medium text-emerald-700">
        <BadgeCheck size={14} />
        Condition: {product.condition}
      </p>
      <p className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">€{product.price}</p>
    </>
  )
}
