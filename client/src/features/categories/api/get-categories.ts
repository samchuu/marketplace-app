import { useQuery } from "@tanstack/react-query"
import { getCategories, getCategory, getCategoryProducts } from "./categories"
import type { Product } from "@/features/products/types/product"
import type { Category } from "../types/category"

export function useGetCategories() {
  return useQuery<Category[]>({
    queryKey: ["categories"],
    queryFn: getCategories,
  })
}

export function useGetCategory(id: string) {
  return useQuery<Category>({
    queryKey: ["categories"],
    queryFn: () => getCategory(id),
  })
}

export function useGetCategoryProducts(id: number) {
  return useQuery<Product[]>({
    queryKey: ["category", id],
    queryFn: () => getCategoryProducts(id),
    enabled: !!id,
  })
}
