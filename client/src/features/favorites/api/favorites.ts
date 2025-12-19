import type { Product } from "@/features/products/types/product"
import { api } from "@/lib/api-client"

export const getFavorites = async (token: string): Promise<Product[]> => {
  if (!token) return []

  const res = await api.get<Product[]>("/favorites", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })

  return res.data
}

export const addFavoriteProduct = async (productId: number, token: string): Promise<void> => {
  await api.post(`/favorites/${productId}`, {}, { headers: { Authorization: `Bearer ${token}` } })
}

export const removeFavoriteProduct = async (productId: number, token: string): Promise<void> => {
  await api.delete(`/favorites/${productId}`, { headers: { Authorization: `Bearer ${token}` } })
}
