import { ProductCardSkeleton } from "@/features/products/components/product-card-skeleton"

export function CategoryProductsSkeleton() {
  return (
    <article className="grid gap-6 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 mt-8">
      {Array.from({ length: 10 }).map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </article>
  )
}
