import { useAuth0 } from "@auth0/auth0-react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import type { Product } from "../types/product"
import { deleteProduct } from "./products"

export const useDeleteProduct = () => {
  const queryClient = useQueryClient()
  const { getAccessTokenSilently } = useAuth0()

  return useMutation({
    mutationFn: async (id: number): Promise<Product> => {
      const token = await getAccessTokenSilently()
      return deleteProduct(id, token)
    },

    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["products"] }),
  })
}
