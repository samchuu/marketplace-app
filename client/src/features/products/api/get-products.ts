import { useQuery } from "@tanstack/react-query"
import { getProducts } from "./products"

export function useGetProducts() {
  return useQuery({
    queryKey: ["products"],
    queryFn: getProducts,
  })
}
