import { useAuth0 } from "@auth0/auth0-react"
import { useMutation } from "@tanstack/react-query"
import { uploadProductImages } from "./upload"

export const useUploadProduct = () => {
  const { getAccessTokenSilently } = useAuth0()

  return useMutation({
    mutationFn: async (files: File[]) => {
      const token = await getAccessTokenSilently()
      return await uploadProductImages(files, token)
    },
  })
}
