import { useQuery } from "@tanstack/react-query"
import { getProduct, getProducts } from "./products"
import type { Product } from "../types/product"

export function useGetProducts(q?: string) {
  return useQuery({
    queryKey: ["products", q],
    queryFn: () => getProducts(q),
  })
}

export function useGetProduct(id?: number) {
  return useQuery<Product>({
    queryKey: ["product", id],
    queryFn: () => getProduct(id!),
    enabled: !!id,
  })
}
