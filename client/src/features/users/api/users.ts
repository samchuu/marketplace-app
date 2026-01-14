import type { Product } from "@/features/products/types/product"
import { api } from "@/lib/api-client"
import { User as Auth0User } from "@auth0/auth0-react"
import type { User } from "../types/user"

export const getUserProducts = async (nickname?: string): Promise<Product[]> => {
  const res = await api.get(`/users/${nickname}/products`)
  return res.data
}

export const getUserProfile = async (nickname?: string): Promise<User> => {
  const res = await api.get(`/users/${nickname}`)
  return res.data
}

export const syncUser = async (user: Auth0User, token: string): Promise<void> => {
  const { name, nickname, email, picture } = user

  await api.post(
    `/users/sync`,
    { name, nickname, email, picture },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  )
}
