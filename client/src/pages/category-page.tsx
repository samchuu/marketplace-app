import BreadcrumbTrail from "@/components/breadcrumb-trail"
import { useGetCategories } from "@/features/categories/api/get-categories"
import NotFoundPage from "./not-found-page"
import CategoryProducts from "@/features/categories/components/category-products"
import { useParams } from "react-router"

export default function CategoryPage() {
  const { id } = useParams()
  const categoryId = Number(id)

  const { data: categories, isLoading, isError, error } = useGetCategories()

  if (isLoading) return <div className="text-center mt-10">Loading...</div>
  if (isError) return <div className="text-center mt-10 text-red-500">Error: {error.message}</div>
  if (!id || isNaN(categoryId) || !categories) return <NotFoundPage />

  return (
    <>
      <BreadcrumbTrail categories={categories} categoryId={categoryId} />
      <CategoryProducts categoryId={categoryId} />
    </>
  )
}
