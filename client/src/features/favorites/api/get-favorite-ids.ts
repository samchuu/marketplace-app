import { useAuth0 } from "@auth0/auth0-react"
import { useQuery } from "@tanstack/react-query"
import { getFavorites } from "./favorites"

export function useGetFavoriteIds() {
  const { getAccessTokenSilently, isAuthenticated, user } = useAuth0()

  return useQuery<number[], Error>({
    queryKey: ["favorite-ids", user?.sub],
    queryFn: async () => {
      const token = await getAccessTokenSilently()
      const products = await getFavorites(token)
      return products.map((p) => p.id)
    },
    enabled: isAuthenticated,
  })
}
