import BreadcrumbTrail from "@/components/breadcrumb-trail"
import NotFoundPage from "./not-found-page"
import CategoryProducts from "@/features/categories/components/category-products"
import { useParams } from "react-router"

export default function CategoryPage() {
  const { id } = useParams()
  const categoryId = Number(id)

  if (!id || isNaN(categoryId)) return <NotFoundPage />

  return (
    <>
      <BreadcrumbTrail categoryId={categoryId} />
      <CategoryProducts categoryId={categoryId} />
    </>
  )
}
