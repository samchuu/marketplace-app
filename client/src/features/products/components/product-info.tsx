import type { Product } from "../types/product"
import ProductSummary from "./product-summary"
import ProductActions from "./product-actions"
import ProductSeller from "./product-seller"

interface ProductInfoProps {
  product: Product
  onDelete: () => void
}

export default function ProductInfo({ product, onDelete }: ProductInfoProps) {
  return (
    <div className="flex-1 flex flex-col gap-6">
      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
        <ProductSummary product={product} />
        <ProductActions product={product} onDelete={onDelete} />
      </div>
      <ProductSeller owner={product.owner} />
    </div>
  )
}
