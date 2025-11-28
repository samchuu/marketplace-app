import { useGetProducts } from "../api/get-products"
import type { Product } from "../types/product"
import { ProductCard } from "./product-card"
import { RecentProductsSliderSkeleton } from "./recent-products-slider-skeleton"

export default function AllProductsGrid() {
  const { data: allProducts, isLoading, isError } = useGetProducts()

  if (isLoading) return <RecentProductsSliderSkeleton />
  if (isError) return <div className="text-red-600">Failed to load products. Please try again later.</div>
  if (!allProducts) return <div className="text-center py-8">No products available</div>

  return (
    <section className="my-16 text-left">
      <h2 className="text-xl md:text-2xl font-semibold mb-4">All Products</h2>
      <article className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 pb-0">
        {allProducts.map((product: Product) => (
          <ProductCard product={product} key={product.id} />
        ))}
      </article>
    </section>
  )
}
