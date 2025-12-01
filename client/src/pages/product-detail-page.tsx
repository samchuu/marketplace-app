import BreadcrumbTrail from "@/components/breadcrumb-trail"
import { useGetCategories } from "@/features/categories/api/get-categories"
import { useGetProduct } from "@/features/products/api/get-products"
import { useParams } from "react-router"

export default function ProductDetailPage() {
  const { id } = useParams()
  const { data: product, isLoading: productLoading, isError: productError } = useGetProduct(id!)
  const { data: categories, isLoading: categoriesLoading, isError: categoriesError } = useGetCategories()

  if (productLoading || categoriesLoading) return <div className="text-center mt-10">Loading...</div>
  if (productError || categoriesError) return <div className="text-center mt-10 text-red-500">Error loading data</div>
  if (!product || !categories) return <div className="text-center mt-10">Data not found</div>

  return (
    <div>
      <BreadcrumbTrail categories={categories} categoryId={product.categoryId} productTitle={product.title} />
      <h1 className="text-2xl font-bold mt-8">{product.title}</h1>
      <p className="mt-2 text-gray-600">{product.description}</p>
      <p className="mt-4 font-semibold">€{product.price}</p>
    </div>
  )
}
