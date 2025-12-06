import BreadcrumbTrail from "@/components/breadcrumb-trail"
import { Button } from "@/components/ui/button"
import { useGetProduct } from "@/features/products/api/get-products"
import { Link, useParams } from "react-router"

export default function ProductDetailPage() {
  const params = useParams()
  const id = Number(params.id)

  const { data: product, isLoading, isError } = useGetProduct(id)

  if (isLoading) return <div className="text-center mt-10">Loading product...</div>
  if (isError) return <div className="text-center mt-10 text-red-500">Error loading data</div>
  if (!product) return <div className="text-center mt-10">Product not found</div>

  return (
    <div>
      <BreadcrumbTrail categoryId={product.categoryId} productTitle={product.title} />
      <h1 className="text-2xl font-bold mt-8">{product.title}</h1>
      <p className="mt-2 text-gray-600">{product.description}</p>
      <p className="mt-4 font-semibold">€{product.price}</p>
      <Button className="mt-4">
        <Link to={`/products/${product.id}/edit`}>Edit Product</Link>
      </Button>
    </div>
  )
}
