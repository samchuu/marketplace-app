import { api } from "@/lib/api-client"
import type { Conversation } from "../types/conversation"

export const getConversations = async (token: string): Promise<Conversation[]> => {
  const res = await api.get("/conversations", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })
  return res.data
}
