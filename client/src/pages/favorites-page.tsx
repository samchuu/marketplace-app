import EmptyView from "@/components/empty-view"
import { ProductSkeleton } from "@/components/product-skeleton"
import { useGetFavorites } from "@/features/favorites/api/get-favorites"
import { ProductCard } from "@/features/products/components/product-card"
import type { Product } from "@/features/products/types/product"

export default function FavoritesPage() {
  const { data: favoriteProducts, isLoading, isError, error } = useGetFavorites()

  if (isLoading) return <ProductSkeleton count={10} />
  if (isError) return <div className="text-center mt-10 text-red-500">Error {error.message}</div>
  if (!favoriteProducts || favoriteProducts.length === 0) {
    return <EmptyView title="You haven’t saved any products yet." description="Once you save a product, it will appear here." />
  }

  return (
    <div className="mt-6 pb-10 lg:pb-16">
      <h2 className="font-semibold text-lg">Your Favorites</h2>
      <article className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 mt-6">
        {favoriteProducts?.map((product: Product) => (
          <ProductCard product={product} key={product.id} />
        ))}
      </article>
    </div>
  )
}
