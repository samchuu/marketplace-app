import { pool } from "../db/db.ts"
import { mapConversation, type Conversation } from "./conversations.types.ts"
import { getProductById } from "../products/products.service.ts"

// Get all conversations for a user
export async function getConversationsByUser(auth0Id: string): Promise<Conversation[]> {
  const result = await pool.query(
    `
    SELECT c.*, p.title AS product_title
    FROM conversations c
    JOIN products p ON p.id = c.product_id
    WHERE c.buyer_auth0_id = $1 OR c.seller_auth0_id = $1
    ORDER BY c.last_message_at DESC
    `,
    [auth0Id],
  )

  return result.rows.map(mapConversation)
}

// Get single conversation by ID
export async function getConversationById(conversationId: number): Promise<Conversation | null> {
  const result = await pool.query(
    `SELECT c.*, p.title AS product_title FROM conversations c JOIN products p ON p.id = c.product_id WHERE c.id=$1`,
    [conversationId],
  )

  return result.rows[0] ? mapConversation(result.rows[0]) : null
}

// Create or get a conversation (buyer starts chat)
export async function getOrCreateConversation(buyerAuth0Id: string, productId: number): Promise<Conversation> {
  const product = await getProductById(productId)
  if (!product) throw new Error("Product not found")
  if (buyerAuth0Id === product.createdByAuth0Id) throw new Error("Cannot start conversation with yourself")

  const result = await pool.query(
    `
    INSERT INTO conversations (product_id, buyer_auth0_id, seller_auth0_id)
    VALUES ($1, $2, $3)
    ON CONFLICT (product_id, buyer_auth0_id, seller_auth0_id)
    DO UPDATE SET product_id = EXCLUDED.product_id
    RETURNING *
    `,
    [productId, buyerAuth0Id, product.createdByAuth0Id],
  )

  return mapConversation(result.rows[0])
}
