import type z from "zod"
import type { messagesRowSchema } from "./messages.schema.ts"

export type MessagesRow = z.infer<typeof messagesRowSchema>

export interface Message {
  id: number
  conversationId: number
  content: string
  createdAt: string
  isMine: boolean
  readAt?: string | null
}

export function mapMessage(row: MessagesRow, currentAuth0Id: string): Message {
  return {
    id: Number(row.id),
    conversationId: Number(row.conversation_id),
    content: row.content,
    createdAt: row.created_at,
    isMine: row.sender_auth0_id === currentAuth0Id,
    readAt: row.read_at,
  }
}
