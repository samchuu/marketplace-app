import BreadcrumbTrail from "@/components/breadcrumb-trail"
import { useGetProduct } from "@/features/products/api/get-products"
import { useParams } from "react-router"

export default function ProductDetailPage() {
  const { id } = useParams()
  const { data: product, isLoading, isError } = useGetProduct(id!)

  if (isLoading) return <div className="text-center mt-10">Loading product...</div>
  if (isError) return <div className="text-center mt-10 text-red-500">Error loading data</div>
  if (!product) return <div className="text-center mt-10">Product not found</div>

  return (
    <div>
      <BreadcrumbTrail categoryId={product.categoryId} productTitle={product.title} />
      <h1 className="text-2xl font-bold mt-8">{product.title}</h1>
      <p className="mt-2 text-gray-600">{product.description}</p>
      <p className="mt-4 font-semibold">€{product.price}</p>
    </div>
  )
}
