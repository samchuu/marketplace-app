import { useQuery } from "@tanstack/react-query"
import { getCategories, getCategoryProducts } from "./categories"
import type { Product } from "@/features/products/types/product"
import type { Category } from "../types/category"

export function useGetCategories() {
  return useQuery<Category[]>({
    queryKey: ["categories"],
    queryFn: getCategories,
  })
}

export function useGetCategoryProducts(id: number) {
  return useQuery<Product[]>({
    queryKey: ["category", id],
    queryFn: () => getCategoryProducts(id),
    enabled: !!id,
  })
}
