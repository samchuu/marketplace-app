import { pool } from "../db/db.ts"
import { mapConversation, type Conversation, type ConversationParticipants } from "./conversations.types.ts"
import { getProductById } from "../products/products.service.ts"

// Get all conversations for a user
export async function getConversationsByUser(auth0Id: string): Promise<Conversation[]> {
  const result = await pool.query(
    `
    SELECT 
      c.id AS id,
      c.product_id,
      p.title AS product_title,
      CASE WHEN c.buyer_auth0_id = $1 THEN seller.nickname ELSE buyer.nickname END AS other_user_nickname,
      CASE WHEN c.buyer_auth0_id = $1 THEN seller.name ELSE buyer.name END AS other_user_name,
      CASE WHEN c.buyer_auth0_id = $1 THEN seller.picture ELSE buyer.picture END AS other_user_picture,
      CASE WHEN c.buyer_auth0_id = $1 THEN seller.auth0_id ELSE buyer.auth0_id END AS other_auth0_id,
      c.last_message_at,
      m.content AS latest_message,
      m.read_at AS latest_message_read_at,
      m.sender_auth0_id AS latest_message_sender_auth0_id,
    (SELECT COUNT(*) 
    FROM messages msg 
    WHERE msg.conversation_id = c.id 
       AND msg.read_at IS NULL 
       AND msg.sender_auth0_id != $1
    ) AS unread_count
    FROM conversations c
    JOIN products p ON p.id = c.product_id
    JOIN users buyer ON buyer.auth0_id = c.buyer_auth0_id
    JOIN users seller ON seller.auth0_id = c.seller_auth0_id
    LEFT JOIN LATERAL (
    SELECT content, read_at, sender_auth0_id 
    FROM messages 
    WHERE conversation_id = c.id 
    ORDER BY created_at DESC 
    LIMIT 1
    ) m ON true
    WHERE c.buyer_auth0_id = $1 OR c.seller_auth0_id = $1
    ORDER BY c.last_message_at DESC
    `,
    [auth0Id],
  )
  return result.rows.map(mapConversation)
}

// Get single conversation by ID
export async function getConversationById(conversationId: number, auth0Id: string): Promise<Conversation | null> {
  const result = await pool.query(
    `
    SELECT 
      c.id AS id,
      c.product_id,
      p.title AS product_title,
      CASE WHEN c.buyer_auth0_id = $2 THEN seller.nickname ELSE buyer.nickname END AS other_user_nickname,
      CASE WHEN c.buyer_auth0_id = $2 THEN seller.name ELSE buyer.name END AS other_user_name,
      CASE WHEN c.buyer_auth0_id = $2 THEN seller.picture ELSE buyer.picture END AS other_user_picture,
      c.last_message_at,
      m.content AS latest_message,
      m.read_at AS latest_message_read_at,
      m.sender_auth0_id AS latest_message_sender_auth0_id,
    (SELECT COUNT(*) 
    FROM messages msg 
    WHERE msg.conversation_id = c.id 
       AND msg.read_at IS NULL 
       AND msg.sender_auth0_id != $2
    ) AS unread_count
    FROM conversations c
    JOIN products p ON p.id = c.product_id
    JOIN users buyer ON buyer.auth0_id = c.buyer_auth0_id
    JOIN users seller ON seller.auth0_id = c.seller_auth0_id
    LEFT JOIN LATERAL (
      SELECT content, read_at, sender_auth0_id 
      FROM messages 
      WHERE conversation_id = c.id 
      ORDER BY created_at DESC 
      LIMIT 1
    ) m ON true
    WHERE c.id = $1 AND (c.buyer_auth0_id = $2 OR c.seller_auth0_id = $2)
    `,
    [conversationId, auth0Id],
  )

  return result.rows[0] ? mapConversation(result.rows[0]) : null
}

// Create or get a conversation (buyer starts chat)
export async function getOrCreateConversation(buyerAuth0Id: string, productId: number): Promise<Conversation> {
  const product = await getProductById(productId)
  if (!product) throw new Error("Product not found")
  if (buyerAuth0Id === product.createdByAuth0Id) throw new Error("Cannot start conversation with yourself")

  const insertResult = await pool.query(
    `
    INSERT INTO conversations (product_id, buyer_auth0_id, seller_auth0_id)
    VALUES ($1, $2, $3)
    ON CONFLICT (product_id, buyer_auth0_id, seller_auth0_id)
    DO NOTHING
    RETURNING *
    `,
    [productId, buyerAuth0Id, product.createdByAuth0Id],
  )

  const conversationRow =
    insertResult.rows[0] ??
    (
      await pool.query(
        `SELECT * FROM conversations
       WHERE product_id=$1 AND buyer_auth0_id=$2 AND seller_auth0_id=$3`,
        [productId, buyerAuth0Id, product.createdByAuth0Id],
      )
    ).rows[0]

  return mapConversation(conversationRow)
}

export async function getConversationParticipants(conversationId: number): Promise<ConversationParticipants | null> {
  const result = await pool.query(
    `
    SELECT buyer_auth0_id, seller_auth0_id
    FROM conversations
    WHERE id = $1
    `,
    [conversationId],
  )

  if (!result.rows[0]) return null

  return {
    buyerAuth0Id: result.rows[0].buyer_auth0_id,
    sellerAuth0Id: result.rows[0].seller_auth0_id,
  }
}
