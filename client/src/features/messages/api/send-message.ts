import { useAuth0 } from "@auth0/auth0-react"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { sendMessage } from "./messages"

export function useSendMessage(conversationId: number) {
  const queryClient = useQueryClient()
  const { getAccessTokenSilently } = useAuth0()

  return useMutation({
    mutationFn: async (content: string) => {
      const token = await getAccessTokenSilently()
      return sendMessage(token, conversationId, content)
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["messages", conversationId] }),
  })
}
