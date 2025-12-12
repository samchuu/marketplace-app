import { useAuth0 } from "@auth0/auth0-react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import type { Product } from "../types/product"
import { deleteProductImage } from "./products"

export const useDeleteProductImage = () => {
  const queryClient = useQueryClient()
  const { getAccessTokenSilently } = useAuth0()

  return useMutation({
    mutationFn: async ({ id, imageKey }: { id: number; imageKey: string }): Promise<Product> => {
      const token = await getAccessTokenSilently()
      return deleteProductImage(id, imageKey, token)
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["products"] }),
  })
}
