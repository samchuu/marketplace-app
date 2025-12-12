import { useAuth0 } from "@auth0/auth0-react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import type { Product } from "../types/product"
import { editProduct } from "./products"
import type { ProductFormData } from "../schema/product-schema"

export const useEditProduct = () => {
  const queryClient = useQueryClient()
  const { getAccessTokenSilently } = useAuth0()

  return useMutation({
    mutationFn: async ({ id, formData }: { id: number; formData: ProductFormData }): Promise<Product> => {
      const token = await getAccessTokenSilently()
      return editProduct(id, formData, token)
    },

    onSuccess: (_, { id }) => queryClient.invalidateQueries({ queryKey: ["product", id] }),
  })
}
