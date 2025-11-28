import { useQuery } from "@tanstack/react-query"
import { getProducts } from "./products"

export function useGetProducts() {
  return useQuery({
    queryKey: ["products"],
    queryFn: getProducts,
    select: (products) => [...products].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()),
  })
}
