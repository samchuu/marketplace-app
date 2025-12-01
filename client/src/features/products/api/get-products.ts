import { useQuery } from "@tanstack/react-query"
import { getProduct, getProducts } from "./products"
import type { Product } from "../types/product"

export function useGetProducts() {
  return useQuery({
    queryKey: ["products"],
    queryFn: getProducts,
  })
}

export function useGetProduct(id: string) {
  return useQuery<Product>({
    queryKey: ["product", id],
    queryFn: () => getProduct(id),
    enabled: !!id,
  })
}
