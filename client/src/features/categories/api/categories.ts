import { api } from "@/lib/api-client"
import type { Category } from "../types/category"
import type { Product } from "@/features/products/types/product"

export const getCategories = () => api.get<Category[]>("/categories").then((res) => res.data)

export const getCategory = (id: string) => api.get<Category>(`/categories/${id}`).then((res) => res.data)

export const getCategoryProducts = (id: number) => api.get<Product[]>(`/categories/${id}/products`).then((res) => res.data)
