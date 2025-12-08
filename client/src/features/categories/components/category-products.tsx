import { ProductCard } from "@/features/products/components/product-card"
import type { Product } from "@/features/products/types/product"
import { ProductSkeleton } from "../../../components/product-skeleton"
import { useGetCategoryProducts } from "../api/get-categories"

interface CategoryProductsProps {
  categoryId: number
}

export default function CategoryProducts({ categoryId }: CategoryProductsProps) {
  const { data: categoryProducts, isLoading, isError, error } = useGetCategoryProducts(categoryId!)

  if (isLoading) return <ProductSkeleton count={10} />
  if (isError) return <div className="text-center mt-10 text-red-500">Error {error.message}</div>
  if (!categoryProducts) return <div>Products not found</div>

  return (
    <article className="grid gap-6 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 mt-8 pb-16">
      {categoryProducts.map((product: Product) => (
        <ProductCard product={product} key={product.id} />
      ))}
    </article>
  )
}
