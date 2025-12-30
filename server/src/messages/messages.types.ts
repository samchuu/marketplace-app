import type z from "zod"
import type { messagesRowSchema } from "./messages.schema.ts"

export type MessagesRow = z.infer<typeof messagesRowSchema>

export interface Message {
  id: number
  conversationId: number
  senderAuth0Id: string
  content: string
  createdAt: string
}

export function mapMessage(row: MessagesRow): Message {
  return {
    id: row.id,
    conversationId: row.conversation_id,
    senderAuth0Id: row.sender_auth0_id,
    content: row.content,
    createdAt: row.created_at,
  }
}
