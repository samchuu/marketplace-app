import { useEffect } from "react"
import { useQueryClient } from "@tanstack/react-query"
import { useSocket } from "@/lib/socket-provider"

export const useSocketConversations = () => {
  const queryClient = useQueryClient()
  const { socket } = useSocket()

  useEffect(() => {
    if (!socket) return

    const handleConversationUpdated = () => queryClient.invalidateQueries({ queryKey: ["conversations"] })

    socket.on("conversation_updated", handleConversationUpdated)

    return () => {
      socket.off("conversation_updated", handleConversationUpdated)
    }
  }, [socket, queryClient])
}
