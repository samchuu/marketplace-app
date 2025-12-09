import { api } from "@/lib/api-client"
import type { Product } from "../types/product"

export const getProducts = (q?: string): Promise<Product[]> =>
  api.get<Product[]>("/products", { params: q ? { q } : undefined }).then((res) => res.data)

export const getProduct = (id: number): Promise<Product> => api.get<Product>(`/products/${id}`).then((res) => res.data)

export const addProduct = (formData: FormData, token: string): Promise<Product> =>
  api
    .post<Product>(`/products`, formData, {
      headers: { Authorization: `Bearer ${token}` },
    })
    .then((res) => res.data)

export const editProduct = (id: number, formData: FormData, token: string): Promise<Product> =>
  api
    .put<Product>(`/products/${id}`, formData, {
      headers: { Authorization: `Bearer ${token}` },
    })
    .then((res) => res.data)

export const deleteProduct = (id: number, token: string): Promise<Product> =>
  api
    .delete<Product>(`/products/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
    .then((res) => res.data)
