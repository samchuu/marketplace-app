import { ProductCard } from "@/features/products/components/product-card"
import type { Product } from "@/features/products/types/product"
import { useGetUserProducts } from "../api/get-user-products"
import { ProductSkeleton } from "@/components/product-skeleton"
import { useParams } from "react-router"

export default function UserProfileProducts() {
  const { nickname } = useParams()
  const { data: userProducts, isLoading, isError } = useGetUserProducts(nickname)

  if (isLoading) return <ProductSkeleton count={10} />
  if (isError) return <div className="py-8 text-red-600">Error loading products. Please try again.</div>

  return (
    <>
      {userProducts && userProducts.length > 0 ? (
        <article className="grid gap-6 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 mt-6">
          {userProducts.map((product: Product) => (
            <ProductCard product={product} key={product.id} />
          ))}
        </article>
      ) : (
        <p className="text-gray-500">No products yet.</p>
      )}
    </>
  )
}
