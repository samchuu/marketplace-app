import { useQuery } from "@tanstack/react-query"
import { useAuth0 } from "@auth0/auth0-react"
import { getConversationMessages } from "./messages"

export function useGetConversationMessages(conversationId?: number) {
  const { getAccessTokenSilently, isAuthenticated } = useAuth0()

  return useQuery({
    queryKey: ["messages", conversationId],
    queryFn: async () => {
      if (!conversationId) throw new Error("conversationId is required")

      const token = await getAccessTokenSilently()
      return getConversationMessages(token, conversationId)
    },
    enabled: isAuthenticated && !!conversationId,
  })
}
