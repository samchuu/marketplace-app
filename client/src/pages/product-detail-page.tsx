import BreadcrumbTrail from "@/components/breadcrumb-trail"
import { useDeleteProduct } from "@/features/products/api/delete-product"
import { useGetProduct } from "@/features/products/api/get-products"
import ProductInfo from "@/features/products/components/product-info"
import { useNavigate, useParams } from "react-router"

export default function ProductDetailPage() {
  const params = useParams()
  const id = Number(params.id)
  const navigate = useNavigate()

  const { data: product, isLoading, isError } = useGetProduct(id)
  const deleteProductMutation = useDeleteProduct()

  if (isLoading) return <div className="text-center mt-10">Loading product...</div>
  if (isError) return <div className="text-center mt-10 text-red-500">Error loading data</div>
  if (!product) return <div className="text-center mt-10">Product not found</div>

  const handleDelete = () => deleteProductMutation.mutate(product.id, { onSuccess: () => navigate("/") })

  return (
    <div>
      <BreadcrumbTrail categoryId={product.categoryId} productTitle={product.title} />
      <ProductInfo product={product} onDelete={handleDelete} />
    </div>
  )
}
