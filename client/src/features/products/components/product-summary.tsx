import { BadgeCheck } from "lucide-react"
import type { Product } from "../types/product"

interface ProductSummaryProps {
  product: Product
}

export default function ProductSummary({ product }: ProductSummaryProps) {
  return (
    <>
      <p className="mt-1 text-sm font-medium text-gray-500">{product.brand}</p>
      <h2 className="text-2xl font-bold leading-tight sm:text-3xl">{product.title}</h2>
      <p className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 mt-2 text-xs font-medium text-emerald-700">
        <BadgeCheck size={14} />
        Condition: {product.condition}
      </p>
      <p className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">€{product.price}</p>
    </>
  )
}
