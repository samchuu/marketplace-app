import { useAuth0 } from "@auth0/auth0-react"
import { useQuery } from "@tanstack/react-query"
import { getFavorites } from "./favorites"
import type { Product } from "@/features/products/types/product"

export function useGetFavorites() {
  const { getAccessTokenSilently, isAuthenticated, user } = useAuth0()

  return useQuery<Product[], Error>({
    queryKey: ["favorites", user?.sub],
    queryFn: async () => {
      const token = await getAccessTokenSilently()
      return getFavorites(token)
    },
    enabled: isAuthenticated,
  })
}
