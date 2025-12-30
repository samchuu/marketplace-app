import type z from "zod"
import type { conversationsRowSchema } from "./conversations.schema.ts"

export type ConversationsRow = z.infer<typeof conversationsRowSchema>

export interface Conversation {
  id: number
  productId: number
  buyerAuth0Id: string
  sellerAuth0Id: string
  lastMessageAt: string
  createdAt: string
}

export function mapConversation(row: ConversationsRow): Conversation {
  return {
    id: row.id,
    productId: row.product_id,
    buyerAuth0Id: row.buyer_auth0_id,
    sellerAuth0Id: row.seller_auth0_id,
    lastMessageAt: row.last_message_at,
    createdAt: row.created_at,
  }
}
