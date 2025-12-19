import { useAuth0 } from "@auth0/auth0-react"
import { useGetFavoriteIds } from "../api/get-favorite-ids"
import { useToggleFavorite } from "../api/toggle-favorite"
import type { Product } from "../../products/types/product"
import { useMemo } from "react"

export function useProductFavorite(product: Product) {
  const { user, isAuthenticated, loginWithRedirect } = useAuth0()
  const { data: favoriteIds } = useGetFavoriteIds()
  const { toggleFavorite } = useToggleFavorite()

  // Convert to Set for O(1) lookup
  const favoriteSet = useMemo(() => new Set(favoriteIds), [favoriteIds])
  const isFavorite = favoriteSet.has(product.id)

  const isProductOwner = isAuthenticated && user?.sub === product.createdByAuth0Id

  const handleToggle = () => {
    if (!isAuthenticated) {
      return loginWithRedirect()
    }
    toggleFavorite(product.id, isFavorite)
  }

  return {
    isFavorite,
    isProductOwner,
    handleToggle,
  }
}
