import type z from "zod"
import type { conversationsRowSchema } from "./conversations.schema.ts"

export type ConversationsRow = z.infer<typeof conversationsRowSchema>

export interface Conversation {
  id: number
  productId: number
  productTitle: string
  otherUserNickname: string
  otherUserName: string
  otherAuth0Id: string
  lastMessageAt: string
  otherUserPicture: string
  latestMessagePreview?: string
  latestMessageReadAt?: string | null
  latestMessageSenderAuth0Id?: string | null
  unreadCount: number
}

export type ConversationParticipants = {
  buyerAuth0Id: string
  sellerAuth0Id: string
}

export function mapConversation(row: ConversationsRow): Conversation {
  return {
    id: Number(row.id),
    productId: Number(row.product_id),
    productTitle: row.product_title,
    otherUserNickname: row.other_user_nickname,
    otherUserName: row.other_user_name,
    otherUserPicture: row.other_user_picture,
    otherAuth0Id: row.other_auth0_id,
    lastMessageAt: row.last_message_at,
    latestMessagePreview: row.latest_message,
    latestMessageReadAt: row.latest_message_read_at ?? null,
    latestMessageSenderAuth0Id: row.latest_message_sender_auth0_id ?? null,
    unreadCount: Number(row.unread_count),
  }
}
