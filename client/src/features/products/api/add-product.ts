import { useAuth0 } from "@auth0/auth0-react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import type { Product } from "../types/product"
import { addProduct } from "./products"
import type { ProductFormData } from "../schema/product-schema"

export const useAddProduct = () => {
  const queryClient = useQueryClient()
  const { getAccessTokenSilently } = useAuth0()

  return useMutation({
    mutationFn: async (formData: ProductFormData): Promise<Product> => {
      const token = await getAccessTokenSilently()
      return addProduct(formData, token)
    },

    // Marks queries as stale → React Query refetches & updates cache
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["products"] }),
  })
}
