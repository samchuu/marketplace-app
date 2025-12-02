import { useQuery } from "@tanstack/react-query"
import { getUserProducts } from "./users"
import type { Product } from "@/features/products/types/product"

export function useGetUserProducts(nickname: string | undefined) {
  return useQuery<Product[]>({
    queryKey: ["user products", nickname],
    queryFn: () => getUserProducts(nickname),
    enabled: !!nickname,
  })
}
