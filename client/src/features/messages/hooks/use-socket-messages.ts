import { useEffect } from "react"
import { useQueryClient } from "@tanstack/react-query"
import { useSocket } from "@/lib/socket-provider"

export const useSocketMessages = (conversationId?: number) => {
  const queryClient = useQueryClient()
  const { socket } = useSocket()

  useEffect(() => {
    if (!conversationId || !socket) return

    socket.emit("join_conversation", conversationId, (res: { success: boolean }) => {
      if (!res.success) console.error("Failed to join conversation:", conversationId, res)
    })

    const handleNewMessage = () => queryClient.invalidateQueries({ queryKey: ["messages", conversationId] })

    socket.on("new_message", handleNewMessage)
    socket.on("messages_read", handleNewMessage)

    return () => {
      socket.emit("leave_conversation", conversationId)
      socket.off("new_message", handleNewMessage)
    }
  }, [conversationId])
}
