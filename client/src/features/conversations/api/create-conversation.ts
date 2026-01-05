import type { Conversation } from "@/features/conversations/types/conversation"
import { useAuth0 } from "@auth0/auth0-react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { createConversation } from "./conversations"

export function useCreateConversation() {
  const queryClient = useQueryClient()
  const { getAccessTokenSilently, user } = useAuth0()

  return useMutation({
    mutationFn: async (productId: number): Promise<Conversation> => {
      const token = await getAccessTokenSilently()

      return createConversation(productId, token)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["conversations", user?.sub],
      })
    },
  })
}
