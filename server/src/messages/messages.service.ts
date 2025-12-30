import { pool } from "../db/db.ts"
import { mapMessage, type Message } from "./messages.types.ts"

// Get messages for a conversation (only if user is part of it)
export async function getMessages(conversationId: number, auth0Id: string): Promise<Message[]> {
  // Ensure user is buyer or seller
  const conversationCheck = await pool.query(`SELECT * FROM conversations WHERE id=$1 AND ($2 = buyer_auth0_id OR $2 = seller_auth0_id)`, [
    conversationId,
    auth0Id,
  ])

  if (!conversationCheck.rows[0]) throw new Error("Conversation not found or access denied")

  const messages = await pool.query(`SELECT * FROM messages WHERE conversation_id=$1 ORDER BY created_at ASC`, [conversationId])

  return messages.rows.map(mapMessage)
}

// Send a message
export async function sendMessage(conversationId: number, senderAuth0Id: string, content: string): Promise<Message> {
  // Validate user is part of conversation
  const conversationCheck = await pool.query(`SELECT * FROM conversations WHERE id=$1 AND ($2 = buyer_auth0_id OR $2 = seller_auth0_id)`, [
    conversationId,
    senderAuth0Id,
  ])

  if (!conversationCheck.rows[0]) throw new Error("Conversation not found or access denied")

  // Insert message
  const inserted = await pool.query(
    `INSERT INTO messages (conversation_id, sender_auth0_id, content)
     VALUES ($1, $2, $3)
     RETURNING *`,
    [conversationId, senderAuth0Id, content],
  )

  // Update conversation last_message_at
  await pool.query(`UPDATE conversations SET last_message_at=NOW() WHERE id=$1`, [conversationId])

  return mapMessage(inserted.rows[0])
}
