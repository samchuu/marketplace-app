import { useAuth0 } from "@auth0/auth0-react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { addFavoriteProduct, removeFavoriteProduct } from "./favorites"

export const useToggleFavorite = () => {
  const queryClient = useQueryClient()
  const { getAccessTokenSilently } = useAuth0()

  const toggleMutation = useMutation({
    mutationFn: async ({ productId, isFavorited }: { productId: number; isFavorited: boolean }) => {
      const token = await getAccessTokenSilently()
      return isFavorited ? removeFavoriteProduct(productId, token) : addFavoriteProduct(productId, token)
    },
    onMutate: async ({ productId, isFavorited }) => {
      await queryClient.cancelQueries({ queryKey: ["favorites"] })
      const previousFavorites = queryClient.getQueryData<Set<number>>(["favorites"])

      queryClient.setQueryData<Set<number>>(["favorites"], (old = new Set()) => {
        const newSet = new Set(old)
        isFavorited ? newSet.delete(productId) : newSet.add(productId)
        return newSet
      })

      return { previousFavorites }
    },
    onError: (_err, _variables, context) => {
      if (context?.previousFavorites) {
        queryClient.setQueryData(["favorites"], context.previousFavorites)
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["favorites"] })
    },
  })

  const toggleFavorite = (productId: number, isFavorited: boolean) => {
    toggleMutation.mutate({ productId, isFavorited })
  }

  return { toggleFavorite }
}
