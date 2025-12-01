import { api } from "@/lib/api-client"
import type { Product } from "../types/product"

export const getProducts = () => api.get<Product[]>("/products").then((res) => res.data)
export const getProduct = (id: string) => api.get<Product>(`/products/${id}`).then((res) => res.data)
