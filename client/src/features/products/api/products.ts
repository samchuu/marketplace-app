import { api } from "@/lib/api-client"
import type { Product } from "../types/product"

export const getProducts = (q?: string) => api.get<Product[]>("/products", { params: q ? { q } : undefined }).then((res) => res.data)

export const getProduct = (id: string) => api.get<Product>(`/products/${id}`).then((res) => res.data)

export const addProduct = (formData: FormData, token: string): Promise<Product> =>
  api
    .post<Product>(`/products`, formData, {
      headers: { Authorization: `Bearer ${token}` },
    })
    .then((res) => res.data)
