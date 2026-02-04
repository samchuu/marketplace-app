import { useAuth0 } from "@auth0/auth0-react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { updateProductStatus } from "./products"
import type { Product, ProductStatus } from "../types/product"

export const useUpdateProductStatus = () => {
  const queryClient = useQueryClient()
  const { getAccessTokenSilently } = useAuth0()

  return useMutation({
    mutationFn: async ({ id, status, soldToAuth0Id }: { id: number; status: ProductStatus; soldToAuth0Id?: string }): Promise<Product> => {
      const token = await getAccessTokenSilently()
      return updateProductStatus(id, status, token, soldToAuth0Id)
    },

    onSuccess: (_, { id }) => queryClient.invalidateQueries({ queryKey: ["product", id] }),
  })
}
