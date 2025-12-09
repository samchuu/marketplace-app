import { Button } from "@/components/ui/button"
import { Link } from "react-router"
import type { Product } from "../types/product"

interface ProductInfoProps {
  product: Product
  onDelete: () => void
}

export default function ProductInfo({ product, onDelete }: ProductInfoProps) {
  return (
    <>
      <h1 className="text-2xl font-bold mt-8">{product.title}</h1>
      <p className="mt-2 text-gray-600">{product.description}</p>
      <p className="mt-4 font-semibold">€{product.price}</p>
      <Button className="mt-4 block">
        <Link to={`/products/${product.id}/edit`}>Edit Product</Link>
      </Button>
      <Button onClick={onDelete} className="mt-2 bg-red-500">
        Delete Product
      </Button>
    </>
  )
}
