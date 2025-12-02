import { ProductCardSkeleton } from "@/components/product-card-skeleton"

interface ProductSkeletonProps {
  count: number
}

export function ProductSkeleton({ count }: ProductSkeletonProps) {
  return (
    <article data-testid="product-card-skeleton" className="grid gap-6 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 mt-16">
      {Array.from({ length: count }).map((_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </article>
  )
}
