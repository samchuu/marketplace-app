import { api } from "@/lib/api-client"

export const getUserProducts = (nickname?: string) => api.get(`/users/${nickname}/products`).then((res) => res.data)
export const getUserProfile = (nickname?: string) => api.get(`/users/${nickname}`).then((res) => res.data)
