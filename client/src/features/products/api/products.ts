import { api } from "@/lib/api-client"
import type { ProductFormData } from "../schema/product-schema"
import type { Product } from "../types/product"

export const getProducts = async (q?: string): Promise<Product[]> => {
  const res = await api.get<Product[]>("/products", { params: q ? { q } : undefined })
  return res.data
}

export const getProduct = async (id: number): Promise<Product> => {
  const res = await api.get<Product>(`/products/${id}`)
  return res.data
}

export const addProduct = async (formData: ProductFormData, token: string): Promise<Product> => {
  const res = await api.post<Product>("/products", formData, {
    headers: { Authorization: `Bearer ${token}` },
  })
  return res.data
}

export const editProduct = async (id: number, formData: ProductFormData, token: string): Promise<Product> => {
  const res = await api.put<Product>(`/products/${id}`, formData, {
    headers: { Authorization: `Bearer ${token}` },
  })
  return res.data
}

export const updateProductStatus = async (id: number, status: string, token: string, soldToAuth0Id?: string) => {
  const res = await api.patch<Product>(
    `/products/${id}/status`,
    { status, soldToAuth0Id },
    {
      headers: { Authorization: `Bearer ${token}` },
    },
  )
  return res.data
}

export const deleteProduct = async (id: number, token: string): Promise<Product> => {
  const res = await api.delete<Product>(`/products/${id}`, {
    headers: { Authorization: `Bearer ${token}` },
  })
  return res.data
}

export const deleteProductImage = async (id: number, imageKey: string, token: string): Promise<Product> => {
  const res = await api.delete(`/products/${id}/images/${imageKey}`, {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  })
  return res.data
}
