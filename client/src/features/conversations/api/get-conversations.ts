import { useQuery } from "@tanstack/react-query"
import type { Conversation } from "../types/conversation"
import { getConversations } from "./conversations"
import { useAuth0 } from "@auth0/auth0-react"

export function useGetConversations() {
  const { getAccessTokenSilently, isAuthenticated } = useAuth0()

  return useQuery<Conversation[]>({
    queryKey: ["conversations"],
    queryFn: async () => {
      const token = await getAccessTokenSilently()
      return getConversations(token)
    },
    enabled: isAuthenticated,
  })
}
