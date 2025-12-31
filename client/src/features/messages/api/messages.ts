import { api } from "@/lib/api-client"
import type { Message } from "../types/message"

export const getConversationMessages = async (token: string, conversationId: number): Promise<Message[]> => {
  const res = await api.get(`/conversations/${conversationId}/messages`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })
  return res.data
}
