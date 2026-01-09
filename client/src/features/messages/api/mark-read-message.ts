import { useAuth0 } from "@auth0/auth0-react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { markAsRead } from "./messages"

export const useMarkAsRead = (conversationId: number) => {
  const queryClient = useQueryClient()
  const { getAccessTokenSilently } = useAuth0()

  return useMutation({
    mutationFn: async () => {
      const token = await getAccessTokenSilently()
      return markAsRead(token, conversationId)
    },
    onSuccess: async () => {
      queryClient.invalidateQueries({ queryKey: ["messages", conversationId] })
    },
  })
}
