import BreadcrumbTrail from "@/components/breadcrumb-trail"
import { useGetProduct } from "@/features/products/api/get-products"
import ProductDescription from "@/features/products/components/product-description"
import ProductGallery from "@/features/products/components/product-gallery"
import ProductInfo from "@/features/products/components/product-info"
import { useParams } from "react-router"

export default function ProductDetailPage() {
  const params = useParams()
  const id = Number(params.id)

  const { data: product, isLoading, isError } = useGetProduct(id)

  if (isLoading) return <div className="text-center mt-10">Loading product...</div>
  if (isError) return <div className="text-center mt-10 text-red-500">Error loading data</div>
  if (!product) return <div className="text-center mt-10">Product not found</div>

  return (
    <>
      <BreadcrumbTrail categoryId={product.categoryId} productTitle={product.title} />
      <div className="flex flex-col gap-8 lg:flex-row mt-8">
        <ProductGallery product={product} />
        <ProductInfo product={product} />
      </div>
      <ProductDescription product={product} />
    </>
  )
}
