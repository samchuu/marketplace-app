import { useAuth0 } from "@auth0/auth0-react"
import { useGetFavoriteIds } from "../api/get-favorites"
import { useToggleFavorite } from "../api/toggle-favorite"
import type { Product } from "../../products/types/product"

export function useProductFavorite(product: Product) {
  const { user, isAuthenticated, loginWithRedirect } = useAuth0()
  const { data: favoriteIds } = useGetFavoriteIds()
  const { toggleFavorite } = useToggleFavorite()

  const isFavorite = favoriteIds?.has(product.id) || false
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
