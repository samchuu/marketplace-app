import { api } from "@/lib/api-client"
import type { Category } from "../types/category"
import type { Product } from "@/features/products/types/product"

export const getCategories = async (): Promise<Category[]> => {
  const res = await api.get("/categories")
  return res.data
}

export const getCategoryProducts = async (id: number): Promise<Product[]> => {
  const res = await api.get(`/categories/${id}/products`)
  return res.data
}
