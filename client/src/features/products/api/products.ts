import { api } from "@/lib/api-client"
import type { ProductFormData } from "../schema/product-schema"
import type { Product } from "../types/product"

export const getProducts = (q?: string): Promise<Product[]> =>
  api.get<Product[]>("/products", { params: q ? { q } : undefined }).then((res) => res.data)

export const getProduct = (id: number): Promise<Product> => api.get<Product>(`/products/${id}`).then((res) => res.data)

export const addProduct = (formData: ProductFormData, token: string): Promise<Product> =>
  api
    .post<Product>(`/products`, formData, {
      headers: { Authorization: `Bearer ${token}` },
    })
    .then((res) => res.data)

export const editProduct = (id: number, formData: ProductFormData, token: string): Promise<Product> =>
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

export const deleteProductImage = async (id: number, imageKey: string, token: string): Promise<Product> => {
  const response = await api.delete(`/products/${id}/images/${imageKey}`, {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  })

  return response.data
}
