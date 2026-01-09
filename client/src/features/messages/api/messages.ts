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

export const sendMessage = async (token: string, conversationId: number, content: string): Promise<Message> => {
  const res = await api.post(
    `/conversations/${conversationId}/messages`,
    { content },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  )
  return res.data
}

export const markAsRead = async (token: string, conversationId: number): Promise<void> => {
  await api.patch(
    `/conversations/${conversationId}/messages/read`,
    {},
    {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  )
}
