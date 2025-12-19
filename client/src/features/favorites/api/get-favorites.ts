import { useAuth0 } from "@auth0/auth0-react"
import { useQuery } from "@tanstack/react-query"
import { getFavorites } from "./favorites"

export function useGetFavoriteIds() {
  const { getAccessTokenSilently, isAuthenticated } = useAuth0()

  return useQuery<Set<number>>({
    queryKey: ["favorites"],
    queryFn: async (): Promise<Set<number>> => {
      const token = await getAccessTokenSilently()
      const products = await getFavorites(token)
      const ids = products.map((p) => p.id)
      return new Set(ids)
    },
    enabled: !!isAuthenticated,
  })
}
