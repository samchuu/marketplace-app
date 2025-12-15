import { formatDistanceToNow } from "date-fns"
import type { Product } from "../types/product"

interface ProductDescriptionProps {
  product: Product
}

export default function ProductDescription({ product }: ProductDescriptionProps) {
  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm mt-8 mb-8 lg:mb-16">
      <h3 className="text-sm font-semibold text-gray-700 mb-3">Description</h3>
      <p className="text-gray-600 text-sm leading-relaxed whitespace-pre-line mb-6">{product.description}</p>
      <div className="border-t pt-4 mt-4">
        <h4 className="text-sm font-semibold text-gray-700 mb-3">Additional details</h4>
        <ul className="space-y-2 text-sm text-gray-600">
          <li>
            <span className="font-medium">Condition: </span>
            <span>{product.condition}</span>
          </li>
          <li>
            <span className="font-medium">Posted: </span>
            <span>{formatDistanceToNow(new Date(product.createdAt), { addSuffix: true })}</span>
          </li>
        </ul>
      </div>
    </section>
  )
}
