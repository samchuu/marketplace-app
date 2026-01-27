import { ProductSkeleton } from "@/components/product-skeleton"
import SearchBar from "@/components/search-bar"
import { useGetProducts } from "@/features/products/api/get-products"
import { ProductCard } from "@/features/products/components/product-card"
import type { Product } from "@/features/products/types/product"
import { useSearchParams } from "react-router"
import NotFoundPage from "./not-found-page"

export default function SearchPage() {
  const [searchParams] = useSearchParams()
  const searchTerm = searchParams.get("q") || ""

  const { data: products = [], isLoading, isError, error } = useGetProducts(searchTerm)

  if (isLoading) return <ProductSkeleton count={10} />
  if (isError) return <div className="text-center mt-10 text-red-500">Error: {error?.message}</div>
  if (products.length === 0) return <NotFoundPage />

  return (
    <div className="pt-6 pb-10 lg:pb-16">
      <div className="lg:hidden pb-6">
        <SearchBar />
      </div>
      <h2 className="font-semibold text-lg">Search results for "{searchTerm}"</h2>
      <article className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 mt-6">
        {products.map((product: Product) => (
          <ProductCard product={product} key={product.id} />
        ))}
      </article>
    </div>
  )
}
