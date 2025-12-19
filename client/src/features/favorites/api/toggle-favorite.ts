import { useAuth0 } from "@auth0/auth0-react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { addFavoriteProduct, removeFavoriteProduct } from "./favorites"

export const useToggleFavorite = () => {
  const queryClient = useQueryClient()
  const { getAccessTokenSilently, user } = useAuth0()

  const toggleMutation = useMutation({
    mutationFn: async ({ productId, isFavorited }: { productId: number; isFavorited: boolean }) => {
      const token = await getAccessTokenSilently()
      return isFavorited ? removeFavoriteProduct(productId, token) : addFavoriteProduct(productId, token)
    },
    onMutate: async ({ productId, isFavorited }) => {
      await queryClient.cancelQueries({ queryKey: ["favorite-ids", user?.sub] })

      const previousIds = queryClient.getQueryData<number[]>(["favorite-ids", user?.sub])

      queryClient.setQueryData<number[]>(["favorite-ids", user?.sub], (old = []) => {
        return isFavorited ? old.filter((id) => id !== productId) : [...old, productId]
      })

      return { previousIds }
    },
    onError: (_err, _variables, context) => {
      if (context?.previousIds) {
        queryClient.setQueryData(["favorite-ids", user?.sub], context.previousIds)
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["favorite-ids", user?.sub] })
      queryClient.invalidateQueries({ queryKey: ["favorites", user?.sub] })
    },
  })

  const toggleFavorite = (productId: number, isFavorited: boolean) => {
    toggleMutation.mutate({ productId, isFavorited })
  }

  return { toggleFavorite }
}
