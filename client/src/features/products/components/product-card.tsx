import { Link } from "react-router"
import type { Product } from "../types/product"

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link to={`/products/${product.id}`}>
      <img src={"https://placehold.co/300x300"} alt="placeholder image" className="w-full rounded-lg max-w-xs" />
      <div className="flex flex-col gap-1">
        <p className="font-bold mt-2">€{product.price}</p>
        <h3 className="text-sm font-medium">{product.title}</h3>
        <p className="text-xs text-gray-600 truncate">{product.description}</p>
      </div>
    </Link>
  )
}
